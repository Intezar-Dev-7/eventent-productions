export type ImageKey =
  | 'heroDarkWedding'
  | 'heroDarkBirthday'
  | 'heroDarkConcert'
  | 'heroDarkCorporate'
  | 'heroBeachCeremony'
  | 'weddingBeachArch'
  | 'weddingFloralAltar'
  | 'weddingCoupleBeach'
  | 'tableSettingFlowers'
  | 'outdoorFineDining'
  | 'corporateSpeakerStage'
  | 'corporateSeatedAudience'
  | 'corporateMeeting'
  | 'corporateNetworking'
  | 'partyBackyardDinner'
  | 'partyFriendsLaughing'
  | 'partyBuntingLights'
  | 'partyRaisedGlasses'
  | 'poolsideSeating'
  | 'woodenStandBeach'
  | 'flowersOnBeach'
  | 'engagementCoupleSunset'
  | 'liveShowCrowd'
  | 'launchLargeHall'
  | 'exhibitionCrowdIndoors';

export interface StockImageAsset {
  key: ImageKey;
  photoId: string;
  alt: string;
  category: 'Weddings' | 'Corporate' | 'Parties';
  caption: string;
}

const UNSPLASH_BASE = 'https://images.unsplash.com/';

export function getUnsplashSrc(photoId: string, width: 800 | 1400): string {
  return `${UNSPLASH_BASE}${photoId}?auto=format&fit=crop&q=68&w=${width}`;
}

export function getImageProps(key: ImageKey, preferHighRes = false) {
  const asset = STOCK_IMAGES[key];
  const src800 = getUnsplashSrc(asset.photoId, 800);
  const src1400 = getUnsplashSrc(asset.photoId, 1400);
  return {
    src: preferHighRes ? src1400 : src800,
    srcSet: `${src800} 800w, ${src1400} 1400w`,
    alt: asset.alt,
    caption: asset.caption,
    category: asset.category,
  };
}

