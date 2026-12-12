import { useState } from 'react';
import { Film, PlayCircle } from 'lucide-react';
import { parseVideoSource } from '../utils/videoParser';

interface SmartVideoPlayerProps {
  src: string;
  title: string;
  description: string;
  routeSteps: string[];
  tagLabel: string;
}

export function SmartVideoPlayer({
  src,
  title,
  description,
  routeSteps,
  tagLabel,
}: SmartVideoPlayerProps) {
  const [hasVideoError, setHasVideoError] = useState(false);
  const parsed = parseVideoSource(src);

  const showFallback = parsed.kind === 'invalid' || hasVideoError;

  return (
    <article className="flex flex-col bg-white rounded-2xl border border-zinc-200 p-4 sm:p-5">
      <div className="mb-3">
        <p className="text-xs font-semibold text-[#8F6200] mb-1">{tagLabel}</p>
        <h3 className="text-lg font-bold text-[#0A0A0A] leading-snug">{title}</h3>
      </div>

      {/* 9:16 Vertical Reels/Shorts Frame */}
      <div className="w-full max-w-[320px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden bg-[#0A0A0A] border border-zinc-800 relative">
        {!showFallback && parsed.kind === 'iframe' ? (
          <iframe
            src={parsed.embedUrl}
            title={title}
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        ) : null}

        {!showFallback && parsed.kind === 'mp4' ? (
          <video
            src={parsed.src}
            controls
            playsInline
            preload="metadata"
            onError={() => setHasVideoError(true)}
            aria-label={title}
            className="w-full h-full object-cover bg-[#0A0A0A]"
          />
        ) : null}

        {showFallback ? (
          <div
            data-testid={`video-fallback-${tagLabel}`}
            className="w-full h-full flex flex-col justify-between p-5 text-white bg-gradient-to-b from-[#1A1812] via-[#0E0E0C] to-[#0A0A0A]"
          >
            <div className="flex items-center justify-between text-xs text-zinc-300">
              <span className="font-mono tabular-nums">9:16 Dikey Rehber</span>
              <Film className="w-4 h-4 text-[#F5B700]" aria-hidden="true" />
            </div>

            <div className="text-center my-auto px-2">
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-[#F5B700]/15 border border-[#F5B700]/40 flex items-center justify-center">
                <PlayCircle className="w-7 h-7 text-[#F5B700]" aria-hidden="true" />
              </div>
              <p className="text-base font-bold text-white leading-snug mb-2">
                Video Rehber Hazırlanıyor
              </p>
              <p className="text-xs text-zinc-300 leading-relaxed">
                Video dosyası yüklendiğinde bu alanda doğrudan dikey formatta oynatılacaktır.
              </p>
            </div>

            <div className="border-t border-white/10 pt-3">
              <p className="text-[11px] font-semibold text-[#F5B700] mb-2">
                Hızlı Yönlendirme Özeti
              </p>
              <ol className="space-y-1.5 text-xs text-zinc-200 leading-snug">
                {routeSteps.map((step, index) => (
                  <li key={step} className="flex items-start gap-2">
                    <span className="font-mono text-[11px] text-[#F5B700] shrink-0">
                      0{index + 1}.
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        ) : null}
      </div>

      <p className="mt-4 text-sm text-zinc-600 leading-relaxed text-center max-w-[320px] mx-auto">
        {description}
      </p>
    </article>
  );
}
