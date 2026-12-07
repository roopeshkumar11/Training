import React, { useMemo, useState } from 'react';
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
import BottomNavBar, { NavTabKey } from '../components/BottomNavBar';
import { CalendarIcon, LocationPinIcon } from '../components/Icons';
import {
  EXPERIENCE_CATEGORIES,
  EXPERIENCE_ITEMS,
  ExperienceCategory,
} from '../data/experiences';
import { RootTabNavigationProp } from '../navigation/types';

export const EXPERIENCES_FRAME = {
  width: 402,
  height: 1390,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

export const EXPERIENCES_HEADER_FRAME = {
  width: 402,
  height: 132,
  angle: '0deg',
  opacity: 1,
  background: '#EAE8DC',
} as const;

export const EXPERIENCE_CARD_FRAME = {
  width: 369,
  height: 226,
  angle: '0deg',
  opacity: 1,
  top: 270,
  left: 17,
} as const;

interface ExperiencesScreenProps {
  navigation?: RootTabNavigationProp<'Experiences'>;
  activeTab?: NavTabKey;
  onSelectTab?: (tab: NavTabKey) => void;
  showBottomBar?: boolean;
}

function ExperiencesScreen({
  navigation,
  activeTab = 'calendar',
  onSelectTab,
  showBottomBar = false,
}: ExperiencesScreenProps) {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<ExperienceCategory>('All');

  const bottomInset = Math.max(insets.bottom, 12);

  const filteredExperiences = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return EXPERIENCE_ITEMS.filter(item => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      if (!matchesCategory) {
        return false;
      }
      if (!query) {
        return true;
      }
      return (
        item.title.toLowerCase().includes(query) ||
        item.location.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header (402 x 132) */}
      <View style={styles.headerContainer}>
        <View style={styles.headerRow}>
          <Text style={styles.headerTitle}>Experiences</Text>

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
          { paddingBottom: bottomInset + 96 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Search Input */}
        <View style={styles.searchWrapper}>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search experience..."
            placeholderTextColor="#9A9D99"
            returnKeyType="search"
            clearButtonMode="while-editing"
            accessibilityLabel="Search experience"
            style={styles.searchInput}
          />
        </View>

        {/* Horizontal Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          style={styles.chipsScroll}>
          {EXPERIENCE_CATEGORIES.map(category => {
            const isSelected = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                accessibilityRole="tab"
                accessibilityState={{ selected: isSelected }}
                accessibilityLabel={category}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(category)}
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

        {/* Experience Cards */}
        <View style={styles.cardsList}>
          {filteredExperiences.length > 0 ? (
            filteredExperiences.map(item => (
              <TouchableOpacity
                key={item.id}
                accessibilityRole="button"
                accessibilityLabel={`${item.title}, ${item.price}`}
                activeOpacity={0.9}
                onPress={() =>
                  navigation?.navigate('ExperienceDetail', {
                    experienceId: item.id,
                  })
                }
                style={styles.card}>
                <Image
                  source={item.image}
                  style={styles.cardImage}
                  resizeMode="cover"
                />

                {/* Layered bottom dark scrim for crisp white typography */}
                <View pointerEvents="none" style={styles.cardScrimUpper} />
                <View pointerEvents="none" style={styles.cardScrimLower} />

                <View style={styles.cardFooter}>
                  <View style={styles.cardInfo}>
                    <Text style={styles.cardTitle} numberOfLines={2}>
                      {item.title}
                    </Text>

                    <View style={styles.metaRow}>
                      <CalendarIcon
                        color="rgba(255, 255, 255, 0.86)"
                        size={13}
                      />
                      <Text style={styles.metaText}>{item.schedule}</Text>
                    </View>

                    <View style={styles.metaRow}>
                      <LocationPinIcon
                        color="rgba(255, 255, 255, 0.86)"
                        size={13}
                      />
                      <Text style={styles.metaText}>{item.location}</Text>
                    </View>
                  </View>

                  <Text style={styles.cardPrice}>{item.price}</Text>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>No experiences found</Text>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Reset filters"
                activeOpacity={0.8}
                onPress={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                style={styles.resetButton}>
                <Text style={styles.resetButtonText}>Reset filters</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </ScrollView>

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
    backgroundColor: EXPERIENCES_FRAME.background,
    opacity: EXPERIENCES_FRAME.opacity,
    transform: [{ rotate: EXPERIENCES_FRAME.angle }],
  },
  headerContainer: {
    width: '100%',
    maxWidth: EXPERIENCES_HEADER_FRAME.width,
    alignSelf: 'center',
    height: EXPERIENCES_HEADER_FRAME.height,
    backgroundColor: EXPERIENCES_HEADER_FRAME.background,
    opacity: EXPERIENCES_HEADER_FRAME.opacity,
    transform: [{ rotate: EXPERIENCES_HEADER_FRAME.angle }],
    justifyContent: 'flex-end',
    paddingBottom: 24,
    paddingHorizontal: 16,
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
    backgroundColor: EXPERIENCES_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: EXPERIENCES_FRAME.width,
    alignSelf: 'center',
    minHeight: EXPERIENCES_FRAME.height - EXPERIENCES_HEADER_FRAME.height,
    backgroundColor: EXPERIENCES_FRAME.background,
  },
  searchWrapper: {
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  searchInput: {
    height: 46,
    borderRadius: 12,
    backgroundColor: '#F5F5F4',
    paddingHorizontal: 16,
    fontSize: 13.5,
    color: '#1C1E1B',
  },
  chipsScroll: {
    marginTop: 14,
    flexGrow: 0,
  },
  chipsRow: {
    paddingHorizontal: 16,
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
  cardsList: {
    paddingLeft: EXPERIENCE_CARD_FRAME.left,
    paddingRight:
      EXPERIENCES_FRAME.width -
      EXPERIENCE_CARD_FRAME.left -
      EXPERIENCE_CARD_FRAME.width,
    paddingTop: 28,
    gap: 16,
  },
  card: {
    width: '100%',
    maxWidth: EXPERIENCE_CARD_FRAME.width,
    height: EXPERIENCE_CARD_FRAME.height,
    opacity: EXPERIENCE_CARD_FRAME.opacity,
    transform: [{ rotate: EXPERIENCE_CARD_FRAME.angle }],
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#24221E',
    justifyContent: 'flex-end',
  },
  cardImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  cardScrimUpper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '58%',
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
  },
  cardScrimLower: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '38%',
    backgroundColor: 'rgba(0, 0, 0, 0.44)',
  },
  cardFooter: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
    gap: 12,
  },
  cardInfo: {
    flex: 1,
    gap: 4,
  },
  cardTitle: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 2,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.88)',
  },
  cardPrice: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyState: {
    paddingVertical: 48,
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: {
    fontSize: 14,
    color: '#6E716D',
  },
  resetButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: '#4A3830',
  },
  resetButtonText: {
    fontSize: 12.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default ExperiencesScreen;
