/* eslint-env jest */
const mockCreateIcon = (name) => {
  const React = require('react');
  const MockIcon = (props) => React.createElement(name, props);
  MockIcon.displayName = name;
  return MockIcon;
};

jest.mock('react-native-vector-icons/Ionicons', () =>
  mockCreateIcon('Ionicons'),
);
jest.mock('react-native-vector-icons/Feather', () => mockCreateIcon('Feather'));
jest.mock('react-native-vector-icons/MaterialCommunityIcons', () =>
  mockCreateIcon('MaterialCommunityIcons'),
);

jest.mock('react-native-video', () => {
  const React = require('react');
  const MockVideo = (props) => React.createElement('Video', props);
  MockVideo.displayName = 'Video';
  return MockVideo;
});

jest.mock('react-native-safe-area-context', () => {
  const React = require('react');
  const inset = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    SafeAreaProvider: ({ children }) => children,
    SafeAreaView: ({ children, ...props }) =>
      React.createElement('SafeAreaView', props, children),
    useSafeAreaInsets: () => inset,
    useSafeAreaFrame: () => ({ x: 0, y: 0, width: 390, height: 844 }),
  };
});
