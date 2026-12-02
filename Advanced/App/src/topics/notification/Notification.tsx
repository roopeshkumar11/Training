import React, { useEffect, useState } from 'react';
import {
  PermissionsAndroid,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import notifee, { AndroidImportance } from '@notifee/react-native';
import {
  AuthorizationStatus,
  getInitialNotification,
  getMessaging,
  getToken,
  onMessage,
  onNotificationOpenedApp,
  requestPermission,
} from '@react-native-firebase/messaging';

export function NotificationTopic() {
  const [permission, setPermission] = useState('Checking...');
  const [token, setToken] = useState('');
  const [lastMessage, setLastMessage] = useState('No notification yet');

  // Show real system notification banner using Notifee
  const showNotification = async (title: string, body: string) => {
    const channelId = await notifee.createChannel({
      id: 'default',
      name: 'Default Channel',
      importance: AndroidImportance.HIGH,
    });

    await notifee.displayNotification({
      title,
      body,
      android: {
        channelId,
        pressAction: { id: 'default' },
      },
    });
  };

  // 1. Get device FCM token
  const getFcmToken = async () => {
    const fcmToken = await getToken(getMessaging());
    setToken(fcmToken);
    console.log('FCM Token:', fcmToken);
  };

  // 2. Ask notification permission
  const askPermission = async () => {
    if (Platform.OS === 'android') {
      if (Number(Platform.Version) >= 33) {
        const result = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS,
        );
        if (result !== PermissionsAndroid.RESULTS.GRANTED) {
          setPermission('Denied');
          return;
        }
      }
      setPermission('Granted');
      await getFcmToken();
    } else {
      const authStatus = await requestPermission(getMessaging());
      const allowed =
        authStatus === AuthorizationStatus.AUTHORIZED ||
        authStatus === AuthorizationStatus.PROVISIONAL;

      setPermission(allowed ? 'Granted' : 'Denied');
      if (allowed) await getFcmToken();
    }
  };

  // Helper to format notification text cleanly
  const formatMsg = (label: string, msg: { notification?: { title?: string; body?: string } }) => {
    const title = msg.notification?.title || 'Notification';
    const body = msg.notification?.body || '';
    return `[${label}] ${title}: ${body}`;
  };

  // 3. Setup Firebase notification listeners
  useEffect(() => {
    askPermission();

    const messaging = getMessaging();

    // App is OPEN (Foreground) -> Notifee shows banner on top!
    const unsubForeground = onMessage(messaging, async msg => {
      const title = msg.notification?.title || 'Notification';
      const body = msg.notification?.body || '';
      setLastMessage(formatMsg('Foreground', msg));
      await showNotification(title, body);
    });

    // App was MINIMIZED (Background) and user tapped notification
    const unsubBackground = onNotificationOpenedApp(messaging, msg => {
      setLastMessage(formatMsg('Background Tap', msg));
    });

    // App was CLOSED (Quit) and user tapped notification to open it
    getInitialNotification(messaging).then(msg => {
      if (msg) {
        setLastMessage(formatMsg('Quit Tap', msg));
      }
    });

    return () => {
      unsubForeground();
      unsubBackground();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>1. Permission: {permission}</Text>
        <TouchableOpacity style={styles.btn} onPress={askPermission}>
          <Text style={styles.btnText}>Ask Permission</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>2. FCM Token (long press to copy)</Text>
        <Text selectable style={styles.box}>
          {token || 'Loading...'}
        </Text>
        <TouchableOpacity style={[styles.btn, styles.greenBtn]} onPress={getFcmToken}>
          <Text style={styles.btnText}>Refresh Token</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>3. Last Notification</Text>
        <Text style={styles.box}>{lastMessage}</Text>
      </View>
    </ScrollView>
  );
}

export default NotificationTopic;

const styles = StyleSheet.create({
  container: { padding: 14, backgroundColor: '#f8fafc', gap: 12 },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 8,
  },
  title: { fontSize: 15, fontWeight: '700', color: '#0f172a' },
  box: {
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 6,
    fontSize: 13,
    color: '#334155',
  },
  btn: {
    backgroundColor: '#0f172a',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  greenBtn: { backgroundColor: '#16a34a' },
  btnText: { color: '#fff', fontWeight: '700' },
});
