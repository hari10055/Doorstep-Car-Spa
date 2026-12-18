import type { AppPage } from '../types';

interface FooterProps {
  onGo: (page: AppPage, sectionId?: string) => void;
  onBookNow: () => void;
}

export function Footer({ onGo, onBookNow }: FooterProps) {
  return (
    <footer className="border-t border-line bg-surface mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-line">
          <div className="space-y-2">
            <p className="font-display text-base font-semibold text-ink">Doorstep Car Spa</p>
            <p className="text-sm text-ink-muted leading-relaxed">
              Simple car washing, inside cleaning, and detailing at your home, apartment, or
              office.
            </p>
            <p className="text-xs text-ink-soft pt-1">Open every day · 8:00 AM to 6:00 PM</p>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-ink">Pages</p>
            <div className="flex flex-col items-start gap-2 text-sm text-ink-muted">
              <button
                type="button"
                onClick={() => onGo('home', 'services')}
                className="hover:text-ink"
              >
                Services &amp; Prices
              </button>
              <button
                type="button"
                onClick={() => onGo('home', 'how-it-works')}
                className="hover:text-ink"
              >
                How It Works
              </button>
              <button
                type="button"
                onClick={() => onGo('home', 'faq')}
                className="hover:text-ink"
              >
                Questions
              </button>
              <button
                type="button"
                onClick={() => onGo('bookings')}
                className="hover:text-ink"
              >
                My Bookings
              </button>
              <button type="button" onClick={onBookNow} className="hover:text-ink">
                Book Now
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-ink">Need help?</p>
            <div className="flex flex-col items-start gap-1.5 text-sm text-ink-muted">
              <a href="tel:+15552348910" className="hover:text-ink tabular-nums">
                Call: (555) 234-8910
              </a>
              <a href="mailto:hello@doorstepcarspa.com" className="hover:text-ink">
                Email: hello@doorstepcarspa.com
              </a>
              <p className="text-xs text-ink-soft pt-1">
                You can call us if you prefer to book over the phone.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-ink-soft">
          <p>© {new Date().getFullYear()} Doorstep Car Spa</p>
          <p>Your bookings are saved on this device.</p>
        </div>
      </div>
    </footer>
  );
}
