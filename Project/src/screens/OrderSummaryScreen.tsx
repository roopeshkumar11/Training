import React, { useState } from 'react';
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { formatTwoDigits } from '../components/CalendarDatePicker';
import { CheckmarkIcon } from '../components/Icons';
import { useInRoomCart } from '../context/InRoomCartContext';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const ORDER_SUMMARY_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface OrderSummaryScreenProps {
  navigation?: RootTabNavigationProp<'OrderSummary'>;
}

function OrderSummaryScreen({ navigation }: OrderSummaryScreenProps) {
  const insets = useSafeAreaInsets();
  const { items, subtotal, incrementDish, decrementDish, clearCart } =
    useInRoomCart();

  const [lodgeNumber, setLodgeNumber] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  const bottomInset = Math.max(insets.bottom, 16);
  const cartEntries = Object.values(items);
  const serviceCharge = Math.round(subtotal * 0.1);
  const total = subtotal + serviceCharge;

  const handleFinishOrder = () => {
    setOrderPlaced(false);
    clearCart();
    navigation?.navigate('Dining');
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

          <Text style={styles.headerTitle}>Order Summary</Text>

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
        <Text style={styles.sectionTitle}>Your Order</Text>

        {cartEntries.length > 0 ? (
          <View style={styles.orderList}>
            {cartEntries.map(({ dish, quantity, unitPrice }) => (
              <View key={dish.id} style={styles.orderRowCard}>
                <Image
                  source={dish.image}
                  style={styles.orderThumb}
                  resizeMode="cover"
                />

                <View style={styles.orderInfo}>
                  <Text style={styles.orderDishTitle} numberOfLines={1}>
                    {dish.title}
                  </Text>
                  <Text style={styles.orderDishPrice}>{`AED${unitPrice}`}</Text>
                </View>

                <View style={styles.stepper}>
                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={`Decrease ${dish.title}`}
                    activeOpacity={0.75}
                    onPress={() => decrementDish(dish.id)}
                    hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
                    <Text style={styles.stepperGlyph}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.stepperCount}>
                    {formatTwoDigits(quantity)}
                  </Text>

                  <TouchableOpacity
                    accessibilityRole="button"
                    accessibilityLabel={`Increase ${dish.title}`}
                    activeOpacity={0.75}
                    onPress={() => incrementDish(dish.id, unitPrice)}
                    hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
                    <Text style={styles.stepperGlyph}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyCartCard}>
            <Text style={styles.emptyCartText}>Your order cart is empty.</Text>
          </View>
        )}

        {/* Price Summary */}
        <Text style={[styles.sectionTitle, styles.blockHeading]}>
          Price Summary
        </Text>
        <View style={styles.priceCard}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Subtotal</Text>
            <Text style={styles.priceValue}>{`AED ${subtotal}`}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Service Charge (10%)</Text>
            <Text style={styles.priceValue}>{`AED ${serviceCharge}`}</Text>
          </View>

          <View style={styles.priceRow}>
            <Text style={styles.totalLabel}>TOTAL</Text>
            <Text style={styles.totalValue}>{`AED ${total}`}</Text>
          </View>
        </View>

        {/* Lodge Number */}
        <Text style={[styles.sectionTitle, styles.blockHeading]}>
          Lodge Number
        </Text>
        <TextInput
          value={lodgeNumber}
          onChangeText={setLodgeNumber}
          placeholder="Enter Lodge No."
          placeholderTextColor="#7A7D79"
          accessibilityLabel="Enter Lodge Number"
          style={styles.lodgeInput}
        />

        {/* Special Requests / Allergens */}
        <Text style={[styles.sectionTitle, styles.blockHeading]}>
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

        {/* Room Folio Banner */}
        <View style={styles.folioBanner}>
          <Text style={styles.folioBannerText}>
            Charges will be added to your room folio at checkout
          </Text>
        </View>
      </ScrollView>

      {/* Sticky Bottom Place Order CTA */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Place Order"
          activeOpacity={0.85}
          disabled={cartEntries.length === 0}
          onPress={() => setOrderPlaced(true)}
          style={[
            styles.placeOrderButton,
            cartEntries.length === 0 && styles.placeOrderButtonDisabled,
          ]}>
          <Text style={styles.placeOrderText}>Place Order</Text>
        </TouchableOpacity>
      </View>

      {/* Order Confirmation Modal */}
      <Modal
        visible={orderPlaced}
        transparent
        animationType="fade"
        onRequestClose={handleFinishOrder}>
        <Pressable style={styles.modalBackdrop} onPress={handleFinishOrder}>
          <Pressable style={styles.modalCard} onPress={() => {}}>
            <View style={styles.successBadge}>
              <CheckmarkIcon color="#FFFFFF" size={18} />
            </View>
            <Text style={styles.modalTitle}>Order Placed!</Text>
            <Text style={styles.modalBody}>
              {`Your in-room dining order (AED ${total}) is being prepared${
                lodgeNumber.trim() ? ` for Lodge ${lodgeNumber.trim()}` : ''
              }.`}
            </Text>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Back to Dining"
              activeOpacity={0.85}
              onPress={handleFinishOrder}
              style={styles.modalDoneButton}>
              <Text style={styles.modalDoneText}>Back to Dining</Text>
            </TouchableOpacity>
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: ORDER_SUMMARY_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: ORDER_SUMMARY_FRAME.width,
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
    backgroundColor: ORDER_SUMMARY_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: ORDER_SUMMARY_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
  },
  sectionTitle: {
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 12,
  },
  blockHeading: {
    marginTop: 20,
  },
  optionalTag: {
    fontSize: 13.5,
    fontWeight: '400',
    color: '#6E716D',
  },
  orderList: {
    gap: 10,
  },
  orderRowCard: {
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  orderThumb: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#E5E2D8',
  },
  orderInfo: {
    flex: 1,
    gap: 2,
  },
  orderDishTitle: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  orderDishPrice: {
    fontSize: 12.5,
    lineHeight: 17,
    color: '#8E918D',
  },
  stepper: {
    height: 32,
    borderRadius: 8,
    backgroundColor: '#EAE8DC',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 10,
  },
  stepperGlyph: {
    fontSize: 15,
    lineHeight: 18,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  stepperCount: {
    minWidth: 18,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  emptyCartCard: {
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    padding: 20,
    alignItems: 'center',
  },
  emptyCartText: {
    fontSize: 13.5,
    color: '#6E716D',
  },
  priceCard: {
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    padding: 16,
    gap: 10,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  priceLabel: {
    fontSize: 13.5,
    color: '#6E716D',
  },
  priceValue: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  totalLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  totalValue: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  lodgeInput: {
    height: 48,
    borderRadius: 12,
    backgroundColor: '#F7F7F5',
    borderWidth: 1,
    borderColor: '#EAEAE7',
    paddingHorizontal: 16,
    fontSize: 13.5,
    color: '#1C1E1B',
  },
  requestsInput: {
    minHeight: 104,
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    borderWidth: 1,
    borderColor: '#EAEAE7',
    padding: 14,
    fontSize: 13.5,
    lineHeight: 19,
    color: '#1C1E1B',
  },
  folioBanner: {
    marginTop: 18,
    borderRadius: 12,
    backgroundColor: '#EAE8DC',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  folioBannerText: {
    fontSize: 12.5,
    lineHeight: 17,
    color: '#1C1E1B',
    textAlign: 'center',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: ORDER_SUMMARY_FRAME.width,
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
  placeOrderButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeOrderButtonDisabled: {
    opacity: 0.5,
  },
  placeOrderText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.38)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 28,
  },
  modalCard: {
    width: '100%',
    maxWidth: 320,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    padding: 22,
    alignItems: 'center',
    gap: 10,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.16,
    shadowRadius: 18,
    elevation: 10,
  },
  successBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 4,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1C1E1B',
    textAlign: 'center',
  },
  modalBody: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#6E716D',
    textAlign: 'center',
    marginBottom: 4,
  },
  modalDoneButton: {
    marginTop: 6,
    width: '100%',
    height: 46,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalDoneText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default OrderSummaryScreen;
