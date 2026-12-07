import React, { useMemo, useState } from 'react';
import {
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
  CheckmarkIcon,
  ClockIcon,
  GuestsIcon,
  LocationPinIcon,
} from '../components/Icons';
import { getExperienceById } from '../data/experiences';
import { RootTabNavigationProp } from '../navigation/types';

export const BOOKING_CONFIRMED_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface BookingConfirmedScreenProps {
  navigation?: RootTabNavigationProp<'BookingConfirmed'>;
  route?: {
    params?: {
      experienceId?: string;
      displayDate?: string;
      timeText?: string;
      guests?: number;
      bookingRef?: string;
    };
  };
}

function BookingConfirmedScreen({
  navigation,
  route,
}: BookingConfirmedScreenProps) {
  const insets = useSafeAreaInsets();
  const [addedToCalendar, setAddedToCalendar] = useState(false);

  const params = route?.params;
  const experience = getExperienceById(params?.experienceId);
  const displayDate = params?.displayDate ?? 'Fri, Feb 20, 2026';
  const timeText = params?.timeText ?? '02:00 PM';
  const guests = params?.guests ?? 1;

  const bookingRef = useMemo(
    () => params?.bookingRef ?? 'BK52818055',
    [params?.bookingRef],
  );

  const topInset = Math.max(insets.top, 28);
  const bottomInset = Math.max(insets.bottom, 16);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: topInset + 24, paddingBottom: bottomInset + 24 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Top Concentric Success Badge */}
        <View style={styles.heroBlock}>
          <View style={styles.outerRing}>
            <View style={styles.middleRing}>
              <View style={styles.innerCircle}>
                <CheckmarkIcon color="#FFFFFF" size={20} />
              </View>
            </View>
          </View>

          <Text style={styles.title}>Booking Confirmed!</Text>
          <Text style={styles.subtitle}>
            Your experience has been successfully booked
          </Text>

          <View style={styles.referenceBox}>
            <Text style={styles.referenceCode}>{bookingRef}</Text>
            <Text style={styles.referenceLabel}>Booking Reference</Text>
          </View>
        </View>

        {/* Booking Summary Card */}
        <Text style={styles.sectionHeading}>Booking Summary</Text>
        <View style={styles.summaryCard}>
          <View style={styles.infoRow}>
            <CalendarIcon color="#5D635C" size={15} />
            <Text style={styles.infoText}>{displayDate}</Text>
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

          <View style={styles.divider} />

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Total Price</Text>
            <Text style={styles.priceValue}>{experience.price}</Text>
          </View>
        </View>

        {/* Booking User Details Card */}
        <Text style={[styles.sectionHeading, styles.userDetailsHeading]}>
          Booking User Details
        </Text>
        <View style={styles.userDetailsCard}>
          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Name</Text>
            <Text style={styles.detailValue}>Alliana Mill</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Email</Text>
            <Text style={styles.detailValue}>alliana@gmail.com</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.detailLabel}>Phone</Text>
            <Text style={styles.detailValue}>+971 28392 92938</Text>
          </View>
        </View>

        {/* Bottom Actions */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Back to Experiences"
          activeOpacity={0.85}
          onPress={() => navigation?.navigate('Experiences')}
          style={styles.primaryButton}>
          <Text style={styles.primaryButtonText}>Back to Experiences</Text>
        </TouchableOpacity>

        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={
            addedToCalendar ? 'Added to Calendar' : 'Add to Calendar'
          }
          activeOpacity={0.75}
          onPress={() => setAddedToCalendar(prev => !prev)}
          style={styles.calendarAction}>
          <Text style={styles.calendarActionText}>
            {addedToCalendar ? '✓ Added to Calendar' : '+ Add to Calendar'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: BOOKING_CONFIRMED_FRAME.background,
  },
  scrollView: {
    flex: 1,
    backgroundColor: BOOKING_CONFIRMED_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: BOOKING_CONFIRMED_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  heroBlock: {
    alignItems: 'center',
    marginBottom: 24,
  },
  outerRing: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#E6E8E5',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  middleRing: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#9DB2A6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  innerCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#1C1E1B',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '400',
    color: '#8E918D',
    textAlign: 'center',
  },
  referenceBox: {
    marginTop: 18,
    borderRadius: 12,
    backgroundColor: '#EAE8DC',
    paddingHorizontal: 42,
    paddingVertical: 14,
    alignItems: 'center',
    gap: 3,
  },
  referenceCode: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  referenceLabel: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '400',
    color: '#6E716D',
  },
  sectionHeading: {
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 12,
  },
  userDetailsHeading: {
    marginTop: 22,
  },
  summaryCard: {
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
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  infoText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: '#1C1E1B',
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E8E8E5',
    marginVertical: 2,
  },
  priceRow: {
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
    fontSize: 14,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  userDetailsCard: {
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    padding: 16,
    gap: 12,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  detailLabel: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#7A7D79',
  },
  detailValue: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  primaryButton: {
    marginTop: 24,
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  calendarAction: {
    marginTop: 16,
    alignSelf: 'center',
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  calendarActionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#1C1E1B',
  },
});

export default BookingConfirmedScreen;
