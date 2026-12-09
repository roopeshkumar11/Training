import React from 'react';
import {
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LodgeIcon, RouteIcon } from '../components/Icons';
import { RootTabNavigationProp } from '../navigation/types';

export const COMING_SOON_FRAME = {
  width: 402,
  headerHeight: 132,
  background: '#FFFFFF',
} as const;

export type ComingSoonKind = 'trails' | 'stay';

interface ComingSoonScreenProps {
  navigation?: RootTabNavigationProp<'Trails' | 'Stay'>;
  route?: {
    params?: {
      title?: string;
      description?: string;
      kind?: ComingSoonKind;
    };
  };
}

function ComingSoonScreen({ navigation, route }: ComingSoonScreenProps) {
  const insets = useSafeAreaInsets();
  const title = route?.params?.title ?? 'Coming Soon';
  const description =
    route?.params?.description ??
    'This experience is currently being crafted and will be available soon.';
  const kind = route?.params?.kind ?? 'trails';

  const bottomInset = Math.max(insets.bottom, 12);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header (402 x 132) */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* Centered Coming Soon Content */}
      <View style={[styles.body, { paddingBottom: bottomInset + 84 }]}>
        <View style={styles.iconCircle}>
          {kind === 'stay' ? (
            <LodgeIcon color="#2A3630" size={30} />
          ) : (
            <RouteIcon color="#2A3630" size={30} />
          )}
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>COMING SOON</Text>
        </View>

        <Text style={styles.heading}>{`${title} is Coming Soon`}</Text>
        <Text style={styles.subtitle}>{description}</Text>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Back to Home"
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('Home')}
          style={styles.homeButton}>
          <Text style={styles.homeButtonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COMING_SOON_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: COMING_SOON_FRAME.width,
    alignSelf: 'center',
    height: COMING_SOON_FRAME.headerHeight,
    backgroundColor: '#EAE8DC',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 24,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DCD9CC',
  },
  headerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
    letterSpacing: -0.2,
  },
  body: {
    flex: 1,
    width: '100%',
    maxWidth: COMING_SOON_FRAME.width,
    alignSelf: 'center',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
  },
  iconCircle: {
    width: 74,
    height: 74,
    borderRadius: 24,
    backgroundColor: '#EAE8DC',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 18,
  },
  badge: {
    borderRadius: 14,
    backgroundColor: '#F3F2EC',
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginBottom: 12,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1,
    color: '#4A3830',
  },
  heading: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '700',
    color: '#1C1E1B',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#7A7D79',
    textAlign: 'center',
    marginBottom: 24,
  },
  homeButton: {
    height: 46,
    paddingHorizontal: 28,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  homeButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default ComingSoonScreen;
