import type { Category, Competition, Round, Score, ScoreRow, Store } from 'src/types';

export interface ImportResult {
  message: string;
}

export interface DataSource {
  getCompetitions(): Promise<Competition[]>;
  getCompetitionByCode(code: string): Promise<Competition | null>;
  getRounds(competitionId: string): Promise<Round[]>;
  getCurrentRound(competitionId: string): Promise<Round | null>;
  getAuthorizedStores(orgunits: string[], competitionCode: string): Promise<Store[]>;
  getCompetitionStores(competitionCode: string): Promise<Store[]>;
  getCategories(): Promise<Category[]>;
  getStoreRoundScores(roundId: string, storeId: string): Promise<Score[]>;
  getCategoryRoundScores(roundId: string, categoryId: string): Promise<Score[]>;
  importScores(roundId: string, rows: ScoreRow[]): Promise<ImportResult>;
}
