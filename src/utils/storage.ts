import { EXTRAS, SERVICES } from '../data/catalog';
import type { Booking, CarSize, SavedProfile } from '../types';

const BOOKINGS_KEY = 'dcs_bookings_simple_v1';
const PROFILE_KEY = 'dcs_profile_simple_v1';

const DEFAULT_PROFILE: SavedProfile = {
  name: '',
  phone: '',
  carInfo: '',
  carSize: 'sedan',
  placeType: 'home',
  parkingType: 'driveway',
  utilityAccess: 'neither',
  address: '',
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Works fine without storage if the browser blocks it.
  }
}

export function loadBookings(): Booking[] {
  const data = safeRead<unknown>(BOOKINGS_KEY, []);
  return Array.isArray(data) ? (data as Booking[]) : [];
}

export function saveBookings(bookings: Booking[]): void {
  safeWrite(BOOKINGS_KEY, bookings);
}

export function loadProfile(): SavedProfile {
  return { ...DEFAULT_PROFILE, ...safeRead<Partial<SavedProfile>>(PROFILE_KEY, {}) };
}

export function saveProfile(profile: SavedProfile): void {
  safeWrite(PROFILE_KEY, profile);
}

export function makeBookingId(): string {
  return `b_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
}

export function makeBookingCode(existing: Booking[]): string {
  const used = new Set(existing.map((b) => b.code));
  let code = 'CS-1001';
  for (let i = 0; i < 40; i += 1) {
    const num = Math.floor(1000 + Math.random() * 9000);
    code = `CS-${num}`;
    if (!used.has(code)) break;
  }
  return code;
}

export function getPriceSummary(serviceId: string, carSize: CarSize, extraIds: string[]) {
  const service = SERVICES.find((s) => s.id === serviceId) ?? SERVICES[2];
  const extras = EXTRAS.filter((e) => extraIds.includes(e.id));
  const basePrice = service.prices[carSize];
  const extrasPrice = extras.reduce((sum, e) => sum + e.price, 0);
  return {
    service,
    extras,
    basePrice,
    extrasPrice,
    totalPrice: basePrice + extrasPrice,
  };
}

export function getNextDays(count = 10): {
  iso: string;
  dayName: string;
  dayNum: string;
  month: string;
  full: string;
}[] {
  const list = [];
  const base = new Date();
  base.setHours(12, 0, 0, 0);

  for (let i = 1; i <= count; i += 1) {
    const d = new Date(base);
    d.setDate(base.getDate() + i);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    list.push({
      iso: `${y}-${m}-${day}`,
      dayName: i === 1 ? 'Tomorrow' : d.toLocaleDateString('en-US', { weekday: 'short' }),
      dayNum: String(d.getDate()),
      month: d.toLocaleDateString('en-US', { month: 'short' }),
      full: d.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
      }),
    });
  }
  return list;
}

export function formatDateNice(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}
