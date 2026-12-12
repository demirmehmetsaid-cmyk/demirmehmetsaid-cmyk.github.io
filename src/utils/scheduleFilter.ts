import type { SessionItem } from '../data/eventData';

export function normalizeTurkishSearch(value: string): string {
  return value.trim().toLocaleLowerCase('tr-TR');
}

export function filterSessions(
  sessions: SessionItem[],
  query: string,
  favoritesOnly: boolean,
  favoriteIds: ReadonlySet<string>
): SessionItem[] {
  const normalizedQuery = normalizeTurkishSearch(query);

  return sessions.filter((session) => {
    if (favoritesOnly && !favoriteIds.has(session.id)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const haystackParts: string[] = [
      session.title,
      session.kindLabel,
      session.startTime,
      session.endTime,
      ...session.speakers.flatMap((s) => [s.name, s.role, s.company]),
    ];

    const haystack = normalizeTurkishSearch(haystackParts.join(' '));
    return haystack.includes(normalizedQuery);
  });
}
