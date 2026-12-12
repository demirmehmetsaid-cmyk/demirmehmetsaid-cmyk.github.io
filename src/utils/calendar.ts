import { EVENT_INFO, type SessionItem } from '../data/eventData';
import { sessionToTimestampRange } from './eventTimer';

function formatUtcCompact(ms: number): string {
  const date = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function formatSessionDescription(session: SessionItem): string {
  const parts: string[] = [
    `${EVENT_INFO.title} — ${session.title}`,
    `Saat: ${session.startTime} - ${session.endTime} (GMT+3)`,
  ];

  if (session.speakers.length > 0) {
    const speakerLines = session.speakers.map(
      (s) => `${s.name} (${s.role}, ${s.company})`
    );
    parts.push(`Konuşmacılar: ${speakerLines.join(' | ')}`);
  }

  parts.push(
    `Salon: ${EVENT_INFO.hallName}\nMekan: ${EVENT_INFO.venueName}, ${EVENT_INFO.fullAddress}`
  );
  return parts.join('\n');
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function buildGoogleCalendarUrl(session: SessionItem): string {
  const { startMs, endMs } = sessionToTimestampRange(session);
  const dates = `${formatUtcCompact(startMs)}/${formatUtcCompact(endMs)}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `${session.title} — ${EVENT_INFO.shortTitle}`,
    dates,
    details: formatSessionDescription(session),
    location: `${EVENT_INFO.hallName}, ${EVENT_INFO.venueName}, ${EVENT_INFO.fullAddress}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function buildIcsContent(session: SessionItem): string {
  const { startMs, endMs } = sessionToTimestampRange(session);
  const uid = `${session.id}-sit-istanbul-2026@sapcommunity.tr`;
  const dtStamp = formatUtcCompact(Date.parse('2026-12-01T09:00:00Z'));
  const dtStart = formatUtcCompact(startMs);
  const dtEnd = formatUtcCompact(endMs);
  const location = `${EVENT_INFO.hallName}, ${EVENT_INFO.venueName}, ${EVENT_INFO.fullAddress}`;

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SAP Community Turkey//SAP Inside Track Istanbul 2026//TR',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${uid}`,
    `DTSTAMP:${dtStamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeIcsText(`${session.title} — ${EVENT_INFO.shortTitle}`)}`,
    `DESCRIPTION:${escapeIcsText(formatSessionDescription(session))}`,
    `LOCATION:${escapeIcsText(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return `${lines.join('\r\n')}\r\n`;
}

export function downloadSessionIcs(session: SessionItem): void {
  const content = buildIcsContent(session);
  const blob = new Blob([content], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `sit-istanbul-2026-${session.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
