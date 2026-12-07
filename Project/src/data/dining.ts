import { ImageSourcePropType } from 'react-native';

export const IMG_ROOTS = require('../assets/images/dining-roots.jpg');
export const IMG_MOUNTAIN_GOAT = require('../assets/images/dining-mountain-goat.jpg');
export const IMG_LOAF = require('../assets/images/dining-loaf.jpg');
export const IMG_MOUNTAIN_POOL = require('../assets/images/dining-mountain-pool.jpg');

export const IMG_AMBIENCE_FARM = require('../assets/images/dining-ambience-farm.jpg');
export const IMG_AMBIENCE_SPREAD = require('../assets/images/dining-ambience-spread.jpg');
export const IMG_AMBIENCE_BREAKFAST = require('../assets/images/dining-ambience-breakfast.jpg');
export const IMG_AMBIENCE_MOUNTAIN = require('../assets/images/dining-ambience-mountain.jpg');
export const IMG_AMBIENCE_INTERIOR = require('../assets/images/dining-ambience-interior.jpg');
export const IMG_AMBIENCE_POOL_PERGOLA = require('../assets/images/dining-ambience-pool-pergola.jpg');
export const IMG_AMBIENCE_LOAF_COUNTER = require('../assets/images/dining-ambience-loaf-counter.jpg');
export const IMG_AMBIENCE_MIXOLOGIST = require('../assets/images/dining-ambience-mixologist.jpg');
export const IMG_AMBIENCE_FIREPLACE = require('../assets/images/dining-ambience-fireplace.jpg');
export const IMG_INROOM_DISH = require('../assets/images/inroom-dish.png');
export const IMG_INROOM_BRUSCHETTA = require('../assets/images/inroom-bruschetta.jpg');
export const IMG_INROOM_CALAMARI = require('../assets/images/inroom-calamari.jpg');
export const IMG_INROOM_CAPRESE = require('../assets/images/inroom-caprese.jpg');

export interface AmbienceTile {
  id: string;
  image: ImageSourcePropType;
  label: string;
  aspectRatio: number;
  focalX: number;
}

export interface OperatingHourRow {
  label: string;
  hours: string;
}

export interface MenuPreviewItem {
  name: string;
  description: string;
  price: string;
}

export interface DiningVenueItem {
  id: string;
  headerTitle: string;
  title: string;
  subtitle: string;
  image: ImageSourcePropType;
  aspectRatio: number;
  focalX: number;
  heroSlides: Array<{
    image: ImageSourcePropType;
    aspectRatio: number;
    focalX: number;
  }>;
  cuisineHighlights: string;
  ambience: AmbienceTile[];
  operatingHours: OperatingHourRow[];
  singleOperatingHours?: string;
  supportsTableBooking: boolean;
  menuPreview: MenuPreviewItem[];
}

const COMMON_TAIL_AMBIENCE: AmbienceTile[] = [
  {
    id: 'amb-spread',
    image: IMG_AMBIENCE_SPREAD,
    label: 'Seasonal botanical plates',
    aspectRatio: 960 / 540,
    focalX: 0.5,
  },
  {
    id: 'amb-breakfast',
    image: IMG_AMBIENCE_BREAKFAST,
    label: 'Mountain morning breakfast table',
    aspectRatio: 960 / 540,
    focalX: 0.08,
  },
  {
    id: 'amb-mountain',
    image: IMG_AMBIENCE_MOUNTAIN,
    label: 'Hajar sunrise view',
    aspectRatio: 1024 / 574,
    focalX: 0.55,
  },
  {
    id: 'amb-interior',
    image: IMG_AMBIENCE_INTERIOR,
    label: 'Warm dining room ambience',
    aspectRatio: 1024 / 770,
    focalX: 0.5,
  },
];

