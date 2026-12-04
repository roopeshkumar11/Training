import React, { useState } from 'react';
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CheckmarkIcon,
  UaeFlagCircleIcon,
  UkFlagCircleIcon,
} from '../components/Icons';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

// Reference Figma frame metrics provided for Change Language Screen
export const CHANGE_LANGUAGE_FRAME = {
  width: 402,
  height: 874,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

type LanguageCode = 'en' | 'ar';

interface ChangeLanguageScreenProps {
  navigation?: RootTabNavigationProp<'ChangeLanguage'>;
}

function ChangeLanguageScreen({ navigation }: ChangeLanguageScreenProps) {
  const insets = useSafeAreaInsets();
  const [selectedLanguage, setSelectedLanguage] = useState<LanguageCode>('en');

  const bottomInset = Math.max(insets.bottom, 16);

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
            onPress={() => navigation?.goBack()}
            style={styles.backButton}>
            <Image
              source={BACK_ICON_IMAGE}
              style={styles.backButtonImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Change Language</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      {/* Main Content */}
      <View style={styles.contentArea}>
        <View style={styles.optionsRow}>
          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedLanguage === 'en' }}
            accessibilityLabel="English"
            activeOpacity={0.85}
            onPress={() => setSelectedLanguage('en')}
            style={[
              styles.languageCard,
              selectedLanguage === 'en' && styles.languageCardSelected,
            ]}>
            <UkFlagCircleIcon size={40} />
            <Text style={styles.languageLabel}>English</Text>

            {selectedLanguage === 'en' && (
              <View style={styles.checkBadge}>
                <CheckmarkIcon color="#FFFFFF" size={11} />
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            accessibilityRole="radio"
            accessibilityState={{ selected: selectedLanguage === 'ar' }}
            accessibilityLabel="Arabic"
            activeOpacity={0.85}
            onPress={() => setSelectedLanguage('ar')}
            style={[
              styles.languageCard,
              selectedLanguage === 'ar' && styles.languageCardSelected,
            ]}>
            <UaeFlagCircleIcon size={40} />
            <Text style={[styles.languageLabel, styles.arabicLabel]}>
              العربية
            </Text>

            {selectedLanguage === 'ar' && (
              <View style={styles.checkBadge}>
                <CheckmarkIcon color="#FFFFFF" size={11} />
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Bottom Save Button Sheet */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 10 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Save Changes"
          activeOpacity={0.85}
          onPress={() => navigation?.goBack()}
          style={styles.saveButton}>
          <Text style={styles.saveButtonText}>Save Changes</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: CHANGE_LANGUAGE_FRAME.background,
    opacity: CHANGE_LANGUAGE_FRAME.opacity,
    transform: [{ rotate: CHANGE_LANGUAGE_FRAME.angle }],
  },
  headerContainer: {
    width: '100%',
    maxWidth: CHANGE_LANGUAGE_FRAME.width,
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
    fontWeight: '500',
    color: '#1C1E1B',
  },
  topBarSpacer: {
    width: 32,
  },
  contentArea: {
    flex: 1,
    width: '100%',
    maxWidth: CHANGE_LANGUAGE_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 26,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: 16,
  },
  languageCard: {
    flex: 1,
    height: 112,
    borderRadius: 14,
    backgroundColor: '#F3F3F2',
    borderWidth: 1,
    borderColor: 'transparent',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    position: 'relative',
  },
  languageCardSelected: {
    backgroundColor: '#EFE3DC',
    borderColor: '#7C6A62',
  },
  languageLabel: {
    fontSize: 15,
    fontWeight: '400',
    color: '#5D5F5B',
  },
  arabicLabel: {
    fontWeight: '600',
    color: '#1C1E1B',
  },
  checkBadge: {
    position: 'absolute',
    top: -8,
    right: -6,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#4A3830',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bottomFooter: {
    width: '100%',
    maxWidth: CHANGE_LANGUAGE_FRAME.width,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    paddingHorizontal: 16,
    paddingTop: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 8,
  },
  saveButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default ChangeLanguageScreen;
