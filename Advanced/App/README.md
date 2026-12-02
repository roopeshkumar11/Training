# React Native Learning Hub

A modular React Native + TypeScript project containing practical implementations of advanced mobile concepts in a single app.

## Tech Stack

- **Core:** React Native `0.88.1`, React `19.3.0`, TypeScript
- **Navigation:** `@react-navigation/native`, `@react-navigation/native-stack`
- **Storage & Security:** `react-native-sqlite-storage`, `react-native-keychain`, `@react-native-async-storage/async-storage`
- **Notifications:** `@react-native-firebase/app`, `@react-native-firebase/messaging`, `@notifee/react-native`
- **Files:** `@react-native-documents/picker`

## Topics Implemented

| Topic | Key Concepts | File |
|---|---|---|
| Offline-First Architecture | SQLite local DB, mutation queue, sync & conflict resolution | `src/topics/OfflineFirst/OfflineNotesApp.tsx` |
| Native Modules & Integration | Kotlin/Swift native bridge, `NativeEventEmitter`, permissions | `src/topics/NativeModules/NativeModulesApp.tsx` |
| Background Tasks & File Management | Real file picking, XHR upload progress, retry logic, `AppState` | `src/topics/BackgroundTasks/BackgroundTasksApp.tsx` |
| Firebase Push Notifications | Android 13+ permissions, FCM token, Notifee foreground banners | `src/topics/notification/Notification.tsx` |
| Deep Linking & Universal Links | `myapp://` & HTTPS App Links, dynamic `:id` route navigation | `src/topics/DeepLinking/DeepLinkingApp.tsx` |
| App Security & Storage | Keychain / Android Keystore (encrypted) vs AsyncStorage | `src/topics/SecurityStorage/SecurityStorageApp.tsx` |

## Project Structure

```text
App/
├── App.tsx                       # Stack Navigator + Deep Linking config
├── index.js                      # App entry + FCM background handler
├── android/app/src/main/java/com/app/
│   ├── DeviceInfoModule.kt       # Custom Android Native Module
│   └── MainApplication.kt        # Native package registration
└── src/
    ├── components/Header.tsx
    ├── screens/HomeScreen.tsx    # Topic hub screen
    └── topics/
        ├── index.ts              # Topic registry (TOPICS array)
        ├── OfflineFirst/
        ├── NativeModules/
        ├── BackgroundTasks/
        ├── notification/
        ├── DeepLinking/
        └── SecurityStorage/
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Firebase config (for Push Notifications)**
   - Place your `google-services.json` inside `android/app/` (matching `applicationId` in `android/app/build.gradle`).

3. **Run on Android**
   ```bash
   npx react-native run-android
   ```

4. **Run on iOS**
   ```bash
   cd ios && pod install && cd ..
   npx react-native run-ios
   ```

## Testing Deep Links (Android)

```bash
adb shell am start -W -a android.intent.action.VIEW -d "myapp://product/42" com.notificationsdemoapp
```

## Adding a New Topic

1. Create a component in `src/topics/<TopicName>/`.
2. Register it in `TOPICS` inside `src/topics/index.ts` — it automatically appears on the Home screen and Stack Navigator.
