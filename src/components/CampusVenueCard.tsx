import { useState } from 'react';
import { Camera, Compass, ExternalLink, MapPin } from 'lucide-react';
import { MEDIA_CONFIG } from '../config/media';
import { EVENT_INFO } from '../data/eventData';

export function CampusVenueCard() {
  const [imgError, setImgError] = useState(false);
  const photoSrc = MEDIA_CONFIG.campusPhoto.trim();
  const showRealPhoto = photoSrc.length > 0 && !imgError;

  return (
    <div
      data-testid="campus-venue-card"
      className="flex flex-col w-full h-full min-h-[320px] sm:min-h-[360px] lg:min-h-full bg-[#121210]"
    >
      {/* Top Venue Header Bar */}
      <div className="flex items-center justify-between gap-2 px-4 py-3 bg-[#161614] border-b border-white/10">
        <div className="flex items-center gap-2 min-w-0">
          <MapPin className="w-4 h-4 text-[#F5B700] shrink-0" aria-hidden="true" />
          <span className="text-xs font-semibold text-zinc-200 truncate">
            {EVENT_INFO.venueName}
          </span>
        </div>
        <span className="text-[11px] font-mono text-[#F5B700] whitespace-nowrap shrink-0">
          Maslak 1453
        </span>
      </div>

      {/* Main Photo / Clean Placeholder Area */}
      <div className="relative flex-1 min-h-[240px] sm:min-h-[280px] flex flex-col">
        {showRealPhoto ? (
          <div className="relative flex-1 w-full h-full min-h-[240px] bg-[#0A0A0A]">
            <img
              src={photoSrc}
              alt={`${EVENT_INFO.venueName} — ${EVENT_INFO.hallName}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover block"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-4 sm:p-5 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F5B700]">{EVENT_INFO.venueShort}</p>
                <p className="text-sm font-bold text-white truncate">{EVENT_INFO.hallName}</p>
              </div>
              <a
                href={EVENT_INFO.streetViewExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-2 rounded-lg bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Compass className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>360° Sokak Görünümü</span>
              </a>
            </div>
          </div>
        ) : (
          <div
            data-testid="campus-photo-placeholder"
            className="flex-1 flex flex-col items-center justify-center p-6 sm:p-8 text-center bg-gradient-to-b from-[#161614] via-[#10100E] to-[#0A0A0A]"
          >
            <div className="w-14 h-14 rounded-2xl bg-[#F5B700]/12 border border-[#F5B700]/35 flex items-center justify-center mb-4">
              <Camera className="w-6 h-6 text-[#F5B700]" aria-hidden="true" />
            </div>

            <p className="text-base sm:text-lg font-bold text-white leading-snug max-w-sm">
              {EVENT_INFO.venueName}
            </p>
            <p className="text-xs sm:text-sm font-semibold text-[#F5B700] mt-1 max-w-sm">
              {EVENT_INFO.hallName}
            </p>
            <p className="text-xs text-zinc-400 mt-3 max-w-xs leading-relaxed">
              Gerçek kampüs fotoğrafı eklenmeye hazır. Görsel eklendiğinde bu alanda tam ekran
              görüntülenecektir.
            </p>

            {/* Direct 360° Street View & Directions Links */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 w-full max-w-sm">
              <a
                href={EVENT_INFO.streetViewExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-[#F5B700] hover:bg-[#FFC700] text-[#0A0A0A] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
              >
                <Compass className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>360° Sokak Görünümü</span>
              </a>
              <a
                href={EVENT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
              >
                <span>Haritada Aç</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Subtle Venue Footer Strip */}
      <div className="px-4 py-2.5 bg-[#0A0A0A] border-t border-white/10 flex items-center justify-between gap-2 text-xs">
        <span className="text-zinc-300 truncate">{EVENT_INFO.fullAddress}</span>
        <span className="text-[#F5B700] font-semibold whitespace-nowrap shrink-0">
          G3 Otopark Girişi
        </span>
      </div>
    </div>
  );
}
