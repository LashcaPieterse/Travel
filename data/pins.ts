import { Pin } from '@/lib/types';

export const seedPins: Pin[] = [
  {
    id: 'etosha',
    name: 'Etosha National Park',
    lat: -18.855,
    lng: 16.319,
    region: 'Etosha',
    description: 'Namibia\'s iconic salt pan teeming with wildlife.',
    heroImage: '/images/pins/etosha.jpg',
    tags: ['wildlife', 'safari'],
    reelUrls: [
      'https://www.instagram.com/reel/CwAEtosha1/',
      'https://www.instagram.com/reel/CwAEtosha2/'
    ],
    associatedLodgeIds: ['gondwana-etosha-safari', 'dolomite-camp'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'sossusvlei',
    name: 'Sossusvlei Dunes',
    lat: -24.732,
    lng: 15.302,
    region: 'Namib Desert',
    description: 'Climb the burnt-orange dunes and explore Dead Vlei.',
    heroImage: '/images/pins/sossusvlei.jpg',
    tags: ['desert', 'landscape'],
    reelUrls: [
      'https://www.instagram.com/reel/CwASossus1/',
      'https://www.instagram.com/reel/CwASossus2/'
    ],
    associatedLodgeIds: ['namib-dune-star', 'kulala-desert-lodge'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'swakopmund',
    name: 'Swakopmund Coast',
    lat: -22.678,
    lng: 14.525,
    region: 'Atlantic Coast',
    description: 'Adventure hub with dunes meeting the ocean.',
    heroImage: '/images/pins/swakopmund.jpg',
    tags: ['coast', 'adventure'],
    reelUrls: [
      'https://www.instagram.com/reel/CwASwakop1/',
      'https://www.instagram.com/reel/CwASwakop2/'
    ],
    associatedLodgeIds: ['strand-hotel-swakopmund', 'the-delight-hotel'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'damaraland',
    name: 'Damaraland',
    lat: -20.454,
    lng: 14.560,
    region: 'Kunene',
    description: 'Granite outcrops, desert-adapted elephants, and petrified forests.',
    heroImage: '/images/pins/damaraland.jpg',
    tags: ['landscape', 'culture'],
    reelUrls: [
      'https://www.instagram.com/reel/CwADamara1/'
    ],
    associatedLodgeIds: ['damara-mopane-lodge'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'fish-river',
    name: 'Fish River Canyon',
    lat: -27.606,
    lng: 17.606,
    region: 'Karas',
    description: 'Africa\'s largest canyon with dramatic vistas.',
    heroImage: '/images/pins/fishriver.jpg',
    tags: ['hiking', 'landscape'],
    reelUrls: [
      'https://www.instagram.com/reel/CwAFish1/'
    ],
    associatedLodgeIds: ['canyon-roadhouse'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: 'caprivi',
    name: 'Caprivi Strip',
    lat: -17.828,
    lng: 23.655,
    region: 'Zambezi',
    description: 'River safaris, wetlands, and birdlife bordering Botswana.',
    heroImage: '/images/pins/caprivi.jpg',
    tags: ['water', 'safari'],
    reelUrls: [
      'https://www.instagram.com/reel/CwACaprivi1/'
    ],
    associatedLodgeIds: ['namushasha-river-lodge'],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];