const ROOTS_AMBIENCE_TILES: AmbienceTile[] = [
  {
    id: 'amb-chef',
    image: IMG_ROOTS,
    label: 'Open-fire kitchen by Chef Syrco',
    aspectRatio: 1024 / 843,
    focalX: 0.92,
  },
  {
    id: 'amb-farm',
    image: IMG_AMBIENCE_FARM,
    label: 'Fresh harvest from The SAIJ Farm',
    aspectRatio: 667 / 1000,
    focalX: 0.5,
  },
  ...COMMON_TAIL_AMBIENCE,
];

const MOUNTAIN_POOL_AMBIENCE_TILES: AmbienceTile[] = [
  {
    id: 'amb-pool-pergola',
    image: IMG_AMBIENCE_POOL_PERGOLA,
    label: 'Mountain infinity pool pergola',
    aspectRatio: 748 / 852,
    focalX: 0.5,
  },
  {
    id: 'amb-pool-view',
    image: IMG_MOUNTAIN_POOL,
    label: 'Sunset infinity pool',
    aspectRatio: 1024 / 830,
    focalX: 0.55,
  },
  ...COMMON_TAIL_AMBIENCE,
];

const LOAF_AMBIENCE_TILES: AmbienceTile[] = [
  {
    id: 'amb-loaf-counter',
    image: IMG_AMBIENCE_LOAF_COUNTER,
    label: 'LOAF coffee & pastry bar',
    aspectRatio: 672 / 852,
    focalX: 0.5,
  },
  {
    id: 'amb-loaf-bakery',
    image: IMG_LOAF,
    label: 'Artisan bakery shelves',
    aspectRatio: 1024 / 780,
    focalX: 0.48,
  },
  ...COMMON_TAIL_AMBIENCE,
];

const MOUNTAIN_GOAT_AMBIENCE_TILES: AmbienceTile[] = [
  {
    id: 'amb-mixologist',
    image: IMG_AMBIENCE_MIXOLOGIST,
    label: 'Craft cocktail preparation',
    aspectRatio: 904 / 1024,
    focalX: 0.5,
  },
  {
    id: 'amb-goat-lounge',
    image: IMG_MOUNTAIN_GOAT,
    label: 'Mountain Goat lounge seating',
    aspectRatio: 1024 / 751,
    focalX: 0.5,
  },
  {
    id: 'amb-fireplace',
    image: IMG_AMBIENCE_FIREPLACE,
    label: 'Fireside mountain lounge',
    aspectRatio: 916 / 1024,
    focalX: 0.5,
  },
  ...COMMON_TAIL_AMBIENCE.slice(1),
];

