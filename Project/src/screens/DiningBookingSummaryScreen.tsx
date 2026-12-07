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
  CalendarIcon,
  ClockIcon,
  GuestsIcon,
  UtensilsIcon,
} from '../components/Icons';
import { getDiningVenueById } from '../data/dining';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const DINING_SUMMARY_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface DiningBookingSummaryScreenProps {
  navigation?: RootTabNavigationProp<'DiningBookingSummary'>;
  route?: {
    params?: {
      venueId?: string;
      servicePeriod?: 'Lunch' | 'Dinner';
      displayDate?: string;
      timeText?: string;
      guests?: number;
    };
  };
}

function DiningBookingSummaryScreen({
  navigation,
  route,
}: DiningBookingSummaryScreenProps) {
  const insets = useSafeAreaInsets();
  const [specialRequests, setSpecialRequests] = useState('');

  const params = route?.params;
  const venue = getDiningVenueById(params?.venueId);
  const servicePeriod = params?.servicePeriod ?? 'Dinner';
  const displayDate = params?.displayDate ?? 'Sun, Feb 8, 2026';
  const timeText = params?.timeText ?? '6:30 PM';
  const guests = params?.guests ?? 2;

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
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Reservation Details</Text>

        {/* Reservation Details Card */}
        <View style={styles.detailsCard}>
          <View style={styles.venueHeaderRow}>
            <Image
              source={venue.image}
              style={styles.venueThumb}
              resizeMode="cover"
            />
            <Text style={styles.venueTitle} numberOfLines={1}>
              {venue.title}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <CalendarIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>{displayDate}</Text>
          </View>

          <View style={styles.infoRow}>
            <ClockIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>{timeText}</Text>
          </View>

          <View style={styles.infoRow}>
            <GuestsIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>
              {`${guests} ${guests === 1 ? 'Guest' : 'Guests'}`}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <UtensilsIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>{servicePeriod}</Text>
          </View>
        </View>

        {/* Special Requests / Allergens */}
        <Text style={[styles.sectionTitle, styles.requestsHeading]}>
          Special Requests/Allergens{' '}
          <Text style={styles.optionalTag}>(optional)</Text>
        </Text>

        <TextInput
          value={specialRequests}
          onChangeText={setSpecialRequests}
          multiline
          placeholder="E.g. allergies, dietary requirements, celebrations, seating preferences..."
          placeholderTextColor="#8E918D"
          textAlignVertical="top"
          accessibilityLabel="Special Requests or Allergens"
          style={styles.requestsInput}
        />
      </ScrollView>

      {/* Sticky Bottom Book Reservation CTA */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Book Reservation"
          activeOpacity={0.85}
          onPress={() =>
            navigation?.navigate('ReservationConfirmed', {
              venueId: venue.id,
              servicePeriod,
              displayDate,
              timeText,
              guests,
              referenceCode: 'RSV-D4W0V6',
            })
          }
          style={styles.bookButton}>
          <Text style={styles.bookButtonText}>Book Reservation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: DINING_SUMMARY_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: DINING_SUMMARY_FRAME.width,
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
    backgroundColor: DINING_SUMMARY_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: DINING_SUMMARY_FRAME.width,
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
  requestsHeading: {
    marginTop: 22,
  },
  optionalTag: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#6E716D',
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
  venueHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 4,
  },
  venueThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#E5E2D8',
  },
  venueTitle: {
    flex: 1,
    fontSize: 15.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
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
  requestsInput: {
    minHeight: 112,
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    borderWidth: 1,
    borderColor: '#EAEAE7',
    padding: 14,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#1C1E1B',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: DINING_SUMMARY_FRAME.width,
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
  bookButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default DiningBookingSummaryScreen;
