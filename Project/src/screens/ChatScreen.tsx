import React from 'react';
import EmptyStateHeaderScreen from '../components/EmptyStateHeaderScreen';
import { RootTabNavigationProp } from '../navigation/types';

function ChatScreen({
  navigation,
}: {
  navigation?: RootTabNavigationProp<'Chat'>;
}) {
  return <EmptyStateHeaderScreen title="Chat" onBack={() => navigation?.goBack()} />;
}

export default ChatScreen;
