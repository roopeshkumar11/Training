import React, { useEffect, useState } from 'react';
import { Linking, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useRoute } from '@react-navigation/native';

export function DeepLinkingTopic() {
  const route = useRoute<any>();
  const productId = route.params?.id;
  const [lastUrl, setLastUrl] = useState('None');

  useEffect(() => {
    // Get link if app opened from closed state
    Linking.getInitialURL().then(url => {
      if (url) setLastUrl(url);
    });

    // Listen for links while app is open
    const sub = Linking.addEventListener('url', ({ url }) => {
      setLastUrl(url);
    });

    return () => sub.remove();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Deep Linking</Text>
        <Text style={styles.text}>Last URL: {lastUrl}</Text>
        <Text style={styles.idText}>Product ID: {productId || 'None'}</Text>

        <TouchableOpacity
          style={styles.btn}
          onPress={() => Linking.openURL('myapp://product/42')}>
          <Text style={styles.btnText}>Open myapp://product/42</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btn, styles.blueBtn]}
          onPress={() => Linking.openURL('myapp://notes')}>
          <Text style={styles.btnText}>Open myapp://notes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 14, backgroundColor: '#f8fafc' },
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    gap: 10,
  },
  title: { fontSize: 16, fontWeight: '700', color: '#0f172a' },
  text: { fontSize: 13, color: '#334155' },
  idText: { fontSize: 14, fontWeight: '700', color: '#2563eb' },
  btn: {
    backgroundColor: '#0f172a',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  blueBtn: { backgroundColor: '#2563eb' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
