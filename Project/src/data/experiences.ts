import { ImageSourcePropType } from 'react-native';

export const IMG_WALK_THE_FARM = require('../assets/images/exp-walk-the-farm.jpg');
export const IMG_GEO_WALK = require('../assets/images/exp-geo-walk.jpg');
export const IMG_POLLINATORS = require('../assets/images/exp-pollinators.jpg');
export const IMG_STARGAZING = require('../assets/images/exp-stargazing.jpg');
export const IMG_CARD_EXPERIENCES = require('../assets/images/card-experiences.png');
export const IMG_CARD_TRAILS = require('../assets/images/card-trails.png');

export type ExperienceCategory =
  | 'All'
  | 'Beehives'
  | 'Farm'
  | 'Stargazing'
  | 'Guided Hike';

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  'All',
  'Beehives',
  'Farm',
  'Stargazing',
  'Guided Hike',
];

export interface ExperienceItem {
  id: string;
  title: string;
  detailTitle: string;
  category: Exclude<ExperienceCategory, 'All'>;
  schedule: string;
  duration: string;
  location: string;
  price: string;
  shortDescription: string;
  fullDescription: string;
  inclusions: string[];
  image: ImageSourcePropType;
  heroSlides: ImageSourcePropType[];
  galleryPhotos: ImageSourcePropType[];
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'walk-the-farm',
    title: 'Walk the Farm — Farm experience',
    detailTitle: 'Walk the Farm',
    category: 'Farm',
    schedule: 'Daily',
    duration: '1 hour',
    location: 'The SAIJ Farm',
    price: 'AED 799',
    shortDescription:
      'Start your day with guided meditation and breathing exercises. Join us for an unforgettable experience that combines relaxation, learning, and natural beauty.',
    fullDescription:
      'Start your day with guided meditation and breathing exercises. Join us for an unforgettable experience that combines relaxation, learning, and natural beauty. Walk through terraced mountain crops, discover seasonal organic harvests, and enjoy fresh botanical infusions overlooking the Jebel Jais ridges.',
    inclusions: [
      'Expert guidance throughout the experience',
      'All necessary equipment and materials',
      'Refreshments and beverages',
      'Certificate of completion (where applicable)',
    ],
    image: IMG_WALK_THE_FARM,
    heroSlides: [IMG_WALK_THE_FARM, IMG_CARD_EXPERIENCES, IMG_GEO_WALK],
    galleryPhotos: [IMG_WALK_THE_FARM, IMG_CARD_EXPERIENCES, IMG_GEO_WALK],
  },
  {
    id: 'geo-walk',
    title: 'Geo Walk — Fossil beds and geology',
    detailTitle: 'Geo Walk',
    category: 'Guided Hike',
    schedule: 'Daily',
    duration: '2 hours',
    location: 'Jebel Jais Trails',
    price: 'AED 799',
    shortDescription:
      'Explore ancient limestone formations and fossil beds with our mountain naturalist. A scenic walk combining geology, storytelling, and panoramic desert views.',
    fullDescription:
      'Explore ancient limestone formations and fossil beds with our mountain naturalist. A scenic walk combining geology, storytelling, and panoramic desert views. Discover how millions of years shaped the Hajar peaks while traversing quiet canyon paths.',
    inclusions: [
      'Expert guidance throughout the experience',
      'All necessary equipment and materials',
      'Refreshments and beverages',
      'Certificate of completion (where applicable)',
    ],
    image: IMG_GEO_WALK,
    heroSlides: [IMG_GEO_WALK, IMG_CARD_TRAILS, IMG_WALK_THE_FARM],
    galleryPhotos: [IMG_GEO_WALK, IMG_CARD_TRAILS, IMG_WALK_THE_FARM],
  },
  {
    id: 'the-pollinators',
    title: 'The Pollinators — Beehive experience',
    detailTitle: 'The Pollinators',
    category: 'Beehives',
    schedule: 'Daily',
    duration: '1.5 hours',
    location: 'Hive Area',
    price: 'AED 799',
    shortDescription:
      'Step into protective apiary gear and learn how mountain bees thrive in the Hajar highlands. Includes a raw wildflower honey tasting directly from the hives.',
    fullDescription:
      'Step into protective apiary gear and learn how mountain bees thrive in the Hajar highlands. Includes a raw wildflower honey tasting directly from the hives. Our resident beekeeper walks you through colony life, pollination ecology, and sustainable harvesting.',
    inclusions: [
      'Expert guidance throughout the experience',
      'All necessary equipment and materials',
      'Refreshments and beverages',
      'Certificate of completion (where applicable)',
    ],
    image: IMG_POLLINATORS,
    heroSlides: [IMG_POLLINATORS, IMG_WALK_THE_FARM, IMG_CARD_EXPERIENCES],
    galleryPhotos: [IMG_POLLINATORS, IMG_WALK_THE_FARM, IMG_CARD_EXPERIENCES],
  },
  {
    id: 'stargazing',
    title: 'Stargazing — Nightly',
    detailTitle: 'Stargazing',
    category: 'Stargazing',
    schedule: 'Daily',
    duration: '1.5 hours',
    location: 'Summit Point',
    price: 'AED 799',
    shortDescription:
      'Gather above the mountain ridge under dark desert skies with high-powered telescopes. Trace constellations, planets, and deep-sky wonders with our astronomy host.',
    fullDescription:
      'Gather above the mountain ridge under dark desert skies with high-powered telescopes. Trace constellations, planets, and deep-sky wonders with our astronomy host while enjoying warm spiced tea and quiet alpine air.',
    inclusions: [
      'Expert guidance throughout the experience',
      'All necessary equipment and materials',
      'Refreshments and beverages',
      'Certificate of completion (where applicable)',
    ],
    image: IMG_STARGAZING,
    heroSlides: [IMG_STARGAZING, IMG_GEO_WALK, IMG_CARD_TRAILS],
    galleryPhotos: [IMG_STARGAZING, IMG_GEO_WALK, IMG_CARD_TRAILS],
  },
];

export function getExperienceById(id?: string): ExperienceItem {
  return (
    EXPERIENCE_ITEMS.find(item => item.id === id) ?? EXPERIENCE_ITEMS[0]
  );
}
