import { CalendarDays, Home, MapPin, Navigation as NavIcon, Users } from 'lucide-react';
import { EVENT_INFO } from '../data/eventData';
import type { AppTab } from '../utils/navigation';
import { tabToHash } from '../utils/navigation';

interface NavigationProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  favoriteCount: number;
}

const NAV_ITEMS: Array<{
  id: AppTab;
  desktopLabel: string;
  mobileLabel: string;
  icon: typeof Home;
}> = [
  { id: 'ana-sayfa', desktopLabel: 'Ana Sayfa', mobileLabel: 'Ana Sayfa', icon: Home },
  { id: 'program', desktopLabel: 'Program', mobileLabel: 'Program', icon: CalendarDays },
  { id: 'ulasim', desktopLabel: 'Ulaşım & Videolar', mobileLabel: 'Ulaşım', icon: MapPin },
  { id: 'hakkinda', desktopLabel: 'Hakkında', mobileLabel: 'Hakkında', icon: Users },
];

export function TopHeader({ activeTab, onSelectTab, favoriteCount }: NavigationProps) {
  return (
    <>
      {/* Desktop Top Navigation — 3-Zone Top Bar Contract (Black & Gold Poster Identity) */}
      <header className="hidden md:block sticky top-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href={tabToHash('ana-sayfa')}
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('ana-sayfa');
            }}
            className="flex items-center gap-2.5 text-white font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700] rounded-md"
          >
            <span
              className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#F5B700] text-[#0A0A0A] text-xs font-extrabold tracking-tight shrink-0"
              aria-hidden="true"
            >
              SIT
            </span>
            <span className="text-[15px] font-bold tracking-tight whitespace-nowrap">
              SAP Inside Track İstanbul 2026
            </span>
          </a>

          {/* Zone 2: 4 Clean Single-Line Nav Links */}
          <nav aria-label="Ana gezinme" className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <a
                  key={item.id}
                  href={tabToHash(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab(item.id);
                  }}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700] rounded-sm ${
                    isActive
                      ? 'text-[#F5B700] font-semibold'
                      : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  <span>{item.desktopLabel}</span>
                  {item.id === 'program' && favoriteCount > 0 ? (
                    <span className="ml-1.5 font-mono text-xs tabular-nums text-[#F5B700]">
                      ({favoriteCount})
                    </span>
                  ) : null}
                  {isActive ? (
                    <span
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F5B700] rounded-full"
                      aria-hidden="true"
                    />
                  ) : null}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="shrink-0">
            <a
              href={EVENT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#0A0A0A] bg-[#F5B700] hover:bg-[#FFC700] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
            >
              <NavIcon className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Yol Tarifi</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Non-Sticky Compact Top Bar */}
      <header className="md:hidden bg-[#0A0A0A] border-b border-white/10 px-4 h-14 flex items-center justify-between gap-3">
        <a
          href={tabToHash('ana-sayfa')}
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('ana-sayfa');
          }}
          className="flex items-center gap-2 min-w-0 text-white font-bold tracking-tight"
        >
          <span
            className="inline-flex items-center justify-center w-7 h-7 rounded-md bg-[#F5B700] text-[#0A0A0A] text-[11px] font-extrabold shrink-0"
            aria-hidden="true"
          >
            SIT
          </span>
          <span className="text-sm font-bold truncate">SIT İstanbul 2026</span>
        </a>

        <a
          href={EVENT_INFO.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 min-h-[40px] px-3 text-xs font-bold text-[#0A0A0A] bg-[#F5B700] hover:bg-[#FFC700] rounded-lg transition-colors whitespace-nowrap shrink-0"
        >
          <NavIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>Yol Tarifi</span>
        </a>
      </header>
    </>
  );
}

export function MobileBottomNav({ activeTab, onSelectTab, favoriteCount }: NavigationProps) {
  return (
    <nav
      aria-label="Mobil alt gezinme"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0A0A0A]/95 backdrop-blur-md border-t border-white/10 pb-safe"
    >
      <div className="grid grid-cols-4 h-16">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-1 min-h-[44px] min-w-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#F5B700] ${
                isActive ? 'text-[#F5B700]' : 'text-zinc-400 hover:text-white'
              }`}
            >
              {isActive ? (
                <span
                  className="absolute top-0 left-3 right-3 h-0.5 bg-[#F5B700] rounded-b-full"
                  aria-hidden="true"
                />
              ) : null}
              <span className="relative inline-flex items-center justify-center">
                <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.9} aria-hidden="true" />
                {item.id === 'program' && favoriteCount > 0 ? (
                  <span className="absolute -top-1.5 -right-3 text-[10px] font-mono font-bold tabular-nums text-[#F5B700]">
                    {favoriteCount}
                  </span>
                ) : null}
              </span>
              <span
                className={`text-[11px] leading-none whitespace-nowrap ${
                  isActive ? 'font-semibold' : 'font-medium'
                }`}
              >
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
