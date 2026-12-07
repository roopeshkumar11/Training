import React, { useMemo, useState } from 'react';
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
import CalendarDatePicker, {
  formatCalendarDisplayDate,
  formatTwoDigits,
} from '../components/CalendarDatePicker';
import TimeSlotPickerModal from '../components/TimeSlotPickerModal';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const SELECT_DATE_TIME_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface SelectDateTimeScreenProps {
  navigation?: RootTabNavigationProp<'SelectDateTime'>;
  route?: {
    params?: {
      experienceId?: string;
    };
  };
}

function SelectDateTimeScreen({
  navigation,
  route,
}: SelectDateTimeScreenProps) {
  const insets = useSafeAreaInsets();
  const experienceId = route?.params?.experienceId;

  const [displayYear, setDisplayYear] = useState(2026);
  const [displayMonth, setDisplayMonth] = useState(1); // Feb 2026
  const [selectedDay, setSelectedDay] = useState(20);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [draftTime, setDraftTime] = useState<string>('2:00 PM');
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [guests, setGuests] = useState(1);

  const bottomInset = Math.max(insets.bottom, 16);

  const formattedDisplayDate = useMemo(
    () => formatCalendarDisplayDate(displayYear, displayMonth, selectedDay),
    [displayYear, displayMonth, selectedDay],
  );

  const formattedSlashDate = `${formatTwoDigits(selectedDay)}/${formatTwoDigits(
    displayMonth + 1,
  )}/${displayYear}`;

  const shiftMonth = (delta: number) => {
    const nextDate = new Date(displayYear, displayMonth + delta, 1);
    const nextYear = nextDate.getFullYear();
    const nextMonth = nextDate.getMonth();
    const maxDays = new Date(nextYear, nextMonth + 1, 0).getDate();
    setDisplayYear(nextYear);
    setDisplayMonth(nextMonth);
    setSelectedDay(prev => Math.min(prev, maxDays));
  };

  const handleOpenTimeModal = () => {
    setDraftTime(selectedTime ?? '2:00 PM');
    setShowTimeModal(true);
  };

  const handleConfirmTime = () => {
    setSelectedTime(draftTime);
    setShowTimeModal(false);
  };

  const handleContinue = () => {
    if (!selectedTime) {
      handleOpenTimeModal();
      return;
    }
    navigation?.navigate('BookingSummary', {
      experienceId,
      dateText: formattedSlashDate,
      displayDate: formattedDisplayDate,
      timeText: selectedTime,
      guests,
    });
  };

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

          <Text style={styles.headerTitle}>Select Date & Time</Text>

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
        <Text style={styles.sectionTitle}>Choose Date</Text>

        <CalendarDatePicker
          year={displayYear}
          month={displayMonth}
          selectedDay={selectedDay}
          onShiftMonth={shiftMonth}
          onSelectDay={setSelectedDay}
          showSlotLabels
          showSelectedPill
        />

        {/* Choose Time Selector */}
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={selectedTime ?? 'Choose Time'}
          activeOpacity={0.8}
          onPress={handleOpenTimeModal}
          style={styles.selectorCard}>
          <Text
            style={[
              styles.selectorText,
              selectedTime ? styles.selectorTextSelected : null,
            ]}>
            {selectedTime ?? 'Choose Time'}
          </Text>
        </TouchableOpacity>

        {/* No. of Guests Stepper */}
        <View style={styles.guestsCard}>
          <Text style={styles.guestsLabel}>No. of Guests</Text>

          <View style={styles.stepper}>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Decrease guests"
              activeOpacity={0.75}
              onPress={() => setGuests(prev => Math.max(1, prev - 1))}
              style={styles.stepperButton}>
              <Text style={styles.stepperSymbol}>−</Text>
            </TouchableOpacity>

            <Text style={styles.guestsCount}>{formatTwoDigits(guests)}</Text>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Increase guests"
              activeOpacity={0.75}
              onPress={() => setGuests(prev => Math.min(12, prev + 1))}
              style={styles.stepperButton}>
              <Text style={styles.stepperSymbol}>+</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Sticky Bottom Continue Button */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Continue"
          activeOpacity={0.85}
          onPress={handleContinue}
          style={styles.continueButton}>
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>

      <TimeSlotPickerModal
        visible={showTimeModal}
        selectedSlot={draftTime}
        onSelectSlot={setDraftTime}
        onConfirm={handleConfirmTime}
        onClose={() => setShowTimeModal(false)}
        bottomInset={bottomInset}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: SELECT_DATE_TIME_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: SELECT_DATE_TIME_FRAME.width,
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
    backgroundColor: SELECT_DATE_TIME_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: SELECT_DATE_TIME_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 14,
  },
  selectorCard: {
    marginTop: 16,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F7F7F5',
    borderWidth: 1,
    borderColor: '#EDEDEA',
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  selectorText: {
    fontSize: 13.5,
    color: '#5D5F5B',
  },
  selectorTextSelected: {
    color: '#1C1E1B',
    fontWeight: '500',
  },
  guestsCard: {
    marginTop: 14,
    height: 54,
    borderRadius: 12,
    backgroundColor: '#F7F7F5',
    borderWidth: 1,
    borderColor: '#EDEDEA',
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  guestsLabel: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#1C1E1B',
  },
  stepper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  stepperButton: {
    width: 32,
    height: 32,
    borderRadius: 8,
    backgroundColor: '#E5E4D8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperSymbol: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  guestsCount: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: SELECT_DATE_TIME_FRAME.width,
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
  continueButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  continueButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default SelectDateTimeScreen;