export const RESTAURANT_VENUES: DiningVenueItem[] = [
  {
    id: 'roots-by-syrco',
    headerTitle: 'ROOTS',
    title: 'ROOTS by Syrco',
    subtitle: 'Restaurant',
    image: IMG_ROOTS,
    aspectRatio: 1024 / 843,
    focalX: 0.92,
    heroSlides: [
      { image: IMG_ROOTS, aspectRatio: 1024 / 843, focalX: 0.72 },
      { image: IMG_AMBIENCE_SPREAD, aspectRatio: 960 / 540, focalX: 0.5 },
      { image: IMG_AMBIENCE_INTERIOR, aspectRatio: 1024 / 770, focalX: 0.5 },
    ],
    cuisineHighlights:
      'ROOTS by Syrco celebrates the finest local and seasonal produce, translated into contemporary farm-to-table cuisine. Our ever-evolving menu honours traditional techniques while embracing modern culinary artistry — offering an intimate dining journey through the landscape of our resort.',
    ambience: ROOTS_AMBIENCE_TILES,
    operatingHours: [
      { label: 'Breakfast (Weekdays)', hours: '06:30 AM – 10:30 AM' },
      { label: 'Breakfast (Weekends)', hours: '06:30 AM – 11:00 AM' },
      { label: 'Lunch & Dinner', hours: '12:00 PM – 12:00 AM' },
    ],
    supportsTableBooking: true,
    menuPreview: [
      {
        name: 'Wood-Fired Hajar Squash',
        description: 'Cultured labneh, toasted pepitas, wild mountain thyme',
        price: 'AED 95',
      },
      {
        name: 'Charred Sea Bass',
        description: 'Fennel pollen emulsion, farm greens, preserved lemon',
        price: 'AED 210',
      },
      {
        name: 'SAIJ Harvest Tasting',
        description: 'Five-course seasonal menu crafted from daily farm picks',
        price: 'AED 420',
      },
    ],
  },
  {
    id: 'mountain-goat',
    headerTitle: 'Mountain Goat',
    title: 'Mountain Goat',
    subtitle: 'Lounge',
    image: IMG_MOUNTAIN_GOAT,
    aspectRatio: 1024 / 751,
    focalX: 0.5,
    heroSlides: [
      { image: IMG_MOUNTAIN_GOAT, aspectRatio: 1024 / 751, focalX: 0.5 },
      { image: IMG_AMBIENCE_MIXOLOGIST, aspectRatio: 904 / 1024, focalX: 0.5 },
      { image: IMG_AMBIENCE_FIREPLACE, aspectRatio: 916 / 1024, focalX: 0.5 },
    ],
    cuisineHighlights:
      'Inspired by the resilience of the mountain goat, embracing a farm-to-glass philosophy; infused spirits with fresh ingredients. Complemented by our exclusive "No Label" range of craft beers and ciders. Our skilled mixologists tailor each drink to the guest\'s preferences, ensuring every creation is intentional.',
    ambience: MOUNTAIN_GOAT_AMBIENCE_TILES,
    operatingHours: [{ label: 'Operating Hours', hours: '12:00 PM – 02:00 AM' }],
    singleOperatingHours: '12:00 PM – 02:00 AM',
    supportsTableBooking: false,
    menuPreview: [
      {
        name: 'Slow-Braised Lamb Shoulder',
        description: 'Smoked date glaze, charred flatbread, herb salsa',
        price: 'AED 195',
      },
      {
        name: 'Artisan Mountain Cheese Board',
        description: 'Raw wildflower honeycomb, fig compote, walnut loaf',
        price: 'AED 130',
      },
    ],
  },
  {
    id: 'loaf',
    headerTitle: 'LOAF',
    title: 'LOAF',
    subtitle: 'Restaurant',
    image: IMG_LOAF,
    aspectRatio: 1024 / 780,
    focalX: 0.48,
    heroSlides: [
      { image: IMG_LOAF, aspectRatio: 1024 / 780, focalX: 0.48 },
      { image: IMG_AMBIENCE_LOAF_COUNTER, aspectRatio: 672 / 852, focalX: 0.5 },
      { image: IMG_AMBIENCE_BREAKFAST, aspectRatio: 960 / 540, focalX: 0.15 },
    ],
    cuisineHighlights:
      'Loaf offers freshly baked goods and expertly crafted coffee in a warm, mountain-inspired setting, featuring local collaborations and a relaxed space to enjoy quality, freshness, and creativity',
    ambience: LOAF_AMBIENCE_TILES,
    operatingHours: [{ label: 'Operating Hours', hours: '08:00 AM – 10:00 PM' }],
    singleOperatingHours: '08:00 AM – 10:00 PM',
    supportsTableBooking: false,
    menuPreview: [
      {
        name: 'Country Sourdough Tartine',
        description: 'Whipped ricotta, roasted heirloom tomatoes, basil oil',
        price: 'AED 72',
      },
      {
        name: 'Cardamom & Date Croissant',
        description: 'Cultured butter pastry glazed with wildflower syrup',
        price: 'AED 34',
      },
    ],
  },
  {
    id: 'mountain-pool',
    headerTitle: 'Mountain Pool',
    title: 'Mountain Pool',
    subtitle: 'Restaurant',
    image: IMG_MOUNTAIN_POOL,
    aspectRatio: 1024 / 830,
    focalX: 0.55,
    heroSlides: [
      { image: IMG_MOUNTAIN_POOL, aspectRatio: 1024 / 830, focalX: 0.55 },
      { image: IMG_AMBIENCE_POOL_PERGOLA, aspectRatio: 748 / 852, focalX: 0.5 },
      { image: IMG_AMBIENCE_SPREAD, aspectRatio: 960 / 540, focalX: 0.5 },
    ],
    cuisineHighlights:
      'Lounging at the pool offers the view of the mountain valley with a takeaway concept and a simplified menu served in sustainable packaging. The service is simple with light refreshments (e.g. sandwiches and flatbreads), ready-to-drink cocktails and mocktails. All products are served in 100% sustainable sugarcane bagasse packaging.',
    ambience: MOUNTAIN_POOL_AMBIENCE_TILES,
    operatingHours: [{ label: 'Operating Hours', hours: '11:00 AM – 07:00 PM' }],
    singleOperatingHours: '11:00 AM – 07:00 PM',
    supportsTableBooking: false,
    menuPreview: [
      {
        name: 'Citrus & Avocado Bowl',
        description: 'Heirloom quinoa, pomegranate, grilled halloumi',
        price: 'AED 88',
      },
      {
        name: 'Hajar Sunset Spritz',
        description: 'Sparkling botanical infusion, blood orange, rosemary',
        price: 'AED 55',
      },
    ],
  },
];

