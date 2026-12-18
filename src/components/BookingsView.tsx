import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { CAR_SIZES, PARKING_OPTIONS, TIME_OPTIONS, UTILITY_OPTIONS } from '../data/catalog';
import type { Booking } from '../types';
import { formatDateNice, getNextDays } from '../utils/storage';

interface BookingsViewProps {
  bookings: Booking[];
  onChangeTime: (id: string, date: string, timeId: string, timeLabel: string) => void;
  onCancel: (id: string) => void;
  onRemove: (id: string) => void;
  onBookAgain: (booking: Booking) => void;
  onBookNow: () => void;
}

export function BookingsView({
  bookings,
  onChangeTime,
  onCancel,
  onRemove,
  onBookAgain,
  onBookNow,
}: BookingsViewProps) {
  const days = useMemo(() => getNextDays(10), []);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState('');
  const [newTimeId, setNewTimeId] = useState('');
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  const startEdit = (b: Booking) => {
    setConfirmCancelId(null);
    setEditingId(b.id);
    setNewDate(days.some((d) => d.iso === b.date) ? b.date : days[0].iso);
    setNewTimeId(b.timeId);
  };

  const saveEdit = (b: Booking) => {
    const slot = TIME_OPTIONS.find((t) => t.id === newTimeId) ?? TIME_OPTIONS[0];
    onChangeTime(b.id, newDate, slot.id, slot.label);
    setEditingId(null);
  };

  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
            My bookings
          </h1>
          <p className="text-base text-ink-muted">
            View your booked washes, change the time, or cancel.
          </p>
        </div>

        <button
          type="button"
          onClick={onBookNow}
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap"
        >
          Book a Wash
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-surface border border-line rounded-md px-6 py-14 text-center space-y-3">
          <h2 className="font-display text-xl font-semibold text-ink">No bookings yet</h2>
          <p className="text-sm text-ink-muted max-w-sm mx-auto">
            When you book a car wash, all the details will show up here on this device.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBookNow}
              className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors"
            >
              Book Now
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((b) => {
            const isBooked = b.status === 'booked';
            const sizeLabel = CAR_SIZES.find((s) => s.id === b.carSize)?.label ?? '';
            const parkingLabel = PARKING_OPTIONS.find((p) => p.id === b.parkingType)?.label ?? '';
            const utilityLabel =
              UTILITY_OPTIONS.find((u) => u.id === b.utilityAccess)?.label ?? '';

            return (
              <article
                key={b.id}
                className="bg-surface border border-line rounded-md overflow-hidden"
              >
                <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                  <div className="space-y-2">
                    <p className="text-xs tabular-nums">
                      <span
                        className={`font-semibold ${
                          isBooked ? 'text-emerald-700' : 'text-ink-soft'
                        }`}
                      >
                        {isBooked ? 'Booked' : 'Cancelled'}
                      </span>
                      <span className="text-ink-soft"> · </span>
                      <span className="text-ink font-medium">{b.code}</span>
                      <span className="text-ink-soft"> · </span>
                      <span className="text-ink-muted">
                        {b.placeType === 'home' ? 'Home' : 'Office'}
                      </span>
                    </p>

                    <h2 className="font-display text-xl font-semibold text-ink">
                      {b.serviceName}
                    </h2>

                    <div className="text-sm text-ink-muted space-y-1">
                      <p className="text-ink font-medium tabular-nums">
                        {formatDateNice(b.date)} · {b.timeLabel}
                      </p>
                      <p>
                        {b.carInfo} ({sizeLabel})
                      </p>
                      <p>
                        {b.address} · {parkingLabel}
                      </p>
                      <p className="text-xs text-ink-soft">{utilityLabel}</p>
                      {b.extraNames.length > 0 && (
                        <p className="text-xs text-ink">Extras: {b.extraNames.join(', ')}</p>
                      )}
                      {b.notes && <p className="text-xs text-ink-soft">Note: {b.notes}</p>}
                    </div>
                  </div>

                  <div className="flex sm:flex-col items-center sm:items-end justify-between gap-3 shrink-0">
                    <div className="sm:text-right">
                      <p className="font-display text-2xl font-semibold text-ink tabular-nums">
                        ${b.totalPrice}
                      </p>
                      <p className="text-xs text-ink-soft">Pay after wash</p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {isBooked ? (
                        <>
                          <button
                            type="button"
                            onClick={() => startEdit(b)}
                            className="px-3.5 py-2 min-h-[40px] text-xs font-medium text-ink border border-line-strong rounded-md hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
                          >
                            Change time
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingId(null);
                              setConfirmCancelId(b.id);
                            }}
                            className="px-3.5 py-2 min-h-[40px] text-xs font-medium text-red-700 border border-line-strong rounded-md hover:border-red-700 transition-colors whitespace-nowrap"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => onBookAgain(b)}
                            className="px-3.5 py-2 min-h-[40px] text-xs font-medium text-ink border border-line-strong rounded-md hover:border-accent hover:text-accent transition-colors whitespace-nowrap"
                          >
                            Book again
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemove(b.id)}
                            className="px-3 py-2 min-h-[40px] text-xs font-medium text-ink-muted hover:text-red-700 transition-colors whitespace-nowrap"
                          >
                            Remove
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {editingId === b.id && (
                  <div className="px-5 sm:px-6 py-4 bg-canvas border-t border-line space-y-3">
                    <p className="text-sm font-semibold text-ink">Pick a new day and time</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <select
                        aria-label="New date"
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="px-3 py-2.5 min-h-[44px] text-sm bg-surface border border-line-strong rounded-md"
                      >
                        {days.map((d) => (
                          <option key={d.iso} value={d.iso}>
                            {d.dayName} — {d.full}
                          </option>
                        ))}
                      </select>
                      <select
                        aria-label="New time"
                        value={newTimeId}
                        onChange={(e) => setNewTimeId(e.target.value)}
                        className="px-3 py-2.5 min-h-[44px] text-sm bg-surface border border-line-strong rounded-md"
                      >
                        {TIME_OPTIONS.map((t) => (
                          <option key={t.id} value={t.id}>
                            {t.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => saveEdit(b)}
                        className="px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-accent rounded-md hover:bg-accent-hover"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="px-3 py-2 min-h-[40px] text-xs font-medium text-ink-muted hover:text-ink"
                      >
                        Close
                      </button>
                    </div>
                  </div>
                )}

                {confirmCancelId === b.id && (
                  <div className="px-5 sm:px-6 py-4 bg-canvas border-t border-line flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-medium text-ink">
                      Cancel this booking ({b.code})?
                    </p>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          onCancel(b.id);
                          setConfirmCancelId(null);
                        }}
                        className="px-4 py-2 min-h-[40px] text-xs font-medium text-white bg-red-700 rounded-md hover:bg-red-800"
                      >
                        Yes, cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmCancelId(null)}
                        className="px-3 py-2 min-h-[40px] text-xs font-medium text-ink-muted hover:text-ink"
                      >
                        Keep it
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
