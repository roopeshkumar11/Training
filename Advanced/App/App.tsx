import React from 'react';
import { StatusBar } from 'react-native';
import { LinkingOptions, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { HomeScreen } from './src/screens/HomeScreen';
import { TOPICS } from './src/topics';

const Stack = createNativeStackNavigator();

// Deep Linking & Universal Links configuration for React Navigation
const linking: LinkingOptions<any> = {
  prefixes: ['myapp://', 'https://myapp.example.com'],
  config: {
    screens: {
      Home: 'home',
      'deep-linking': 'product/:id',
      'offline-first-notes': 'notes',
      'native-modules': 'native',
      'background-tasks': 'uploads',
      'push-notifications': 'notifications',
    },
  },
};

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" />
      <NavigationContainer linking={linking}>
        <Stack.Navigator>
          {/* Main Home Screen */}
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{ headerShown: false }}
          />

          {/* Every topic from TOPICS automatically becomes a screen */}
          {TOPICS.map((topic) => (
            <Stack.Screen
              key={topic.id}
              name={topic.id}
              component={topic.component}
              options={{ title: topic.title }}
            />
          ))}
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

export default App;
