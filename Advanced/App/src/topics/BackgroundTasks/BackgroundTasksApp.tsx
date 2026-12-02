import React, { useEffect, useRef, useState } from 'react';
import {
  Alert,
  AppState,
  AppStateStatus,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { errorCodes, isErrorWithCode, pick, types } from '@react-native-documents/picker';

// Public test endpoint that accepts real multipart file uploads
const TEST_UPLOAD_URL = 'https://httpbin.org/post';

interface FileUpload {
  id: string;
  name: string;
  sizeLabel: string;
  uri?: string;           // Real file URI from phone (undefined for demo chunk files)
  mimeType?: string;
  progress: number;       // 0 to 100
  status: 'queued' | 'uploading' | 'done' | 'failed' | 'paused';
  retryCount: number;
  chunkIndex: number;
  totalChunks: number;
}

const DEMO_FILES: Omit<FileUpload, 'progress' | 'status' | 'retryCount' | 'chunkIndex'>[] = [
  { id: 'demo-1', name: 'profile_video.mp4', sizeLabel: '50 MB (Demo)', totalChunks: 10 },
  { id: 'demo-2', name: 'backup_photos.zip', sizeLabel: '120 MB (Demo)', totalChunks: 24 },
];

export function BackgroundTasksTopic() {
  const [uploads, setUploads] = useState<FileUpload[]>([]);
  const [appState, setAppState] = useState<AppStateStatus>(
    (AppState.currentState ?? 'active') as AppStateStatus,
  );

  const timersRef = useRef<Record<string, ReturnType<typeof setInterval>>>({});
  const xhrRef = useRef<Record<string, XMLHttpRequest>>({});
  const abortReasonRef = useRef<Record<string, 'paused' | 'failed'>>({});

  // 1. App Lifecycle Handling (pause on background, resume on active)
  useEffect(() => {
    const sub = AppState.addEventListener('change', nextState => {
      setAppState(nextState);
      if (nextState === 'background') {
        pauseAllUploads();
      } else if (nextState === 'active') {
        resumePausedUploads();
      }
    });
    return () => sub.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Cleanup active timers & requests on unmount
  useEffect(() => {
    const timers = timersRef.current;
    const xhrs = xhrRef.current;
    return () => {
      Object.values(timers).forEach(clearInterval);
      Object.values(xhrs).forEach(xhr => xhr.abort());
    };
  }, []);

  const updateUpload = (id: string, changes: Partial<FileUpload>) => {
    setUploads(prev => prev.map(u => (u.id === id ? { ...u, ...changes } : u)));
  };

  // 2. Pick a real file from the phone/emulator
  const pickRealFile = async () => {
    try {
      const [file] = await pick({ type: [types.allFiles] });
      const sizeKB = file.size ? Math.max(1, Math.round(file.size / 1024)) : 0;
      const sizeLabel =
        sizeKB >= 1024 ? `${(sizeKB / 1024).toFixed(1)} MB` : `${sizeKB} KB`;

      const newUpload: FileUpload = {
        id: String(Date.now()),
        name: file.name || 'selected_file',
        sizeLabel: sizeLabel || 'Unknown size',
        uri: file.uri,
        mimeType: file.type || 'application/octet-stream',
        progress: 0,
        status: 'queued',
        retryCount: 0,
        chunkIndex: 0,
        totalChunks: 1,
      };

      setUploads(prev => [newUpload, ...prev]);
    } catch (err) {
      if (isErrorWithCode(err) && err.code === errorCodes.OPERATION_CANCELED) {
        return; // User closed picker
      }
      Alert.alert('Picker Error', 'Could not pick file.');
    }
  };

  // 3. Load demo chunked files
  const loadDemoFiles = () => {
    const demos: FileUpload[] = DEMO_FILES.map(f => ({
      ...f,
      progress: 0,
      status: 'queued',
      retryCount: 0,
      chunkIndex: 0,
    }));
    setUploads(prev => [...prev.filter(u => Boolean(u.uri)), ...demos]);
  };

  // 4A. Real HTTP Upload using XMLHttpRequest (tracks real upload bytes!)
  const startRealUpload = (file: FileUpload) => {
    if (!file.uri || xhrRef.current[file.id]) return;

    updateUpload(file.id, { status: 'uploading', progress: 0 });
    delete abortReasonRef.current[file.id];

    const formData = new FormData();
    formData.append('file', {
      uri: file.uri,
      name: file.name,
      type: file.mimeType || 'application/octet-stream',
    } as any);

    const xhr = new XMLHttpRequest();
    xhrRef.current[file.id] = xhr;

    xhr.upload.onprogress = event => {
      if (event.lengthComputable && event.total > 0) {
        const percent = Math.round((event.loaded / event.total) * 100);
        updateUpload(file.id, { progress: percent });
      }
    };

    xhr.onload = () => {
      delete xhrRef.current[file.id];
      if (xhr.status >= 200 && xhr.status < 300) {
        updateUpload(file.id, { progress: 100, status: 'done' });
      } else {
        updateUpload(file.id, { status: 'failed' });
      }
    };

    xhr.onerror = () => {
      delete xhrRef.current[file.id];
      updateUpload(file.id, { status: 'failed' });
    };

    xhr.onabort = () => {
      delete xhrRef.current[file.id];
      if (abortReasonRef.current[file.id] !== 'paused') {
        updateUpload(file.id, { status: 'failed' });
      }
    };

    xhr.open('POST', TEST_UPLOAD_URL);
    xhr.send(formData);
  };

  // 4B. Demo Chunk-by-Chunk Upload Simulation
  const startDemoChunkUpload = (file: FileUpload) => {
    if (timersRef.current[file.id]) return;
    updateUpload(file.id, { status: 'uploading' });
    let currentChunk = file.chunkIndex;

    timersRef.current[file.id] = setInterval(() => {
      currentChunk += 1;
      const progress = Math.round((currentChunk / file.totalChunks) * 100);
      if (currentChunk >= file.totalChunks) {
        clearInterval(timersRef.current[file.id]);
        delete timersRef.current[file.id];
        updateUpload(file.id, { progress: 100, status: 'done', chunkIndex: file.totalChunks });
      } else {
        updateUpload(file.id, { progress, chunkIndex: currentChunk });
      }
    }, 600);
  };

  const startUpload = (file: FileUpload) => {
    if (file.uri) {
      startRealUpload(file);
    } else {
      startDemoChunkUpload(file);
    }
  };

  // 5. Retry Mechanism (Max 3 retries)
  const retryUpload = (file: FileUpload) => {
    if (file.retryCount >= 3) {
      Alert.alert('Max Retries Reached', `${file.name} failed after 3 retries.`);
      return;
    }
    const updated = { ...file, retryCount: file.retryCount + 1, status: 'uploading' as const };
    updateUpload(file.id, { retryCount: updated.retryCount, status: 'uploading' });
    setTimeout(() => startUpload(updated), 800);
  };

  const simulateFail = (id: string) => {
    if (timersRef.current[id]) {
      clearInterval(timersRef.current[id]);
      delete timersRef.current[id];
    }
    if (xhrRef.current[id]) {
      abortReasonRef.current[id] = 'failed';
      xhrRef.current[id].abort();
      return;
    }
    updateUpload(id, { status: 'failed' });
  };

  const pauseAllUploads = () => {
    setUploads(prev =>
      prev.map(u => {
        if (u.status !== 'uploading') return u;
        if (timersRef.current[u.id]) {
          clearInterval(timersRef.current[u.id]);
          delete timersRef.current[u.id];
        }
        if (xhrRef.current[u.id]) {
          abortReasonRef.current[u.id] = 'paused';
          xhrRef.current[u.id].abort();
        }
        return { ...u, status: 'paused' as const };
      }),
    );
  };

  const resumePausedUploads = () => {
    setUploads(prev => {
      prev.forEach(u => {
        if (u.status === 'paused') {
          setTimeout(() => startUpload(u), 300);
        }
      });
      return prev.map(u =>
        u.status === 'paused' ? { ...u, status: 'uploading' as const } : u,
      );
    });
  };

  const startAll = () => {
    uploads.forEach(u => {
      if (u.status === 'queued') startUpload(u);
    });
  };

  const statusColor = (status: FileUpload['status']) => {
    switch (status) {
      case 'done':
        return '#16a34a';
      case 'failed':
        return '#dc2626';
      case 'paused':
        return '#d97706';
      case 'uploading':
        return '#2563eb';
      default:
        return '#94a3b8';
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* App Lifecycle Bar */}
      <View
        style={[
          styles.lifeCycleBar,
          appState === 'active' ? styles.bgGreen : styles.bgOrange,
        ]}>
        <Text style={styles.lifeCycleText}>
          App State: {appState.toUpperCase()}
          {appState === 'background' ? '  — Uploads Paused' : ''}
        </Text>
      </View>

      {/* Action Buttons */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={pickRealFile}>
          <Text style={styles.btnText}>Pick Real File</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnSlate]} onPress={loadDemoFiles}>
          <Text style={styles.btnText}>Load Demo</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={startAll}>
          <Text style={styles.btnText}>Start All</Text>
        </TouchableOpacity>
      </View>

      {/* Empty Hint */}
      {uploads.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.emptyTitle}>No files</Text>
          <Text style={styles.meta}>Pick a file or load demo to start.</Text>
        </View>
      ) : (
        <FlatList
          data={uploads}
          keyExtractor={item => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.cardHeader}>
                <Text style={styles.fileName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={[styles.statusText, { color: statusColor(item.status) }]}>
                  {item.status.toUpperCase()}
                </Text>
              </View>

              <Text style={styles.meta}>
                {item.sizeLabel}
                {item.uri
                  ? ' • Real Upload'
                  : ` • Chunk ${item.chunkIndex}/${item.totalChunks}`}
                {item.retryCount > 0 ? ` • Retry #${item.retryCount}` : ''}
              </Text>

              {/* Progress Bar */}
              <View style={styles.progressBg}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${item.progress}%` as any,
                      backgroundColor: statusColor(item.status),
                    },
                  ]}
                />
              </View>
              <Text style={styles.progressLabel}>{item.progress}%</Text>

              {/* Per-file action buttons */}
              <View style={styles.row}>
                {item.status === 'queued' && (
                  <TouchableOpacity style={styles.smallBtn} onPress={() => startUpload(item)}>
                    <Text style={styles.smallBtnText}>Upload</Text>
                  </TouchableOpacity>
                )}
                {item.status === 'uploading' && (
                  <TouchableOpacity
                    style={[styles.smallBtn, styles.smallBtnRed]}
                    onPress={() => simulateFail(item.id)}>
                    <Text style={styles.smallBtnText}>Stop / Fail</Text>
                  </TouchableOpacity>
                )}
                {item.status === 'failed' && (
                  <TouchableOpacity
                    style={[styles.smallBtn, styles.smallBtnOrange]}
                    onPress={() => retryUpload(item)}>
                    <Text style={styles.smallBtnText}>Retry ({item.retryCount}/3)</Text>
                  </TouchableOpacity>
                )}
                {item.status === 'paused' && (
                  <TouchableOpacity
                    style={[styles.smallBtn, styles.smallBtnGreen]}
                    onPress={() => startUpload(item)}>
                    <Text style={styles.smallBtnText}>Resume</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}
        />
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 14, backgroundColor: '#f8fafc', gap: 10 },
  lifeCycleBar: { padding: 10, borderRadius: 8, alignItems: 'center' },
  bgGreen: { backgroundColor: '#dcfce7' },
  bgOrange: { backgroundColor: '#ffedd5' },
  lifeCycleText: { fontWeight: 'bold', color: '#0f172a', fontSize: 13 },
  row: { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1,
    backgroundColor: '#2563eb',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnSlate: { backgroundColor: '#0f172a' },
  btnGreen: { backgroundColor: '#16a34a' },
  btnText: { color: '#fff', fontWeight: 'bold', fontSize: 12 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 6,
    marginBottom: 8,
  },
  emptyTitle: { fontSize: 14, fontWeight: '700', color: '#0f172a' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  fileName: { fontSize: 14, fontWeight: '700', color: '#0f172a', flex: 1 },
  statusText: { fontSize: 12, fontWeight: '700' },
  meta: { fontSize: 12, color: '#64748b' },
  progressBg: { height: 8, backgroundColor: '#e2e8f0', borderRadius: 4, overflow: 'hidden' },
  progressFill: { height: 8, borderRadius: 4 },
  progressLabel: { fontSize: 12, color: '#475569', textAlign: 'right' },
  smallBtn: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 6,
  },
  smallBtnRed: { backgroundColor: '#dc2626' },
  smallBtnOrange: { backgroundColor: '#d97706' },
  smallBtnGreen: { backgroundColor: '#16a34a' },
  smallBtnText: { color: '#fff', fontWeight: '700', fontSize: 12 },
});
