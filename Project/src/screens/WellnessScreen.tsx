import React, { useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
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
import BottomNavBar, { NavTabKey } from '../components/BottomNavBar';
import {
  ConsultationCalendarIcon,
  WhatsAppIcon,
} from '../components/Icons';

const WELLNESS_HERO_IMAGE = require('../assets/images/wellness-hero.png');
const GALLERY_IMAGE_1 = require('../assets/images/wellness-gallery-1.jpg');
const GALLERY_IMAGE_2 = require('../assets/images/wellness-gallery-2.jpg');
const GALLERY_IMAGE_3 = require('../assets/images/wellness-gallery-3.jpg');
const GALLERY_IMAGE_4 = require('../assets/images/wellness-gallery-4.jpg');

// Reference Figma frame metrics provided for Wellness Screen
export const WELLNESS_FRAME = {
  width: 402,
  height: 1336,
  angle: '0deg',
  opacity: 1,
  background: '#FFFFFF',
} as const;

// Reference Figma frame metrics for Wellness Header Bar
export const WELLNESS_HEADER_FRAME = {
  width: 402,
  height: 132,
  angle: '0deg',
  opacity: 1,
  background: '#EAE8DC',
} as const;

// Reference Figma frame metrics for Wellness Hero Banner container (top: 132px)
export const WELLNESS_HERO_FRAME = {
  width: 402,
  height: 385,
  angle: '0deg',
  opacity: 1,
  top: 132,
  imageOffsetTop: -18,
} as const;

const HERO_VISIBLE_HEIGHT = WELLNESS_HERO_FRAME.height;
const HERO_BOTTOM_Y = WELLNESS_HERO_FRAME.top + HERO_VISIBLE_HEIGHT;

// Reference Figma frame metrics for the overlapping white sheet
export const WELLNESS_SHEET_FRAME = {
  width: 402,
  height: 817.3421020507812,
  angle: '0deg',
  opacity: 1,
  top: 467.66,
  borderTopLeftRadius: 30,
  borderTopRightRadius: 30,
  overlap: HERO_BOTTOM_Y - 467.66,
  horizontalPadding: 16,
} as const;

// Reference Figma frame metrics for Intro copy block
export const WELLNESS_INTRO_FRAME = {
  width: 370,
  height: 233,
} as const;

interface GalleryItem {
  id: string;
  image: ImageSourcePropType;
  label: string;
  aspectRatio: number;
  /** Horizontal crop position in [0, 1]: 0 = left edge, 0.5 = center, 1 = right edge. */
  focalX: number;
}

const WELLNESS_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gallery-1',
    image: GALLERY_IMAGE_1,
    label: 'Linen wellness attire',
    aspectRatio: 960 / 540,
    focalX: 0.06,
  },
  {
    id: 'gallery-2',
    image: GALLERY_IMAGE_2,
    label: 'Quiet lounge sanctuary',
    aspectRatio: 960 / 540,
    focalX: 0.98,
  },
  {
    id: 'gallery-3',
    image: GALLERY_IMAGE_3,
    label: 'Candlelit treatment suite',
    aspectRatio: 1002 / 563,
    focalX: 0.9,
  },
  {
    id: 'gallery-4',
    image: GALLERY_IMAGE_4,
    label: 'Wellness at SAIJ pavilion',
    aspectRatio: 998 / 563,
    focalX: 0.62,
  },
];

const GALLERY_GAP = 10;

interface WellnessScreenProps {
  activeTab?: NavTabKey;
  onSelectTab?: (tab: NavTabKey) => void;
  showBottomBar?: boolean;
}

