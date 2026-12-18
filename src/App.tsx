import { useCallback, useMemo, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { BookingView } from './components/BookingView';
import { BookingsView } from './components/BookingsView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import type { AppPage, Booking, CarSize, SavedProfile } from './types';
import {
  loadBookings,
  loadProfile,
  makeBookingCode,
  makeBookingId,
  saveBookings,
  saveProfile,
} from './utils/storage';

export default function App() {
  const [page, setPage] = useState<AppPage>('home');
  const [carSize, setCarSize] = useState<CarSize>(() => loadProfile().carSize);
  const [selectedServiceId, setSelectedServiceId] = useState('full-detail');
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [formKey, setFormKey] = useState(0);

  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [profile, setProfile] = useState<SavedProfile>(() => loadProfile());

  const [notice, setNotice] = useState<string | null>(null);
  const noticeTimer = useRef<number | null>(null);

  const showNotice = useCallback((text: string) => {
    setNotice(text);
    if (noticeTimer.current) window.clearTimeout(noticeTimer.current);
    noticeTimer.current = window.setTimeout(() => setNotice(null), 3200);
  }, []);

  const activeCount = useMemo(
    () => bookings.filter((b) => b.status === 'booked').length,
    [bookings]
  );

  const goTo = (nextPage: AppPage, sectionId?: string) => {
    if (nextPage === 'home' && sectionId) {
      if (page !== 'home') {
        setPage('home');
        window.requestAnimationFrame(() => {
          setTimeout(() => {
            document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
          }, 50);
        });
      } else {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }
      return;
    }
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBooking = (serviceId?: string) => {
    if (serviceId) setSelectedServiceId(serviceId);
    setFormKey((k) => k + 1);
    setPage('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleExtra = (extraId: string) => {
    setSelectedExtras((prev) =>
      prev.includes(extraId) ? prev.filter((id) => id !== extraId) : [...prev, extraId]
    );
  };

  const handleConfirm = (
    data: Omit<Booking, 'id' | 'code' | 'createdAt' | 'status'>,
    nextProfile: SavedProfile
  ): Booking => {
    const created: Booking = {
      ...data,
      id: makeBookingId(),
      code: makeBookingCode(bookings),
      createdAt: new Date().toISOString(),
      status: 'booked',
    };
    const nextBookings = [created, ...bookings];
    setBookings(nextBookings);
    saveBookings(nextBookings);

    setProfile(nextProfile);
    saveProfile(nextProfile);
    setCarSize(nextProfile.carSize);
    setSelectedExtras([]);

    showNotice(`Booking ${created.code} is confirmed.`);
    return created;
  };

  const handleChangeTime = (id: string, date: string, timeId: string, timeLabel: string) => {
    const next = bookings.map((b) =>
      b.id === id ? { ...b, date, timeId, timeLabel } : b
    );
    setBookings(next);
    saveBookings(next);
    showNotice('Booking time updated.');
  };

  const handleCancel = (id: string) => {
    const next = bookings.map((b) =>
      b.id === id ? { ...b, status: 'cancelled' as const } : b
    );
    setBookings(next);
    saveBookings(next);
    showNotice('Booking cancelled.');
  };

  const handleRemove = (id: string) => {
    const next = bookings.filter((b) => b.id !== id);
    setBookings(next);
    saveBookings(next);
  };

  const handleBookAgain = (booking: Booking) => {
    setSelectedServiceId(booking.serviceId);
    setCarSize(booking.carSize);
    setSelectedExtras(booking.extraIds);
    setFormKey((k) => k + 1);
    setPage('book');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <Header
        page={page}
        activeCount={activeCount}
        onGo={goTo}
        onBookNow={() => openBooking()}
      />

      <main className="flex-1">
        {page === 'home' && (
          <HomeView
            carSize={carSize}
            selectedExtras={selectedExtras}
            onChangeCarSize={setCarSize}
            onToggleExtra={toggleExtra}
            onPickService={(id) => openBooking(id)}
            onBookNow={() => openBooking()}
          />
        )}

        {page === 'book' && (
          <BookingView
            key={formKey}
            initialServiceId={selectedServiceId}
            initialCarSize={carSize}
            initialExtras={selectedExtras}
            savedProfile={profile}
            onConfirm={handleConfirm}
            onSeeBookings={() => goTo('bookings')}
            onBackHome={() => goTo('home')}
          />
        )}

        {page === 'bookings' && (
          <BookingsView
            bookings={bookings}
            onChangeTime={handleChangeTime}
            onCancel={handleCancel}
            onRemove={handleRemove}
            onBookAgain={handleBookAgain}
            onBookNow={() => openBooking()}
          />
        )}
      </main>

      <Footer onGo={goTo} onBookNow={() => openBooking()} />

      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-4 z-50 bg-ink text-white text-sm px-4 py-3 rounded-md flex items-center gap-3 shadow-md"
        >
          <span>{notice}</span>
          <button
            type="button"
            aria-label="Close message"
            onClick={() => setNotice(null)}
            className="text-white/75 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
