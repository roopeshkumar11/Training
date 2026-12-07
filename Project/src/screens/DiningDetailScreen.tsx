import React, { useState } from 'react';
import {
  FlatList,
  Image,
  ImageSourcePropType,
  Modal,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PdfIcon } from '../components/Icons';
import { getDiningVenueById } from '../data/dining';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const DINING_DETAIL_FRAME = {
  width: 402,
  headerHeight: 132,
  heroHeight: 256,
  background: '#FFFFFF',
} as const;

const HORIZONTAL_PADDING = 16;
const AMBIENCE_GAP = 10;

interface DiningDetailScreenProps {
  navigation?: RootTabNavigationProp<'DiningDetail'>;
  route?: {
    params?: {
      venueId?: string;
    };
  };
}

function DiningDetailScreen({ navigation, route }: DiningDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const venue = getDiningVenueById(route?.params?.venueId);

  const [activeSlide, setActiveSlide] = useState(0);
  const [previewImage, setPreviewImage] = useState<ImageSourcePropType | null>(
    null,
  );
  const [showMenuModal, setShowMenuModal] = useState(false);

  const contentWidth = Math.min(
    windowWidth > 0 ? windowWidth : DINING_DETAIL_FRAME.width,
    DINING_DETAIL_FRAME.width,
  );
  const innerWidth = contentWidth - HORIZONTAL_PADDING * 2;
  const tileWidth = Math.floor((innerWidth - AMBIENCE_GAP * 2) / 3);
  const tileHeight = Math.round(tileWidth * 1.16);
  const bottomInset = Math.max(insets.bottom, 16);

  const handleHeroMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / contentWidth);
    if (index >= 0 && index < venue.heroSlides.length) {
      setActiveSlide(index);
    }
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

          <Text style={styles.headerTitle}>{venue.headerTitle}</Text>

          {venue.supportsTableBooking ? (
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="My Bookings"
              activeOpacity={0.7}
              style={styles.bookingsButton}>
              <Text style={styles.bookingsLabel}>My Bookings</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.topBarSpacer} />
          )}
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 96 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Hero Image Carousel */}
        <View style={styles.heroContainer}>
          <FlatList
            data={venue.heroSlides}
            keyExtractor={(_, idx) => `${venue.id}-hero-${idx}`}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            bounces={false}
            onMomentumScrollEnd={handleHeroMomentumEnd}
            getItemLayout={(_, index) => ({
              length: contentWidth,
              offset: contentWidth * index,
              index,
            })}
            renderItem={({ item }) => (
              <Image
                source={item.image}
                style={[styles.heroSlideImage, { width: contentWidth }]}
                resizeMode="cover"
              />
            )}
          />

          <View pointerEvents="none" style={styles.heroScrimUpper} />
          <View pointerEvents="none" style={styles.heroScrimLower} />

          <View pointerEvents="none" style={styles.heroOverlayInfo}>
            <Text style={styles.heroTitle}>{venue.title}</Text>
            <Text style={styles.heroSubtitle}>{venue.subtitle}</Text>

            <View style={styles.dotsRow}>
              {venue.heroSlides.map((_, idx) => (
                <View
                  key={`dot-${idx}`}
                  style={[
                    styles.dot,
                    idx === activeSlide && styles.dotActive,
                  ]}
                />
              ))}
            </View>
          </View>
        </View>

        {/* Overlapping Rounded White Sheet */}
        <View style={styles.sheetContainer}>
          {/* Cuisine Highlights */}
          <Text style={styles.sectionHeading}>Cuisine Highlights</Text>
          <Text style={styles.bodyCopy}>{venue.cuisineHighlights}</Text>

          {/* Ambience 3x2 Grid */}
          <Text style={[styles.sectionHeading, styles.ambienceHeading]}>
            Ambience
          </Text>
          <View style={styles.ambienceGrid}>
            {venue.ambience.map(tile => {
              const scaledWidth = Math.max(
                tileWidth,
                tileHeight * tile.aspectRatio,
              );
              const maxOffset = Math.max(0, scaledWidth - tileWidth);
              const offsetLeft = -maxOffset * tile.focalX;

              return (
                <TouchableOpacity
                  key={tile.id}
                  accessibilityRole="button"
                  accessibilityLabel={tile.label}
                  activeOpacity={0.88}
                  onPress={() => setPreviewImage(tile.image)}
                  style={[
                    styles.ambienceTile,
                    { width: tileWidth, height: tileHeight },
                  ]}>
                  <Image
                    source={tile.image}
                    style={[
                      styles.ambienceImage,
                      {
                        width: scaledWidth,
                        height: tileHeight,
                        marginLeft: offsetLeft,
                      },
                    ]}
                    resizeMode="cover"
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Operating Hours */}
          {venue.singleOperatingHours ? (
            <View style={styles.hoursSingleCard}>
              <Text style={styles.hoursHeadingSingle}>Operating Hours</Text>
              <Text style={styles.hoursSingleValue}>
                {venue.singleOperatingHours}
              </Text>
            </View>
          ) : (
            <View style={styles.hoursCard}>
              <Text style={styles.hoursHeading}>Operating Hours</Text>
              <View style={styles.hoursList}>
                {venue.operatingHours.map(row => (
                  <View key={row.label} style={styles.hoursRow}>
                    <Text style={styles.hoursLabel}>{row.label}</Text>
                    <Text style={styles.hoursValue}>{row.hours}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        {venue.supportsTableBooking ? (
          <>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="View Menu"
              activeOpacity={0.8}
              onPress={() => setShowMenuModal(true)}
              style={styles.menuButton}>
              <PdfIcon color="#1C1E1B" size={17} />
              <Text style={styles.menuButtonText}>View Menu</Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Book a Table"
              activeOpacity={0.85}
              onPress={() =>
                navigation?.navigate('SelectReservationDetails', {
                  venueId: venue.id,
                })
              }
              style={styles.bookButton}>
              <Text style={styles.bookButtonText}>Book a Table</Text>
            </TouchableOpacity>
          </>
        ) : (
          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="View Menu"
            activeOpacity={0.85}
            onPress={() => setShowMenuModal(true)}
            style={styles.singleMenuButton}>
            <PdfIcon color="#FFFFFF" size={17} />
            <Text style={styles.singleMenuButtonText}>View Menu</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* Ambience Full-Screen Preview Modal */}
      <Modal
        visible={previewImage !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewImage(null)}>
        <Pressable
          style={styles.imageModalBackdrop}
          onPress={() => setPreviewImage(null)}>
          {previewImage && (
            <Image
              source={previewImage}
              style={styles.imageModalContent}
              resizeMode="contain"
            />
          )}
        </Pressable>
      </Modal>

      {/* Menu Preview Modal */}
      <Modal
        visible={showMenuModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowMenuModal(false)}>
        <Pressable
          style={styles.sheetModalBackdrop}
          onPress={() => setShowMenuModal(false)}>
          <Pressable style={styles.menuModalCard} onPress={() => {}}>
            <View style={styles.menuModalHeader}>
              <Text style={styles.menuModalTitle}>
                {`${venue.title} — Menu`}
              </Text>
              <TouchableOpacity
                accessibilityRole="button"
                accessibilityLabel="Close menu"
                onPress={() => setShowMenuModal(false)}
                style={styles.closeCircleButton}>
                <Text style={styles.closeGlyph}>×</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.menuItemsList}>
              {venue.menuPreview.map(dish => (
                <View key={dish.name} style={styles.menuItemRow}>
                  <View style={styles.menuItemInfo}>
                    <Text style={styles.menuItemName}>{dish.name}</Text>
                    <Text style={styles.menuItemDesc}>{dish.description}</Text>
                  </View>
                  <Text style={styles.menuItemPrice}>{dish.price}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Close"
              activeOpacity={0.85}
              onPress={() => setShowMenuModal(false)}
              style={styles.modalPrimaryButton}>
              <Text style={styles.modalPrimaryButtonText}>Close</Text>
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
    backgroundColor: DINING_DETAIL_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: DINING_DETAIL_FRAME.width,
    alignSelf: 'center',
    height: DINING_DETAIL_FRAME.headerHeight,
    backgroundColor: '#EAE8DC',
    paddingTop: 74,
    paddingHorizontal: HORIZONTAL_PADDING,
    justifyContent: 'flex-start',
    zIndex: 2,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    position: 'relative',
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
  bookingsButton: {
    paddingVertical: 2,
  },
  topBarSpacer: {
    width: 32,
  },
  bookingsLabel: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    color: '#4A4D48',
  },
  scrollView: {
    flex: 1,
    backgroundColor: DINING_DETAIL_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: DINING_DETAIL_FRAME.width,
    alignSelf: 'center',
    backgroundColor: DINING_DETAIL_FRAME.background,
  },
  heroContainer: {
    width: '100%',
    height: DINING_DETAIL_FRAME.heroHeight,
    backgroundColor: '#1E1D1B',
    position: 'relative',
  },
  heroSlideImage: {
    height: DINING_DETAIL_FRAME.heroHeight,
  },
  heroScrimUpper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '46%',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  heroScrimLower: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '34%',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  heroOverlayInfo: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 32,
  },
  heroTitle: {
    fontSize: 21,
    lineHeight: 26,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroSubtitle: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.88)',
    marginTop: 2,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginTop: 10,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
  },
  dotActive: {
    width: 16,
    backgroundColor: '#FFFFFF',
  },
  sheetContainer: {
    marginTop: -22,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 22,
  },
  sectionHeading: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 8,
  },
  bodyCopy: {
    fontSize: 13,
    lineHeight: 19.5,
    fontWeight: '400',
    color: '#7A7D79',
  },
  ambienceHeading: {
    marginTop: 20,
    marginBottom: 12,
  },
  ambienceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: AMBIENCE_GAP,
  },
  ambienceTile: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E8E5DD',
  },
  ambienceImage: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
  hoursCard: {
    marginTop: 20,
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    padding: 16,
    gap: 10,
  },
  hoursSingleCard: {
    marginTop: 20,
    borderRadius: 14,
    backgroundColor: '#F7F7F5',
    paddingHorizontal: 16,
    paddingVertical: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  hoursHeadingSingle: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  hoursSingleValue: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: '#3A3D39',
  },
  hoursHeading: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 2,
  },
  hoursList: {
    gap: 8,
  },
  hoursRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  hoursLabel: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '400',
    color: '#6E716D',
  },
  hoursValue: {
    fontSize: 12.5,
    lineHeight: 17,
    fontWeight: '400',
    color: '#3A3D39',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: DINING_DETAIL_FRAME.width,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 14,
    flexDirection: 'row',
    gap: 12,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 10,
  },
  menuButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#F5F5F3',
    borderWidth: 1,
    borderColor: '#EAEAE6',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  menuButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  bookButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  singleMenuButton: {
    flex: 1,
    height: 50,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  singleMenuButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  imageModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  imageModalContent: {
    width: '100%',
    height: '75%',
  },
  sheetModalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.36)',
    justifyContent: 'flex-end',
  },
  menuModalCard: {
    width: '100%',
    maxWidth: DINING_DETAIL_FRAME.width,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 20,
    gap: 16,
  },
  menuModalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuModalTitle: {
    fontSize: 16.5,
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
  menuItemsList: {
    gap: 12,
  },
  menuItemRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 12,
    paddingBottom: 10,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#EAEAE7',
  },
  menuItemInfo: {
    flex: 1,
    gap: 3,
  },
  menuItemName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  menuItemDesc: {
    fontSize: 12.5,
    lineHeight: 17,
    color: '#7A7D79',
  },
  menuItemPrice: {
    fontSize: 13.5,
    fontWeight: '600',
    color: '#2A3630',
  },
  modalPrimaryButton: {
    width: '100%',
    height: 46,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalPrimaryButtonText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default DiningDetailScreen;
