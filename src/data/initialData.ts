import { CameraFeed, StoreSpecial, TVProgram } from '../types';

import camUpRiverImg from '../assets/images/cam_up_river_1785238584036.jpg';
import camReserveImg from '../assets/images/cam_the_reserve_1785238598756.jpg';
import camMouthImg from '../assets/images/cam_river_mouth_1785238611916.jpg';
import portStoreHeroImg from '../assets/images/port_store_hero_1785238627718.jpg';

export { portStoreHeroImg };

export const INITIAL_CAMERAS: CameraFeed[] = [
  {
    id: 'cam1',
    name: 'Cam 1: Up River (Shop Mount)',
    location: 'Port Store Shop Deck',
    description: 'Mounted at the shop to capture river craft, pontoon traffic, and tidal flow in real-time.',
    resolution: '1080p Ultra HD',
    fps: 60,
    imageSrc: camUpRiverImg,
    status: 'LIVE',
    viewers: 142,
    waterTemp: '19.8°C',
    currentTide: '1.8m (High at 2:14 PM)',
    tideState: 'Rising',
    wind: 'SE 11 kts',
    barCondition: 'Safe (Green)',
    barSwell: '0.6m River Flow'
  },
  {
    id: 'cam2',
    name: 'Cam 2: The Reserve (Point Bend)',
    location: 'River Bend Holiday Reserve',
    description: 'Point & bend stream camera for holidaymakers, kayakers, campers, and family swimming zones.',
    resolution: '1080p Ultra HD',
    fps: 60,
    imageSrc: camReserveImg,
    status: 'LIVE',
    viewers: 289,
    waterTemp: '20.1°C',
    currentTide: '1.7m',
    tideState: 'Rising',
    wind: 'SE 9 kts',
    barCondition: 'Safe (Green)',
    barSwell: '0.4m Calm Bend'
  },
  {
    id: 'cam3',
    name: 'Cam 3: River Mouth & Ocean Bar',
    location: 'Coastal Headland Lookout',
    description: 'Real-time ocean swell, wave breaks, and bar crossing conditions for boaties and surfers.',
    resolution: '4K Cinema Stream',
    fps: 30,
    imageSrc: camMouthImg,
    status: 'LIVE',
    viewers: 612,
    waterTemp: '18.9°C',
    currentTide: '1.9m (High at 2:14 PM)',
    tideState: 'Rising',
    wind: 'ESE 14 kts',
    barCondition: 'Moderate (Yellow)',
    barSwell: '1.4m SE Clean Swell'
  }
];

export const INITIAL_SPECIALS: StoreSpecial[] = [
  {
    id: 'sp-1',
    title: "Fisherman's Early Bird Combo",
    category: 'Hot Food & Coffee',
    originalPrice: '$14.50',
    specialPrice: '$10.95',
    description: 'Jumbo Chunky Steak Pie, Large Barista Coffee & 600ml Energy Drink before 8:30 AM.',
    tag: 'Boatie Special',
    stock: 28,
    active: true,
    expiresAt: 'Today 10:00 AM',
    imageUrl: 'https://images.unsplash.com/photo-1513534236001-be743e49339e?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sp-2',
    title: 'Fresh Saltwater Pilchards (1kg Block)',
    category: 'Bait & Tackle',
    originalPrice: '$18.90',
    specialPrice: '$13.99',
    description: 'Premium grade frozen pilchard bait blocks. Perfect for river bend bream, flathead & snapper.',
    tag: 'Fresh Stock',
    stock: 45,
    active: true,
    expiresAt: 'Sunday 6:00 PM',
    imageUrl: 'https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sp-3',
    title: 'Barista Smooth Cappuccino & Donut',
    category: 'Hot Food & Coffee',
    originalPrice: '$9.00',
    specialPrice: '$6.50',
    description: 'Locally roasted bean coffee with your choice of cinnamon or chocolate iced donut.',
    tag: 'Daily Craving',
    stock: 60,
    active: true,
    expiresAt: 'Daily All Day',
    imageUrl: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sp-4',
    title: 'Bagged Party Ice (5kg)',
    category: 'Camping & Ice',
    originalPrice: '$7.50',
    specialPrice: '$5.00 2 for $9',
    description: 'Crystal clear slow-melt cube ice for boat coolers, esky boxes, and beach parties.',
    tag: 'Hot Weather Saver',
    stock: 120,
    active: true,
    expiresAt: 'Weekend Special',
    imageUrl: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sp-5',
    title: 'High Performance Braid & Lure Kit',
    category: 'Bait & Tackle',
    originalPrice: '$45.00',
    specialPrice: '$29.95',
    description: '150m 12lb PE Braid + 3x Soft Plastic Minnows tuned for estuary casting.',
    tag: 'Staff Pick',
    stock: 15,
    active: true,
    expiresAt: 'This Week Only',
    imageUrl: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'sp-6',
    title: 'Cold Local Kombucha & Mineral Waters',
    category: 'Cold Drinks',
    originalPrice: '$6.20',
    specialPrice: '$4.50',
    description: 'Artisanal ginger-lemon kombucha & sparkling spring water chilled in our walk-in fridge.',
    tag: 'Refreshing',
    stock: 85,
    active: true,
    expiresAt: 'Until Sold Out',
    imageUrl: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80'
  }
];

export const TV_SCHEDULE: TVProgram[] = [
  {
    id: 'tv-1',
    title: 'River Mouth Bar Crossing Daily Briefing',
    time: 'LIVE NOW',
    category: 'Coastal Conditions',
    description: 'Real-time safety report, wave set timing, and bar crossing conditions by local Coast Guard.',
    duration: '15 mins',
    thumbnail: camMouthImg,
    isLive: true
  },
  {
    id: 'tv-2',
    title: 'Automated Golden Sunset Time-Lapse',
    time: '04:30 PM',
    category: 'Nature Highlights',
    description: '4K Ultra High Definition sunset highlights captured across Cam 1 & Cam 2.',
    duration: '10 mins',
    thumbnail: camUpRiverImg
  },
  {
    id: 'tv-3',
    title: 'Fluid Motion Regional Spotlight: Port Store Specials',
    time: '05:00 PM',
    category: 'Store Feature',
    description: 'Behind the scenes at Port Store - fresh pies, barista coffee setup, and local bait guide.',
    duration: '20 mins',
    thumbnail: portStoreHeroImg
  },
  {
    id: 'tv-4',
    title: 'High-Tide River Bend Fishing Hour',
    time: '06:00 PM',
    category: 'Fishing & Outdoors',
    description: 'Local anglers sharing estuary lures, rigs, and flathead spots along the Reserve bend.',
    duration: '30 mins',
    thumbnail: camReserveImg
  }
];

export const PROPOSAL_MATRIX = [
  {
    component: 'Local Server Micro-Node',
    storeReq: 'Small shelf space & Wi-Fi access point',
    ourManagement: 'We provide, configure, and manage the Linux micro-node.'
  },
  {
    component: 'Live Coastal Cams (x3)',
    storeReq: 'Power outlet for Cam 1',
    ourManagement: 'We install, mount, route, and maintain all camera feeds.'
  },
  {
    component: 'Digital Specials Portal',
    storeReq: 'Tell us what deals you want to run this week',
    ourManagement: 'We update the portal layout, graphics, and live channel feed.'
  },
  {
    component: 'Fluid Motion TV Network',
    storeReq: 'Display screen in-store (optional)',
    ourManagement: 'Automated broadcast feed, time-lapse generation, and promotional spot placement.'
  }
];
