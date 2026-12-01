import type { Round, Score, Store, LocalizedText } from 'src/types';

export function localized(text: LocalizedText | undefined, language?: string): string {
  if (!text) return '';
  if (language && text[language]) return text[language];
  return Object.values(text)[0] ?? '';
}

export function storeLabel(store: Pick<Store, 'name' | 'storeNumber'>): string {
  return `${store.name} - ${store.storeNumber}`;
}

export function sortStores(stores: Store[]): Store[] {
  return [...stores].sort((a, b) => a.name.localeCompare(b.name));
}

// Categories are shared across competitions: a competition's own are prefixed with its code
// (`wzd26-total`); competitions without prefixed categories use the unprefixed ones (`total`).
export function competitionCategories<T extends { code: string }>(categories: T[], competitionCode: string): T[] {
  const prefixed = categories.filter((c) => c.code.startsWith(`${competitionCode}-`));
  return prefixed.length > 0 ? prefixed : categories.filter((c) => !c.code.includes('-'));
}

export function sortRounds(rounds: Round[]): Round[] {
  return [...rounds].sort(
    (a, b) => a.sequence - b.sequence || (a.onlineDate ?? '').localeCompare(b.onlineDate ?? ''),
  );
}

export function preselectStore(stores: Store[], orgunits: string[] | undefined): Store | undefined {
  const first = orgunits?.[0];
  return stores.find((s) => s.storeNumber === first) ?? stores[0];
}

export function preselectRound(rounds: Round[], current: Round | null): Round | undefined {
  return rounds.find((r) => r._id === current?._id) ?? rounds.find((r) => r.active) ?? rounds[0];
}

export function num(value: string | undefined): number {
  const n = parseFloat((value ?? '').replace(',', '.'));
  return Number.isFinite(n) ? n : 0;
}

export function totalScore(score: Score): number {
  return num(score.score_1);
}
