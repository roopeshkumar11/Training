import React from 'react';
import {
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export const DEFAULT_TIME_SLOTS = [
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM',
  '9:00 PM',
];

interface TimeSlotPickerModalProps {
  visible: boolean;
  selectedSlot: string;
  onSelectSlot: (slot: string) => void;
  onConfirm: () => void;
  onClose: () => void;
  bottomInset: number;
  slots?: string[];
  maxWidth?: number;
}

/** Shared bottom-sheet modal for picking a booking time slot. */
function TimeSlotPickerModal({
  visible,
  selectedSlot,
  onSelectSlot,
  onConfirm,
  onClose,
  bottomInset,
  slots = DEFAULT_TIME_SLOTS,
  maxWidth = 402,
}: TimeSlotPickerModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}>
      <Pressable style={styles.modalBackdrop} onPress={onClose}>
        <Pressable
          style={[styles.timeSheet, { maxWidth }]}
          onPress={() => {}}>
          <View style={styles.timeSheetHeader}>
            <Text style={styles.timeSheetTitle}>Select Time</Text>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Close time picker"
              activeOpacity={0.75}
              onPress={onClose}
              style={styles.closeCircleButton}>
              <Text style={styles.closeGlyph}>×</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.slotsGrid}>
            {slots.map(slot => {
              const isSelected = selectedSlot === slot;
              return (
                <TouchableOpacity
                  key={slot}
                  accessibilityRole="button"
                  accessibilityState={{ selected: isSelected }}
                  accessibilityLabel={slot}
                  activeOpacity={0.8}
                  onPress={() => onSelectSlot(slot)}
                  style={[
                    styles.slotPill,
                    isSelected && styles.slotPillSelected,
                  ]}>
                  <Text
                    style={[
                      styles.slotPillText,
                      isSelected && styles.slotPillTextSelected,
                    ]}>
                    {slot}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <View
            style={[styles.sheetFooter, { paddingBottom: bottomInset + 6 }]}>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Select"
              activeOpacity={0.85}
              onPress={onConfirm}
              style={styles.selectButton}>
              <Text style={styles.selectButtonText}>Select</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    justifyContent: 'flex-end',
  },
  timeSheet: {
    width: '100%',
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: 20,
  },
  timeSheetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    marginBottom: 18,
  },
  timeSheetTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  closeCircleButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#F1F1EF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeGlyph: {
    fontSize: 18,
    lineHeight: 20,
    color: '#3A3D39',
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 20,
    gap: 12,
    marginBottom: 22,
  },
  slotPill: {
    width: '30.5%',
    height: 44,
    borderRadius: 12,
    backgroundColor: '#F1F1F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  slotPillSelected: {
    backgroundColor: '#4A3830',
  },
  slotPillText: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#3A3D39',
  },
  slotPillTextSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  sheetFooter: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingTop: 14,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 8,
  },
  selectButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default TimeSlotPickerModal;
