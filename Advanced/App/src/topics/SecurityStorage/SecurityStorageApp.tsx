import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import * as Keychain from 'react-native-keychain';
import AsyncStorage from '@react-native-async-storage/async-storage';

const SAMPLE_JWT = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.user_roopesh.secure9zQx';

export function SecurityStorageTopic() {
  const [token, setToken] = useState('No token saved');
  const [theme, setTheme] = useState('No data saved');

  // --- 1. SECURE STORAGE: Keychain (iOS) / Keystore (Android) ---
  const saveToken = async () => {
    const result = await Keychain.setGenericPassword('auth_user', SAMPLE_JWT);
    if (result) {
      setToken(`Saved (${result.storage}): ${SAMPLE_JWT.slice(0, 10)}••••`);
      Alert.alert('Saved', 'Token saved in Keychain / Keystore');
    }
  };

  const readToken = async () => {
    const creds = await Keychain.getGenericPassword();
    if (creds) {
      setToken(`Loaded: ${creds.password.slice(0, 10)}••••`);
    } else {
      setToken('No token saved');
    }
  };

  const deleteToken = async () => {
    await Keychain.resetGenericPassword();
    setToken('No token saved');
  };

  // --- 2. NORMAL STORAGE: AsyncStorage (Unencrypted) ---
  const saveTheme = async () => {
    await AsyncStorage.setItem('app_theme', 'dark');
    setTheme('Saved: dark');
    Alert.alert('Saved', 'Theme saved in AsyncStorage');
  };

  const readTheme = async () => {
    const value = await AsyncStorage.getItem('app_theme');
    setTheme(value ? `Loaded: ${value}` : 'No data saved');
  };

  const deleteTheme = async () => {
    await AsyncStorage.removeItem('app_theme');
    setTheme('No data saved');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Card 1: Keychain / Keystore */}
      <View style={styles.card}>
        <Text style={styles.title}>1. Keychain / Android Keystore (Encrypted)</Text>
        <Text style={styles.hint}>Use for sensitive data: JWT Token, Password</Text>
        <Text style={styles.box}>{token}</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={saveToken}>
            <Text style={styles.btnText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.blueBtn]} onPress={readToken}>
            <Text style={styles.btnText}>Read</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.redBtn]} onPress={deleteToken}>
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Card 2: AsyncStorage */}
      <View style={styles.card}>
        <Text style={styles.title}>2. AsyncStorage (Unencrypted)</Text>
        <Text style={styles.hint}>Use for normal data: Theme, Language</Text>
        <Text style={styles.box}>{theme}</Text>

        <View style={styles.row}>
          <TouchableOpacity style={styles.btn} onPress={saveTheme}>
            <Text style={styles.btnText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.blueBtn]} onPress={readTheme}>
            <Text style={styles.btnText}>Read</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.btn, styles.redBtn]} onPress={deleteTheme}>
            <Text style={styles.btnText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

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
  hint: { fontSize: 12, color: '#64748b' },
  box: {
    backgroundColor: '#f1f5f9',
    padding: 10,
    borderRadius: 6,
    fontSize: 13,
    color: '#334155',
  },
  row: { flexDirection: 'row', gap: 8 },
  btn: {
    flex: 1,
    backgroundColor: '#16a34a',
    padding: 11,
    borderRadius: 8,
    alignItems: 'center',
  },
  blueBtn: { backgroundColor: '#2563eb' },
  redBtn: { backgroundColor: '#dc2626' },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 13 },
});
