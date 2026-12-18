import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { AppPage } from '../types';

interface HeaderProps {
  page: AppPage;
  activeCount: number;
  onGo: (page: AppPage, sectionId?: string) => void;
  onBookNow: () => void;
}

export function Header({ page, activeCount, onGo, onBookNow }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const open = (nextPage: AppPage, sectionId?: string) => {
    setMenuOpen(false);
    onGo(nextPage, sectionId);
  };

  const links: { label: string; page: AppPage; sectionId?: string }[] = [
    { label: 'Services', page: 'home', sectionId: 'services' },
    { label: 'How It Works', page: 'home', sectionId: 'how-it-works' },
    { label: 'Questions', page: 'home', sectionId: 'faq' },
    {
      label: activeCount > 0 ? `My Bookings (${activeCount})` : 'My Bookings',
      page: 'bookings',
    },
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => open('home')}
          className="font-display text-lg font-semibold tracking-tight text-ink whitespace-nowrap shrink-0 hover:text-accent transition-colors"
        >
          Doorstep Car Spa
        </button>

        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          {links.map((item) => {
            const isCurrent = item.page !== 'home' && page === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => open(item.page, item.sectionId)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors tabular-nums ${
                  isCurrent
                    ? 'text-ink border-accent'
                    : 'border-transparent hover:text-ink hover:border-line-strong'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookNow();
            }}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors whitespace-nowrap shrink-0"
          >
            Book Now
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-ink hover:bg-surface-subtle transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile menu"
          className="md:hidden border-t border-line bg-surface px-4 py-3 flex flex-col gap-1"
        >
          {links.map((item) => {
            const isCurrent = item.page !== 'home' && page === item.page;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => open(item.page, item.sectionId)}
                className={`text-left px-3 py-3 rounded-md text-base font-medium tabular-nums ${
                  isCurrent ? 'bg-accent-tint text-accent' : 'text-ink hover:bg-surface-subtle'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-3 mt-1 border-t border-line sm:hidden">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBookNow();
              }}
              className="w-full py-3 px-4 text-base font-medium text-white bg-accent rounded-md hover:bg-accent-hover transition-colors"
            >
              Book Now
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
