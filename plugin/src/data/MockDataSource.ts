import type { DataSource } from 'src/data/DataSource';
import type { Category, Competition, Round, Score, ScoreRow, Store } from 'src/types';

const COMPETITIONS: Competition[] = [
  { _id: 'c1', code: 'demo', name: { en: 'Demo', nl: 'Demo' } },
  { _id: 'c2', code: 'spring', name: { en: 'Spring', nl: 'Lente' } },
  { _id: 'c3', code: 'wzd26', name: { en: 'WZD 26' } },
];

const WZD_STORE_NUMBERS = [
  '1040', '1120', '1228', '3026', '3034', '3069', '3087', '3123', '3131', '3158', '3166', '3182', '3190', '3263', '3385',
];

const STORES: Store[] = [
  { _id: 's1', name: 'Amsterdam', storeNumber: '1001', region: ['demo', 'spring'] },
  { _id: 's2', name: 'Groningen', storeNumber: '1005', region: ['demo'] },
  { _id: 's3', name: 'Assen', storeNumber: '1006', region: ['demo'] },
  ...WZD_STORE_NUMBERS.map((storeNumber) => ({
    _id: `w${storeNumber}`,
    name: `Store ${storeNumber}`,
    storeNumber,
    region: ['wzd26'],
  })),
];

const CATEGORIES: Category[] = [
  { _id: 'k0', code: 'total', name: { en: 'Total current sprint' }, sequence: 0, icon: '🏆' },
  { _id: 'k1', code: 'challenges', name: { en: 'Challenges' }, sequence: 1, icon: '★' },
  { _id: 'k2', code: 'secretagf', name: { en: 'Secret View AGF' }, sequence: 2, icon: '🍎' },
  { _id: 'k3', code: 'secretbakkerij', name: { en: 'Secret View Bakkerij' }, sequence: 3, icon: '🥖' },
  { _id: 'k4', code: 'secretnix18', name: { en: 'Secret View NIX18' }, sequence: 4, icon: '🍷' },
  { _id: 'kw0', code: 'wzd26-total', name: { en: 'Total' }, sequence: 0, icon: '🏆' },
  { _id: 'kw1', code: 'wzd26-haccp', name: { en: 'HACCP' }, sequence: 1, icon: '🧼' },
  { _id: 'kw2', code: 'wzd26-nix18', name: { en: 'NIX18' }, sequence: 2, icon: '🍷' },
  { _id: 'kw3', code: 'wzd26-fbvb', name: { en: 'FBVB' }, sequence: 3, icon: '📦' },
  { _id: 'kw4', code: 'wzd26-challenge', name: { en: 'Challenge' }, sequence: 4, icon: '★' },
  { _id: 'kw5', code: 'wzd26-kb', name: { en: 'KB' }, sequence: 5, icon: '📋' },
  { _id: 'kw6', code: 'wzd26-expert', name: { en: 'Expert' }, sequence: 6, icon: '🎓' },
];

const ROUNDS: Round[] = [
  round('r1', 'sprint1', 'Sprint 1', 'c1', 1, true, '2022-06-14T09:00:00.000Z'),
  round('r2', 'sprint2', 'Sprint 2', 'c1', 2, true, '2022-06-28T09:00:00.000Z'),
  round('r3', 'sprint3', 'Sprint 3', 'c1', 3, false, null),
  round('r4', 'spring1', 'Spring 1', 'c2', 1, true, '2022-03-01T09:00:00.000Z'),
  round('r5', 'wzd2601', 'Round 1', 'c3', 1, true, null),
];

function round(
  _id: string,
  code: string,
  name: string,
  competition: string,
  sequence: number,
  active: boolean,
  lastUpdateTotal: string | null,
): Round {
  return {
    _id,
    code,
    name: { en: name },
    active,
    competition,
    sequence,
    onlineDate: '2022-01-01T00:00:00.000Z',
    offlineDate: '2099-01-01T00:00:00.000Z',
    lastUpdateTotal,
    lastUpdateCategory: lastUpdateTotal,
  };
}

