import React, { useMemo, useState } from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import BottomNavBar, { NavTabKey } from '../components/BottomNavBar';
import { formatTwoDigits } from '../components/CalendarDatePicker';
import { useInRoomCart } from '../context/InRoomCartContext';
import {
  IN_ROOM_CATEGORIES,
  IN_ROOM_DISHES,
  InRoomCategory,
  RESTAURANT_VENUES,
} from '../data/dining';
import { RootTabNavigationProp } from '../navigation/types';

export const DINING_FRAME = {
  width: 402,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

export const DINING_HEADER_FRAME = {
  width: 402,
  height: 132,
  angle: '0deg',
  opacity: 1,
  background: '#EAE8DC',
} as const;

export const DINING_CARD_FRAME = {
  width: 175,
  height: 216,
  angle: '0deg',
  opacity: 1,
  left: 195,
  borderRadius: 16.81,
} as const;

type DiningTab = 'restaurant' | 'in-room';

const HORIZONTAL_PADDING = 16;
const GRID_GAP = 14;

interface DiningScreenProps {
  navigation?: RootTabNavigationProp<'Dining'>;
  activeTab?: NavTabKey;
  onSelectTab?: (tab: NavTabKey) => void;
  showBottomBar?: boolean;
}

function DiningScreen({
  navigation,
  activeTab = 'dining',
  onSelectTab,
  showBottomBar = false,
}: DiningScreenProps) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const [selectedDiningTab, setSelectedDiningTab] =
    useState<DiningTab>('restaurant');
  const [selectedInRoomCategory, setSelectedInRoomCategory] =
    useState<InRoomCategory>('All');
  const {
    totalItems,
    firstCartImage,
    getQuantity,
    incrementDish,
    decrementDish,
  } = useInRoomCart();

  const bottomInset = Math.max(insets.bottom, 12);
  const contentWidth = Math.min(
    windowWidth > 0 ? windowWidth : DINING_FRAME.width,
    DINING_FRAME.width,
  );
  const innerWidth = contentWidth - HORIZONTAL_PADDING * 2;
  const cardWidth = Math.min(
    DINING_CARD_FRAME.width,
    Math.floor((innerWidth - GRID_GAP) / 2),
  );

  const filteredDishes = useMemo(() => {
    if (selectedInRoomCategory === 'All') {
      return IN_ROOM_DISHES;
    }
    return IN_ROOM_DISHES.filter(
      dish => dish.category === selectedInRoomCategory,
    );
  }, [selectedInRoomCategory]);

  const scrollPaddingBottom =
    selectedDiningTab === 'in-room' && totalItems > 0
      ? bottomInset + 162
      : bottomInset + 96;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header (402 x 132) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Dining</Text>

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="My Bookings"
            activeOpacity={0.7}
            style={styles.bookingsButton}>
            <Text style={styles.bookingsLabel}>My Bookings</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: scrollPaddingBottom },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Restaurant / In-Room Dining Segmented Switcher */}
        <View style={styles.segmentedTrack}>
          <TouchableOpacity
            accessibilityRole="tab"
            accessibilityState={{ selected: selectedDiningTab === 'restaurant' }}
            activeOpacity={0.85}
            onPress={() => setSelectedDiningTab('restaurant')}
            style={[
              styles.segmentedOption,
              selectedDiningTab === 'restaurant' && styles.segmentedOptionActive,
            ]}>
            <Text
              style={[
                styles.segmentedLabel,
                selectedDiningTab === 'restaurant' &&
                  styles.segmentedLabelActive,
              ]}>
              Restaurant
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            accessibilityRole="tab"
            accessibilityState={{ selected: selectedDiningTab === 'in-room' }}
            activeOpacity={0.85}
            onPress={() => setSelectedDiningTab('in-room')}
            style={[
              styles.segmentedOption,
              selectedDiningTab === 'in-room' && styles.segmentedOptionActive,
            ]}>
            <Text
              style={[
                styles.segmentedLabel,
                selectedDiningTab === 'in-room' && styles.segmentedLabelActive,
              ]}>
              In-Room Dining
            </Text>
          </TouchableOpacity>
        </View>

        {selectedDiningTab === 'restaurant' ? (
          <View style={styles.grid}>
            {RESTAURANT_VENUES.map(venue => {
              const scaledWidth = Math.max(
                cardWidth,
                DINING_CARD_FRAME.height * venue.aspectRatio,
              );
              const maxOffset = Math.max(0, scaledWidth - cardWidth);
              const offsetLeft = -maxOffset * venue.focalX;

              return (
                <TouchableOpacity
                  key={venue.id}
                  accessibilityRole="button"
                  accessibilityLabel={venue.title}
                  activeOpacity={0.9}
                  onPress={() =>
                    navigation?.navigate('DiningDetail', { venueId: venue.id })
                  }
                  style={[styles.venueCard, { width: cardWidth }]}>
                  <Image
                    source={venue.image}
                    style={[
                      styles.venueImage,
                      {
                        width: scaledWidth,
                        height: DINING_CARD_FRAME.height,
                        marginLeft: offsetLeft,
                      },
                    ]}
                    resizeMode="cover"
                  />
                  <View pointerEvents="none" style={styles.cardScrimUpper} />
                  <View pointerEvents="none" style={styles.cardScrimLower} />
                  <View style={styles.venueFooter}>
                    <Text style={styles.venueTitle} numberOfLines={2}>
                      {venue.title}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            })}
          </View>
        ) : (
          <View style={styles.inRoomContainer}>
            {/* Category Filter Chips */}
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.chipsRow}
              style={styles.chipsScroll}>
              {IN_ROOM_CATEGORIES.map(category => {
                const isSelected = selectedInRoomCategory === category;
                return (
                  <TouchableOpacity
                    key={category}
                    accessibilityRole="tab"
                    accessibilityState={{ selected: isSelected }}
                    activeOpacity={0.8}
                    onPress={() => setSelectedInRoomCategory(category)}
                    style={[styles.chip, isSelected && styles.chipSelected]}>
                    <Text
                      style={[
                        styles.chipLabel,
                        isSelected && styles.chipLabelSelected,
                      ]}>
                      {category}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Dish Cards */}
            <View style={styles.dishList}>
              {filteredDishes.length > 0 ? (
                filteredDishes.map(dish => {
                  const qty = getQuantity(dish.id);
                  return (
                    <TouchableOpacity
                      key={dish.id}
                      accessibilityRole="button"
                      accessibilityLabel={`${dish.title}, AED ${dish.price}`}
                      activeOpacity={0.9}
                      onPress={() =>
                        navigation?.navigate('InRoomDishDetail', {
                          dishId: dish.id,
                        })
                      }
                      style={[styles.dishCard, { width: innerWidth }]}>
                      <Image
                        source={dish.image}
                        style={[styles.dishImage, { width: innerWidth }]}
                        resizeMode="cover"
                      />
                      <View
                        pointerEvents="none"
                        style={styles.dishScrimUpper}
                      />
                      <View
                        pointerEvents="none"
                        style={styles.dishScrimLower}
                      />

                      <View style={styles.dishFooter}>
                        <View style={styles.dishInfo}>
                          <Text style={styles.dishTitle} numberOfLines={1}>
                            {dish.title}
                          </Text>
                          <Text style={styles.dishDesc} numberOfLines={1}>
                            {dish.shortDescription}
                          </Text>
                          <Text style={styles.dishPrice}>
                            {`AED${dish.price}`}
                          </Text>
                        </View>

                        {qty === 0 ? (
                          <TouchableOpacity
                            accessibilityRole="button"
                            accessibilityLabel={`Add ${dish.title}`}
                            activeOpacity={0.8}
                            onPress={() => incrementDish(dish.id)}
                            style={styles.addSquareButton}>
                            <Text style={styles.addGlyph}>+</Text>
                          </TouchableOpacity>
                        ) : (
                          <View style={styles.dishStepper}>
                            <TouchableOpacity
                              accessibilityRole="button"
                              accessibilityLabel={`Decrease ${dish.title}`}
                              activeOpacity={0.75}
                              onPress={() => decrementDish(dish.id)}
                              hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
                              <Text style={styles.stepperGlyph}>−</Text>
                            </TouchableOpacity>

                            <Text style={styles.stepperQty}>
                              {formatTwoDigits(qty)}
                            </Text>

                            <TouchableOpacity
                              accessibilityRole="button"
                              accessibilityLabel={`Increase ${dish.title}`}
                              activeOpacity={0.75}
                              onPress={() => incrementDish(dish.id)}
                              hitSlop={{ top: 8, bottom: 8, left: 6, right: 6 }}>
                              <Text style={styles.stepperGlyph}>+</Text>
                            </TouchableOpacity>
                          </View>
                        )}
                      </View>
                    </TouchableOpacity>
                  );
                })
              ) : (
                <View style={styles.emptyCategoryBox}>
                  <Text style={styles.emptyCategoryText}>
                    No items in this category yet.
                  </Text>
                </View>
              )}
            </View>
          </View>
        )}
      </ScrollView>

      {selectedDiningTab === 'in-room' && totalItems > 0 && (
        <View style={[styles.cartBar, { bottom: bottomInset + 76 }]}>
          <View style={styles.cartLeft}>
            {firstCartImage && (
              <Image
                source={firstCartImage}
                style={styles.cartThumb}
                resizeMode="cover"
              />
            )}
            <Text style={styles.cartCountText}>
              {`${totalItems} ${totalItems === 1 ? 'item' : 'items'}`}
            </Text>
          </View>

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Go to Cart"
            activeOpacity={0.85}
            onPress={() => navigation?.navigate('OrderSummary')}
            style={styles.goToCartButton}>
            <Text style={styles.goToCartText}>Go to Cart</Text>
          </TouchableOpacity>
        </View>
      )}

      {showBottomBar && onSelectTab && (
        <BottomNavBar
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          bottomOffset={bottomInset}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: DINING_FRAME.background,
    opacity: DINING_FRAME.opacity,
    transform: [{ rotate: DINING_FRAME.angle }],
  },
  headerContainer: {
    width: '100%',
    maxWidth: DINING_HEADER_FRAME.width,
    alignSelf: 'center',
    height: DINING_HEADER_FRAME.height,
    backgroundColor: DINING_HEADER_FRAME.background,
    opacity: DINING_HEADER_FRAME.opacity,
    transform: [{ rotate: DINING_HEADER_FRAME.angle }],
    justifyContent: 'flex-end',
    paddingBottom: 24,
    paddingHorizontal: HORIZONTAL_PADDING,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DCD9CC',
    zIndex: 2,
  },
  headerRow: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
    letterSpacing: -0.2,
  },
  bookingsButton: {
    position: 'absolute',
    right: 0,
    paddingVertical: 2,
  },
  bookingsLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: '#4A4D48',
  },
  scrollView: {
    flex: 1,
    backgroundColor: DINING_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: DINING_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 18,
  },
  segmentedTrack: {
    height: 40,
    borderRadius: 12,
    backgroundColor: '#F5F5F4',
    padding: 3,
    flexDirection: 'row',
    marginBottom: 20,
  },
  segmentedOption: {
    flex: 1,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  segmentedOptionActive: {
    backgroundColor: '#4A3830',
  },
  segmentedLabel: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '400',
    color: '#6E716D',
  },
  segmentedLabelActive: {
    fontWeight: '500',
    color: '#FFFFFF',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  venueCard: {
    height: DINING_CARD_FRAME.height,
    borderRadius: DINING_CARD_FRAME.borderRadius,
    opacity: DINING_CARD_FRAME.opacity,
    transform: [{ rotate: DINING_CARD_FRAME.angle }],
    overflow: 'hidden',
    backgroundColor: '#24221E',
    justifyContent: 'flex-end',
  },
  venueImage: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  venueFooter: {
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
  cardScrimUpper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '45%',
    backgroundColor: 'rgba(0, 0, 0, 0.16)',
  },
  cardScrimLower: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '28%',
    backgroundColor: 'rgba(0, 0, 0, 0.44)',
  },
  venueTitle: {
    fontSize: 14,
    lineHeight: 19,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  inRoomContainer: {
    marginTop: -4,
  },
  chipsScroll: {
    marginHorizontal: -HORIZONTAL_PADDING,
    marginBottom: 16,
    flexGrow: 0,
  },
  chipsRow: {
    paddingHorizontal: HORIZONTAL_PADDING,
    gap: 8,
    alignItems: 'center',
  },
  chip: {
    height: 32,
    paddingHorizontal: 16,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E2DF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipSelected: {
    backgroundColor: '#4A3830',
    borderColor: '#4A3830',
    paddingHorizontal: 18,
  },
  chipLabel: {
    fontSize: 12.5,
    lineHeight: 16,
    fontWeight: '400',
    color: '#3A3D39',
  },
  chipLabelSelected: {
    color: '#FFFFFF',
    fontWeight: '500',
  },
  dishList: {
    gap: 16,
  },
  dishCard: {
    height: 204,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#24221E',
    justifyContent: 'flex-end',
  },
  dishImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 204,
  },
  dishScrimUpper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '55%',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  dishScrimLower: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '38%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  dishFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingBottom: 14,
    gap: 10,
  },
  dishInfo: {
    flex: 1,
    gap: 2,
  },
  dishTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  dishDesc: {
    fontSize: 12,
    lineHeight: 16,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  dishPrice: {
    marginTop: 4,
    fontSize: 15.5,
    lineHeight: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  addSquareButton: {
    width: 34,
    height: 34,
    borderRadius: 9,
    backgroundColor: '#F6F5F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addGlyph: {
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  dishStepper: {
    height: 34,
    borderRadius: 9,
    backgroundColor: '#F6F5F0',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    gap: 10,
  },
  stepperGlyph: {
    fontSize: 16,
    lineHeight: 18,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  stepperQty: {
    minWidth: 18,
    textAlign: 'center',
    fontSize: 13.5,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  emptyCategoryBox: {
    paddingVertical: 40,
    alignItems: 'center',
  },
  emptyCategoryText: {
    fontSize: 14,
    color: '#6E716D',
  },
  cartBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    maxWidth: DINING_FRAME.width - 32,
    alignSelf: 'center',
    height: 58,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 8,
  },
  cartLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  cartThumb: {
    width: 38,
    height: 38,
    borderRadius: 8,
    backgroundColor: '#E8E5DD',
  },
  cartCountText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  goToCartButton: {
    height: 40,
    paddingHorizontal: 26,
    borderRadius: 10,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  goToCartText: {
    fontSize: 13.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default DiningScreen;
