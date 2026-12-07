import React, { useMemo } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export const CALENDAR_WEEKDAYS = [
  'MON',
  'TUE',
  'WED',
  'THU',
  'FRI',
  'SAT',
  'SUN',
];
export const CALENDAR_MONTH_NAMES = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];
export const CALENDAR_DAY_NAMES = [
  'Sun',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
];

const SLOT_COUNTS_BY_DAY: Record<number, string> = {
  8: '2 Slots',
  10: '2 Slots',
  12: '4 Slots',
  28: '3 Slots',
};

interface CalendarCell {
  key: string;
  day: number | null;
  disabled: boolean;
  slotsLabel?: string;
}

function buildCalendarCells(
  year: number,
  monthIndex: number,
  showSlotLabels: boolean,
): CalendarCell[] {
  const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();
  const firstWeekdaySun0 = new Date(year, monthIndex, 1).getDay();
  const leadingEmpty = (firstWeekdaySun0 + 6) % 7;

  const cells: CalendarCell[] = [];
  for (let i = 0; i < leadingEmpty; i++) {
    cells.push({ key: `empty-start-${i}`, day: null, disabled: true });
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const isInitialFeb2026 = year === 2026 && monthIndex === 1;
    const disabled = isInitialFeb2026 && day <= 7;
    cells.push({
      key: `day-${year}-${monthIndex}-${day}`,
      day,
      disabled,
      slotsLabel: showSlotLabels ? SLOT_COUNTS_BY_DAY[day] : undefined,
    });
  }

  const trailingEmpty = (7 - (cells.length % 7)) % 7;
  for (let i = 0; i < trailingEmpty; i++) {
    cells.push({ key: `empty-end-${i}`, day: null, disabled: true });
  }

  return cells;
}

export function formatCalendarDisplayDate(
  year: number,
  monthIndex: number,
  day: number,
): string {
  const dateObj = new Date(year, monthIndex, day);
  const weekday = CALENDAR_DAY_NAMES[dateObj.getDay()];
  const month = CALENDAR_MONTH_NAMES[monthIndex];
  return `${weekday}, ${month} ${day}, ${year}`;
}

