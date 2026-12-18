import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  CAR_SIZES,
  EXTRAS,
  HERO_PHOTO,
  PARKING_PHOTO,
  QUESTIONS,
  SERVICES,
} from '../data/catalog';
import type { CarSize } from '../types';
import { MediaFrame } from './MediaFrame';

interface HomeViewProps {
  carSize: CarSize;
  selectedExtras: string[];
  onChangeCarSize: (size: CarSize) => void;
  onToggleExtra: (extraId: string) => void;
  onPickService: (serviceId: string) => void;
  onBookNow: () => void;
}

export function HomeView({
  carSize,
  selectedExtras,
  onChangeCarSize,
  onToggleExtra,
  onPickService,
  onBookNow,
}: HomeViewProps) {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  return (
    <div>
      {/* Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
            <p className="text-sm text-ink-muted">
              Car wash · Inside cleaning · Detailing
            </p>
            <h1 className="font-display font-semibold tracking-tight text-ink leading-[1.1] text-balance text-[clamp(2.25rem,4vw,3.5rem)]">
              Car washing and cleaning at your doorstep.
            </h1>
            <p className="text-base text-ink-muted leading-relaxed">
              We come to your home, apartment, or office to wash your car. No driving, no waiting
              in line. Check your car first and pay only when we are done.
            </p>
            <div className="flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onBookNow}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[46px] text-base font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap"
              >
                Book Now
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <a
                href="#services"
                className="text-sm font-medium text-ink hover:text-accent underline underline-offset-4 whitespace-nowrap"
              >
                See prices
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <MediaFrame
              src={HERO_PHOTO.src}
              alt={HERO_PHOTO.alt}
              fallbackTitle="Doorstep Car Spa"
              className="aspect-[16/9] lg:aspect-auto lg:h-full lg:min-h-[380px] rounded-md"
              loading="eager"
            />
          </div>
        </div>

        {/* 4 simple facts */}
        <div className="mt-10 pt-8 border-t border-line grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-display text-base font-semibold text-ink">Home or office</p>
            <p className="text-sm text-ink-muted mt-1">
              Works in driveways, apartment parking, office lots, and streets.
            </p>
          </div>
          <div>
            <p className="font-display text-base font-semibold text-ink">We bring our tools</p>
            <p className="text-sm text-ink-muted mt-1">
              Clean soaps, soft towels, and low-water options if no tap is nearby.
            </p>
          </div>
          <div>
            <p className="font-display text-base font-semibold text-ink">Open every day</p>
            <p className="text-sm text-ink-muted mt-1">
              Pick a morning, afternoon, or evening time from 8:00 AM to 6:00 PM.
            </p>
          </div>
          <div>
            <p className="font-display text-base font-semibold text-ink">Pay after we finish</p>
            <p className="text-sm text-ink-muted mt-1">
              No card needed to book. Pay cash or card once your car looks clean.
            </p>
          </div>
        </div>
      </section>

      {/* Services & Prices */}
      <section
        id="services"
        className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-line"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              Services and prices
            </h2>
            <p className="text-base text-ink-muted">
              Pick your car size below to see the exact price.
            </p>
          </div>

          <div
            role="group"
            aria-label="Choose your car size"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-surface-subtle rounded-lg"
          >
            {CAR_SIZES.map((size) => {
              const active = size.id === carSize;
              return (
                <button
                  key={size.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChangeCarSize(size.id)}
                  className={`px-3.5 py-2 min-h-[40px] text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'bg-surface text-ink shadow-xs' : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  {size.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 clear service cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="bg-surface border border-line rounded-md overflow-hidden flex flex-col"
            >
              <MediaFrame
                src={service.imageSrc}
                alt={service.imageAlt}
                fallbackTitle={service.name}
                className="aspect-[4/3] w-full"
              />

              <div className="p-6 flex-1 flex flex-col">
                <p className="text-xs text-ink-muted mb-1.5">
                  {service.timeLabel[carSize]}
                  {service.popular && (
                    <>
                      {' · '}
                      <span className="text-accent font-semibold">Most popular</span>
                    </>
                  )}
                </p>

                <h3 className="font-display text-xl font-semibold text-ink">{service.name}</h3>
                <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                  {service.shortText}
                </p>

                <ul className="mt-5 pt-4 border-t border-line space-y-2 text-sm text-ink flex-1">
                  {service.included.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="w-2.5 h-px bg-accent mt-2.5 shrink-0"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 pt-4 border-t border-line flex items-center justify-between gap-4">
                  <p className="font-display text-2xl font-semibold text-ink tabular-nums">
                    ${service.prices[carSize]}
                  </p>
                  <button
                    type="button"
                    onClick={() => onPickService(service.id)}
                    className="px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap"
                  >
                    Book This
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* 4 simple optional extras */}
        <div className="mt-12 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-xl font-semibold text-ink">
                Optional extras
              </h3>
              <p className="text-sm text-ink-muted">
                {selectedExtras.length > 0
                  ? `${selectedExtras.length} extra${selectedExtras.length === 1 ? '' : 's'} added to your booking.`
                  : 'Click any extra to add it to your booking.'}
              </p>
            </div>
            {selectedExtras.length > 0 && (
              <button
                type="button"
                onClick={onBookNow}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline underline-offset-4 whitespace-nowrap self-start sm:self-auto"
              >
                Go to booking
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {EXTRAS.map((extra) => {
              const checked = selectedExtras.includes(extra.id);
              return (
                <button
                  key={extra.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => onToggleExtra(extra.id)}
                  className={`p-4 rounded-md border text-left flex flex-col justify-between gap-3 transition-colors ${
                    checked
                      ? 'border-accent bg-accent-tint'
                      : 'border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div>
                    <p className="font-display text-base font-semibold text-ink">{extra.name}</p>
                    <p className="text-sm text-ink-muted mt-1 leading-snug">{extra.shortText}</p>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-ink tabular-nums">+${extra.price}</span>
                    <span className={checked ? 'text-accent font-medium' : 'text-ink-muted'}>
                      {checked ? 'Added' : 'Add'}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        className="scroll-mt-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 border-t border-line"
      >
        <div className="space-y-1.5 mb-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            How it works
          </h2>
          <p className="text-base text-ink-muted">
            Three easy steps to get a clean car.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-12 border-b border-line">
          <div className="bg-surface border border-line rounded-md p-6 space-y-2">
            <p className="font-display text-sm font-semibold text-accent">Step 1</p>
            <h3 className="font-display text-lg font-semibold text-ink">Book online</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Choose your service, pick a day and time, and type your address. It takes less than
              a minute.
            </p>
          </div>
          <div className="bg-surface border border-line rounded-md p-6 space-y-2">
            <p className="font-display text-sm font-semibold text-accent">Step 2</p>
            <h3 className="font-display text-lg font-semibold text-ink">We come to your car</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Our worker comes to your home or office and cleans your car right where it is parked.
            </p>
          </div>
          <div className="bg-surface border border-line rounded-md p-6 space-y-2">
            <p className="font-display text-sm font-semibold text-accent">Step 3</p>
            <h3 className="font-display text-lg font-semibold text-ink">Check and pay</h3>
            <p className="text-sm text-ink-muted leading-relaxed">
              Look over your car when we finish. Once you are happy, pay by cash or card.
            </p>
          </div>
        </div>

        {/* Works with normal parking & water/power setups */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-4">
            <h3 className="font-display text-2xl font-semibold text-ink text-balance">
              Works for houses, apartments, and office parking.
            </h3>
            <p className="text-base text-ink-muted leading-relaxed">
              Every parking spot is different. When you book, simply tell us if you have a water
              tap or power plug nearby — or neither.
            </p>
            <ul className="space-y-2.5 text-sm text-ink pt-1">
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="w-2.5 h-px bg-accent mt-2.5 shrink-0" />
                <span>
                  <strong>No tap or plug?</strong> We bring our own water and portable tools.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="w-2.5 h-px bg-accent mt-2.5 shrink-0" />
                <span>
                  <strong>Indoor or shared parking?</strong> We use a low-water wash so the floor
                  stays clean.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span aria-hidden="true" className="w-2.5 h-px bg-accent mt-2.5 shrink-0" />
                <span>
                  <strong>At work?</strong> Leave a note about where to meet you or get the keys.
                </span>
              </li>
            </ul>
            <div className="pt-2">
              <button
                type="button"
                onClick={onBookNow}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap"
              >
                Book Your Wash
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <MediaFrame
              src={PARKING_PHOTO.src}
              alt={PARKING_PHOTO.alt}
              fallbackTitle="Office and apartment parking wash"
              className="aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[340px] rounded-md"
            />
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <section
        id="faq"
        className="scroll-mt-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 border-t border-line"
      >
        <div className="space-y-1.5 mb-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            Common questions
          </h2>
          <p className="text-base text-ink-muted">Quick answers before you book.</p>
        </div>

        <div className="bg-surface border border-line rounded-md divide-y divide-line">
          {QUESTIONS.map((item, idx) => {
            const isOpen = openQuestion === idx;
            return (
              <div key={item.q}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenQuestion(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-canvas transition-colors"
                >
                  <span className="font-display text-base font-medium text-ink">{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-ink-muted shrink-0 transition-transform ${
                      isOpen ? 'rotate-180 text-ink' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-4 text-sm text-ink-muted leading-relaxed">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
