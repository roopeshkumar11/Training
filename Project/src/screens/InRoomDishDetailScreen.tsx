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
import { CheckmarkIcon } from '../components/Icons';
import { useInRoomCart } from '../context/InRoomCartContext';
import {
  getInRoomDishById,
  IN_ROOM_ADDONS,
  IN_ROOM_SIZE_OPTIONS,
} from '../data/dining';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const IN_ROOM_DETAIL_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

interface InRoomDishDetailScreenProps {
  navigation?: RootTabNavigationProp<'InRoomDishDetail'>;
  route?: {
    params?: {
      dishId?: string;
    };
  };
}

function InRoomDishDetailScreen({
  navigation,
  route,
}: InRoomDishDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const dish = getInRoomDishById(route?.params?.dishId);
  const { incrementDish } = useInRoomCart();

  const [selectedSize, setSelectedSize] = useState<string>(
    IN_ROOM_SIZE_OPTIONS[0],
  );
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['parmesan']);

  const bottomInset = Math.max(insets.bottom, 16);

  const addonsTotal = useMemo(
    () =>
      IN_ROOM_ADDONS.filter(addon => selectedAddons.includes(addon.id)).reduce(
        (sum, addon) => sum + addon.price,
        0,
      ),
    [selectedAddons],
  );

  const finalPrice = dish.price + addonsTotal;

  const toggleAddon = (id: string) => {
    setSelectedAddons(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id],
    );
  };

  const handleAddDish = () => {
    incrementDish(dish.id, finalPrice);
    navigation?.goBack();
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

          <Text style={styles.headerTitle}>In Room Dining</Text>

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
        <Image
          source={dish.image}
          style={styles.heroImage}
          resizeMode="cover"
        />

        <Text style={styles.dishTitle}>{dish.title}</Text>
        <Text style={styles.dishDescription}>{dish.fullDescription}</Text>

        {/* Choose your size (Required) */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>Choose your size</Text>
          <Text style={styles.requiredLabel}>Required</Text>
        </View>

        <View style={styles.optionsCard}>
          {IN_ROOM_SIZE_OPTIONS.map(sizeOption => {
            const isSelected = selectedSize === sizeOption;
            return (
              <TouchableOpacity
                key={sizeOption}
                accessibilityRole="radio"
                accessibilityState={{ selected: isSelected }}
                activeOpacity={0.75}
                onPress={() => setSelectedSize(sizeOption)}
                style={styles.optionRow}>
                <Text style={styles.optionLabel}>{sizeOption}</Text>
                <View
                  style={[
                    styles.checkSquare,
                    isSelected && styles.checkSquareSelected,
                  ]}>
                  {isSelected && <CheckmarkIcon color="#FFFFFF" size={11} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Add-ons */}
        <View style={styles.sectionHeaderRow}>
          <Text style={styles.sectionHeading}>Add-ons</Text>
        </View>

        <View style={styles.optionsCard}>
          {IN_ROOM_ADDONS.map(addon => {
            const isSelected = selectedAddons.includes(addon.id);
            return (
              <TouchableOpacity
                key={addon.id}
                accessibilityRole="checkbox"
                accessibilityState={{ checked: isSelected }}
                activeOpacity={0.75}
                onPress={() => toggleAddon(addon.id)}
                style={styles.optionRow}>
                <Text style={styles.optionLabel}>{addon.label}</Text>
                <View style={styles.addonRight}>
                  <Text style={styles.addonPrice}>{`+AED ${addon.price}`}</Text>
                  <View
                    style={[
                      styles.checkSquare,
                      isSelected && styles.checkSquareSelected,
                    ]}>
                    {isSelected && <CheckmarkIcon color="#FFFFFF" size={11} />}
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Allergen Contact Banner */}
        <View style={styles.allergenBanner}>
          <Text style={styles.allergenText}>
            Questions about allergens, ingredients or cooking methods? Please
            contact the restaurant
          </Text>
        </View>
      </ScrollView>

      {/* Sticky Bottom Add CTA */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={`Add for AED ${finalPrice.toFixed(2)}`}
          activeOpacity={0.85}
          onPress={handleAddDish}
          style={styles.addButton}>
          <Text style={styles.addButtonText}>
            {`Add for AED ${finalPrice.toFixed(2)}`}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: IN_ROOM_DETAIL_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: IN_ROOM_DETAIL_FRAME.width,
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
    backgroundColor: IN_ROOM_DETAIL_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: IN_ROOM_DETAIL_FRAME.width,
    alignSelf: 'center',
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  heroImage: {
    width: '100%',
    height: 210,
    borderRadius: 16,
    backgroundColor: '#E8E5DD',
  },
  dishTitle: {
    marginTop: 16,
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  dishDescription: {
    marginTop: 6,
    fontSize: 13,
    lineHeight: 19,
    color: '#7A7D79',
  },
  sectionHeaderRow: {
    marginTop: 20,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionHeading: {
    fontSize: 15.5,
    lineHeight: 21,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  requiredLabel: {
    fontSize: 12,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  optionsCard: {
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  optionRow: {
    height: 42,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionLabel: {
    fontSize: 13.5,
    color: '#3A3D39',
  },
  addonRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  addonPrice: {
    fontSize: 13,
    color: '#6E716D',
  },
  checkSquare: {
    width: 20,
    height: 20,
    borderRadius: 6,
    backgroundColor: '#E3E3E0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkSquareSelected: {
    backgroundColor: '#4A3830',
  },
  allergenBanner: {
    marginTop: 18,
    borderRadius: 12,
    backgroundColor: '#EAE8DC',
    paddingHorizontal: 18,
    paddingVertical: 14,
  },
  allergenText: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#1C1E1B',
    textAlign: 'center',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: IN_ROOM_DETAIL_FRAME.width,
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
  addButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default InRoomDishDetailScreen;