function WellnessScreen({
  activeTab = 'wellness',
  onSelectTab,
  showBottomBar = false,
}: WellnessScreenProps) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const [previewItem, setPreviewItem] = useState<GalleryItem | null>(null);

  const bottomInset = Math.max(insets.bottom, 12);
  const contentWidth = Math.min(
    windowWidth > 0 ? windowWidth : WELLNESS_FRAME.width,
    WELLNESS_FRAME.width,
  );
  const innerWidth =
    contentWidth - WELLNESS_SHEET_FRAME.horizontalPadding * 2;
  const galleryTileWidth = (innerWidth - GALLERY_GAP * 2) / 3;
  const galleryTileHeight = Math.round(galleryTileWidth * 1.24);

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      {/* Top Header (402 x 132) */}
      <View style={styles.headerContainer}>
        <Text style={styles.headerTitle}>Wellness</Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 96 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Wellness Hero Banner */}
        <View style={styles.heroWrapper}>
          <Image
            source={WELLNESS_HERO_IMAGE}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>

        {/* Overlapping White Content Sheet (402 x 817.34) */}
        <View style={styles.sheetContainer}>
          {/* Intro Copy Block (370 x 233) */}
          <View style={styles.introBlock}>
            <Text style={styles.introHeading}>
              Wellness that begins with you.
            </Text>

            <View style={styles.introParagraphs}>
              <Text style={styles.introBody}>
                Wellness at SAIJ is personal. There is no fixed treatment menu
                and no standard routine.
              </Text>

              <Text style={styles.introBody}>
                Every experience begins with a conversation about how you feel,
                what you need and where you would like the focus to be.
              </Text>

              <Text style={styles.introBody}>
                From there, our wellness team creates a treatment around you,
                bringing together therapeutic bodywork, mindful practices and
                time to rest.
              </Text>
            </View>
          </View>

          {/* Gallery */}
          <Text style={styles.galleryHeading}>Gallery</Text>

          <View style={styles.galleryGrid}>
            {WELLNESS_GALLERY_ITEMS.map(item => {
              const scaledWidth = galleryTileHeight * item.aspectRatio;
              const maxOffset = Math.max(0, scaledWidth - galleryTileWidth);
              const offsetLeft = -maxOffset * item.focalX;

              return (
                <TouchableOpacity
                  key={item.id}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  activeOpacity={0.88}
                  onPress={() => setPreviewItem(item)}
                  style={[
                    styles.galleryTile,
                    {
                      width: galleryTileWidth,
                      height: galleryTileHeight,
                    },
                  ]}>
                  <Image
                    source={item.image}
                    style={[
                      styles.galleryImage,
                      {
                        width: scaledWidth,
                        height: galleryTileHeight,
                        marginLeft: offsetLeft,
                      },
                    ]}
                    resizeMode="cover"
                  />
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Bottom Consultation Action Cards */}
          <View style={styles.actionsRow}>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Connect on Whatsapp"
              activeOpacity={0.8}
              style={styles.actionCard}>
              <View style={styles.actionIconBadge}>
                <WhatsAppIcon color="#25D366" size={18} />
              </View>
              <Text style={styles.actionCardText}>Connect on Whatsapp</Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel="Book a Consultation"
              activeOpacity={0.8}
              style={styles.actionCard}>
              <View style={styles.actionIconBadge}>
                <ConsultationCalendarIcon color="#2A3630" size={18} />
              </View>
              <Text style={styles.actionCardText}>Book a Consultation</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Gallery Image Preview Modal */}
      <Modal
        visible={previewItem !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewItem(null)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setPreviewItem(null)}>
          {previewItem && (
            <Image
              source={previewItem.image}
              style={styles.modalImage}
              resizeMode="contain"
            />
          )}
        </Pressable>
      </Modal>

      {showBottomBar && onSelectTab && (
        <BottomNavBar
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          bottomOffset={bottomInset}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: WELLNESS_FRAME.background,
    opacity: WELLNESS_FRAME.opacity,
  },
  headerContainer: {
    width: '100%',
    maxWidth: WELLNESS_HEADER_FRAME.width,
    alignSelf: 'center',
    height: WELLNESS_HEADER_FRAME.height,
    backgroundColor: WELLNESS_HEADER_FRAME.background,
    opacity: WELLNESS_HEADER_FRAME.opacity,
    transform: [{ rotate: WELLNESS_HEADER_FRAME.angle }],
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 24,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#DCD9CC',
    zIndex: 2,
  },
  headerTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
    letterSpacing: -0.2,
  },
  scrollView: {
    flex: 1,
    backgroundColor: WELLNESS_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: WELLNESS_FRAME.width,
    alignSelf: 'center',
    minHeight: WELLNESS_FRAME.height - WELLNESS_HEADER_FRAME.height,
    backgroundColor: WELLNESS_FRAME.background,
    overflow: 'hidden',
  },
  heroWrapper: {
    width: '100%',
    height: HERO_VISIBLE_HEIGHT,
    opacity: WELLNESS_HERO_FRAME.opacity,
    transform: [{ rotate: WELLNESS_HERO_FRAME.angle }],
    backgroundColor: '#0A0A0A',
    overflow: 'hidden',
  },
  heroImage: {
    width: '100%',
    height: WELLNESS_HERO_FRAME.height - WELLNESS_HERO_FRAME.imageOffsetTop,
    marginTop: WELLNESS_HERO_FRAME.imageOffsetTop,
  },
  sheetContainer: {
    width: '100%',
    minHeight: WELLNESS_SHEET_FRAME.height,
    marginTop: -WELLNESS_SHEET_FRAME.overlap,
    borderTopLeftRadius: WELLNESS_SHEET_FRAME.borderTopLeftRadius,
    borderTopRightRadius: WELLNESS_SHEET_FRAME.borderTopRightRadius,
    opacity: WELLNESS_SHEET_FRAME.opacity,
    transform: [{ rotate: WELLNESS_SHEET_FRAME.angle }],
    backgroundColor: WELLNESS_FRAME.background,
    paddingTop: 24,
    paddingHorizontal: WELLNESS_SHEET_FRAME.horizontalPadding,
  },
  introBlock: {
    width: '100%',
    maxWidth: WELLNESS_INTRO_FRAME.width,
    minHeight: WELLNESS_INTRO_FRAME.height,
  },
  introHeading: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#1C1E1B',
    letterSpacing: -0.2,
    marginBottom: 12,
  },
  introParagraphs: {
    gap: 14,
  },
  introBody: {
    fontSize: 13.5,
    lineHeight: 19,
    fontWeight: '400',
    color: '#7A7D79',
  },
  galleryHeading: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    color: '#1C1E1B',
    marginTop: 22,
    marginBottom: 14,
  },
  galleryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GALLERY_GAP,
  },
  galleryTile: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E8E5DD',
  },
  galleryImage: {
    height: '100%',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#F7F6F0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    justifyContent: 'center',
    gap: 10,
  },
  actionIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 7,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionCardText: {
    fontSize: 12.5,
    lineHeight: 16,
    fontWeight: '500',
    color: '#1C1E1B',
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.88)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalImage: {
    width: '100%',
    height: '75%',
  },
});

export default WellnessScreen;
