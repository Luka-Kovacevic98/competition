import { useEffect, useState } from 'react';
import type { Score, Store } from 'src/types';

export interface Loaded<T> {
  value: T | undefined;
  loading: boolean;
  error: string;
  // Changes on every successful load so screens can remount and replay their CSS animations.
  loadId: number;
}

// Runs an async loader whenever its key changes; ignores stale results.
export function useLoad<T>(loader: () => Promise<T>, deps: unknown[]): Loaded<T> {
  const [state, setState] = useState<Loaded<T>>({ value: undefined, loading: true, error: '', loadId: 0 });
  useEffect(() => {
    let cancelled = false;
    setState((s) => ({ ...s, loading: true, error: '' }));
    loader().then(
      (value) => !cancelled && setState((s) => ({ value, loading: false, error: '', loadId: s.loadId + 1 })),
      (e) =>
        !cancelled &&
        setState((s) => ({ value: undefined, loading: false, error: e instanceof Error ? e.message : String(e), loadId: s.loadId + 1 })),
    );
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return state;
}

export const initials = (name: string) => name.slice(0, 2).toUpperCase();
export const pct = (score: number, max: number) => (max > 0 ? Math.round((score / max) * 100) : null);

export function formatDate(iso: string | null | undefined, language?: string): string {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString(language === 'nl' ? 'nl-NL' : 'en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export interface RankedStore {
  store: Store;
  score: Score;
  value: number;
  rank: number;
}

export function rankStores(scores: Score[], stores: Store[]): RankedStore[] {
  return scores
    .map((score) => ({ score, store: stores.find((s) => s._id === score.store), value: parseFloat(score.score_1.replace(',', '.')) || 0 }))
    .filter((r): r is Omit<RankedStore, 'rank'> => !!r.store)
    .sort((a, b) => b.value - a.value || a.score.rankPosition - b.score.rankPosition)
    .map((r, i) => ({ ...r, rank: i + 1 }));
}