export const STOCK_IMAGES: Record<ImageKey, StockImageAsset> = {
  heroDarkWedding: {
    key: 'heroDarkWedding',
    photoId: 'photo-1520854221256-17451cc331bf',
    alt: 'Warm candlelit evening wedding celebration and reception tablescape under dim ambient light',
    category: 'Weddings',
    caption: 'Candlelit evening wedding celebration and reception styling',
  },
  heroDarkBirthday: {
    key: 'heroDarkBirthday',
    photoId: 'photo-1758599669565-ad17abe326a9',
    alt: 'Friends celebrating an outdoor night birthday gathering illuminated by golden sparklers',
    category: 'Parties',
    caption: 'Private evening birthday celebration and sparkler lights',
  },
  heroDarkConcert: {
    key: 'heroDarkConcert',
    photoId: 'photo-1581417478175-a9ef18f210c2',
    alt: 'Live concert audience gathered before an illuminated night stage with dramatic light beams',
    category: 'Parties',
    caption: 'Live concert stage lighting and sound production',
  },
  heroDarkCorporate: {
    key: 'heroDarkCorporate',
    photoId: 'photo-1505373877841-8d25f7d46678',
    alt: 'Corporate conference speaker presenting on an illuminated blue-lit stage before a seated auditorium',
    category: 'Corporate',
    caption: 'Corporate auditorium conference and stage presentation',
  },
  heroBeachCeremony: {
    key: 'heroBeachCeremony',
    photoId: 'photo-1783818412545-44e0aee96b21',
    alt: 'Outdoor coastal ceremony seating arranged with white chairs and floral aisle decor facing the sea',
    category: 'Weddings',
    caption: 'Beachfront ceremony seating and floral aisle styling',
  },
  weddingBeachArch: {
    key: 'weddingBeachArch',
    photoId: 'photo-1763129636673-df7c37cf251d',
    alt: 'Floral wedding arch framed on a sandy beach with chairs lined up for guests',
    category: 'Weddings',
    caption: 'Coastal ceremony arch and guest seating',
  },
  weddingFloralAltar: {
    key: 'weddingFloralAltar',
    photoId: 'photo-1783818412292-26eb22ed87ca',
    alt: 'Outdoor beach altar decorated with fresh flowers in warm natural daylight',
    category: 'Weddings',
    caption: 'Floral altar arrangement beside the shoreline',
  },
  weddingCoupleBeach: {
    key: 'weddingCoupleBeach',
    photoId: 'photo-1606495185824-688328ed7871',
    alt: 'Bride and groom standing together on a quiet beach near sunset',
    category: 'Weddings',
    caption: 'Sunset portraits along the coast',
  },
  tableSettingFlowers: {
    key: 'tableSettingFlowers',
    photoId: 'photo-1511795409834-ef04bbd61622',
    alt: 'Long banquet table dressed with linen, glassware, and fresh floral centrepieces',
    category: 'Weddings',
    caption: 'Seated banquet table styling with fresh florals',
  },
  outdoorFineDining: {
    key: 'outdoorFineDining',
    photoId: 'photo-1533120921505-7f40f5237ee1',
    alt: 'Evening outdoor dining tables set across a manicured lawn under warm string lights',
    category: 'Weddings',
    caption: 'Garden lawn dinner reception under string lighting',
  },
  corporateSpeakerStage: {
    key: 'corporateSpeakerStage',
    photoId: 'photo-1587825140708-dfaf72ae4b04',
    alt: 'Conference speaker presenting on an illuminated stage with professional audio and screen setup',
    category: 'Corporate',
    caption: 'Main stage audio-visual and conference presentation',
  },
  corporateSeatedAudience: {
    key: 'corporateSeatedAudience',
    photoId: 'photo-1540575467063-178a50c2df87',
    alt: 'Large conference audience seated inside an indoor plenary hall facing the stage',
    category: 'Corporate',
    caption: 'Plenary hall seating and conference production',
  },
  corporateMeeting: {
    key: 'corporateMeeting',
    photoId: 'photo-1542744173-8e7e53415bb0',
    alt: 'Corporate team gathered around a bright boardroom table during a structured strategy session',
    category: 'Corporate',
    caption: 'Executive workshop and offsite planning session',
  },
  corporateNetworking: {
    key: 'corporateNetworking',
    photoId: 'photo-1515169067868-5387ec356754',
    alt: 'Professionals speaking and networking during a corporate reception gathering',
    category: 'Corporate',
    caption: 'Evening corporate networking reception',
  },
  partyBackyardDinner: {
    key: 'partyBackyardDinner',
    photoId: 'photo-1530062845289-9109b2c9c868',
    alt: 'Intimate outdoor garden dinner table lit by warm bulbs among trees',
    category: 'Parties',
    caption: 'Garden lawn table setting for family celebrations',
  },
  partyFriendsLaughing: {
    key: 'partyFriendsLaughing',
    photoId: 'photo-1517457373958-b7bdd4587205',
    alt: 'Guests smiling and celebrating together inside a warm, softly lit party venue',
    category: 'Parties',
    caption: 'Private indoor celebration and milestone gathering',
  },
  partyBuntingLights: {
    key: 'partyBuntingLights',
    photoId: 'photo-1464047736614-af63643285bf',
    alt: 'Outdoor celebration terrace decorated with festoon lights and bunting at dusk',
    category: 'Parties',
    caption: 'Festoon lighting and evening terrace decor',
  },
  partyRaisedGlasses: {
    key: 'partyRaisedGlasses',
    photoId: 'photo-1527529482837-4698179dc6ce',
    alt: 'Guests raising glasses in a toast during an evening celebration',
    category: 'Parties',
    caption: 'Celebration toast and hospitality service',
  },
  poolsideSeating: {
    key: 'poolsideSeating',
    photoId: 'photo-1523301343968-6a6ebf63c672',
    alt: 'Open-air poolside lounge seating set up beside green lawns for an afternoon gathering',
    category: 'Corporate',
    caption: 'Poolside lawn seating for daytime socials and offsites',
  },
  woodenStandBeach: {
    key: 'woodenStandBeach',
    photoId: 'photo-1629744418692-345355518e78',
    alt: 'Timber pavilion structure standing on a coastal beach overlooking the water',
    category: 'Corporate',
    caption: 'Coastal outdoor pavilion and open-air venue space',
  },
  flowersOnBeach: {
    key: 'flowersOnBeach',
    photoId: 'photo-1783818412293-ba7d0401f7c4',
    alt: 'Fresh floral arrangements placed along white sand for an intimate beachfront gathering',
    category: 'Parties',
    caption: 'Beachside floral styling for private celebrations',
  },
  engagementCoupleSunset: {
    key: 'engagementCoupleSunset',
    photoId: 'photo-1519307212971-dd9561667ffb',
    alt: 'Couple walking hand in hand across the beach in warm sunset light',
    category: 'Weddings',
    caption: 'Sunset engagement and proposal setting by the sea',
  },
  liveShowCrowd: {
    key: 'liveShowCrowd',
    photoId: 'photo-1492684223066-81342ee5ff30',
    alt: 'Festival audience cheering in front of a brightly lit concert stage',
    category: 'Parties',
    caption: 'Live festival stage, lighting, and crowd atmosphere',
  },
  launchLargeHall: {
    key: 'launchLargeHall',
    photoId: 'photo-1759873148521-c49d9497cf64',
    alt: 'Large gathering inside a wide indoor event hall for a product showcase',
    category: 'Corporate',
    caption: 'Brand launch showcase inside an indoor exhibition hall',
  },
  exhibitionCrowdIndoors: {
    key: 'exhibitionCrowdIndoors',
    photoId: 'photo-1768508950790-3bbdfe3973c1',
    alt: 'Visitors walking through exhibition stalls inside an indoor trade show hall',
    category: 'Corporate',
    caption: 'Indoor exhibition floor layout and visitor flow',
  },
};

export const INSPIRATION_GALLERY_KEYS: ImageKey[] = [
  'weddingBeachArch',
  'weddingFloralAltar',
  'tableSettingFlowers',
  'outdoorFineDining',
  'engagementCoupleSunset',
  'weddingCoupleBeach',
  'corporateSpeakerStage',
  'corporateSeatedAudience',
  'corporateMeeting',
  'corporateNetworking',
  'launchLargeHall',
  'exhibitionCrowdIndoors',
  'partyBackyardDinner',
  'partyFriendsLaughing',
  'partyBuntingLights',
  'partyRaisedGlasses',
  'poolsideSeating',
  'flowersOnBeach',
  'liveShowCrowd',
  'woodenStandBeach',
];

export type SceneOccasion = 'Wedding' | 'Corporate' | 'Private Party';
export type SceneSetting = 'Beach' | 'Lawn' | 'Indoor';
export type SceneTime = 'Day' | 'Evening';
export type SceneStyle = 'Classic' | 'Minimal' | 'Tropical';

export const SCENE_IMAGE_MAP: Record<SceneOccasion, Record<SceneSetting, ImageKey>> = {
  Wedding: {
    Beach: 'weddingFloralAltar',
    Lawn: 'outdoorFineDining',
    Indoor: 'tableSettingFlowers',
  },
  Corporate: {
    Beach: 'woodenStandBeach',
    Lawn: 'poolsideSeating',
    Indoor: 'corporateSeatedAudience',
  },
  'Private Party': {
    Beach: 'flowersOnBeach',
    Lawn: 'partyBackyardDinner',
    Indoor: 'partyFriendsLaughing',
  },
};
