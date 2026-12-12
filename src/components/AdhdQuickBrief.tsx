import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  Check,
  ExternalLink,
  Footprints,
  RotateCcw,
  Star,
  Utensils,
  X,
  Zap,
} from 'lucide-react';
import {
  ADHD_BRIEF_CARDS,
  type AdhdCardIconKey,
  getNextDeckIndex,
  getPrevDeckIndex,
} from '../utils/adhdDeck';
import type { AppTab } from '../utils/navigation';

interface AdhdQuickBriefProps {
  onNavigate: (tab: AppTab) => void;
}

function CardIcon({ iconKey }: { iconKey: AdhdCardIconKey }) {
  const cls = 'w-6 h-6 shrink-0';
  switch (iconKey) {
    case 'calendar':
      return <CalendarDays className={cls} aria-hidden="true" />;
    case 'building':
      return <Building2 className={cls} aria-hidden="true" />;
    case 'car':
      return <Car className={cls} aria-hidden="true" />;
    case 'walk':
      return <Footprints className={cls} aria-hidden="true" />;
    case 'utensils':
      return <Utensils className={cls} aria-hidden="true" />;
    case 'star':
      return <Star className={cls} aria-hidden="true" />;
  }
}

export function AdhdQuickBrief({ onNavigate }: AdhdQuickBriefProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const total = ADHD_BRIEF_CARDS.length;
  const activeCard = ADHD_BRIEF_CARDS[cardIndex] ?? ADHD_BRIEF_CARDS[0];
  const isLastCard = cardIndex === total - 1;

  const openDeck = () => {
    setCardIndex(0);
    setIsOpen(true);
  };

  const closeDeck = () => {
    setIsOpen(false);
  };

  const advanceCard = () => {
    const next = getNextDeckIndex(cardIndex, total);
    if (next === null) {
      closeDeck();
    } else {
      setCardIndex(next);
    }
  };

  const goBackCard = () => {
    setCardIndex((prev) => getPrevDeckIndex(prev));
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        setCardIndex((prev) => {
          const next = getNextDeckIndex(prev, total);
          if (next === null) {
            setIsOpen(false);
            return prev;
          }
          return next;
        });
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setCardIndex((prev) => getPrevDeckIndex(prev));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, total]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;

    if (delta < -48) {
      advanceCard();
    } else if (delta > 48) {
      goBackCard();
    }
  };

  return (
    <>
      {/* Floating Bottom-Right CTA Button (Desktop & Mobile above bottom nav) */}
      <button
        type="button"
        onClick={openDeck}
        data-testid="adhd-cta-button"
        aria-label="I have ADHD — Hızlı etkinlik özet kartlarını aç"
        className="fixed right-4 md:right-6 bottom-[82px] md:bottom-6 z-40 inline-flex items-center gap-2 min-h-[48px] px-4 sm:px-5 py-2.5 rounded-full bg-[#F5B700] hover:bg-[#FFC700] active:scale-[0.98] text-[#0A0A0A] font-extrabold text-sm border-2 border-[#0A0A0A] shadow-[0_10px_28px_rgba(10,10,10,0.32)] transition-all whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
      >
        <Zap className="w-4 h-4 fill-[#0A0A0A] shrink-0" aria-hidden="true" />
        <span>I have ADHD</span>
      </button>

      {/* Tap-Through Quick Brief Modal */}
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Hızlı Özet Kartları"
          data-testid="adhd-modal"
          className="fixed inset-0 z-50 bg-[#0A0A0A]/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeDeck}
        >
          <div
            className="w-full max-w-md flex flex-col gap-3"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Top Progress & Close Bar */}
            <div className="flex items-center justify-between gap-3 text-white px-1">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-[#F5B700] text-[#0A0A0A] flex items-center justify-center">
                  <Zap className="w-4 h-4 fill-[#0A0A0A]" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-extrabold tracking-wide text-[#F5B700]">
                    HIZLI ÖZET
                  </p>
                  <p
                    data-testid="adhd-step-counter"
                    className="text-xs font-mono text-zinc-300 tabular-nums leading-none mt-0.5"
                  >
                    {cardIndex + 1} / {total}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeDeck}
                aria-label="Hızlı özeti kapat"
                className="min-h-[42px] min-w-[42px] rounded-xl bg-white/10 hover:bg-white/20 text-white inline-flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-[#F5B700]"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Segmented Step Progress Bar */}
            <div className="grid grid-cols-6 gap-1.5 px-1" aria-hidden="true">
              {ADHD_BRIEF_CARDS.map((card, idx) => (
                <button
                  key={card.id}
                  type="button"
                  tabIndex={-1}
                  onClick={() => setCardIndex(idx)}
                  className={`h-1.5 rounded-full transition-colors ${
                    idx <= cardIndex ? 'bg-[#F5B700]' : 'bg-white/20 hover:bg-white/35'
                  }`}
                />
              ))}
            </div>

            {/* Interactive Tap-to-Advance Main Card */}
            <div
              key={activeCard.id}
              role="button"
              tabIndex={0}
              data-testid={`adhd-card-${cardIndex + 1}`}
              onClick={advanceCard}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  advanceCard();
                }
              }}
              aria-label={`Kart ${cardIndex + 1}/${total}: ${activeCard.headline}. Sonraki karta geçmek için tıklayın.`}
              className="group cursor-pointer select-none rounded-3xl overflow-hidden bg-white text-[#0A0A0A] border-2 border-[#F5B700] shadow-2xl flex flex-col min-h-[340px] sm:min-h-[360px] justify-between focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
            >
              {/* Yellow Top Accent Strip */}
              <div className="bg-[#F5B700] px-5 sm:px-6 py-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-11 h-11 rounded-2xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center shrink-0">
                    <CardIcon iconKey={activeCard.icon} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#0A0A0A]/75">
                      ADIM {cardIndex + 1} / {total}
                    </p>
                    <p className="text-sm font-extrabold text-[#0A0A0A] truncate">
                      {activeCard.stepLabel}
                    </p>
                  </div>
                </div>
              </div>

              {/* High-Clarity Single-Focus Body */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-center gap-3">
                <h2
                  className="text-2xl sm:text-[26px] font-extrabold text-[#0A0A0A] leading-tight tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {activeCard.headline}
                </h2>

                <p className="text-base sm:text-lg font-bold text-[#8F6200] leading-snug">
                  {activeCard.highlight}
                </p>

                <p className="text-sm sm:text-[15px] text-zinc-700 leading-relaxed">
                  {activeCard.detail}
                </p>

                {/* Optional Direct Action Shortcuts (stopPropagation so tapping link doesn't skip card) */}
                {activeCard.actions && activeCard.actions.length > 0 ? (
                  <div
                    className="flex flex-wrap gap-2 pt-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {activeCard.actions.map((action) =>
                      action.kind === 'external' && action.href ? (
                        <a
                          key={action.label}
                          href={action.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#0A0A0A] hover:bg-zinc-800 text-[#F5B700] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                        >
                          <span>{action.label}</span>
                          <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : action.kind === 'tab' && action.targetTab ? (
                        <button
                          key={action.label}
                          type="button"
                          onClick={() => {
                            onNavigate(action.targetTab!);
                            closeDeck();
                          }}
                          className="inline-flex items-center gap-1.5 min-h-[42px] px-3.5 py-2 rounded-xl bg-[#FEF3C7] hover:bg-[#F5B700] text-[#0A0A0A] border border-[#0A0A0A]/15 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap"
                        >
                          <span>{action.label}</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      ) : null
                    )}
                  </div>
                ) : null}
              </div>

              {/* Tap-Anywhere Footer Hint */}
              <div className="px-5 sm:px-6 py-3.5 bg-[#0A0A0A] text-white flex items-center justify-between gap-2 text-xs sm:text-sm font-bold group-hover:bg-zinc-900 transition-colors">
                <span>
                  {isLastCard
                    ? 'Tamamlandı · Kapatmak için dokun'
                    : 'Devam etmek için karta dokun'}
                </span>
                {isLastCard ? (
                  <Check className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
                ) : (
                  <ArrowRight
                    className="w-4 h-4 text-[#F5B700] group-hover:translate-x-0.5 transition-transform shrink-0"
                    aria-hidden="true"
                  />
                )}
              </div>
            </div>

            {/* Bottom Explicit Controls (Back / Restart / Next) */}
            <div className="flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                onClick={goBackCard}
                disabled={cardIndex === 0}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 disabled:pointer-events-none text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Önceki</span>
              </button>

              {isLastCard ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setCardIndex(0)}
                    className="min-h-[44px] px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Başa Dön</span>
                  </button>
                  <button
                    type="button"
                    onClick={closeDeck}
                    className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Tamam</span>
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={advanceCard}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Sonraki</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
