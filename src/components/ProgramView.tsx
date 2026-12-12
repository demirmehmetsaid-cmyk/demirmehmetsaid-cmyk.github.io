import { useMemo, useState } from 'react';
import {
  CalendarPlus,
  Coffee,
  Download,
  Search,
  Sparkles,
  Star,
  Utensils,
  X,
} from 'lucide-react';
import { EVENT_INFO, SESSIONS, type SessionItem } from '../data/eventData';
import { buildGoogleCalendarUrl, downloadSessionIcs } from '../utils/calendar';
import { filterSessions } from '../utils/scheduleFilter';

interface ProgramViewProps {
  favoriteIds: ReadonlySet<string>;
  onToggleFavorite: (sessionId: string) => void;
  onShowToast: (message: string) => void;
}

function getBreakIcon(sessionId: string) {
  if (sessionId === 'ogle-arasi') {
    return Utensils;
  }
  return Coffee;
}

export function ProgramView({
  favoriteIds,
  onToggleFavorite,
  onShowToast,
}: ProgramViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [favoritesOnly, setFavoritesOnly] = useState(false);

  const filteredSessions = useMemo(
    () => filterSessions(SESSIONS, searchQuery, favoritesOnly, favoriteIds),
    [searchQuery, favoritesOnly, favoriteIds]
  );

  const handleDownloadIcs = (session: SessionItem) => {
    downloadSessionIcs(session);
    onShowToast(`"${session.title}" için .ics takvim dosyası indirildi.`);
  };

  const resetFilters = () => {
    setSearchQuery('');
    setFavoritesOnly(false);
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs sm:text-sm font-semibold text-[#8F6200] mb-1">
            {EVENT_INFO.dateLabel} · {EVENT_INFO.timeLabel}
          </p>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0A0A0A] tracking-tight">
            Etkinlik Programı
          </h1>
          <p className="text-xs sm:text-sm text-zinc-600 mt-1">{EVENT_INFO.hallName}</p>
        </div>
        <p className="text-xs sm:text-sm text-zinc-500 tabular-nums">
          Toplam {SESSIONS.length} program akışı · {filteredSessions.length} gösteriliyor
        </p>
      </div>

      {/* Search & Favorites Filter Toolbar */}
      <div className="bg-white rounded-2xl border border-zinc-200 p-3.5 sm:p-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <div className="relative flex-1 min-w-0">
          <label htmlFor="program-search" className="sr-only">
            Oturum veya konuşmacı ara
          </label>
          <Search
            className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            id="program-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Oturum, konuşmacı veya şirket ara..."
            className="w-full min-h-[44px] pl-10 pr-10 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200 text-sm text-[#0A0A0A] placeholder:text-zinc-400 focus:outline-none focus:bg-white focus:border-[#0A0A0A] focus:ring-2 focus:ring-[#F5B700]/40 transition-all"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Aramayı temizle"
              className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[36px] min-w-[36px] inline-flex items-center justify-center rounded-lg text-zinc-500 hover:text-[#0A0A0A] hover:bg-zinc-200/70"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <button
          type="button"
          aria-pressed={favoritesOnly}
          onClick={() => setFavoritesOnly((prev) => !prev)}
          className={`min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-semibold inline-flex items-center justify-center gap-2 border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A0A0A] ${
            favoritesOnly
              ? 'bg-[#0A0A0A] text-[#F5B700] border-[#0A0A0A]'
              : 'bg-white text-[#0A0A0A] border-zinc-200 hover:border-[#0A0A0A] hover:bg-zinc-50'
          }`}
        >
          <Star
            className={`w-4 h-4 shrink-0 ${
              favoritesOnly ? 'fill-[#F5B700] text-[#F5B700]' : 'text-[#D99B00]'
            }`}
            aria-hidden="true"
          />
          <span>Sadece Favorilerim</span>
          <span
            className={`font-mono text-xs tabular-nums ${
              favoritesOnly ? 'text-[#F5B700]' : 'text-zinc-500'
            }`}
          >
            ({favoriteIds.size})
          </span>
        </button>
      </div>

      {/* Sessions List */}
      {filteredSessions.length === 0 ? (
        <div
          data-testid="program-empty-state"
          className="bg-white rounded-2xl border border-zinc-200 p-8 sm:p-10 text-center"
        >
          <p className="text-base font-bold text-[#0A0A0A]">
            {favoritesOnly && favoriteIds.size === 0
              ? 'Henüz favori oturum eklemediniz'
              : 'Aramanızla eşleşen oturum bulunamadı'}
          </p>
          <p className="text-sm text-zinc-600 mt-1.5 max-w-md mx-auto">
            {favoritesOnly && favoriteIds.size === 0
              ? 'Oturumların yanındaki yıldız ikonuna dokunarak kendi kişisel akışınızı oluşturabilirsiniz.'
              : 'Farklı bir anahtar kelime deneyin veya tüm program akışına geri dönün.'}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-sm font-bold transition-colors whitespace-nowrap"
          >
            Tüm Programı Göster
          </button>
        </div>
      ) : (
        <ol className="space-y-3" data-testid="program-list">
          {filteredSessions.map((session) => {
            const isFav = favoriteIds.has(session.id);
            const isBreak = session.kind === 'break';
            const isActivity = session.kind === 'activity';
            const BreakIcon = getBreakIcon(session.id);

            if (isBreak) {
              const breakNote =
                session.id === 'kayit-kahvalti'
                  ? 'Sabah atıştırmalıkları ve kahvaltılık ikramlar kayıt alanında.'
                  : session.id === 'ogle-arasi'
                    ? "Maslak 1453 Çarşı (yürüme mesafesi): McDonald's, Burger King, Maydonoz Döner, Smart Burger, Hungry Birds, Strada Sandwich."
                    : null;

              return (
                <li
                  key={session.id}
                  data-testid={`session-item-${session.id}`}
                  className="rounded-2xl bg-[#EFEDE6] border border-dashed border-zinc-300 px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <span className="w-9 h-9 rounded-xl bg-[#0A0A0A] text-[#F5B700] flex items-center justify-center shrink-0 mt-0.5">
                      <BreakIcon className="w-4 h-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-zinc-600">
                        <span className="font-mono font-bold tabular-nums text-[#8F6200]">
                          {session.startTime} – {session.endTime}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{session.kindLabel}</span>
                      </div>
                      <h2 className="text-sm sm:text-base font-bold text-[#0A0A0A] mt-0.5">
                        {session.title}
                      </h2>
                      {breakNote ? (
                        <p className="text-xs text-zinc-700 mt-1 leading-relaxed">{breakNote}</p>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex items-center flex-wrap gap-2 sm:shrink-0 pl-12 sm:pl-0">
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(session.id)}
                      aria-label={
                        isFav
                          ? `Favorilerden çıkar: ${session.title}`
                          : `Favorilere ekle: ${session.title}`
                      }
                      aria-pressed={isFav}
                      className={`min-h-[40px] min-w-[40px] px-2.5 rounded-lg inline-flex items-center justify-center border transition-colors ${
                        isFav
                          ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#F5B700]'
                          : 'bg-white border-zinc-200 text-zinc-500 hover:text-[#0A0A0A] hover:border-zinc-400'
                      }`}
                    >
                      <Star
                        className={`w-4 h-4 ${isFav ? 'fill-[#F5B700] text-[#F5B700]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                    <a
                      href={buildGoogleCalendarUrl(session)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Google Takvim'e ekle: ${session.title}`}
                      className="min-h-[40px] px-3 rounded-lg bg-white border border-zinc-200 hover:border-[#0A0A0A] text-xs font-medium text-zinc-700 hover:text-[#0A0A0A] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Google Takvim</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleDownloadIcs(session)}
                      aria-label={`.ics takvim dosyası indir: ${session.title}`}
                      className="min-h-[40px] px-3 rounded-lg bg-white border border-zinc-200 hover:border-[#0A0A0A] text-xs font-medium text-zinc-700 hover:text-[#0A0A0A] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>.ics</span>
                    </button>
                  </div>
                </li>
              );
            }

            return (
              <li
                key={session.id}
                data-testid={`session-item-${session.id}`}
                className={`rounded-2xl bg-white border transition-colors p-4 sm:p-5 ${
                  isFav ? 'border-[#F5B700] ring-1 ring-[#F5B700]/40' : 'border-zinc-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start gap-4">
                  {/* Time Column */}
                  <div className="md:w-32 shrink-0 flex items-center justify-between md:block">
                    <div className="flex items-center gap-2 md:block">
                      <p className="font-mono text-sm sm:text-[15px] font-bold tabular-nums text-[#8F6200]">
                        {session.startTime} – {session.endTime}
                      </p>
                      <p className="text-xs text-zinc-500 md:mt-1 flex items-center gap-1">
                        <span className="md:hidden" aria-hidden="true">
                          ·
                        </span>
                        {isActivity ? (
                          <Sparkles
                            className="w-3.5 h-3.5 text-[#8F6200] inline"
                            aria-hidden="true"
                          />
                        ) : null}
                        <span>{session.kindLabel}</span>
                      </p>
                    </div>

                    {/* Mobile Star Button at Top-Right */}
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(session.id)}
                      aria-label={
                        isFav
                          ? `Favorilerden çıkar: ${session.title}`
                          : `Favorilere ekle: ${session.title}`
                      }
                      aria-pressed={isFav}
                      className={`md:hidden min-h-[44px] min-w-[44px] rounded-xl inline-flex items-center justify-center border transition-colors ${
                        isFav
                          ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#F5B700]'
                          : 'bg-zinc-50 border-zinc-200 text-zinc-500 hover:text-[#0A0A0A]'
                      }`}
                    >
                      <Star
                        className={`w-5 h-5 ${isFav ? 'fill-[#F5B700] text-[#F5B700]' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {/* Main Session Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3">
                      <h2 className="text-base sm:text-lg font-bold text-[#0A0A0A] leading-snug">
                        {session.title}
                      </h2>

                      {/* Desktop Star Button */}
                      <button
                        type="button"
                        onClick={() => onToggleFavorite(session.id)}
                        aria-label={
                          isFav
                            ? `Favorilerden çıkar: ${session.title}`
                            : `Favorilere ekle: ${session.title}`
                        }
                        aria-pressed={isFav}
                        className={`hidden md:inline-flex min-h-[40px] min-w-[40px] rounded-xl items-center justify-center border shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#0A0A0A] ${
                          isFav
                            ? 'bg-[#0A0A0A] border-[#0A0A0A] text-[#F5B700]'
                            : 'bg-zinc-50 border-zinc-200 text-zinc-500 hover:text-[#0A0A0A] hover:border-zinc-400'
                        }`}
                      >
                        <Star
                          className={`w-4 h-4 ${isFav ? 'fill-[#F5B700] text-[#F5B700]' : ''}`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    {/* Speakers List */}
                    {session.speakers.length > 0 ? (
                      <ul className="mt-2.5 space-y-1.5">
                        {session.speakers.map((speaker) => (
                          <li
                            key={`${session.id}-${speaker.name}`}
                            className="text-sm text-zinc-600 leading-snug"
                          >
                            <span className="font-semibold text-[#0A0A0A]">{speaker.name}</span>
                            <span className="text-zinc-400 mx-1.5" aria-hidden="true">
                              ·
                            </span>
                            <span>
                              {speaker.role}, {speaker.company}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {/* Calendar Actions */}
                    <div className="mt-4 pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-2">
                      <a
                        href={buildGoogleCalendarUrl(session)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Google Takvim'e ekle: ${session.title}`}
                        className="min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-50 hover:bg-[#F5B700]/20 border border-zinc-200 hover:border-[#0A0A0A] text-xs font-semibold text-zinc-800 hover:text-[#0A0A0A] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <CalendarPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>Google Takvim'e Ekle</span>
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDownloadIcs(session)}
                        aria-label={`.ics takvim dosyası indir: ${session.title}`}
                        className="min-h-[40px] px-3.5 py-2 rounded-lg bg-zinc-50 hover:bg-[#F5B700]/20 border border-zinc-200 hover:border-[#0A0A0A] text-xs font-semibold text-zinc-800 hover:text-[#0A0A0A] inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>.ics İndir</span>
                      </button>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </div>
  );
}
