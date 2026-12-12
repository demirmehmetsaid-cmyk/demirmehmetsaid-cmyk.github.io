import test from 'node:test';
import assert from 'node:assert/strict';
import { EVENT_INFO, FOOD_INFO, SESSIONS } from '../data/eventData';
import { parseVideoSource } from './videoParser';
import {
  getEventPhase,
  getCountdownParts,
  getCurrentAndNextSession,
} from './eventTimer';
import { buildGoogleCalendarUrl, buildIcsContent } from './calendar';
import { filterSessions } from './scheduleFilter';
import { parseTabFromHash, tabToHash } from './navigation';
import {
  ADHD_BRIEF_CARDS,
  clampDeckIndex,
  getNextDeckIndex,
  getPrevDeckIndex,
} from './adhdDeck';

test('parseVideoSource detects YouTube Shorts, standard YouTube, Vimeo, and local MP4', () => {
  const shorts = parseVideoSource('https://youtube.com/shorts/dQw4w9WgXcQ?feature=share');
  assert.equal(shorts.kind, 'iframe');
  if (shorts.kind === 'iframe') {
    assert.equal(shorts.provider, 'youtube');
    assert.equal(shorts.embedUrl, 'https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1');
  }

  const youtuBe = parseVideoSource('https://youtu.be/abcDEF12345');
  assert.equal(youtuBe.kind, 'iframe');
  if (youtuBe.kind === 'iframe') {
    assert.equal(youtuBe.provider, 'youtube');
    assert.equal(youtuBe.embedUrl, 'https://www.youtube.com/embed/abcDEF12345?rel=0&modestbranding=1');
  }

  const watch = parseVideoSource('https://www.youtube.com/watch?v=9bZkp7q19f0&t=12s');
  assert.equal(watch.kind, 'iframe');
  if (watch.kind === 'iframe') {
    assert.equal(watch.provider, 'youtube');
    assert.equal(watch.embedUrl, 'https://www.youtube.com/embed/9bZkp7q19f0?rel=0&modestbranding=1');
  }

  const vimeo = parseVideoSource('https://vimeo.com/123456789');
  assert.equal(vimeo.kind, 'iframe');
  if (vimeo.kind === 'iframe') {
    assert.equal(vimeo.provider, 'vimeo');
    assert.equal(vimeo.embedUrl, 'https://player.vimeo.com/video/123456789?dnt=1');
  }

  const localMp4 = parseVideoSource('/media/g3-otopark-giris.mp4');
  assert.equal(localMp4.kind, 'mp4');
  if (localMp4.kind === 'mp4') {
    assert.equal(localMp4.src, '/media/g3-otopark-giris.mp4');
  }

  const empty = parseVideoSource('   ');
  assert.equal(empty.kind, 'invalid');
});

test('eventTimer handles before, live, and after phases in Istanbul GMT+3', () => {
  const beforeMs = Date.parse('2026-12-18T09:00:00+03:00');
  assert.equal(getEventPhase(beforeMs), 'before');
  const countdown = getCountdownParts(beforeMs);
  assert.deepEqual(countdown, { days: 1, hours: 0, minutes: 0, seconds: 0 });

  const liveMs = Date.parse('2026-12-19T11:15:00+03:00');
  assert.equal(getEventPhase(liveMs), 'live');
  const liveSchedule = getCurrentAndNextSession(liveMs, SESSIONS);
  assert.equal(liveSchedule.current?.id, 'sap-business-ai');
  assert.equal(liveSchedule.next?.id, 'basarili-donusum');

  const finalSlotMs = Date.parse('2026-12-19T17:45:00+03:00');
  const finalSchedule = getCurrentAndNextSession(finalSlotMs, SESSIONS);
  assert.equal(finalSchedule.current?.id, 'cekilis-kapanis');
  assert.equal(finalSchedule.next, null);

  const afterMs = Date.parse('2026-12-19T18:01:00+03:00');
  assert.equal(getEventPhase(afterMs), 'after');
});

test('calendar generators create valid UTC timestamps and include conference hall name', () => {
  const keynote = SESSIONS.find((s) => s.id === 'acilis-soylesisi')!;
  const gcalUrl = buildGoogleCalendarUrl(keynote);
  assert.ok(gcalUrl.startsWith('https://calendar.google.com/calendar/render?'));
  // 10:00 - 11:00 GMT+3 === 07:00 - 08:00 UTC
  assert.ok(gcalUrl.includes('20261219T070000Z%2F20261219T080000Z'));
  assert.ok(gcalUrl.includes('TAKKEC'));

  const ics = buildIcsContent(keynote);
  assert.ok(ics.includes('BEGIN:VCALENDAR\r\n'));
  assert.ok(ics.includes('DTSTART:20261219T070000Z\r\n'));
  assert.ok(ics.includes('DTEND:20261219T080000Z\r\n'));
  assert.ok(ics.includes('Kd. Hakim Albay Süleyman TAKKECİ Konferans Salonu'));
  assert.ok(ics.includes('END:VCALENDAR\r\n'));
});

test('filterSessions supports Turkish case-insensitive search and favorites filtering', () => {
  assert.equal(SESSIONS.length, 13);

  const turkishI = filterSessions(SESSIONS, 'İSTANBUL', false, new Set());
  assert.equal(turkishI.length, 0);

  const searchAgent = filterSessions(SESSIONS, 'agent', false, new Set());
  assert.deepEqual(
    searchAgent.map((s) => s.id),
    ['agent-harness', 'mcp-a2a']
  );

  const searchSpeakerTurkish = filterSessions(SESSIONS, 'UĞUR', false, new Set());
  assert.deepEqual(
    searchSpeakerTurkish.map((s) => s.id),
    ['acilis-soylesisi']
  );

  const favOnly = filterSessions(SESSIONS, '', true, new Set(['sap-lakehouse-bdc']));
  assert.deepEqual(
    favOnly.map((s) => s.id),
    ['sap-lakehouse-bdc']
  );
});

test('navigation hash parser falls back safely to ana-sayfa', () => {
  assert.equal(parseTabFromHash('#program'), 'program');
  assert.equal(parseTabFromHash('#ulasim'), 'ulasim');
  assert.equal(parseTabFromHash('#hakkinda'), 'hakkinda');
  assert.equal(parseTabFromHash('#unknown-route'), 'ana-sayfa');
  assert.equal(parseTabFromHash(''), 'ana-sayfa');
  assert.equal(tabToHash('ulasim'), '#ulasim');
});

test('adhdDeck navigation and event parking/dining data are valid', () => {
  assert.equal(EVENT_INFO.parkingPaymentUrl, 'https://qr.maslak1453gayrimenkul.com/otopark/login.faces');
  assert.equal(FOOD_INFO.nearbyChains.length, 6);
  assert.deepEqual(
    FOOD_INFO.nearbyChains.map((c) => c.name),
    [
      "McDonald's",
      'Burger King',
      'Maydonoz Döner',
      'Smart Burger',
      'Hungry Birds',
      'Strada Sandwich',
    ]
  );

  assert.equal(ADHD_BRIEF_CARDS.length, 6);
  assert.equal(clampDeckIndex(-2, 6), 0);
  assert.equal(clampDeckIndex(10, 6), 5);
  assert.equal(getNextDeckIndex(0, 6), 1);
  assert.equal(getNextDeckIndex(5, 6), null);
  assert.equal(getPrevDeckIndex(0), 0);
  assert.equal(getPrevDeckIndex(3), 2);
});
