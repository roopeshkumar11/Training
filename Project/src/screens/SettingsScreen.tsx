import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  BellIcon,
  CalendarIcon,
  ChevronRightIcon,
  DocumentIcon,
  FaqIcon,
  HelpCircleIcon,
  LanguageIcon,
  LogoutIcon,
  PencilIcon,
  StoriesIcon,
  TrashIcon,
  WhatsAppIcon,
} from '../components/Icons';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

// Reference Figma frame metrics provided for Settings Screen
export const SETTINGS_FRAME = {
  width: 402,
  height: 874,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

// Reference Figma frame metrics for Settings top header block
export const SETTINGS_HEADER_FRAME = {
  width: 402,
  height: 290,
  angle: '0deg',
  opacity: 1,
  borderBottomLeftRadius: 30,
  borderBottomRightRadius: 30,
  background: '#7C6A62',
} as const;

// Reference Figma frame metrics for Back button (top: 82px, left: 16px)
export const SETTINGS_BACK_BUTTON_FRAME = {
  width: 32,
  height: 32,
  angle: '0deg',
  opacity: 1,
  top: 82,
  left: 16,
  borderRadius: 12,
  paddingRight: 0.01,
  background: '#FFFFFF',
} as const;

// Reference Figma frame metrics for Push Notifications row (top: 313px, left: 16px)
export const SETTINGS_ROW_BLOCK_FRAME = {
  width: 370,
  height: 57,
  angle: '0deg',
  opacity: 1,
  top: 313,
  left: 16,
} as const;

// Reference Figma frame metrics for Settings menu list (370 x 448)
export const SETTINGS_MENU_FRAME = {
  width: 370,
  height: 448,
  rowHeight: 56,
} as const;

interface SettingsMenuItem {
  id: string;
  label: string;
  renderIcon: () => React.ReactNode;
  isWhatsApp?: boolean;
}

const SETTINGS_MENU_ITEMS: SettingsMenuItem[] = [
  {
    id: 'contact-us',
    label: 'Contact Us',
    renderIcon: () => <HelpCircleIcon color="#5D635C" size={18} />,
    isWhatsApp: true,
  },
  {
    id: 'faqs',
    label: 'FAQs',
    renderIcon: () => <FaqIcon color="#5D635C" size={18} />,
  },
  {
    id: 'saij-stories',
    label: 'SAIJ Stories',
    renderIcon: () => <StoriesIcon color="#5D635C" size={18} />,
  },
  {
    id: 'my-bookings',
    label: 'My Bookings',
    renderIcon: () => <CalendarIcon color="#5D635C" size={18} />,
  },
  {
    id: 'change-language',
    label: 'Change Language',
    renderIcon: () => <LanguageIcon color="#5D635C" size={18} />,
  },
  {
    id: 'terms-policies',
    label: 'Terms & Policies',
    renderIcon: () => <DocumentIcon color="#5D635C" size={18} />,
  },
  {
    id: 'log-out',
    label: 'Log Out',
    renderIcon: () => <LogoutIcon color="#5D635C" size={18} />,
  },
  {
    id: 'delete-account',
    label: 'Delete Account',
    renderIcon: () => <TrashIcon color="#5D635C" size={18} />,
  },
];

interface SettingsScreenProps {
  navigation?: RootTabNavigationProp<'Settings'>;
}

function SettingsScreen({ navigation }: SettingsScreenProps) {
  const insets = useSafeAreaInsets();
  const [pushEnabled, setPushEnabled] = useState(false);

  const bottomInset = Math.max(insets.bottom, 16);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 16 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Top Header Block (402 x 290) */}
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

            <Text style={styles.headerTitle}>Settings</Text>

            <View style={styles.topBarSpacer} />
          </View>

          {/* Profile Card */}
          <View style={styles.profileCard}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>SA</Text>
            </View>

            <View style={styles.profileInfo}>
              <Text style={styles.profileName} numberOfLines={1}>
                Sarah Anderson
              </Text>
              <Text style={styles.profileEmail} numberOfLines={1}>
                sarah@gmail.com
              </Text>
            </View>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Edit profile"
              activeOpacity={0.75}
              onPress={() => navigation?.navigate('EditProfile')}
              style={styles.editButton}>
              <PencilIcon color="#1C1E1B" size={16} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Push Notifications Toggle Row (370 x 57 at top: 313px, left: 16px) */}
        <View style={styles.pushRow}>
          <View style={styles.pushLeft}>
            <BellIcon color="#1C1E1B" size={18} />
            <Text style={styles.pushLabel}>Push Notifications</Text>
          </View>

          <TouchableOpacity
            accessibilityRole="switch"
            accessibilityState={{ checked: pushEnabled }}
            accessibilityLabel="Push Notifications"
            activeOpacity={0.85}
            onPress={() => setPushEnabled(prev => !prev)}
            style={[styles.toggleTrack, pushEnabled && styles.toggleTrackActive]}>
            <View
              style={[
                styles.toggleThumb,
                pushEnabled && styles.toggleThumbActive,
              ]}
            />
          </TouchableOpacity>
        </View>

        {/* Settings Menu List (370 x 448) */}
        <View style={styles.menuList}>
          {SETTINGS_MENU_ITEMS.map(item => (
            <TouchableOpacity
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={item.label}
              activeOpacity={0.7}
              onPress={() => {
                if (item.id === 'change-language') {
                  navigation?.navigate('ChangeLanguage');
                } else if (item.id === 'terms-policies') {
                  navigation?.navigate('TermsPolicies');
                }
              }}
              style={styles.menuRow}>
              <View style={styles.menuLeft}>
                {item.renderIcon()}
                <Text style={styles.menuLabel}>{item.label}</Text>
              </View>

              {item.isWhatsApp ? (
                <WhatsAppIcon color="#25D366" size={20} />
              ) : (
                <ChevronRightIcon color="#5D635C" size={12} />
              )}
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: SETTINGS_FRAME.background,
    opacity: SETTINGS_FRAME.opacity,
    transform: [{ rotate: SETTINGS_FRAME.angle }],
  },
  scrollView: {
    flex: 1,
    backgroundColor: SETTINGS_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: SETTINGS_FRAME.width,
    alignSelf: 'center',
    minHeight: SETTINGS_FRAME.height,
    backgroundColor: SETTINGS_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    height: SETTINGS_HEADER_FRAME.height,
    opacity: SETTINGS_HEADER_FRAME.opacity,
    transform: [{ rotate: SETTINGS_HEADER_FRAME.angle }],
    borderBottomLeftRadius: SETTINGS_HEADER_FRAME.borderBottomLeftRadius,
    borderBottomRightRadius: SETTINGS_HEADER_FRAME.borderBottomRightRadius,
    backgroundColor: SETTINGS_HEADER_FRAME.background,
    paddingTop: SETTINGS_BACK_BUTTON_FRAME.top,
    paddingHorizontal: SETTINGS_BACK_BUTTON_FRAME.left,
    paddingBottom: 26,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: SETTINGS_BACK_BUTTON_FRAME.width,
    height: SETTINGS_BACK_BUTTON_FRAME.height,
    opacity: SETTINGS_BACK_BUTTON_FRAME.opacity,
    transform: [{ rotate: SETTINGS_BACK_BUTTON_FRAME.angle }],
    borderRadius: SETTINGS_BACK_BUTTON_FRAME.borderRadius,
    paddingRight: SETTINGS_BACK_BUTTON_FRAME.paddingRight,
    backgroundColor: SETTINGS_BACK_BUTTON_FRAME.background,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  backButtonImage: {
    width: SETTINGS_BACK_BUTTON_FRAME.width,
    height: SETTINGS_BACK_BUTTON_FRAME.height,
  },
  headerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  topBarSpacer: {
    width: SETTINGS_BACK_BUTTON_FRAME.width,
  },
  profileCard: {
    width: '100%',
    height: 98,
    borderRadius: 18,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.24)',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#524038',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontSize: 18,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
    gap: 2,
  },
  profileName: {
    fontSize: 16,
    lineHeight: 21,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  profileEmail: {
    fontSize: 13,
    lineHeight: 18,
    color: 'rgba(255, 255, 255, 0.78)',
  },
  editButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  pushRow: {
    width: '100%',
    maxWidth: SETTINGS_ROW_BLOCK_FRAME.width,
    height: SETTINGS_ROW_BLOCK_FRAME.height,
    marginTop: SETTINGS_ROW_BLOCK_FRAME.top - SETTINGS_HEADER_FRAME.height,
    marginHorizontal: SETTINGS_ROW_BLOCK_FRAME.left,
    opacity: SETTINGS_ROW_BLOCK_FRAME.opacity,
    transform: [{ rotate: SETTINGS_ROW_BLOCK_FRAME.angle }],
    borderRadius: 12,
    backgroundColor: '#EAE8DE',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  pushLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pushLabel: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  toggleTrack: {
    width: 44,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    padding: 3,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  toggleTrackActive: {
    backgroundColor: '#2A3630',
    alignItems: 'flex-end',
  },
  toggleThumb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#2A3630',
  },
  toggleThumbActive: {
    backgroundColor: '#FFFFFF',
  },
  menuList: {
    width: '100%',
    maxWidth: SETTINGS_MENU_FRAME.width,
    minHeight: SETTINGS_MENU_FRAME.height,
    marginTop: 20,
    marginHorizontal: SETTINGS_ROW_BLOCK_FRAME.left,
  },
  menuRow: {
    height: SETTINGS_MENU_FRAME.rowHeight,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  menuLabel: {
    fontSize: 14.5,
    fontWeight: '400',
    color: '#3A3D39',
  },
});

export default SettingsScreen;
