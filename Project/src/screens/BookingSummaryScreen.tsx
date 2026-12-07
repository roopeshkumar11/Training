import React from 'react';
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
  CalendarIcon,
  ClockIcon,
  GuestsIcon,
  LocationPinIcon,
} from '../components/Icons';
import { getExperienceById } from '../data/experiences';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const BOOKING_SUMMARY_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface BookingSummaryScreenProps {
  navigation?: RootTabNavigationProp<'BookingSummary'>;
  route?: {
    params?: {
      experienceId?: string;
      dateText?: string;
      displayDate?: string;
      timeText?: string;
      guests?: number;
    };
  };
}

function BookingSummaryScreen({
  navigation,
  route,
}: BookingSummaryScreenProps) {
  const insets = useSafeAreaInsets();

  const params = route?.params;
  const experience = getExperienceById(params?.experienceId);
  const dateText = params?.dateText ?? '20/02/2026';
  const displayDate = params?.displayDate ?? 'Fri, Feb 20, 2026';
  const timeText = params?.timeText ?? '02:00 PM';
  const guests = params?.guests ?? 1;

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

          <Text style={styles.headerTitle}>Booking Summary</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 96 },
        ]}
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Experience Details</Text>

        {/* Experience Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.experienceHeaderRow}>
            <Image
              source={experience.image}
              style={styles.experienceThumb}
              resizeMode="cover"
            />

            <View style={styles.experienceTitleBlock}>
              <Text style={styles.experienceTitle} numberOfLines={1}>
                {experience.detailTitle}
              </Text>
              <Text style={styles.experienceCategory} numberOfLines={1}>
                {`${experience.category} Experience`}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <CalendarIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>{dateText}</Text>
          </View>

          <View style={styles.infoRow}>
            <ClockIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>
              {`${timeText}  |  ${experience.duration}`}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <LocationPinIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>{experience.location}</Text>
          </View>

          <View style={styles.infoRow}>
            <GuestsIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>
              {`${guests} ${guests === 1 ? 'Guest' : 'Guests'}`}
            </Text>
          </View>
        </View>

        <Text style={[styles.sectionTitle, styles.priceHeading]}>
          Price Summary
        </Text>

        {/* Price Summary Card */}
        <View style={styles.priceCard}>
          <Text style={styles.priceLabel}>Total Price</Text>
          <Text style={styles.priceValue}>{experience.price}</Text>
        </View>
      </ScrollView>

      {/* Sticky Bottom Make Payment CTA */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Make Payment"
          activeOpacity={0.85}
          onPress={() =>
            navigation?.navigate('BookingConfirmed', {
              experienceId: experience.id,
              displayDate,
              timeText,
              guests,
              bookingRef: 'BK52818055',
            })
          }
          style={styles.payButton}>
          <Text style={styles.payButtonText}>Make Payment</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BOOKING_SUMMARY_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: BOOKING_SUMMARY_FRAME.width,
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
  scrollView: {
    flex: 1,
    backgroundColor: BOOKING_SUMMARY_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: BOOKING_SUMMARY_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 22,
  },
  sectionTitle: {
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 12,
  },
  priceHeading: {
    marginTop: 22,
  },
  detailsCard: {
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEFED',
    padding: 16,
    gap: 11,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
  },
  experienceHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  experienceThumb: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: '#E5E2D8',
  },
  experienceTitleBlock: {
    flex: 1,
    gap: 2,
  },
  experienceTitle: {
    fontSize: 15.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  experienceCategory: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '400',
    color: '#8E918D',
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: '#3A3D39',
  },
  priceCard: {
    borderRadius: 12,
    backgroundColor: '#F7F7F5',
    paddingHorizontal: 16,
    paddingVertical: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceLabel: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#6E716D',
  },
  priceValue: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: BOOKING_SUMMARY_FRAME.width,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 16,
    paddingTop: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },
  payButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  payButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default BookingSummaryScreen;
