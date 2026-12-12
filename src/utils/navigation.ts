export type AppTab = 'ana-sayfa' | 'program' | 'ulasim' | 'hakkinda';

export const VALID_TABS: readonly AppTab[] = [
  'ana-sayfa',
  'program',
  'ulasim',
  'hakkinda',
] as const;

export function parseTabFromHash(hash: string): AppTab {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if ((VALID_TABS as readonly string[]).includes(cleaned)) {
    return cleaned as AppTab;
  }
  return 'ana-sayfa';
}

export function tabToHash(tab: AppTab): string {
  return `#${tab}`;
}
