import { useMemo, useState } from 'react';
import { ArrowLeft, Check } from 'lucide-react';
import {
  CAR_SIZES,
  EXTRAS,
  PARKING_OPTIONS,
  SERVICES,
  TIME_OPTIONS,
  UTILITY_OPTIONS,
} from '../data/catalog';
import type {
  Booking,
  CarSize,
  ParkingType,
  PlaceType,
  SavedProfile,
  UtilityAccess,
} from '../types';
import { formatDateNice, getNextDays, getPriceSummary } from '../utils/storage';

interface BookingViewProps {
  initialServiceId: string;
  initialCarSize: CarSize;
  initialExtras: string[];
  savedProfile: SavedProfile;
  onConfirm: (
    booking: Omit<Booking, 'id' | 'code' | 'createdAt' | 'status'>,
    profileToRemember: SavedProfile
  ) => Booking;
  onSeeBookings: () => void;
  onBackHome: () => void;
}

export function BookingView({
  initialServiceId,
  initialCarSize,
  initialExtras,
  savedProfile,
  onConfirm,
  onSeeBookings,
  onBackHome,
}: BookingViewProps) {
  const days = useMemo(() => getNextDays(10), []);

  const [serviceId, setServiceId] = useState(initialServiceId);
  const [carSize, setCarSize] = useState<CarSize>(initialCarSize);
  const [extraIds, setExtraIds] = useState<string[]>(initialExtras);

  const [date, setDate] = useState(days[0]?.iso ?? '');
  const [timeId, setTimeId] = useState(TIME_OPTIONS[0].id);

  const [name, setName] = useState(savedProfile.name);
  const [phone, setPhone] = useState(savedProfile.phone);
  const [carInfo, setCarInfo] = useState(savedProfile.carInfo);
  const [placeType, setPlaceType] = useState<PlaceType>(savedProfile.placeType);
  const [parkingType, setParkingType] = useState<ParkingType>(savedProfile.parkingType);
  const [utilityAccess, setUtilityAccess] = useState<UtilityAccess>(savedProfile.utilityAccess);
  const [address, setAddress] = useState(savedProfile.address);
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [doneBooking, setDoneBooking] = useState<Booking | null>(null);

  const summary = useMemo(
    () => getPriceSummary(serviceId, carSize, extraIds),
    [serviceId, carSize, extraIds]
  );

  const chosenTime = TIME_OPTIONS.find((t) => t.id === timeId) ?? TIME_OPTIONS[0];
  const chosenSizeLabel = CAR_SIZES.find((s) => s.id === carSize)?.label ?? 'Sedan';

  const toggleExtra = (id: string) => {
    setExtraIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (phone.replace(/\D/g, '').length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!carInfo.trim()) nextErrors.carInfo = 'Please tell us your car name and color.';
    if (!address.trim()) nextErrors.address = 'Please enter the full address.';
    if (!date) nextErrors.date = 'Please pick a date.';

    setErrors(nextErrors);
    const firstKey = Object.keys(nextErrors)[0];
    if (firstKey) {
      const idMap: Record<string, string> = {
        name: 'b-name',
        phone: 'b-phone',
        carInfo: 'b-car',
        address: 'b-address',
      };
      const el = idMap[firstKey] ? document.getElementById(idMap[firstKey]) : null;
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.focus();
      }
      return;
    }

    const cleanProfile: SavedProfile = {
      name: name.trim(),
      phone: phone.trim(),
      carInfo: carInfo.trim(),
      carSize,
      placeType,
      parkingType,
      utilityAccess,
      address: address.trim(),
    };

    const created = onConfirm(
      {
        serviceId: summary.service.id,
        serviceName: summary.service.name,
        carSize,
        extraIds: summary.extras.map((x) => x.id),
        extraNames: summary.extras.map((x) => x.name),
        basePrice: summary.basePrice,
        extrasPrice: summary.extrasPrice,
        totalPrice: summary.totalPrice,
        date,
        timeId: chosenTime.id,
        timeLabel: chosenTime.label,
        name: cleanProfile.name,
        phone: cleanProfile.phone,
        carInfo: cleanProfile.carInfo,
        placeType,
        parkingType,
        utilityAccess,
        address: cleanProfile.address,
        notes: notes.trim(),
      },
      cleanProfile
    );

    setDoneBooking(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (doneBooking) {
    const parkingLabel =
      PARKING_OPTIONS.find((p) => p.id === doneBooking.parkingType)?.label ?? '';
    const utilityLabel =
      UTILITY_OPTIONS.find((u) => u.id === doneBooking.utilityAccess)?.label ?? '';

    return (
      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-surface border border-line rounded-md p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <p className="text-sm font-semibold text-emerald-700">Booking confirmed</p>
            <h1 className="font-display text-3xl font-semibold text-ink">
              Thank you, {doneBooking.name}.
            </h1>
            <p className="text-base text-ink-muted">
              Your car wash is booked. We will call you before arriving. Pay by cash or card only
              after we finish.
            </p>
          </div>

          <div className="py-4 border-t border-b border-line">
            <p className="text-xs text-ink-muted">Booking ID</p>
            <p className="font-display text-2xl font-semibold text-ink tabular-nums">
              {doneBooking.code}
            </p>
          </div>

          <dl className="space-y-3 text-sm">
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-ink-muted">Service</dt>
              <dd className="font-medium text-ink sm:text-right">
                {doneBooking.serviceName}
                {doneBooking.extraNames.length > 0
                  ? ` + ${doneBooking.extraNames.join(', ')}`
                  : ''}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-ink-muted">Date &amp; time</dt>
              <dd className="font-medium text-ink tabular-nums sm:text-right">
                {formatDateNice(doneBooking.date)} · {doneBooking.timeLabel}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-ink-muted">Car</dt>
              <dd className="font-medium text-ink sm:text-right">{doneBooking.carInfo}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-ink-muted">
                Address ({doneBooking.placeType === 'home' ? 'Home' : 'Office'})
              </dt>
              <dd className="font-medium text-ink sm:text-right">{doneBooking.address}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1">
              <dt className="text-ink-muted">Parking &amp; setup</dt>
              <dd className="text-ink sm:text-right">
                {parkingLabel} · {utilityLabel}
              </dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-1 pt-3 border-t border-line">
              <dt className="font-semibold text-ink">Total to pay after wash</dt>
              <dd className="font-display text-xl font-semibold text-ink tabular-nums sm:text-right">
                ${doneBooking.totalPrice}
              </dd>
            </div>
          </dl>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={onSeeBookings}
              className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap"
            >
              See My Bookings
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-ink border border-line-strong rounded-md hover:border-ink transition-colors whitespace-nowrap"
            >
              Back to Home
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <div className="mb-8 space-y-3">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted hover:text-ink"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Home
        </button>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          Book a car wash
        </h1>
        <p className="text-base text-ink-muted">
          Fill in the details below. No payment needed now.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Service & Car Size */}
          <div className="bg-surface border border-line rounded-md p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-ink">
              1. Pick your car size and service
            </h2>

            <div className="space-y-2">
              <p className="text-sm font-medium text-ink">Car size</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {CAR_SIZES.map((size) => {
                  const active = size.id === carSize;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setCarSize(size.id)}
                      className={`px-3 py-2.5 min-h-[44px] rounded-md border text-sm font-medium transition-colors ${
                        active
                          ? 'border-accent bg-accent text-white'
                          : 'border-line-strong bg-surface text-ink hover:border-accent'
                      }`}
                    >
                      {size.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-ink">Service</p>
              <div className="space-y-2.5">
                {SERVICES.map((service) => {
                  const active = service.id === serviceId;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setServiceId(service.id)}
                      className={`w-full p-4 rounded-md border text-left flex items-center justify-between gap-4 transition-colors ${
                        active
                          ? 'border-accent bg-accent-tint'
                          : 'border-line hover:border-line-strong'
                      }`}
                    >
                      <div>
                        <p className="font-display text-base font-semibold text-ink">
                          {service.name}
                          {service.popular && (
                            <span className="font-sans text-xs font-medium text-accent ml-2">
                              Most popular
                            </span>
                          )}
                        </p>
                        <p className="text-sm text-ink-muted mt-0.5">
                          {service.shortText} · {service.timeLabel[carSize]}
                        </p>
                      </div>
                      <span className="font-display text-xl font-semibold text-ink tabular-nums shrink-0">
                        ${service.prices[carSize]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-2 border-t border-line">
              <p className="text-sm font-medium text-ink">Optional extras</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {EXTRAS.map((extra) => {
                  const checked = extraIds.includes(extra.id);
                  return (
                    <button
                      key={extra.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleExtra(extra.id)}
                      className={`p-3 rounded-md border text-left flex items-center justify-between gap-3 transition-colors ${
                        checked
                          ? 'border-accent bg-accent-tint'
                          : 'border-line hover:border-line-strong'
                      }`}
                    >
                      <span className="text-sm text-ink">
                        {extra.name}{' '}
                        <span className="text-ink-muted tabular-nums">(+${extra.price})</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-sm border inline-flex items-center justify-center shrink-0 ${
                          checked
                            ? 'bg-accent border-accent text-white'
                            : 'bg-surface border-line-strong'
                        }`}
                      >
                        {checked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 2. Date & Time */}
          <div className="bg-surface border border-line rounded-md p-5 sm:p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-ink">
              2. Pick a day and time
            </h2>

            <div className="space-y-2">
              <p className="text-sm font-medium text-ink">Day</p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {days.map((d) => {
                  const active = d.iso === date;
                  return (
                    <button
                      key={d.iso}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDate(d.iso)}
                      className={`py-2.5 px-2 rounded-md border text-center transition-colors ${
                        active
                          ? 'border-accent bg-accent text-white'
                          : 'border-line bg-surface text-ink hover:border-line-strong'
                      }`}
                    >
                      <span
                        className={`block text-xs ${active ? 'text-white/90' : 'text-ink-muted'}`}
                      >
                        {d.dayName}
                      </span>
                      <span className="block text-sm font-semibold tabular-nums mt-0.5">
                        {d.month} {d.dayNum}
                      </span>
                    </button>
                  );
                })}
              </div>
              {errors.date && <p className="text-sm text-red-700">{errors.date}</p>}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-ink">Time</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {TIME_OPTIONS.map((t) => {
                  const active = t.id === timeId;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setTimeId(t.id)}
                      className={`px-4 py-3 min-h-[44px] rounded-md border text-left text-sm font-medium tabular-nums transition-colors ${
                        active
                          ? 'border-accent bg-accent-tint text-ink'
                          : 'border-line bg-surface text-ink hover:border-line-strong'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3. Your Details & Location */}
          <div className="bg-surface border border-line rounded-md p-5 sm:p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-ink">
              3. Your details and address
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="b-name" className="block text-sm font-medium text-ink">
                  Your name *
                </label>
                <input
                  id="b-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Example: Alex Patel"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                />
                {errors.name && <p className="text-sm text-red-700">{errors.name}</p>}
              </div>

              <div className="space-y-1.5">
                <label htmlFor="b-phone" className="block text-sm font-medium text-ink">
                  Phone number *
                </label>
                <input
                  id="b-phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="Example: 555-234-5678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                />
                {errors.phone && <p className="text-sm text-red-700">{errors.phone}</p>}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="b-car" className="block text-sm font-medium text-ink">
                  Car name and color *
                </label>
                <input
                  id="b-car"
                  type="text"
                  placeholder="Example: White Honda Civic"
                  value={carInfo}
                  onChange={(e) => setCarInfo(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                />
                {errors.carInfo && <p className="text-sm text-red-700">{errors.carInfo}</p>}
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-sm font-medium text-ink">Where is the car?</p>
              <div className="inline-flex items-center gap-1 p-1 bg-surface-subtle rounded-lg">
                {(['home', 'office'] as PlaceType[]).map((place) => {
                  const active = placeType === place;
                  return (
                    <button
                      key={place}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setPlaceType(place);
                        setParkingType(place === 'office' ? 'office-lot' : 'driveway');
                      }}
                      className={`px-4 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors ${
                        active ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {place === 'home' ? 'Home' : 'Office'}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="b-parking" className="block text-sm font-medium text-ink">
                  Parking type
                </label>
                <select
                  id="b-parking"
                  value={parkingType}
                  onChange={(e) => setParkingType(e.target.value as ParkingType)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                >
                  {PARKING_OPTIONS.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="b-utility" className="block text-sm font-medium text-ink">
                  Water &amp; power nearby?
                </label>
                <select
                  id="b-utility"
                  value={utilityAccess}
                  onChange={(e) => setUtilityAccess(e.target.value as UtilityAccess)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                >
                  {UTILITY_OPTIONS.map((u) => (
                    <option key={u.id} value={u.id}>
                      {u.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="b-address" className="block text-sm font-medium text-ink">
                  Full address *
                </label>
                <input
                  id="b-address"
                  type="text"
                  autoComplete="street-address"
                  placeholder="House or building number, street, area, city"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                />
                {errors.address && <p className="text-sm text-red-700">{errors.address}</p>}
              </div>

              <div className="sm:col-span-2 space-y-1.5">
                <label htmlFor="b-notes" className="block text-sm font-medium text-ink">
                  Any special note? (optional)
                </label>
                <input
                  id="b-notes"
                  type="text"
                  placeholder="Gate code, parking slot number, or where to get keys"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full px-3.5 py-2.5 min-h-[44px] text-base sm:text-sm bg-surface border border-line-strong rounded-md focus:border-accent"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Simple sticky price box */}
        <aside className="lg:col-span-4 lg:sticky lg:top-24 bg-surface border border-line rounded-md p-5 sm:p-6 space-y-4">
          <h2 className="font-display text-lg font-semibold text-ink">Your summary</h2>

          <div className="space-y-2 text-sm border-t border-line pt-4">
            <div className="flex justify-between gap-4">
              <span className="text-ink">
                {summary.service.name} ({chosenSizeLabel})
              </span>
              <span className="font-medium text-ink tabular-nums">${summary.basePrice}</span>
            </div>
            {summary.extras.map((ex) => (
              <div key={ex.id} className="flex justify-between gap-4 text-ink-muted">
                <span>{ex.name}</span>
                <span className="tabular-nums">${ex.price}</span>
              </div>
            ))}
          </div>

          <div className="text-xs text-ink-muted border-t border-line pt-3 space-y-1 tabular-nums">
            <p>
              <strong className="text-ink">When:</strong> {formatDateNice(date)} ·{' '}
              {chosenTime.label}
            </p>
            <p>
              <strong className="text-ink">Time needed:</strong>{' '}
              {summary.service.timeLabel[carSize]}
            </p>
          </div>

          <div className="border-t border-line pt-4 flex items-baseline justify-between gap-4">
            <span className="text-base font-medium text-ink">Total</span>
            <span className="font-display text-3xl font-semibold text-ink tabular-nums">
              ${summary.totalPrice}
            </span>
          </div>

          <button
            type="submit"
            className="w-full py-3 px-4 min-h-[48px] text-base font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors"
          >
            Confirm Booking
          </button>

          <p className="text-xs text-ink-soft leading-relaxed text-center">
            Pay cash or card after we finish. Free to change or cancel.
          </p>
        </aside>
      </form>
    </section>
  );
}
