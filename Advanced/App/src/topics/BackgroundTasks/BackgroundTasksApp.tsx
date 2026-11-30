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

// File upload ka structure
interface FileUpload {
  id: string;
  name: string;
  sizeMB: number;
  progress: number;       // 0 to 100
  status: 'queued' | 'uploading' | 'done' | 'failed' | 'paused';
  retryCount: number;
  chunkIndex: number;     // Large file: kaunsa chunk chal raha hai
  totalChunks: number;
}

// Fake files to simulate uploads
const MOCK_FILES: Omit<FileUpload, 'progress' | 'status' | 'retryCount' | 'chunkIndex'>[] = [
  { id: '1', name: 'profile_video.mp4', sizeMB: 50,  totalChunks: 10 },
  { id: '2', name: 'backup_photos.zip', sizeMB: 120, totalChunks: 24 },
  { id: '3', name: 'report.pdf',        sizeMB: 5,   totalChunks: 1  },
];

export function BackgroundTasksTopic() {
  const [uploads, setUploads] = useState<FileUpload[]>([]);
  const [appState, setAppState] = useState<AppStateStatus>((AppState.currentState ?? 'active') as AppStateStatus);
  const timersRef = useRef<Record<string, ReturnType<typeof setInterval>>>({});

  // 5. App Lifecycle Handling
  // AppState: 'active' (foreground), 'background', 'inactive' (iOS only)
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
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

  const updateUpload = (id: string, changes: Partial<FileUpload>) => {
    setUploads(prev =>
      prev.map(u => (u.id === id ? { ...u, ...changes } : u)),
    );
  };

  // 1 & 3. Background Upload + Progress Tracking (chunk-by-chunk for large files)
  const startUpload = (file: FileUpload) => {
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

  // 2. Upload Retry Mechanism (Max 3 retries, resumes from last chunk)
  const retryUpload = (file: FileUpload) => {
    if (file.retryCount >= 3) {
      Alert.alert('Max Retries Reached', `${file.name} failed after 3 retries.`);
      return;
    }
    clearInterval(timersRef.current[file.id]);
    delete timersRef.current[file.id];
    const updated = { ...file, retryCount: file.retryCount + 1, status: 'uploading' as const };
    updateUpload(file.id, { retryCount: updated.retryCount, status: 'uploading' });
    setTimeout(() => startUpload(updated), 1000);
  };

  const simulateFail = (id: string) => {
    clearInterval(timersRef.current[id]);
    delete timersRef.current[id];
    updateUpload(id, { status: 'failed' });
  };

  const pauseAllUploads = () => {
    setUploads(prev =>
      prev.map(u => {
        if (u.status === 'uploading') {
          clearInterval(timersRef.current[u.id]);
          delete timersRef.current[u.id];
          return { ...u, status: 'paused' as const };
        }
        return u;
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

  const queueAllFiles = () => {
    setUploads(MOCK_FILES.map(f => ({
      ...f, progress: 0, status: 'queued' as const, retryCount: 0, chunkIndex: 0,
    })));
  };

  const startAll = () => {
    uploads.forEach(u => { if (u.status === 'queued') startUpload(u); });
  };

  useEffect(() => {
    const timers = timersRef.current;
    return () => { Object.values(timers).forEach(clearInterval); };
  }, []);

  const statusColor = (status: FileUpload['status']) => {
    switch (status) {
      case 'done':      return '#16a34a';
      case 'failed':    return '#dc2626';
      case 'paused':    return '#d97706';
      case 'uploading': return '#2563eb';
      default:          return '#94a3b8';
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* App Lifecycle Bar */}
      <View style={[styles.lifeCycleBar, appState === 'active' ? styles.bgGreen : styles.bgOrange]}>
        <Text style={styles.lifeCycleText}>
          App State: {appState.toUpperCase()}
          {appState === 'background' ? '  — Uploads Paused' : ''}
        </Text>
      </View>

      {/* Buttons */}
      <View style={styles.row}>
        <TouchableOpacity style={styles.btn} onPress={queueAllFiles}>
          <Text style={styles.btnText}>Queue Files</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.btn, styles.btnGreen]} onPress={startAll}>
          <Text style={styles.btnText}>Start All</Text>
        </TouchableOpacity>
      </View>

      {/* Upload List */}
      <FlatList
        data={uploads}
        keyExtractor={item => item.id}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.fileName}>{item.name}</Text>
              <Text style={[styles.statusText, { color: statusColor(item.status) }]}>
                {item.status.toUpperCase()}
              </Text>
            </View>

            <Text style={styles.meta}>
              {item.sizeMB} MB • Chunk {item.chunkIndex}/{item.totalChunks}
              {item.retryCount > 0 ? `  • Retry #${item.retryCount}` : ''}
            </Text>

            {/* Progress Bar */}
            <View style={styles.progressBg}>
              <View style={[styles.progressFill,
                { width: `${item.progress}%` as any, backgroundColor: statusColor(item.status) }]}
              />
            </View>
            <Text style={styles.progressLabel}>{item.progress}%</Text>

            {/* Per-file action buttons */}
            <View style={styles.row}>
              {item.status === 'queued' && (
                <TouchableOpacity style={styles.smallBtn} onPress={() => startUpload(item)}>
                  <Text style={styles.smallBtnText}>Start</Text>
                </TouchableOpacity>
              )}
              {item.status === 'uploading' && (
                <TouchableOpacity style={[styles.smallBtn, styles.smallBtnRed]}
                  onPress={() => simulateFail(item.id)}>
                  <Text style={styles.smallBtnText}>Sim Fail</Text>
                </TouchableOpacity>
              )}
              {item.status === 'failed' && (
                <TouchableOpacity style={[styles.smallBtn, styles.smallBtnOrange]}
                  onPress={() => retryUpload(item)}>
                  <Text style={styles.smallBtnText}>Retry ({item.retryCount}/3)</Text>
                </TouchableOpacity>
              )}
              {item.status === 'paused' && (
                <TouchableOpacity style={[styles.smallBtn, styles.smallBtnGreen]}
                  onPress={() => startUpload(item)}>
                  <Text style={styles.smallBtnText}>Resume</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container:     { padding: 14, backgroundColor: '#f8fafc', gap: 10 },
  lifeCycleBar:  { padding: 10, borderRadius: 8, alignItems: 'center' },
  bgGreen:       { backgroundColor: '#dcfce7' },
  bgOrange:      { backgroundColor: '#ffedd5' },
  lifeCycleText: { fontWeight: 'bold', color: '#0f172a', fontSize: 13 },
  row:           { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1, backgroundColor: '#0f172a', padding: 11,
    borderRadius: 8, alignItems: 'center',
  },
  btnGreen:  { backgroundColor: '#16a34a' },
  btnText:   { color: '#fff', fontWeight: 'bold' },
  card: {
    backgroundColor: '#fff', padding: 14, borderRadius: 10,
    borderWidth: 1, borderColor: '#e2e8f0', gap: 6,
  },
  cardHeader:    { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  fileName:      { fontSize: 14, fontWeight: '700', color: '#0f172a', flex: 1 },
  statusText:    { fontSize: 12, fontWeight: '700' },
  meta:          { fontSize: 12, color: '#64748b' },
  progressBg:    { height: 8, backgroundColor: '#e2e8f0', borderRadius: 4, overflow: 'hidden' },
  progressFill:  { height: 8, borderRadius: 4 },
  progressLabel: { fontSize: 12, color: '#475569', textAlign: 'right' },
  smallBtn: {
    backgroundColor: '#2563eb', paddingHorizontal: 14,
    paddingVertical: 7, borderRadius: 6,
  },
  smallBtnRed:    { backgroundColor: '#dc2626' },
  smallBtnOrange: { backgroundColor: '#d97706' },
  smallBtnGreen:  { backgroundColor: '#16a34a' },
  smallBtnText:   { color: '#fff', fontWeight: '700', fontSize: 12 },
});
