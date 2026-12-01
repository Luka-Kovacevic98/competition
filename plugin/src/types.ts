export type LocalizedText = Record<string, string>;

export interface Competition {
  _id: string;
  code: string;
  name: LocalizedText;
}

export interface Round {
  _id: string;
  code: string;
  name: LocalizedText;
  active: boolean;
  competition: string;
  sequence: number;
  onlineDate: string;
  offlineDate: string;
  lastUpdateTotal?: string | null;
  lastUpdateCategory?: string | null;
}

export interface Store {
  _id: string;
  name: string;
  storeNumber: string;
  region: string[];
}

export interface Category {
  _id: string;
  code: string;
  name: LocalizedText;
  sequence: number;
  icon?: string;
}

export interface Score {
  _id: string;
  round: string;
  category: string;
  store: string;
  score_1: string;
  score_2: string;
  score_3: string;
  score_4?: string;
  score_5?: string;
  rankPosition: number;
  rankDelta: number;
}

export type ScoreRow = Record<string, string>;

export interface KeephubUser {
  preferredLanguage?: string;
  orgunits?: string[];
}
