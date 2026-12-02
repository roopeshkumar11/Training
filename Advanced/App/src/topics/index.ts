import { Topic } from '../types';
import { OfflineNotesTopic } from './OfflineFirst/OfflineNotesApp';
import { NativeModulesTopic } from './NativeModules/NativeModulesApp';
import { BackgroundTasksTopic } from './BackgroundTasks/BackgroundTasksApp';
import { NotificationTopic } from './notification/Notification';
import { DeepLinkingTopic } from './DeepLinking/DeepLinkingApp';
import { SecurityStorageTopic } from './SecurityStorage/SecurityStorageApp';


export const TOPICS: Topic[] = [
  {
    id: 'offline-first-notes',
    title: 'Offline-First Architecture (Notes App)',
    category: 'Advanced',
    description: 'SQLite DB, API Caching, Mutations Queue, Background Sync & Conflict Resolution.',
    tags: ['offline', 'sqlite', 'sync', 'queue', 'conflict', 'notes'],
    component: OfflineNotesTopic,
  },
  {
    id: 'native-modules',
    title: 'Native Modules & Integration',
    category: 'Advanced',
    description: 'Kotlin/Swift Native Modules, Native Event Emitters, Permissions & TurboModules.',
    tags: ['native', 'kotlin', 'swift', 'battery', 'permissions', 'turbomodules'],
    component: NativeModulesTopic,
  },
  {
    id: 'background-tasks',
    title: 'Background Tasks & File Management',
    category: 'Advanced',
    description: 'Background uploads, retry mechanism, progress tracking, app lifecycle & large file chunking.',
    tags: ['background', 'upload', 'download', 'retry', 'progress', 'appstate', 'chunks'],
    component: BackgroundTasksTopic,
  },
  {
    id: 'push-notifications',
    title: 'Firebase Push Notifications',
    category: 'Advanced',
    description: 'FCM token, Android 13+ permission, Notifee foreground banners & background messages.',
    tags: ['firebase', 'fcm', 'notifee', 'push', 'notification', 'permission'],
    component: NotificationTopic,
  },
  {
    id: 'deep-linking',
    title: 'Deep Linking & Universal Links',
    category: 'Advanced',
    description: 'Android App Links, iOS Universal Links, dynamic routes, auth redirects & deferred links.',
    tags: ['deeplink', 'universallink', 'applink', 'linking', 'navigation', 'auth'],
    component: DeepLinkingTopic,
  },
  {
    id: 'security-storage',
    title: 'App Security & Storage',
    category: 'Advanced',
    description: 'Keychain & Android Keystore, secure token management, SSL pinning & root detection.',
    tags: ['security', 'keychain', 'keystore', 'token', 'ssl', 'root'],
    component: SecurityStorageTopic,
  },
];
