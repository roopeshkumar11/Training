import React, { useMemo, useState } from 'react';
import {
  Image,
  ImageSourcePropType,
  Modal,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ClockIcon, StoriesIcon } from '../components/Icons';
import { RootTabNavigationProp } from '../navigation/types';

const BACK_ICON_IMAGE = require('../assets/images/icon-back.png');
const IMG_ANCIENT_FOREST = require('../assets/images/story-ancient-forest.jpg');
const IMG_MOUNTAIN_WHISPERS = require('../assets/images/story-mountain-whispers.jpg');
const IMG_GOLDEN_HOUR = require('../assets/images/story-golden-hour.jpg');

export const STORIES_FRAME = {
  width: 402,
  background: '#FFFFFF',
} as const;

type StoryCategory = 'All' | 'Roots' | 'Wild' | 'Stillness' | 'Light';

const STORY_CATEGORIES: StoryCategory[] = [
  'All',
  'Roots',
  'Wild',
  'Stillness',
  'Light',
];

interface StoryItem {
  id: string;
  title: string;
  category: Exclude<StoryCategory, 'All'>;
  author: string;
  readTime: string;
  image: ImageSourcePropType;
  body: string;
}

const STORY_ITEMS: StoryItem[] = [
  {
    id: 'ancient-forest-path',
    title: 'The Ancient Forest Path',
    category: 'Roots',
    author: 'by Maya Sharma',
    readTime: '5 min read',
    image: IMG_ANCIENT_FOREST,
    body: 'Beneath the towering limestone cliffs of Jebel Jais, pocketed groves of date palms and wild mountain flora thrive where seasonal rainwater gathers. Walking these ancient stone paths at dawn reveals centuries-old terraces tended by mountain communities.',
  },
  {
    id: 'mountain-whispers',
    title: 'Mountain Whispers',
    category: 'Wild',
    author: 'by Arjun Patel',
    readTime: '10 min read',
    image: IMG_MOUNTAIN_WHISPERS,
    body: 'As afternoon mist drifts across the Hajar ridges, acacia trees stand rooted in weathered stone. Listening closely to the wind through the canyons reminds travelers how quiet endurance shapes life at altitude.',
  },
  {
    id: 'chasing-golden-hour',
    title: 'Chasing Golden Hour',
    category: 'Light',
    author: 'by Vikram Sigh',
    readTime: '136 mins',
    image: IMG_GOLDEN_HOUR,
    body: 'When the sun drops toward the western horizon, the rugged peaks glow deep amber and copper. Pausing on the ridge overlook offers an unhurried moment to watch daylight soften across the valley.',
  },
];

const HORIZONTAL_PADDING = 16;

interface SaijStoriesScreenProps {
  navigation?: RootTabNavigationProp<'SaijStories'>;
}