export function formatTwoDigits(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

interface CalendarDatePickerProps {
  year: number;
  month: number;
  selectedDay: number;
  onShiftMonth: (delta: number) => void;
  onSelectDay: (day: number) => void;
  showSlotLabels?: boolean;
  showSelectedPill?: boolean;
}

/** Shared monthly calendar card for experience and dining date selection. */
function CalendarDatePicker({
  year,
  month,
  selectedDay,
  onShiftMonth,
  onSelectDay,
  showSlotLabels = false,
  showSelectedPill = false,
}: CalendarDatePickerProps) {
  const calendarCells = useMemo(
    () => buildCalendarCells(year, month, showSlotLabels),
    [year, month, showSlotLabels],
  );

  const calendarRows = useMemo(() => {
    const rows: CalendarCell[][] = [];
    for (let i = 0; i < calendarCells.length; i += 7) {
      rows.push(calendarCells.slice(i, i + 7));
    }
    return rows;
  }, [calendarCells]);

  const selectedDateLabel = useMemo(
    () => `Selected: ${formatCalendarDisplayDate(year, month, selectedDay)}`,
    [year, month, selectedDay],
  );

  return (
    <View style={styles.calendarCard}>
      <View style={styles.monthBar}>
        <View style={styles.monthArrowsGroup}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Previous year"
            activeOpacity={0.7}
            onPress={() => onShiftMonth(-12)}
            style={styles.arrowButton}>
            <Text style={styles.arrowGlyph}>«</Text>
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Previous month"
            activeOpacity={0.7}
            onPress={() => onShiftMonth(-1)}
            style={styles.arrowButton}>
            <Text style={styles.arrowGlyph}>‹</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.monthTitle}>
          {`${CALENDAR_MONTH_NAMES[month]} ${year}`}
        </Text>

        <View style={styles.monthArrowsGroup}>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Next month"
            activeOpacity={0.7}
            onPress={() => onShiftMonth(1)}
            style={styles.arrowButton}>
            <Text style={styles.arrowGlyph}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Next year"
            activeOpacity={0.7}
            onPress={() => onShiftMonth(12)}
            style={styles.arrowButton}>
            <Text style={styles.arrowGlyph}>»</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.weekdayRow}>
        {CALENDAR_WEEKDAYS.map(dayName => (
          <View key={dayName} style={styles.weekdayCell}>
            <Text style={styles.weekdayText}>{dayName}</Text>
          </View>
        ))}
      </View>

      <View style={styles.calendarGrid}>
        {calendarRows.map((row, rowIdx) => (
          <View key={`row-${rowIdx}`} style={styles.calendarRow}>
            {row.map(cell => {
              const isSelected = cell.day !== null && cell.day === selectedDay;
              const hasSlots = Boolean(cell.slotsLabel);
              return (
                <TouchableOpacity
                  key={cell.key}
                  disabled={cell.day === null || cell.disabled}
                  activeOpacity={0.75}
                  onPress={() => {
                    if (cell.day !== null) {
                      onSelectDay(cell.day);
                    }
                  }}
                  style={[
                    styles.dayCell,
                    hasSlots && !isSelected && styles.dayCellWithSlots,
                    isSelected && styles.dayCellSelected,
                  ]}>
                  {cell.day !== null && (
                    <>
                      <Text
                        style={[
                          styles.dayNumber,
                          cell.disabled && styles.dayNumberDisabled,
                          isSelected && styles.dayNumberSelected,
                        ]}>
                        {cell.day}
                      </Text>
                      {cell.slotsLabel && (
                        <Text
                          style={[
                            styles.slotsLabel,
                            isSelected && styles.slotsLabelSelected,
                          ]}
                          numberOfLines={1}>
                          {cell.slotsLabel}
                        </Text>
                      )}
                    </>
                  )}
                </TouchableOpacity>
              );
            })}
          </View>
        ))}
      </View>

      {showSelectedPill && (
        <View style={styles.selectedPill}>
          <Text style={styles.selectedPillText}>{selectedDateLabel}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  calendarCard: {
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EFEFED',
    padding: 16,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
    elevation: 3,
  },
  monthBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 4,
  },
  monthArrowsGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  arrowButton: {
    paddingHorizontal: 6,
    paddingVertical: 4,
  },
  arrowGlyph: {
    fontSize: 18,
    lineHeight: 20,
    color: '#8E918D',
    fontWeight: '400',
  },
  monthTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  weekdayRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekdayCell: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 4,
  },
  weekdayText: {
    fontSize: 10.5,
    fontWeight: '500',
    color: '#8E918D',
    letterSpacing: 0.4,
  },
  calendarGrid: {
    borderTopWidth: StyleSheet.hairlineWidth,
    borderLeftWidth: StyleSheet.hairlineWidth,
    borderColor: '#EFEFED',
  },
  calendarRow: {
    flexDirection: 'row',
  },
  dayCell: {
    flex: 1,
    height: 46,
    borderRightWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderColor: '#EFEFED',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    gap: 2,
  },
  dayCellWithSlots: {
    backgroundColor: '#F5F5F3',
  },
  dayCellSelected: {
    backgroundColor: '#4A3830',
  },
  dayNumber: {
    fontSize: 13,
    lineHeight: 16,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  dayNumberDisabled: {
    color: '#C6C8C4',
    fontWeight: '400',
  },
  dayNumberSelected: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  slotsLabel: {
    fontSize: 8.5,
    lineHeight: 10,
    color: '#6E716D',
  },
  slotsLabelSelected: {
    color: 'rgba(255, 255, 255, 0.85)',
  },
  selectedPill: {
    marginTop: 14,
    borderRadius: 10,
    backgroundColor: '#EAE8DC',
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  selectedPillText: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '500',
    color: '#3A3D39',
  },
});

export default CalendarDatePicker;
