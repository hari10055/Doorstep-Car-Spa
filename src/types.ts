export type CarSize = 'small' | 'sedan' | 'suv' | 'large';

export type PlaceType = 'home' | 'office';

export type ParkingType = 'driveway' | 'apartment' | 'office-lot' | 'street';

export type UtilityAccess = 'both' | 'water-only' | 'power-only' | 'neither';

export type BookingStatus = 'booked' | 'cancelled';

export type AppPage = 'home' | 'book' | 'bookings';

export interface ServiceItem {
  id: string;
  name: string;
  popular?: boolean;
  shortText: string;
  imageSrc: string;
  imageAlt: string;
  prices: Record<CarSize, number>;
  timeLabel: Record<CarSize, string>;
  included: string[];
}

export interface ExtraItem {
  id: string;
  name: string;
  shortText: string;
  price: number;
}

export interface TimeOption {
  id: string;
  label: string;
}

export interface Booking {
  id: string;
  code: string;
  createdAt: string;
  status: BookingStatus;
  serviceId: string;
  serviceName: string;
  carSize: CarSize;
  extraIds: string[];
  extraNames: string[];
  basePrice: number;
  extrasPrice: number;
  totalPrice: number;
  date: string; // YYYY-MM-DD
  timeId: string;
  timeLabel: string;
  name: string;
  phone: string;
  carInfo: string;
  placeType: PlaceType;
  parkingType: ParkingType;
  utilityAccess: UtilityAccess;
  address: string;
  notes: string;
}

export interface SavedProfile {
  name: string;
  phone: string;
  carInfo: string;
  carSize: CarSize;
  placeType: PlaceType;
  parkingType: ParkingType;
  utilityAccess: UtilityAccess;
  address: string;
}
