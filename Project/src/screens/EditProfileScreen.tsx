import React, { useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CameraIcon,
  ChevronDownIcon,
  UaeFlagIcon,
} from '../components/Icons';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

// Reference Figma frame metrics provided for Edit Profile Screen
export const EDIT_PROFILE_FRAME = {
  width: 402,
  height: 874,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

interface EditProfileScreenProps {
  navigation?: RootTabNavigationProp<'EditProfile'>;
}

function EditProfileScreen({ navigation }: EditProfileScreenProps) {
  const insets = useSafeAreaInsets();
  const [firstName, setFirstName] = useState('Alliana');
  const [lastName, setLastName] = useState('Mill');
  const [email, setEmail] = useState('allianamill@gmail.com');
  const [phone, setPhone] = useState('28293 10239');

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

          <Text style={styles.headerTitle}>Edit Profile</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Avatar Section */}
        <View style={styles.avatarSection}>
          <View style={styles.avatarWrapper}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>SA</Text>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Change profile photo"
              activeOpacity={0.8}
              style={styles.cameraBadge}>
              <CameraIcon color="#FFFFFF" size={18} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Fields */}
        <View style={styles.formContainer}>
          <View style={styles.nameRow}>
            <View style={styles.nameCol}>
              <Text style={styles.fieldLabel}>First Name</Text>
              <TextInput
                value={firstName}
                onChangeText={setFirstName}
                placeholder="First Name"
                placeholderTextColor="#9A9D99"
                style={styles.inputBox}
              />
            </View>

            <View style={styles.nameCol}>
              <Text style={styles.fieldLabel}>Last Name</Text>
              <TextInput
                value={lastName}
                onChangeText={setLastName}
                placeholder="Last Name"
                placeholderTextColor="#9A9D99"
                style={styles.inputBox}
              />
            </View>
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Email</Text>
            <TextInput
              value={email}
              onChangeText={setEmail}
              placeholder="Email"
              placeholderTextColor="#9A9D99"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.inputBox}
            />
          </View>

          <View style={styles.fieldGroup}>
            <Text style={styles.fieldLabel}>Phone</Text>
            <View style={styles.phoneInputRow}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Select country code"
                activeOpacity={0.75}
                style={styles.countryPicker}>
                <UaeFlagIcon size={20} />
                <Text style={styles.countryCode}>+971</Text>
                <ChevronDownIcon color="#5D635C" size={10} />
              </TouchableOpacity>

              <View style={styles.phoneDivider} />

              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Phone number"
                placeholderTextColor="#9A9D99"
                keyboardType="phone-pad"
                style={styles.phoneTextInput}
              />
            </View>
          </View>
        </View>
      </ScrollView>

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
    backgroundColor: EDIT_PROFILE_FRAME.background,
    opacity: EDIT_PROFILE_FRAME.opacity,
    transform: [{ rotate: EDIT_PROFILE_FRAME.angle }],
  },
  headerContainer: {
    width: '100%',
    maxWidth: EDIT_PROFILE_FRAME.width,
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
  scrollView: {
    flex: 1,
    backgroundColor: EDIT_PROFILE_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: EDIT_PROFILE_FRAME.width,
    alignSelf: 'center',
    paddingBottom: 24,
  },
  avatarSection: {
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 30,
  },
  avatarWrapper: {
    width: 168,
    height: 168,
    position: 'relative',
  },
  avatarCircle: {
    width: 168,
    height: 168,
    borderRadius: 84,
    backgroundColor: '#E3E0D3',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarInitials: {
    fontSize: 44,
    fontWeight: '400',
    color: '#1C1E1B',
    letterSpacing: 1,
  },
  cameraBadge: {
    position: 'absolute',
    right: 8,
    bottom: 6,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#524038',
    borderWidth: 2,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formContainer: {
    paddingHorizontal: 16,
  },
  nameRow: {
    flexDirection: 'row',
    gap: 16,
  },
  nameCol: {
    flex: 1,
  },
  fieldGroup: {
    marginTop: 20,
  },
  fieldLabel: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#3A3D39',
    marginBottom: 8,
  },
  inputBox: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F3F3F2',
    paddingHorizontal: 16,
    fontSize: 14,
    color: '#6E716D',
  },
  phoneInputRow: {
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F3F3F2',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  countryPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  countryCode: {
    fontSize: 14,
    color: '#6E716D',
  },
  phoneDivider: {
    width: 1,
    height: 20,
    backgroundColor: '#D8D8D6',
    marginHorizontal: 12,
  },
  phoneTextInput: {
    flex: 1,
    fontSize: 14,
    color: '#6E716D',
    paddingVertical: 0,
  },
  bottomFooter: {
    width: '100%',
    maxWidth: EDIT_PROFILE_FRAME.width,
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

export default EditProfileScreen;
