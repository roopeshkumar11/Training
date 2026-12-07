import React from 'react';
import EmptyStateHeaderScreen from '../components/EmptyStateHeaderScreen';
import { RootTabNavigationProp } from '../navigation/types';

interface NotificationsScreenProps {
  navigation?: RootTabNavigationProp<'Notifications'>;
}

function NotificationsScreen({ navigation }: NotificationsScreenProps) {
  return (
    <EmptyStateHeaderScreen
      title="Notifications"
      onBack={() => navigation?.goBack()}
    />
  );
}

export default NotificationsScreen;
