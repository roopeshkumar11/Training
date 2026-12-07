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
import { getExperienceById } from '../data/experiences';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');

export const EXPERIENCE_DETAIL_FRAME = {
  width: 402,
  heroHeight: 374,
  background: '#FFFFFF',
} as const;

type GalleryTab = 'photos' | 'videos';

function PhotosTabIcon({ active }: { active: boolean }) {
  const color = active ? '#1C1E1B' : '#8E918D';
  return (
    <View style={[styles.tabIconBox, { borderColor: color }]}>
      <View style={styles.tabIconGridRow}>
        <View style={[styles.tabIconCell, { borderColor: color }]} />
        <View style={[styles.tabIconCell, { borderColor: color }]} />
      </View>
      <View style={styles.tabIconGridRow}>
        <View style={[styles.tabIconCell, { borderColor: color }]} />
        <View style={[styles.tabIconCell, { borderColor: color }]} />
      </View>
    </View>
  );
}

function VideosTabIcon({ active }: { active: boolean }) {
  const color = active ? '#1C1E1B' : '#8E918D';
  return (
    <View style={[styles.videoIconBox, { borderColor: color }]}>
      <View style={[styles.videoPlayTriangle, { borderLeftColor: color }]} />
    </View>
  );
}

interface ExperienceDetailScreenProps {
  navigation?: RootTabNavigationProp<'ExperienceDetail'>;
  route?: {
    params?: {
      experienceId?: string;
    };
  };
}

