import type { DataSource } from 'src/data/DataSource';
import type { ScoreRow } from 'src/types';

export function createHttpDataSource(baseUrl: string, getToken: () => string): DataSource {
  async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${baseUrl.replace(/\/+$/, '')}/api/v1${path}`, {
      ...init,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${getToken()}`,
        ...init?.headers,
      },
    });
    const body = await response.json().catch(() => null);
    if (!response.ok) {
      const detail = body && typeof body.error === 'string' ? body.error : response.statusText;
      throw new Error(`Request failed (${response.status}): ${detail}`);
    }
    return body as T;
  }

  const enc = encodeURIComponent;

  return {
    getCompetitions: () => request('/competitions'),
    getCompetitionByCode: (code) => request(`/competitions/code/${enc(code)}`),
    getRounds: (competitionId) => request(`/rounds/competition/${enc(competitionId)}`),
    getCurrentRound: (competitionId) => request(`/rounds/competition/${enc(competitionId)}/current`),
    getAuthorizedStores: (orgunits, code) =>
      request(`/stores/authorized/${orgunits.map(enc).join(',')}/competition/${enc(code)}`),
    getCompetitionStores: (code) => request(`/stores/competition/${enc(code)}`),
    getCategories: () => request('/categories'),
    getStoreRoundScores: (roundId, storeId) => request(`/scores/round/${enc(roundId)}/store/${enc(storeId)}`),
    getCategoryRoundScores: (roundId, categoryId) =>
      request(`/scores/round/${enc(roundId)}/category/${enc(categoryId)}`),
    importScores: (roundId: string, rows: ScoreRow[]) =>
      request(`/import/scores/round/${enc(roundId)}`, { method: 'POST', body: JSON.stringify(rows) }),
  };
}
