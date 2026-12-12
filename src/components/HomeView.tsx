import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Building2,
  CalendarDays,
  Car,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Radio,
  Star,
} from 'lucide-react';
import { EVENT_INFO, SESSIONS } from '../data/eventData';
import {
  getCountdownParts,
  getCurrentAndNextSession,
  getEventPhase,
} from '../utils/eventTimer';
import type { AppTab } from '../utils/navigation';
import { CampusVenueCard } from './CampusVenueCard';

interface HomeViewProps {
  onNavigate: (tab: AppTab) => void;
  favoriteCount: number;
}

function IstanbulSkylineDivider() {
  return (
    <svg
      viewBox="0 0 600 56"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="w-full h-10 sm:h-12 block -mb-px"
    >
      <path
        d="M0 56 V44 H14 V34 H22 V44 H32 V24 L35 12 L38 24 V44 H48 C54 27 72 22 86 24 C100 22 116 29 122 44 H134 V20 L137 10 L140 20 V44 H156 V32 H178 V44 H196 V22 H214 V44 H228 V29 H246 V44 H260 V14 L268 4 L276 14 V44 H292 V34 H310 V44 H326 C332 32 344 30 352 44 H368 V28 H382 V44 H406 V14 H412 V44 H422 C438 28 456 26 472 44 H484 V14 H490 V44 H514 C534 30 562 24 600 36 V56 Z"
        fill="#0A0A0A"
      />
      <path
        d="M409 16 C434 36 462 36 487 16"
        fill="none"
        stroke="#0A0A0A"
        strokeWidth="2.5"
      />
      <path
        d="M487 16 C518 34 552 38 600 34"
        fill="none"
        stroke="#0A0A0A"
        strokeWidth="2.2"
      />
      <path
        d="M366 36 C384 34 398 28 409 16"
        fill="none"
        stroke="#0A0A0A"
        strokeWidth="2.2"
      />
    </svg>
  );
}

