import React, { useEffect, useState } from 'react';
import {
  Alert,
  NativeEventEmitter,
  NativeModules,
  PermissionsAndroid,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

// Access our custom Kotlin/Swift Native Module
const { DeviceInfoModule } = NativeModules;

interface DeviceInfo {
  brand: string;
  model: string;
  systemVersion: string;
}

export function NativeModulesTopic() {
  const [battery, setBattery] = useState<number | null>(null);
  const [liveBattery, setLiveBattery] = useState<number | null>(null);
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo | null>(null);
  const [permissionStatus, setPermissionStatus] = useState<string>('Not Checked');

  // 1. Native Event Emitter: Listen for live battery updates from Android
  useEffect(() => {
    if (!DeviceInfoModule) return;

    const eventEmitter = new NativeEventEmitter(DeviceInfoModule);
    const subscription = eventEmitter.addListener(
      'onBatteryChange',
      (level) => {
        setLiveBattery(Number(level));
      },
    );

    DeviceInfoModule.startBatteryListener();

    return () => {
      DeviceInfoModule.stopBatteryListener();
      subscription.remove();
    };
  }, []);

  // 2. Call Native Module methods (Battery % + Device Info)
  const loadNativeData = async () => {
    if (!DeviceInfoModule) {
      Alert.alert(
        'Native Module Not Found',
        'Please rebuild the app once: npx react-native run-android',
      );
      return;
    }

    const level = await DeviceInfoModule.getBatteryLevel();
    const info = await DeviceInfoModule.getDeviceInfo();
    setBattery(level);
    setDeviceInfo(info);
  };

  // 3. Native Permissions API (Android Runtime Permission)
  const requestCameraPermission = async () => {
    if (Platform.OS !== 'android') {
      setPermissionStatus('iOS handles permissions via Info.plist');
      return;
    }

    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.CAMERA,
      {
        title: 'Camera Permission',
        message: 'App needs camera permission to test Native Permissions.',
        buttonPositive: 'Allow',
        buttonNegative: 'Deny',
      },
    );

    setPermissionStatus(granted);
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Section 1: Custom Native Module (Battery & Device Info) */}
      <View style={styles.card}>
        <Text style={styles.title}>Battery & Device Info</Text>

        <TouchableOpacity style={styles.btn} onPress={loadNativeData}>
          <Text style={styles.btnText}>Get Native Info</Text>
        </TouchableOpacity>

        {battery !== null && (
          <Text style={styles.valueText}>Battery: {battery}%</Text>
        )}

        {deviceInfo && (
          <View style={styles.infoBox}>
            <Text style={styles.valueText}>Brand: {deviceInfo.brand}</Text>
            <Text style={styles.valueText}>Model: {deviceInfo.model}</Text>
            <Text style={styles.valueText}>
              OS Version: {deviceInfo.systemVersion}
            </Text>
          </View>
        )}
      </View>

      {/* Section 2: Native Event Emitter */}
      <View style={styles.card}>
        <Text style={styles.title}>Native Event Emitter</Text>
        <Text style={styles.subText}>
          Listening to "onBatteryChange" from Kotlin:
        </Text>
        <Text style={styles.valueText}>
          Live Battery: {liveBattery !== null ? `${liveBattery}%` : 'Waiting...'}
        </Text>
      </View>

      {/* Section 3: Native Permissions */}
      <View style={styles.card}>
        <Text style={styles.title}>Native Permissions</Text>
        <TouchableOpacity style={styles.btn} onPress={requestCameraPermission}>
          <Text style={styles.btnText}>Request Camera Permission</Text>
        </TouchableOpacity>
        <Text style={styles.valueText}>Status: {permissionStatus}</Text>
      </View>

      {/* Section 4: TurboModules Note */}
      <View style={styles.card}>
        <Text style={styles.title}>TurboModules (New Architecture)</Text>
        <Text style={styles.subText}>
          Legacy NativeModules use an async JSON bridge. TurboModules use JSI
          (JavaScript Interface) for direct, faster, type-safe native calls
          using Codegen.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 14, backgroundColor: '#f8fafc', gap: 12 },
  card: {
    backgroundColor: '#ffffff',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  title: { fontSize: 16, fontWeight: 'bold', color: '#0f172a' },
  subText: { fontSize: 13, color: '#475569', lineHeight: 19 },
  btn: {
    backgroundColor: '#2563eb',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
  btnText: { color: '#ffffff', fontWeight: 'bold' },
  infoBox: { gap: 4, marginTop: 4 },
  valueText: { fontSize: 14, color: '#0f172a', fontWeight: '600' },
});
