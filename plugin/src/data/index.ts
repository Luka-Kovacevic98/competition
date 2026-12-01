import { createMockDataSource } from 'src/data/MockDataSource';
import { createHttpDataSource } from 'src/data/HttpDataSource';
import type { DataSource } from 'src/data/DataSource';

export const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true';
export const COMPETITION_CODE: string = import.meta.env.VITE_COMPETITION_CODE ?? 'demo';

export function createDataSource(getToken: () => string): DataSource {
  return USE_MOCK
    ? createMockDataSource()
    : createHttpDataSource(import.meta.env.VITE_API_URL ?? '', getToken);
}
