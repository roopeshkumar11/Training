import React, { useRef, useState } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  NativeScrollEvent,
  NativeSyntheticEvent,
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
import { ChevronRightIcon } from '../components/Icons';
import { RootTabNavigationProp } from '../navigation/types';

const HERO_IMAGE = require('../assets/images/hero-mountain.jpg');
const HERO_DOTS_IMAGE = require('../assets/images/hero-dots.png');
const ICON_BELL_IMAGE = require('../assets/images/icon-bell.png');
const ICON_CHAT_IMAGE = require('../assets/images/icon-chat.png');
const ICON_SETTINGS_IMAGE = require('../assets/images/icon-settings.png');
const CARD_EXPERIENCES_IMAGE = require('../assets/images/card-experiences.png');
const CARD_DINING_IMAGE = require('../assets/images/card-dining.png');
const CARD_WELLNESS_IMAGE = require('../assets/images/card-wellness.png');
const CARD_TRAILS_IMAGE = require('../assets/images/card-trails.png');
const CARD_LODGES_IMAGE = require('../assets/images/card-lodges.png');
const HIGHLIGHT_SIGNATURE_DISH_IMAGE = require('../assets/images/highlight-signature-dish.jpg');
const HIGHLIGHT_RIDGE_WALK_IMAGE = require('../assets/images/highlight-ridge-walk.jpg');
const HIGHLIGHT_WALK_FARM_IMAGE = require('../assets/images/highlight-walk-farm.jpg');