export function HomeView({ onNavigate, favoriteCount }: HomeViewProps) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const phase = getEventPhase(nowMs);
  const countdown = getCountdownParts(nowMs);
  const { current: liveSession, next: nextSession } = getCurrentAndNextSession(
    nowMs,
    SESSIONS
  );

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Hero Section — Official Yellow & Black Poster Identity + Interactive Google Maps 360° */}
      <section className="rounded-3xl overflow-hidden bg-[#0A0A0A] text-white border border-zinc-800">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Content Column */}
          <div className="lg:col-span-6 flex flex-col justify-between bg-[#0A0A0A]">
            {/* Poster-Inspired Gold-Yellow Header Band with Istanbul Skyline */}
            <div className="bg-[#F5B700] text-[#0A0A0A] pt-6 sm:pt-8 px-6 sm:px-8">
              <p className="text-xs sm:text-sm font-bold text-[#0A0A0A]/80 tracking-wide mb-2">
                {EVENT_INFO.communityName} · Etkinlik Rehberi
              </p>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-[1.08] text-[#0A0A0A]"
                style={{ textWrap: 'balance' }}
              >
                SAP Inside Track{' '}
                <span className="inline-block">İstanbul</span>{' '}
                <span className="text-white drop-shadow-[0_2px_0_rgba(10,10,10,0.45)]">
                  2026
                </span>
              </h1>

              <p className="text-sm text-[#0A0A0A]/85 font-medium leading-relaxed mt-3 max-w-lg">
                {EVENT_INFO.tagline}
              </p>

              <div className="-mx-6 sm:-mx-8 mt-4">
                <IstanbulSkylineDivider />
              </div>
            </div>

            {/* Deep Black Details, Timer & CTAs */}
            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-2.5 text-sm text-zinc-200 leading-relaxed">
                <p className="flex items-start gap-2.5">
                  <CalendarDays
                    className="w-4 h-4 text-[#F5B700] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-white">{EVENT_INFO.dateLabel}</strong> ·{' '}
                    {EVENT_INFO.timeLabel}
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Building2
                    className="w-4 h-4 text-[#F5B700] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span className="font-semibold text-[#F5B700]">{EVENT_INFO.hallName}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin
                    className="w-4 h-4 text-[#F5B700] mt-1 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{EVENT_INFO.venueName} (Maslak 1453)</span>
                </p>
              </div>

              {/* Smart Istanbul GMT+3 Timer / Live Stage Panel */}
              <div className="rounded-2xl bg-[#161614] border border-white/10 p-4 sm:p-5">
                {phase === 'before' ? (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="text-xs font-semibold text-zinc-200 flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#F5B700]" aria-hidden="true" />
                        Etkinliğe Kalan Süre
                      </span>
                      <span className="text-xs text-zinc-400 font-mono">İstanbul (GMT+3)</span>
                    </div>
                    <div
                      data-testid="countdown-timer"
                      className="grid grid-cols-4 gap-2 sm:gap-3"
                    >
                      {[
                        { label: 'Gün', value: countdown.days },
                        { label: 'Saat', value: countdown.hours },
                        { label: 'Dakika', value: countdown.minutes },
                        { label: 'Saniye', value: countdown.seconds },
                      ].map((unit) => (
                        <div
                          key={unit.label}
                          className="rounded-xl bg-[#0A0A0A] border border-white/10 py-3 px-2 text-center"
                        >
                          <div className="font-mono text-2xl sm:text-3xl font-bold tabular-nums text-[#F5B700] leading-none">
                            {String(unit.value).padStart(2, '0')}
                          </div>
                          <div className="text-[11px] sm:text-xs text-zinc-300 mt-1.5">
                            {unit.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {phase === 'live' ? (
                  <div data-testid="live-stage-panel" className="space-y-3">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#F5B700]">
                      <span className="inline-flex items-center gap-1.5">
                        <Radio className="w-4 h-4 text-[#F5B700]" aria-hidden="true" />
                        Şu An Sahnede
                      </span>
                      <span className="font-mono tabular-nums text-zinc-300">
                        {liveSession
                          ? `${liveSession.startTime} – ${liveSession.endTime}`
                          : '09:00 – 18:00'}
                      </span>
                    </div>

                    {liveSession ? (
                      <div className="rounded-xl bg-[#F5B700]/12 border border-[#F5B700]/40 p-3.5">
                        <p className="text-base font-bold text-white leading-snug">
                          {liveSession.title}
                        </p>
                        {liveSession.speakers.length > 0 ? (
                          <p className="text-xs text-zinc-200 mt-1.5">
                            {liveSession.speakers.map((s) => s.name).join(' · ')}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {nextSession ? (
                      <div className="pt-2 border-t border-white/10 flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-medium text-zinc-400">Sıradaki Oturum</p>
                          <p className="text-sm font-semibold text-white truncate mt-0.5">
                            {nextSession.title}
                          </p>
                        </div>
                        <span className="font-mono text-xs tabular-nums text-[#F5B700] whitespace-nowrap shrink-0 mt-0.5">
                          {nextSession.startTime} – {nextSession.endTime}
                        </span>
                      </div>
                    ) : null}
                  </div>
                ) : null}

                {phase === 'after' ? (
                  <div data-testid="post-event-panel" className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#F5B700] mt-0.5 shrink-0"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-base font-bold text-white">
                        Katılımınız için teşekkür ederiz!
                      </p>
                      <p className="text-sm text-zinc-300 mt-1 leading-relaxed">
                        SAP Inside Track İstanbul 2026 tamamlandı. Tüm konuşmacılarımıza,
                        sponsorlarımıza ve topluluk üyelerimize teşekkürler.
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>

              {/* Primary CTA */}
              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('ulasim')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
                >
                  <span>G3 Otopark & Giriş Rehberi</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('program')}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
                >
                  <span>Programı İncele</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Campus Photo & 360° Quick Launch Column */}
          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-white/10 flex">
            <CampusVenueCard />
          </div>
        </div>
      </section>

      {/* Quick Action Cards */}
      <section aria-labelledby="quick-actions-heading">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2 id="quick-actions-heading" className="text-xl sm:text-2xl font-bold text-[#0A0A0A]">
            Hızlı Erişim
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            Etkinlik günü ihtiyacınız olan her şey
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Action 1: G3 Parking & Entrance Videos */}
          <button
            type="button"
            aria-label="G3 Otopark & Giriş Videoları sekmesine git"
            onClick={() => onNavigate('ulasim')}
            className="group text-left bg-white rounded-2xl border border-zinc-200 hover:border-[#0A0A0A] p-5 sm:p-6 transition-all flex flex-col justify-between gap-5 min-h-[144px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="w-11 h-11 rounded-xl bg-[#F5B700] text-[#0A0A0A] flex items-center justify-center shrink-0">
                <Car className="w-5 h-5" aria-hidden="true" />
              </span>
              <ArrowRight
                className="w-5 h-5 text-zinc-400 group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 transition-all"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                G3 Otopark & Giriş Videoları
              </h3>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                G3 araç girişi, çarşıdan yaya rotası ve otopark ücret tablosu.
              </p>
            </div>
          </button>

          {/* Action 2: Event Program */}
          <button
            type="button"
            aria-label="Etkinlik Programı sekmesine git"
            onClick={() => onNavigate('program')}
            className="group text-left bg-white rounded-2xl border border-zinc-200 hover:border-[#0A0A0A] p-5 sm:p-6 transition-all flex flex-col justify-between gap-5 min-h-[144px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="w-11 h-11 rounded-xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center shrink-0">
                <CalendarDays className="w-5 h-5" aria-hidden="true" />
              </span>
              <ArrowRight
                className="w-5 h-5 text-zinc-400 group-hover:text-[#0A0A0A] group-hover:translate-x-0.5 transition-all"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                Etkinlik Programı
              </h3>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                13 oturum · 09:00 – 18:00 · Favori ekle ve takvime kaydet.
              </p>
            </div>
          </button>

          {/* Action 3: Google Maps */}
          <a
            href={EVENT_INFO.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Google Maps Yol Tarifi sayfasını yeni sekmede aç"
            className="group text-left bg-white rounded-2xl border border-zinc-200 hover:border-[#0A0A0A] p-5 sm:p-6 transition-all flex flex-col justify-between gap-5 min-h-[144px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="w-11 h-11 rounded-xl bg-zinc-100 text-[#0A0A0A] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </span>
              <ExternalLink
                className="w-5 h-5 text-zinc-400 group-hover:text-[#0A0A0A] transition-colors"
                aria-hidden="true"
              />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A]">
                Google Maps Yol Tarifi
              </h3>
              <p className="text-sm text-zinc-600 mt-1 leading-relaxed">
                İstanbul Nişantaşı Üniversitesi NeoTech Kampüs rotası.
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* Compact Event Summary Strip */}
      <section className="bg-white rounded-2xl border border-zinc-200 p-5 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:divide-x md:divide-zinc-200">
          <div className="md:pr-4">
            <p className="text-xs font-semibold text-[#8F6200]">Etkinlik Salonu</p>
            <p className="text-sm font-bold text-[#0A0A0A] mt-1 leading-relaxed">
              {EVENT_INFO.hallName}
            </p>
          </div>

          <div className="md:px-6">
            <p className="text-xs font-semibold text-[#8F6200]">Önemli Otopark Notu</p>
            <p className="text-sm font-semibold text-[#0A0A0A] mt-1 leading-relaxed">
              Araç girişi G3 kapısından. Otoparkta telefon çekmediği için çıkmadan önce{' '}
              <a
                href={EVENT_INFO.parkingPaymentUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[#8F6200] text-[#8F6200] hover:text-[#0A0A0A] font-bold"
              >
                online ödeme
              </a>{' '}
              yapmanız önerilir.
            </p>
          </div>

          <div className="md:pl-6 flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-[#8F6200]">Favori Oturumlarım</p>
              <p className="text-sm font-semibold text-[#0A0A0A] mt-1">
                {favoriteCount > 0 ? (
                  <span className="tabular-nums">{favoriteCount} oturum kaydedildi</span>
                ) : (
                  'Henüz favori eklenmedi'
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('program')}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-2 rounded-lg text-xs font-bold text-[#0A0A0A] bg-[#F5B700] hover:bg-[#FFC700] transition-colors whitespace-nowrap shrink-0"
            >
              <Star className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Program</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