// [store, challenges, agf, rank] with targets challenges 400, agf 100, total 500
const SEED: Record<string, [string, number, number, number][]> = {
  r1: [
    ['s3', 240, 77, 1],
    ['s1', 62, 38, 2],
    ['s2', 52, 24, 3],
  ],
  r2: [
    ['s3', 382, 89, 1],
    ['s1', 352, 91, 2],
    ['s2', 214, 91, 3],
  ],
};

function seedScores(): Score[] {
  const list: Score[] = [];
  let n = 0;
  const add = (roundId: string, storeId: string, category: string, s1: number, s2: number, rank: number) =>
    list.push({
      _id: `sc${++n}`,
      round: roundId,
      category,
      store: storeId,
      score_1: String(s1),
      score_2: String(s2),
      score_3: '0',
      rankPosition: rank,
      rankDelta: 0,
    });
  for (const [roundId, rows] of Object.entries(SEED)) {
    for (const [storeId, challenges, agf, rank] of rows) {
      add(roundId, storeId, 'k0', challenges + agf, 500, rank);
      add(roundId, storeId, 'k1', challenges, 400, rank);
      add(roundId, storeId, 'k2', agf, 100, rank);
      add(roundId, storeId, 'k3', 0, 0, rank);
      add(roundId, storeId, 'k4', 0, 0, rank);
    }
  }
  return list;
}

export function createMockDataSource(): DataSource {
  const rounds = ROUNDS.map((r) => ({ ...r }));
  let scores = seedScores();
  let counter = scores.length;

  const bySequence = (a: Round, b: Round) => a.sequence - b.sequence;
  const storesOf = (code: string) => STORES.filter((s) => s.region.includes(code));

  return {
    getCompetitions: async () => COMPETITIONS,
    getCompetitionByCode: async (code) => COMPETITIONS.find((c) => c.code === code) ?? null,
    getRounds: async (competitionId) => rounds.filter((r) => r.competition === competitionId).sort(bySequence),
    getCurrentRound: async (competitionId) =>
      rounds.filter((r) => r.competition === competitionId && r.active).sort(bySequence)[0] ?? null,
    getAuthorizedStores: async (_orgunits, code) => storesOf(code).sort((a, b) => a.name.localeCompare(b.name)),
    getCompetitionStores: async (code) => storesOf(code).sort((a, b) => a.name.localeCompare(b.name)),
    getCategories: async () => CATEGORIES,
    getStoreRoundScores: async (roundId, storeId) =>
      scores.filter((s) => s.round === roundId && s.store === storeId),
    getCategoryRoundScores: async (roundId, categoryId) =>
      scores.filter((s) => s.round === roundId && s.category === categoryId),
    importScores: async (roundId: string, rows: ScoreRow[]) => {
      const target = rounds.find((r) => r._id === roundId);
      if (!target) throw new Error('Unknown round');
      const competition = COMPETITIONS.find((c) => c._id === target.competition);
      scores = scores.filter((s) => s.round !== roundId);
      let processed = 0;
      for (const row of rows) {
        const store = STORES.find((s) => s.storeNumber === row.store_number);
        if (!store || !competition?.code || !store.region.includes(competition.code)) continue;
        const perCategory = new Map<string, Score>();
        for (const [key, value] of Object.entries(row)) {
          const [code, field] = key.split(/_(.+)/);
          const category = CATEGORIES.find((c) => c.code === code);
          if (!category || !field) continue;
          const score =
            perCategory.get(category._id) ??
            ({
              _id: `sc${++counter}`,
              round: roundId,
              category: category._id,
              store: store._id,
              score_1: '',
              score_2: '',
              score_3: '',
              rankPosition: 0,
              rankDelta: 0,
            } as Score);
          if (field === 'rank_position') score.rankPosition = Number(value);
          else if (field === 'rank_delta') score.rankDelta = Number(value);
          else if (/^score_[1-5]$/.test(field)) (score as unknown as Record<string, string>)[field] = value;
          perCategory.set(category._id, score);
        }
        scores.push(...perCategory.values());
        processed++;
      }
      target.lastUpdateTotal = new Date().toISOString();
      target.lastUpdateCategory = target.lastUpdateTotal;
      return { message: `Scores successfully imported! Processed: ${processed}` };
    },
  };
}