function ExperienceDetailScreen({
  navigation,
  route,
}: ExperienceDetailScreenProps) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const experience = getExperienceById(route?.params?.experienceId);

  const [activeSlide, setActiveSlide] = useState(0);
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  const [galleryTab, setGalleryTab] = useState<GalleryTab>('photos');
  const [previewPhoto, setPreviewPhoto] =
    useState<ImageSourcePropType | null>(null);

  const contentWidth = Math.min(
    windowWidth > 0 ? windowWidth : EXPERIENCE_DETAIL_FRAME.width,
    EXPERIENCE_DETAIL_FRAME.width,
  );
  const bottomInset = Math.max(insets.bottom, 16);
  const topButtonOffset = Math.max(insets.top + 10, 52);

  const handleHeroMomentumEnd = (
    event: NativeSyntheticEvent<NativeScrollEvent>,
  ) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / contentWidth);
    if (index >= 0 && index < experience.heroSlides.length) {
      setActiveSlide(index);
    }
  };

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 92 },
        ]}
        showsVerticalScrollIndicator={false}>
        {/* Top Hero Image Carousel */}
        <View style={styles.heroContainer}>
          <FlatList
            data={experience.heroSlides}
            keyExtractor={(_, idx) => `${experience.id}-slide-${idx}`}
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
                source={item}
                style={[styles.heroSlideImage, { width: contentWidth }]}
                resizeMode="cover"
              />
            )}
          />

          {/* Bottom Scrim + Hero Title / Price */}
          <View pointerEvents="none" style={styles.heroScrimUpper} />
          <View pointerEvents="none" style={styles.heroScrimLower} />

          <TouchableOpacity
            accessibilityRole="button"
            accessibilityLabel="Back"
            activeOpacity={0.8}
            onPress={() => navigation?.goBack()}
            style={[styles.backButton, { top: topButtonOffset }]}>
            <Image
              source={BACK_ICON_IMAGE}
              style={styles.backButtonImage}
              resizeMode="contain"
            />
          </TouchableOpacity>

          <View pointerEvents="none" style={styles.heroBottomInfo}>
            <View style={styles.heroTitleBlock}>
              <Text style={styles.heroTitle}>{experience.detailTitle}</Text>
              <Text style={styles.heroLocation}>{experience.location}</Text>
            </View>
            <Text style={styles.heroPrice}>{experience.price}</Text>
          </View>
        </View>

        {/* Overlapping Rounded White Content Sheet */}
        <View style={styles.sheetContainer}>
          {/* Hero Pagination Indicator */}
          <View style={styles.dotsRow}>
            {experience.heroSlides.map((_, idx) => {
              const isActive = idx === activeSlide;
              return (
                <View
                  key={`dot-${idx}`}
                  style={[styles.dot, isActive && styles.dotActive]}
                />
              );
            })}
          </View>

          {/* Description */}
          <Text style={styles.sectionHeading}>Description</Text>
          <Text style={styles.descriptionText}>
            {descriptionExpanded
              ? `${experience.fullDescription} `
              : `${experience.shortDescription} `}
            <Text
              accessibilityRole="button"
              onPress={() => setDescriptionExpanded(prev => !prev)}
              style={styles.readMoreText}>
              {descriptionExpanded ? 'Show Less' : '...Read More'}
            </Text>
          </Text>

          {/* Duration & Location Split Card */}
          <View style={styles.metaCard}>
            <View style={styles.metaColumn}>
              <Text style={styles.metaLabel}>Duration</Text>
              <Text style={styles.metaValue}>{experience.duration}</Text>
            </View>

            <View style={styles.metaDivider} />

            <View style={styles.metaColumn}>
              <Text style={styles.metaLabel}>Location</Text>
              <Text style={styles.metaValue}>{experience.location}</Text>
            </View>
          </View>

          {/* Inclusions Card */}
          <View style={styles.inclusionsCard}>
            <Text style={styles.inclusionsHeading}>Inclusions</Text>
            <View style={styles.bulletList}>
              {experience.inclusions.map(inclusion => (
                <View key={inclusion} style={styles.bulletRow}>
                  <Text style={styles.bulletDot}>•</Text>
                  <Text style={styles.bulletText}>{inclusion}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* Gallery */}
          <Text style={styles.galleryHeading}>Gallery</Text>

          <View style={styles.galleryTabsRow}>
            <TouchableOpacity
              accessibilityRole="tab"
              accessibilityState={{ selected: galleryTab === 'photos' }}
              activeOpacity={0.75}
              onPress={() => setGalleryTab('photos')}
              style={[
                styles.galleryTab,
                galleryTab === 'photos' && styles.galleryTabActive,
              ]}>
              <PhotosTabIcon active={galleryTab === 'photos'} />
              <Text
                style={[
                  styles.galleryTabText,
                  galleryTab === 'photos' && styles.galleryTabTextActive,
                ]}>
                Photos
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              accessibilityRole="tab"
              accessibilityState={{ selected: galleryTab === 'videos' }}
              activeOpacity={0.75}
              onPress={() => setGalleryTab('videos')}
              style={[
                styles.galleryTab,
                galleryTab === 'videos' && styles.galleryTabActive,
              ]}>
              <VideosTabIcon active={galleryTab === 'videos'} />
              <Text
                style={[
                  styles.galleryTabText,
                  galleryTab === 'videos' && styles.galleryTabTextActive,
                ]}>
                Videos
              </Text>
            </TouchableOpacity>
          </View>

          {galleryTab === 'photos' ? (
            <View style={styles.galleryGrid}>
              {experience.galleryPhotos.map((photo, idx) => (
                <TouchableOpacity
                  key={`${experience.id}-photo-${idx}`}
                  accessibilityRole="button"
                  accessibilityLabel={`Preview photo ${idx + 1}`}
                  activeOpacity={0.85}
                  onPress={() => setPreviewPhoto(photo)}
                  style={styles.galleryTile}>
                  <Image
                    source={photo}
                    style={styles.galleryImage}
                    resizeMode="cover"
                  />
                </TouchableOpacity>
              ))}
            </View>
          ) : (
            <View style={styles.videoPlaceholderCard}>
              <Image
                source={experience.image}
                style={styles.videoThumbImage}
                resizeMode="cover"
              />
              <View style={styles.videoOverlay}>
                <View style={styles.videoPlayBadge}>
                  <View style={styles.videoPlayLargeTriangle} />
                </View>
                <Text style={styles.videoCaption}>
                  {experience.detailTitle} — Preview Clip
                </Text>
              </View>
            </View>
          )}
        </View>
      </ScrollView>

      {/* Sticky Bottom Book Experience Bar */}
      <View
        style={[
          styles.bottomFooter,
          { paddingBottom: bottomInset + 8 },
        ]}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Book Experience"
          activeOpacity={0.85}
          onPress={() =>
            navigation?.navigate('SelectDateTime', {
              experienceId: experience.id,
            })
          }
          style={styles.bookButton}>
          <Text style={styles.bookButtonText}>Book Experience</Text>
        </TouchableOpacity>
      </View>

      {/* Full-Screen Photo Preview Modal */}
      <Modal
        visible={previewPhoto !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setPreviewPhoto(null)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setPreviewPhoto(null)}>
          {previewPhoto && (
            <Image
              source={previewPhoto}
              style={styles.modalImage}
              resizeMode="contain"
            />
          )}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: EXPERIENCE_DETAIL_FRAME.background,
  },
  scrollView: {
    flex: 1,
    backgroundColor: EXPERIENCE_DETAIL_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: EXPERIENCE_DETAIL_FRAME.width,
    alignSelf: 'center',
    backgroundColor: EXPERIENCE_DETAIL_FRAME.background,
  },
  heroContainer: {
    width: '100%',
    height: EXPERIENCE_DETAIL_FRAME.heroHeight,
    backgroundColor: '#1E1D1B',
    position: 'relative',
  },
  heroSlideImage: {
    height: EXPERIENCE_DETAIL_FRAME.heroHeight,
  },
  heroScrimUpper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '48%',
    backgroundColor: 'rgba(0, 0, 0, 0.22)',
  },
  heroScrimLower: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '34%',
    backgroundColor: 'rgba(0, 0, 0, 0.48)',
  },
  backButton: {
    position: 'absolute',
    left: 16,
    width: 34,
    height: 34,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
    elevation: 4,
  },
  backButtonImage: {
    width: 34,
    height: 34,
  },
  heroBottomInfo: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 40,
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: 12,
  },
  heroTitleBlock: {
    flex: 1,
    gap: 3,
  },
  heroTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  heroLocation: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: 'rgba(255, 255, 255, 0.88)',
  },
  heroPrice: {
    fontSize: 20,
    lineHeight: 26,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  sheetContainer: {
    marginTop: -24,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    marginBottom: 14,
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#D6D5D0',
  },
  dotActive: {
    width: 14,
    backgroundColor: '#4A3830',
  },
  sectionHeading: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 8,
  },
  descriptionText: {
    fontSize: 13,
    lineHeight: 19.5,
    fontWeight: '400',
    color: '#7A7D79',
  },
  readMoreText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  metaCard: {
    marginTop: 16,
    borderRadius: 12,
    backgroundColor: '#F7F7F5',
    paddingVertical: 14,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaColumn: {
    flex: 1,
    gap: 3,
  },
  metaLabel: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '400',
    color: '#8E918D',
  },
  metaValue: {
    fontSize: 13.5,
    lineHeight: 18,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  metaDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#E4E4E1',
    marginHorizontal: 16,
  },
  inclusionsCard: {
    marginTop: 14,
    borderRadius: 12,
    backgroundColor: '#F7F7F5',
    padding: 16,
  },
  inclusionsHeading: {
    fontSize: 14.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
    marginBottom: 10,
  },
  bulletList: {
    gap: 6,
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 8,
  },
  bulletDot: {
    fontSize: 12.5,
    lineHeight: 18,
    color: '#6E716D',
  },
  bulletText: {
    flex: 1,
    fontSize: 12.5,
    lineHeight: 18,
    color: '#6E716D',
  },
  galleryHeading: {
    fontSize: 15,
    lineHeight: 20,
    fontWeight: '600',
    color: '#1C1E1B',
    marginTop: 20,
    marginBottom: 10,
  },
  galleryTabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginBottom: 14,
  },
  galleryTab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingBottom: 6,
    borderBottomWidth: 1.5,
    borderBottomColor: 'transparent',
  },
  galleryTabActive: {
    borderBottomColor: '#1C1E1B',
  },
  galleryTabText: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '400',
    color: '#8E918D',
  },
  galleryTabTextActive: {
    fontWeight: '500',
    color: '#1C1E1B',
  },
  tabIconBox: {
    width: 14,
    height: 14,
    borderRadius: 2.5,
    borderWidth: 1.2,
    padding: 2,
    justifyContent: 'space-between',
  },
  tabIconGridRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tabIconCell: {
    width: 3.5,
    height: 3.5,
    borderWidth: 1,
    borderRadius: 0.5,
  },
  videoIconBox: {
    width: 15,
    height: 12,
    borderRadius: 2.5,
    borderWidth: 1.2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlayTriangle: {
    width: 0,
    height: 0,
    borderTopWidth: 3,
    borderBottomWidth: 3,
    borderLeftWidth: 5,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    marginLeft: 1,
  },
  galleryGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  galleryTile: {
    flex: 1,
    aspectRatio: 0.78,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#E8E5DD',
  },
  galleryImage: {
    width: '100%',
    height: '100%',
  },
  videoPlaceholderCard: {
    height: 164,
    borderRadius: 14,
    overflow: 'hidden',
    backgroundColor: '#1C1E1B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoThumbImage: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    opacity: 0.72,
  },
  videoOverlay: {
    alignItems: 'center',
    gap: 10,
  },
  videoPlayBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlayLargeTriangle: {
    width: 0,
    height: 0,
    borderTopWidth: 7,
    borderBottomWidth: 7,
    borderLeftWidth: 12,
    borderTopColor: 'transparent',
    borderBottomColor: 'transparent',
    borderLeftColor: '#1C1E1B',
    marginLeft: 3,
  },
  videoCaption: {
    fontSize: 13,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  bottomFooter: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    width: '100%',
    maxWidth: EXPERIENCE_DETAIL_FRAME.width,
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
  bookButton: {
    width: '100%',
    height: 52,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  bookButtonText: {
    fontSize: 15,
    fontWeight: '500',
    color: '#FFFFFF',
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

export default ExperienceDetailScreen;