export function getDiningVenueById(id?: string): DiningVenueItem {
  return (
    RESTAURANT_VENUES.find(venue => venue.id === id) ?? RESTAURANT_VENUES[0]
  );
}

export type InRoomCategory =
  | 'All'
  | 'Starters'
  | 'Mains'
  | 'Desserts'
  | 'Beverages';

export const IN_ROOM_CATEGORIES: InRoomCategory[] = [
  'All',
  'Starters',
  'Mains',
  'Desserts',
  'Beverages',
];

export const IN_ROOM_SIZE_OPTIONS = ['Penne', 'Fusili', 'Spaghetti'] as const;

export interface InRoomAddon {
  id: string;
  label: string;
  price: number;
}

export const IN_ROOM_ADDONS: InRoomAddon[] = [
  { id: 'parmesan', label: 'Parmesan Cheese', price: 8 },
  { id: 'cheddar', label: 'Cheddar Cheese', price: 8 },
  { id: 'shrimp', label: 'Shrimp', price: 8 },
];

export interface InRoomDishItem {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<InRoomCategory, 'All'>;
  price: number;
  image: ImageSourcePropType;
}

export const IN_ROOM_DISHES: InRoomDishItem[] = [
  {
    id: 'grilled-salmon-fillet',
    title: 'Grilled Salmon Fillet',
    shortDescription: 'Seasonal vegetables, lemon...',
    fullDescription:
      'Seasonal vegetables, tossed in lemon butter sauce with garlic and Pecorino Romano',
    category: 'Mains',
    price: 650,
    image: IMG_INROOM_DISH,
  },
  {
    id: 'garden-bruschetta',
    title: 'Garden Bruschetta',
    shortDescription: 'Toasted sourdough, tomato, fresh basil',
    fullDescription:
      'Toasted artisanal LOAF sourdough topped with heirloom tomatoes, basil oil, and cultured ricotta',
    category: 'Starters',
    price: 650,
    image: IMG_INROOM_BRUSCHETTA,
  },
  {
    id: 'crispy-calamari',
    title: 'Crispy Calamari',
    shortDescription: 'Light batter, aioli dipping sauce',
    fullDescription:
      'Crisp golden calamari dusted in mountain herbs with smoked garlic aioli and charred lemon',
    category: 'Starters',
    price: 850,
    image: IMG_INROOM_CALAMARI,
  },
  {
    id: 'caprese-salad',
    title: 'Caprese Salad',
    shortDescription: 'Buffalo mozzarella, heirloom tomatoes',
    fullDescription:
      'Creamy buffalo mozzarella, farm-picked heirloom tomatoes, fresh sweet basil, and aged balsamic',
    category: 'Starters',
    price: 650,
    image: IMG_INROOM_CAPRESE,
  },
];

export function getInRoomDishById(id?: string): InRoomDishItem {
  return IN_ROOM_DISHES.find(dish => dish.id === id) ?? IN_ROOM_DISHES[0];
}
