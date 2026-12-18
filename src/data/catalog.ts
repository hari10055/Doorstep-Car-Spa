import type {
  CarSize,
  ExtraItem,
  ParkingType,
  ServiceItem,
  TimeOption,
  UtilityAccess,
} from '../types';

export const HERO_PHOTO = {
  src: '/src/assets/images/hero_driveway_detail_1797570962427.jpg',
  alt: 'Worker drying a clean dark blue car in a house driveway with a soft white towel',
};

export const PARKING_PHOTO = {
  src: '/src/assets/images/office_parking_detail_1797570964967.jpg',
  alt: 'Clean white car parked inside a bright office parking area',
};

export const CAR_SIZES: { id: CarSize; label: string }[] = [
  { id: 'small', label: 'Small Car' },
  { id: 'sedan', label: 'Sedan' },
  { id: 'suv', label: 'SUV' },
  { id: 'large', label: 'Big SUV / Truck' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'outside-wash',
    name: 'Outside Wash',
    shortText: 'A careful hand wash to make the outside of your car clean and bright.',
    imageSrc: '/src/assets/images/exterior_foam_wash_1797570963159.jpg',
    imageAlt: 'White soap foam covering the front of a silver car and wheel',
    prices: { small: 35, sedan: 45, suv: 55, large: 65 },
    timeLabel: {
      small: 'About 40 min',
      sedan: 'About 45 min',
      suv: 'About 55 min',
      large: 'About 1 hr',
    },
    included: [
      'Gentle foam wash by hand',
      'Clean wheels and tires',
      'Wipe outside windows and mirrors',
      'Dry with clean, soft towels',
    ],
  },
  {
    id: 'inside-clean',
    name: 'Inside Cleaning',
    shortText: 'A fresh clean for your seats, floor mats, dashboard, and doors.',
    imageSrc: '/src/assets/images/interior_leather_care_1797570964396.jpg',
    imageAlt: 'Worker gently brushing dust off a car air vent next to a clean black seat',
    prices: { small: 55, sedan: 65, suv: 80, large: 95 },
    timeLabel: {
      small: 'About 1 hr',
      sedan: 'About 1 hr 15 min',
      suv: 'About 1 hr 30 min',
      large: 'About 1 hr 45 min',
    },
    included: [
      'Vacuum seats, carpets, mats, and trunk',
      'Wipe dashboard, doors, and cup holders',
      'Clean leather or wipe cloth seats',
      'Clean inside windows and remove dust',
    ],
  },
  {
    id: 'full-detail',
    name: 'Full Wash & Detail',
    popular: true,
    shortText: 'Complete outside and inside cleaning, plus a lasting wax shine.',
    imageSrc: '/src/assets/images/ceramic_water_beads_1797570964928.jpg',
    imageAlt: 'Freshly cleaned and waxed dark SUV hood with clean water drops',
    prices: { small: 85, sedan: 100, suv: 120, large: 140 },
    timeLabel: {
      small: 'About 1 hr 45 min',
      sedan: 'About 2 hrs',
      suv: 'About 2 hrs 15 min',
      large: 'About 2 hrs 30 min',
    },
    included: [
      'Everything in Outside Wash',
      'Everything in Inside Cleaning',
      'Clean door edges and remove tough dirt',
      'Protective wax shine on the paint',
    ],
  },
];

export const EXTRAS: ExtraItem[] = [
  {
    id: 'pet-hair',
    name: 'Remove pet hair',
    shortText: 'Extra cleaning to lift dog or cat hair from seats and carpets.',
    price: 20,
  },
  {
    id: 'headlights',
    name: 'Clean cloudy headlights',
    shortText: 'Polish dull or foggy front lights so they look clearer.',
    price: 35,
  },
  {
    id: 'engine-wipe',
    name: 'Clean under the hood',
    shortText: 'Safe dust and grease wipe-down of the engine area.',
    price: 30,
  },
  {
    id: 'baby-seat',
    name: 'Clean baby seat',
    shortText: 'Gentle wipe and crumb cleaning for one child car seat.',
    price: 15,
  },
];

export const TIME_OPTIONS: TimeOption[] = [
  { id: '0800', label: 'Morning (8:00 AM)' },
  { id: '1030', label: 'Late Morning (10:30 AM)' },
  { id: '1330', label: 'Afternoon (1:30 PM)' },
  { id: '1600', label: 'Evening (4:00 PM)' },
];

export const PARKING_OPTIONS: { id: ParkingType; label: string }[] = [
  { id: 'driveway', label: 'Home driveway' },
  { id: 'apartment', label: 'Apartment parking' },
  { id: 'office-lot', label: 'Office parking' },
  { id: 'street', label: 'Roadside / street' },
];

export const UTILITY_OPTIONS: { id: UtilityAccess; label: string }[] = [
  { id: 'neither', label: 'Neither nearby (please bring your own)' },
  { id: 'water-only', label: 'Water tap only' },
  { id: 'power-only', label: 'Power plug only' },
  { id: 'both', label: 'Both water tap and power plug' },
];

export const QUESTIONS: { q: string; a: string }[] = [
  {
    q: 'Do I need to have water or a power plug nearby?',
    a: 'No. If your parking spot does not have a water tap or power plug, just pick that option when you book and our team will bring what is needed.',
  },
  {
    q: 'Can you wash my car in an apartment or office parking area?',
    a: 'Yes. For indoor or shared parking, we use a low-water wash method and quiet tools so there is no mess left on the floor.',
  },
  {
    q: 'Do I need to hand over my car keys?',
    a: 'Only if we are cleaning the inside of your car. For an Outside Wash, you can keep your keys.',
  },
  {
    q: 'When and how do I pay?',
    a: 'You do not pay when booking. Once we finish, check your car first and then pay by cash or card.',
  },
  {
    q: 'What if I need to change the time or cancel?',
    a: 'Open the My Bookings page at any time to pick a new date and time or cancel your visit for free.',
  },
];
