import { createContext, useContext } from 'react';
import type { DataSource } from 'src/data/DataSource';
import type { Category, Competition, Round, Store } from 'src/types';

export interface CompetitionData {
  competition: Competition;
  rounds: Round[];
  stores: Store[];
  allStores: Store[];
  categories: Category[];
  currentRound: Round | null;
}

export interface Selection {
  storeId: string;
  roundId: string;
}

export interface PluginContextValue {
  dataSource: DataSource;
  language?: string;
  orgunits: string[];
  data: CompetitionData;
  selection: Selection;
  setSelection: (s: Partial<Selection>) => void;
  version: number;
  refresh: () => void;
}

export const PluginContext = createContext<PluginContextValue | null>(null);

export function usePlugin(): PluginContextValue {
  const ctx = useContext(PluginContext);
  if (!ctx) throw new Error('usePlugin must be used inside the plugin shell');
  return ctx;
}