function SaijStoriesScreen({ navigation }: SaijStoriesScreenProps) {
  const insets = useSafeAreaInsets();
  const { width: windowWidth } = useWindowDimensions();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<StoryCategory>('All');
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);

  const bottomInset = Math.max(insets.bottom, 16);
  const contentWidth = Math.min(
    windowWidth > 0 ? windowWidth : STORIES_FRAME.width,
    STORIES_FRAME.width,
  );
  const cardWidth = contentWidth - HORIZONTAL_PADDING * 2;

  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return STORY_ITEMS.filter(item => {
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
        item.author.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query)
      );
    });
  }, [searchQuery, selectedCategory]);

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

          <Text style={styles.headerTitle}>SAIJ Stories</Text>

          <View style={styles.topBarSpacer} />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: bottomInset + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchWrapper}>
          <TextInput
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search..."
            placeholderTextColor="#8E918D"
            returnKeyType="search"
            clearButtonMode="while-editing"
            accessibilityLabel="Search stories"
            style={styles.searchInput}
          />
        </View>

        {/* Horizontal Category Chips */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.chipsRow}
          style={styles.chipsScroll}>
          {STORY_CATEGORIES.map(category => {
            const isSelected = selectedCategory === category;
            return (
              <TouchableOpacity
                key={category}
                accessibilityRole="tab"
                accessibilityState={{ selected: isSelected }}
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

        {/* Story Cards List */}
        <View style={styles.cardsList}>
          {filteredStories.length > 0 ? (
            filteredStories.map(story => (
              <TouchableOpacity
                key={story.id}
                accessibilityRole="button"
                accessibilityLabel={story.title}
                activeOpacity={0.9}
                onPress={() => setActiveStory(story)}
                style={[styles.storyCard, { width: cardWidth }]}>
                <Image
                  source={story.image}
                  style={[styles.storyImage, { width: cardWidth }]}
                  resizeMode="cover"
                />
                <View pointerEvents="none" style={styles.scrimUpper} />
                <View pointerEvents="none" style={styles.scrimLower} />

                <View style={styles.cardFooter}>
                  <View style={styles.titleRow}>
                    <Text style={styles.storyTitle} numberOfLines={1}>
                      {story.title}
                    </Text>
                    <View style={styles.categoryBadge}>
                      <Text style={styles.categoryBadgeText}>
                        {story.category}
                      </Text>
                    </View>
                  </View>

                  <View style={styles.metaRow}>
                    <StoriesIcon
                      color="rgba(255, 255, 255, 0.88)"
                      size={13}
                    />
                    <Text style={styles.metaText}>{story.author}</Text>
                  </View>

                  <View style={styles.metaRow}>
                    <ClockIcon color="rgba(255, 255, 255, 0.88)" size={13} />
                    <Text style={styles.metaText}>{story.readTime}</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>No stories match your filter.</Text>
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

      {/* Story Reader Modal */}
      <Modal
        visible={activeStory !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setActiveStory(null)}>
        <Pressable
          style={styles.modalBackdrop}
          onPress={() => setActiveStory(null)}>
          {activeStory && (
            <Pressable style={styles.readerSheet} onPress={() => {}}>
              <Image
                source={activeStory.image}
                style={styles.readerImage}
                resizeMode="cover"
              />
              <View style={styles.readerContent}>
                <View style={styles.readerMetaRow}>
                  <View style={styles.readerCategoryPill}>
                    <Text style={styles.readerCategoryText}>
                      {activeStory.category}
                    </Text>
                  </View>
                  <Text style={styles.readerMetaText}>
                    {`${activeStory.author} · ${activeStory.readTime}`}
                  </Text>
                </View>

                <Text style={styles.readerTitle}>{activeStory.title}</Text>
                <Text style={styles.readerBody}>{activeStory.body}</Text>

                <TouchableOpacity
                  accessibilityRole="button"
                  accessibilityLabel="Close story"
                  activeOpacity={0.85}
                  onPress={() => setActiveStory(null)}
                  style={styles.closeReaderButton}>
                  <Text style={styles.closeReaderText}>Close</Text>
                </TouchableOpacity>
              </View>
            </Pressable>
          )}
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: STORIES_FRAME.background,
  },
  headerContainer: {
    width: '100%',
    maxWidth: STORIES_FRAME.width,
    alignSelf: 'center',
    height: 132,
    backgroundColor: '#EAE8DC',
    paddingTop: 74,
    paddingHorizontal: HORIZONTAL_PADDING,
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
    backgroundColor: STORIES_FRAME.background,
  },
  scrollContent: {
    width: '100%',
    maxWidth: STORIES_FRAME.width,
    alignSelf: 'center',
  },
  searchWrapper: {
    paddingHorizontal: HORIZONTAL_PADDING,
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
  cardsList: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 18,
    gap: 16,
  },
  storyCard: {
    height: 204,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#24221E',
    justifyContent: 'flex-end',
  },
  storyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    height: 204,
  },
  scrimUpper: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '58%',
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  scrimLower: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '42%',
    backgroundColor: 'rgba(0, 0, 0, 0.52)',
  },
  cardFooter: {
    paddingHorizontal: 16,
    paddingBottom: 15,
    gap: 4,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 2,
  },
  storyTitle: {
    fontSize: 15.5,
    lineHeight: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    flexShrink: 1,
  },
  categoryBadge: {
    borderRadius: 12,
    backgroundColor: 'rgba(65, 84, 72, 0.85)',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  categoryBadgeText: {
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    fontSize: 12,
    lineHeight: 16,
    color: 'rgba(255, 255, 255, 0.88)',
  },
  emptyState: {
    paddingVertical: 48,
    alignItems: 'center',
    gap: 12,
  },
  emptyText: {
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
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.42)',
    justifyContent: 'flex-end',
  },
  readerSheet: {
    width: '100%',
    maxWidth: STORIES_FRAME.width,
    alignSelf: 'center',
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    overflow: 'hidden',
  },
  readerImage: {
    width: '100%',
    height: 210,
  },
  readerContent: {
    padding: 20,
    gap: 10,
  },
  readerMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  readerCategoryPill: {
    borderRadius: 12,
    backgroundColor: '#2A3630',
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  readerCategoryText: {
    fontSize: 11.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
  readerMetaText: {
    fontSize: 12.5,
    color: '#6E716D',
  },
  readerTitle: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    color: '#1C1E1B',
  },
  readerBody: {
    fontSize: 13.5,
    lineHeight: 20.5,
    color: '#5D5F5B',
  },
  closeReaderButton: {
    marginTop: 8,
    height: 46,
    borderRadius: 12,
    backgroundColor: '#2A3630',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeReaderText: {
    fontSize: 14.5,
    fontWeight: '500',
    color: '#FFFFFF',
  },
});

export default SaijStoriesScreen;
