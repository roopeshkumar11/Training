import React from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const EMPTY_SCREEN_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface EmptyStateHeaderScreenProps {
  title: string;
  onBack?: () => void;
}

/** Shared header + empty-state layered cards view for Notifications and Chat. */
function EmptyStateHeaderScreen({
  title,
  onBack,
}: EmptyStateHeaderScreenProps) {
  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header (402 x 132) */}
      <View style={styles.headerContainer}>
        <View style={styles.topBar}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Back"
            activeOpacity={0.75}
            onPress={onBack}
            style={styles.backButton}>
            <Image
              source={BACK_ICON_IMAGE}
              style={styles.backButtonImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>{title}</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      {/* Centered Empty-State Illustration */}
      <View style={styles.body}>
        <View style={styles.illustrationBox}>
          <View style={styles.topSolidCard} />
          <View style={styles.topDashedCard} />
          <View style={styles.bottomSolidCard} />
          <View style={styles.bottomDashedCard} />
          <View style={styles.topDot} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: EMPTY_SCREEN_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: EMPTY_SCREEN_FRAME.width,
    alignSelf: 'center',
    height: 132,
    backgroundColor: '#EAE8DC',
    paddingTop: 74,
    paddingHorizontal: 16,
    justifyContent: 'flex-start',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 32,
    height: 32,
    borderRadius: 12,
    backgroundColor: '#F6F5F0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  backButtonImage: {
    width: 32,
    height: 32,
  },
  headerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  topBarSpacer: {
    width: 32,
  },
  body: {
    flex: 1,
    width: '100%',
    maxWidth: EMPTY_SCREEN_FRAME.width,
    alignSelf: 'center',
    backgroundColor: EMPTY_SCREEN_FRAME.background,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 40,
  },
  illustrationBox: {
    width: 240,
    height: 150,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  topSolidCard: {
    position: 'absolute',
    top: 22,
    width: 212,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#F2F2F2',
    transform: [{ rotate: '-11deg' }],
  },
  topDashedCard: {
    position: 'absolute',
    top: 24,
    width: 210,
    height: 52,
    borderRadius: 18,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: '#D4D4D2',
    transform: [{ rotate: '8deg' }],
  },
  bottomSolidCard: {
    position: 'absolute',
    top: 78,
    width: 212,
    height: 52,
    borderRadius: 18,
    backgroundColor: '#F2F2F2',
    transform: [{ rotate: '-6deg' }],
  },
  bottomDashedCard: {
    position: 'absolute',
    top: 72,
    width: 210,
    height: 52,
    borderRadius: 18,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    borderColor: '#D4D4D2',
    transform: [{ rotate: '1.5deg' }],
  },
  topDot: {
    position: 'absolute',
    top: 8,
    width: 20,
    height: 16,
    borderRadius: 9,
    backgroundColor: '#9C9D9B',
  },
});

export default EmptyStateHeaderScreen;
