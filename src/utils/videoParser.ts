export type ParsedVideoSource =
  | { kind: 'iframe'; provider: 'youtube' | 'vimeo'; embedUrl: string; originalUrl: string }
  | { kind: 'mp4'; src: string; originalUrl: string }
  | { kind: 'invalid'; src: ''; originalUrl: string };

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const VIMEO_ID_REGEX = /^\d+$/;

/**
 * Verilen medya yolunu veya video bağlantısını otomatik algılar:
 * - YouTube Shorts (youtube.com/shorts/...)
 * - Standart YouTube (youtube.com/watch?v=..., youtu.be/..., youtube.com/embed/...)
 * - Vimeo (vimeo.com/..., player.vimeo.com/video/...)
 * - Doğrudan MP4 / yerel medya yolu (/media/..., https://...mp4)
 */
export function parseVideoSource(rawUrl: string | null | undefined): ParsedVideoSource {
  const trimmed = (rawUrl ?? '').trim();
  if (!trimmed) {
    return { kind: 'invalid', src: '', originalUrl: '' };
  }

  // Try parsing as HTTP(S) URL for YouTube / Vimeo detection
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      const url = new URL(trimmed);
      const host = url.hostname.replace(/^www\./i, '').toLowerCase();
      const pathParts = url.pathname.split('/').filter(Boolean);

      // YouTube Shorts & standard YouTube
      if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
        let videoId = '';

        if (pathParts[0] === 'shorts' && pathParts[1]) {
          videoId = pathParts[1];
        } else if (pathParts[0] === 'embed' && pathParts[1]) {
          videoId = pathParts[1];
        } else if (pathParts[0] === 'watch') {
          videoId = url.searchParams.get('v') ?? '';
        }

        if (YOUTUBE_ID_REGEX.test(videoId)) {
          return {
            kind: 'iframe',
            provider: 'youtube',
            embedUrl: `https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1`,
            originalUrl: trimmed,
          };
        }
      }

      if (host === 'youtu.be' && pathParts[0] && YOUTUBE_ID_REGEX.test(pathParts[0])) {
        return {
          kind: 'iframe',
          provider: 'youtube',
          embedUrl: `https://www.youtube.com/embed/${pathParts[0]}?rel=0&modestbranding=1`,
          originalUrl: trimmed,
        };
      }

      // Vimeo
      if (host === 'vimeo.com' || host === 'player.vimeo.com') {
        const numericSegment = [...pathParts].reverse().find((seg) => VIMEO_ID_REGEX.test(seg));
        if (numericSegment) {
          return {
            kind: 'iframe',
            provider: 'vimeo',
            embedUrl: `https://player.vimeo.com/video/${numericSegment}?dnt=1`,
            originalUrl: trimmed,
          };
        }
      }
    } catch {
      return { kind: 'invalid', src: '', originalUrl: trimmed };
    }
  }

  // Fallback to native HTML5 video for local relative paths (/media/...) or direct MP4 URLs
  return {
    kind: 'mp4',
    src: trimmed,
    originalUrl: trimmed,
  };
}
