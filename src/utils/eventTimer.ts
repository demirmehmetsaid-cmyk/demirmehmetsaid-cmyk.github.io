import { EVENT_INFO, type SessionItem } from '../data/eventData';

export type EventPhase = 'before' | 'live' | 'after';

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface LiveScheduleState {
  current: SessionItem | null;
  next: SessionItem | null;
}

export const EVENT_START_MS = Date.parse(EVENT_INFO.startIso);
export const EVENT_END_MS = Date.parse(EVENT_INFO.endIso);

export function sessionToTimestampRange(session: SessionItem): { startMs: number; endMs: number } {
  const startMs = Date.parse(`${EVENT_INFO.eventDateIso}T${session.startTime}:00+03:00`);
  const endMs = Date.parse(`${EVENT_INFO.eventDateIso}T${session.endTime}:00+03:00`);
  return { startMs, endMs };
}

export function getEventPhase(nowMs: number): EventPhase {
  if (nowMs < EVENT_START_MS) {
    return 'before';
  }
  if (nowMs < EVENT_END_MS) {
    return 'live';
  }
  return 'after';
}

export function getCountdownParts(nowMs: number): CountdownParts {
  const remainingMs = Math.max(0, EVENT_START_MS - nowMs);
  const totalSeconds = Math.floor(remainingMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

export function getCurrentAndNextSession(
  nowMs: number,
  sessions: SessionItem[]
): LiveScheduleState {
  let current: SessionItem | null = null;
  let next: SessionItem | null = null;

  for (let i = 0; i < sessions.length; i += 1) {
    const session = sessions[i];
    const { startMs, endMs } = sessionToTimestampRange(session);

    if (nowMs >= startMs && nowMs < endMs) {
      current = session;
      next = sessions[i + 1] ?? null;
      return { current, next };
    }

    if (nowMs < startMs && !next) {
      next = session;
      break;
    }
  }

  return { current, next };
}