export const HOME_FRAME = {
  width: 402,
  height: 1046,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

export const HERO_ICON_FRAME = {
  width: 44,
  height: 45.128204345703125,
  angle: '0deg',
  opacity: 1,
  top: 77,
  left: 16,
} as const;

export const HERO_SETTINGS_ICON_FRAME = {
  width: 44,
  height: 45,
  top: 77,
  left: 341,
  right: HOME_FRAME.width - 341 - 44,
} as const;

// Active pill inside the 52 x 5 hero pagination dots strip
export const HERO_ACTIVE_DOT_FRAME = {
  width: 28,
  height: 5,
  top: 327,
  left: 183,
  borderRadius: 100,
  stripWidth: 52,
} as const;

// Inner glyph bounds inside the 44 x 45.13 circular button
export const HERO_INNER_ICON_FRAME = {
  width: 19.997722625732422,
  height: 19.997722625732422,
  angle: '0deg',
  opacity: 1,
  top: 11.99,
  left: 12,
} as const;

export const CONTENT_SECTION_FRAME = {
  width: 372,
  height: 537,
  horizontalInset: (HOME_FRAME.width - 372) / 2,
} as const;

export const CARDS_STRIP_FRAME = {
  width: 816.12451171875,
  height: 216,
  angle: '0deg',
  opacity: 1,
} as const;

const CARD_WIDTH = 153;
const CARD_COUNT = 5;
const CARD_GAP =
  (CARDS_STRIP_FRAME.width - CARD_WIDTH * CARD_COUNT) / (CARD_COUNT - 1);

interface CategoryCardItem {
  id: string;
  title: string;
  placeholderColor: string;
  accentColor: string;
  image?: ImageSourcePropType;
}

interface HighlightItem {
  id: string;
  title: string;
  category: string;
  meta: string;
  placeholderColor: string;
  image?: ImageSourcePropType;
}

interface HeroSlideItem {
  id: string;
  image: ImageSourcePropType;
}

const HERO_SLIDE_ITEMS: HeroSlideItem[] = [
  { id: 'hero-1', image: HERO_IMAGE },
  { id: 'hero-2', image: HERO_IMAGE },
  { id: 'hero-3', image: HERO_IMAGE },
  { id: 'hero-4', image: HERO_IMAGE },
];

const TIME_AT_SAIJ_ITEMS: CategoryCardItem[] = [
  {
    id: 'experiences',
    title: 'Experiences',
    placeholderColor: '#3B4A38',
    accentColor: '#5B6D55',
    image: CARD_EXPERIENCES_IMAGE,
  },
  {
    id: 'dining',
    title: 'Dining',
    placeholderColor: '#6D6256',
    accentColor: '#918372',
    image: CARD_DINING_IMAGE,
  },
  {
    id: 'wellness',
    title: 'Wellness',
    placeholderColor: '#5B4535',
    accentColor: '#81624B',
    image: CARD_WELLNESS_IMAGE,
  },
  {
    id: 'trails',
    title: 'Trails',
    placeholderColor: '#6D6857',
    accentColor: '#8E8872',
    image: CARD_TRAILS_IMAGE,
  },
  {
    id: 'lodges',
    title: 'Lodges',
    placeholderColor: '#4E473D',
    accentColor: '#6E6456',
    image: CARD_LODGES_IMAGE,
  },
];

const HIGHLIGHT_ITEMS: HighlightItem[] = [
  {
    id: 'signature-dish',
    title: 'Signature Dish',
    category: 'Dining',
    meta: 'ROOTS by Syrco',
    placeholderColor: '#6E6659',
    image: HIGHLIGHT_SIGNATURE_DISH_IMAGE,
  },
  {
    id: 'ridge-walk',
    title: 'Jebel Jais Ridge Walk',
    category: 'Trail',
    meta: '2.5 km',
    placeholderColor: '#9B8E7E',
    image: HIGHLIGHT_RIDGE_WALK_IMAGE,
  },
  {
    id: 'walk-farm',
    title: 'Walk the Farm',
    category: 'Experiences',
    meta: 'The SAIJ Farm',
    placeholderColor: '#5C644D',
    image: HIGHLIGHT_WALK_FARM_IMAGE,
  },
];

interface HomeScreenProps {
  navigation?: RootTabNavigationProp<'Home'>;
  activeTab?: NavTabKey;
  onSelectTab?: (tab: NavTabKey) => void;
  showBottomBar?: boolean;
}

function HomeScreen({
  navigation,
  activeTab: controlledTab,
  onSelectTab,
  showBottomBar = false,
}: HomeScreenProps) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const heroListRef = useRef<FlatList<HeroSlideItem>>(null);
  const [internalTab, setInternalTab] = useState<NavTabKey>('home');
  const [activeSlide, setActiveSlide] = useState<number>(0);

  const activeTab = controlledTab ?? internalTab;
  const handleSelectTab = (tab: NavTabKey) => {
    setInternalTab(tab);
    onSelectTab?.(tab);
    if (tab === 'wellness') {
      navigation?.navigate('Wellness');
    } else if (tab === 'calendar') {
      navigation?.navigate('Experiences');
    } else if (tab === 'trails') {
      navigation?.navigate('Trails');
    } else if (tab === 'stay') {
      navigation?.navigate('Stay');
    } else if (tab === 'dining') {
      navigation?.navigate('Dining');
    } else if (tab === 'home') {
      navigation?.navigate('Home');
    }
  };

  const bottomInset = Math.max(insets.bottom, 12);
  const heroWidth = windowWidth > 0 ? windowWidth : HOME_FRAME.width;

  const handleHeroMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const nextIndex = Math.round(offsetX / heroWidth);
    if (nextIndex >= 0 && nextIndex < HERO_SLIDE_ITEMS.length) {
      setActiveSlide(nextIndex);
    }
  };

  const handleNextSlide = () => {
    const nextIndex = (activeSlide + 1) % HERO_SLIDE_ITEMS.length;
    setActiveSlide(nextIndex);
    heroListRef.current?.scrollToIndex({ index: nextIndex, animated: true });
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 96 },
        ]}
        nestedScrollEnabled
        showsVerticalScrollIndicator={false}>
        {/* Hero Banner Carousel */}
        <View style={styles.heroContainer}>
          <FlatList
            ref={heroListRef}
            data={HERO_SLIDE_ITEMS}
            keyExtractor={item => item.id}
            horizontal
            pagingEnabled
            nestedScrollEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            onMomentumScrollEnd={handleHeroMomentumEnd}
            getItemLayout={(_, index) => ({
              length: heroWidth,
              offset: heroWidth * index,
              index,
            })}
            renderItem={({ item }) => (
              <View style={[styles.heroSlideImage, { width: heroWidth }]}>
                <Image
                  source={item.image}
                  style={[styles.heroSlideImage, { width: heroWidth }]}
                  resizeMode="cover"
                />
                <View pointerEvents="none" style={styles.heroTint} />
              </View>
            )}
          />

          <View pointerEvents="box-none" style={styles.heroOverlay}>
            {/* Top Action Bar */}
            <View pointerEvents="box-none" style={styles.topBar}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Notifications"
                activeOpacity={0.75}
                onPress={() => navigation?.navigate('Notifications')}
                style={styles.heroIconButton}>
                <Image
                  source={ICON_BELL_IMAGE}
                  style={styles.heroIconImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>

              <View pointerEvents="box-none" style={styles.topRightActions}>
                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Messages"
                  activeOpacity={0.75}
                  onPress={() => navigation?.navigate('Chat')}
                  style={styles.heroIconButton}>
                  <Image
                    source={ICON_CHAT_IMAGE}
                    style={styles.heroIconImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Settings"
                  activeOpacity={0.75}
                  onPress={() => navigation?.navigate('Settings')}
                  style={styles.heroSettingsButton}>
                  <Image
                    source={ICON_SETTINGS_IMAGE}
                    style={styles.heroSettingsImage}
                    resizeMode="contain"
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Center SAIJ Brand Mark */}
            <View pointerEvents="none" style={styles.brandBlock}>
              <Text style={styles.brandArabic}>سيج</Text>
              <Text style={styles.brandLatin}>S A I J</Text>
            </View>

            {/* Bottom CTA + Carousel Dots */}
            <View pointerEvents="box-none" style={styles.heroFooter}>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Reserve Your Stay"
                activeOpacity={0.85}
                style={styles.reserveButton}>
                <Text style={styles.reserveButtonText}>Reserve Your Stay</Text>
              </TouchableOpacity>

              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Hero pagination"
                activeOpacity={0.8}
                onPress={handleNextSlide}
                hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}>
                <Image
                  source={HERO_DOTS_IMAGE}
                  style={styles.heroDotsImage}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Main Content Block (372 x 537 reference frame) */}
        <View style={styles.contentSection}>
          {/* Your Time at SAIJ */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Your Time at SAIJ</Text>
          </View>

          <View style={styles.cardsContainer}>
            <ScrollView
              horizontal
              nestedScrollEnabled
              keyboardShouldPersistTaps="handled"
              decelerationRate="fast"
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.cardsRow}>
              {TIME_AT_SAIJ_ITEMS.map(item => (
                <TouchableOpacity
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={item.title}
                  activeOpacity={0.88}
                  onPress={() => {
                    if (item.id === 'wellness') {
                      onSelectTab?.('wellness');
                      navigation?.navigate('Wellness');
                    } else if (item.id === 'experiences') {
                      onSelectTab?.('calendar');
                      navigation?.navigate('Experiences');
                    } else if (item.id === 'trails') {
                      onSelectTab?.('trails');
                      navigation?.navigate('Trails');
                    } else if (item.id === 'lodges') {
                      onSelectTab?.('stay');
                      navigation?.navigate('Stay');
                    } else if (item.id === 'dining') {
                      onSelectTab?.('dining');
                      navigation?.navigate('Dining');
                    }
                  }}
                  style={[
                    styles.categoryCard,
                    !item.image && { backgroundColor: item.placeholderColor },
                  ]}>
                  {item.image ? (
                    <Image
                      source={item.image}
                      style={styles.categoryCardImage}
                      resizeMode="cover"
                    />
                  ) : (
                    <>
                      <View
                        style={[
                          styles.cardPlaceholderTop,
                          { backgroundColor: item.accentColor },
                        ]}
                      />
                      <View style={styles.cardBottomScrim}>
                        <Text style={styles.categoryCardTitle}>
                          {item.title}
                        </Text>
                      </View>
                    </>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Highlights */}
          <View style={[styles.sectionHeader, styles.highlightsHeader]}>
            <Text style={styles.sectionTitle}>Highlights</Text>
          </View>

          <View style={styles.highlightsList}>
            {HIGHLIGHT_ITEMS.map((item, index) => {
              const isLast = index === HIGHLIGHT_ITEMS.length - 1;
              return (
                <TouchableOpacity
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={item.title}
                  activeOpacity={0.7}
                  onPress={() => {
                    if (item.id === 'walk-farm') {
                      navigation?.navigate('ExperienceDetail', {
                        experienceId: 'walk-the-farm',
                      });
                    } else if (item.id === 'signature-dish') {
                      navigation?.navigate('DiningDetail', {
                        venueId: 'roots-by-syrco',
                      });
                    } else if (item.id === 'ridge-walk') {
                      navigation?.navigate('Trails');
                    }
                  }}
                  style={[
                    styles.highlightRow,
                    !isLast && styles.highlightRowBorder,
                  ]}>
                  {item.image ? (
                    <Image
                      source={item.image}
                      style={styles.highlightThumb}
                      resizeMode="cover"
                    />
                  ) : (
                    <View
                      style={[
                        styles.highlightThumb,
                        { backgroundColor: item.placeholderColor },
                      ]}
                    />
                  )}

                  <View style={styles.highlightTextBlock}>
                    <Text style={styles.highlightTitle} numberOfLines={1}>
                      {item.title}
                    </Text>
                    <Text style={styles.highlightSubtitle} numberOfLines={1}>
                      {item.category}
                      <Text style={styles.highlightDot}> · </Text>
                      {item.meta}
                    </Text>
                  </View>

                  <ChevronRightIcon color="#1C1E1B" size={14} />
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Floating Bottom Navigation */}
      {showBottomBar && (
        <BottomNavBar
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          bottomOffset={bottomInset}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: HOME_FRAME.background,
    opacity: HOME_FRAME.opacity,
  },
  scrollView: {
    flex: 1,
    backgroundColor: HOME_FRAME.background,
  },
  scrollContent: {
    minHeight: HOME_FRAME.height,
    backgroundColor: HOME_FRAME.background,
  },
  heroContainer: {
    width: '100%',
    height: 348,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    overflow: 'hidden',
    backgroundColor: '#2D2A29',
  },
  heroSlideImage: {
    height: 348,
  },
  heroTint: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(18, 22, 24, 0.24)',
  },
  heroOverlay: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    justifyContent: 'space-between',
    paddingLeft: HERO_ICON_FRAME.left,
    paddingRight: HERO_SETTINGS_ICON_FRAME.right,
    paddingBottom: 348 - HERO_ACTIVE_DOT_FRAME.top - HERO_ACTIVE_DOT_FRAME.height,
  },
  topBar: {
    paddingTop: HERO_ICON_FRAME.top,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topRightActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  heroIconButton: {
    width: HERO_ICON_FRAME.width,
    height: HERO_ICON_FRAME.height,
    opacity: HERO_ICON_FRAME.opacity,
    transform: [{ rotate: HERO_ICON_FRAME.angle }],
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroIconImage: {
    width: HERO_ICON_FRAME.width,
    height: HERO_ICON_FRAME.height,
  },
  heroSettingsButton: {
    width: HERO_SETTINGS_ICON_FRAME.width,
    height: HERO_SETTINGS_ICON_FRAME.height,
    justifyContent: 'center',
    alignItems: 'center',
  },
  heroSettingsImage: {
    width: HERO_SETTINGS_ICON_FRAME.width,
    height: HERO_SETTINGS_ICON_FRAME.height,
  },
  brandBlock: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  brandArabic: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: 1,
    lineHeight: 38,
  },
  brandLatin: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '400',
    letterSpacing: 6,
    marginTop: 2,
    fontFamily: 'serif',
  },
  heroFooter: {
    alignItems: 'center',
    gap: 16,
  },
  reserveButton: {
    backgroundColor: 'rgba(54, 62, 54, 0.78)',
    borderRadius: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  reserveButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  heroDotsImage: {
    width: HERO_ACTIVE_DOT_FRAME.stripWidth,
    height: HERO_ACTIVE_DOT_FRAME.height,
    borderRadius: HERO_ACTIVE_DOT_FRAME.borderRadius,
  },
  contentSection: {
    marginTop: 22,
    marginHorizontal: CONTENT_SECTION_FRAME.horizontalInset,
    minHeight: CONTENT_SECTION_FRAME.height,
  },
  sectionHeader: {
    marginBottom: 18,
  },
  highlightsHeader: {
    marginTop: 30,
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#1C1E1B',
    letterSpacing: -0.2,
  },
  cardsContainer: {
    height: CARDS_STRIP_FRAME.height,
    opacity: CARDS_STRIP_FRAME.opacity,
    marginRight: -CONTENT_SECTION_FRAME.horizontalInset,
  },
  cardsRow: {
    paddingRight: CONTENT_SECTION_FRAME.horizontalInset,
    alignItems: 'center',
    gap: CARD_GAP,
  },
  categoryCard: {
    width: CARD_WIDTH,
    height: CARDS_STRIP_FRAME.height,
    borderRadius: 18,
    overflow: 'hidden',
    justifyContent: 'flex-end',
  },
  categoryCardImage: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    width: '100%',
    height: '100%',
  },
  cardPlaceholderTop: {
    position: 'absolute',
    top: 0,
    right: 0,
    left: 0,
    bottom: '38%',
    opacity: 0.55,
  },
  cardBottomScrim: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
  },
  categoryCardTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  highlightsList: {
    width: '100%',
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13.5,
    gap: 14,
  },
  highlightRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E6E6E4',
  },
  highlightThumb: {
    width: 54,
    height: 44,
    borderRadius: 8,
  },
  highlightTextBlock: {
    flex: 1,
    justifyContent: 'center',
    gap: 3,
  },
  highlightTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  highlightSubtitle: {
    fontSize: 13,
    color: '#6E716D',
    fontWeight: '400',
  },
  highlightDot: {
    fontWeight: '700',
  },
});

export default HomeScreen;
