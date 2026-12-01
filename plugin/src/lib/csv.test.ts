import { readFileSync } from 'fs';
import { resolve } from 'path';
import { summarizeErrors, validateScoresCsv } from 'src/lib/csv';
import { createMockDataSource } from 'src/data/MockDataSource';
import { competitionCategories } from 'src/lib/dropdowns';

const ctx = { storeNumbers: ['1001', '1005', '1006'], categoryCodes: ['total', 'challenges', 'secretagf'] };
const HEADER =
  'store_number;total_score_1;total_score_2;total_score_3;total_rank_position;total_rank_delta;challenges_score_1;challenges_score_2;challenges_score_3;challenges_rank_position;challenges_rank_delta';
const row = (store: string, over: Record<number, string> = {}) => {
  const cells = [store, '100', '500', '0', '1', '0', '60', '400', '0', '1', '0'];
  Object.entries(over).forEach(([i, v]) => (cells[Number(i)] = v));
  return cells.join(';');
};
const run = (text: string, name = 'scores_demo_sprint1.csv') => validateScoresCsv(text, name, ctx);
const sample = (name: string) => readFileSync(resolve(__dirname, '../../samples', name), 'utf8');
const fullCtx = {
  storeNumbers: ['1001', '1005', '1006'],
  categoryCodes: ['total', 'challenges', 'secretagf', 'secretbakkerij', 'secretnix18'],
};

describe('validateScoresCsv', () => {
  it('accepts a valid file', () => {
    const r = run([HEADER, row('1001'), row('1005'), row('1006')].join('\n'));
    expect(r.ok).toBe(true);
    expect(r.rows).toHaveLength(3);
    expect(r.rows[0].store_number).toBe('1001');
  });

  it('accepts BOM, CRLF, quotes and blank lines', () => {
    const r = run('\uFEFF' + [HEADER, '', `"1001";${row('1001').split(';').slice(1).join(';')}`].join('\r\n') + '\r\n');
    expect(r.errors).toEqual([]);
    expect(r.rows[0].store_number).toBe('1001');
  });

  it('rejects a wrong extension', () => {
    expect(run(HEADER, 'scores.xlsx').errors).toEqual(['Only .csv files can be imported']);
  });

  it('rejects binary content with a csv name', () => {
    expect(run('PK\u0000\u0003', 'scores.csv').errors).toEqual(['Only .csv files can be imported']);
  });

  it('rejects an empty file and a header without rows', () => {
    expect(run('  \n').errors).toEqual(['The file is empty']);
    expect(run(HEADER).errors).toEqual(['The file has a header but no data rows']);
  });

  it('rejects comma-separated files', () => {
    expect(run('store_number,total_score_1\n1001,5').errors).toEqual(["Columns must be separated by ';'"]);
  });

  it('rejects a missing required column', () => {
    const r = run(HEADER.replace(';total_rank_delta', '') + '\n' + row('1001'));
    expect(r.errors).toContain('Missing required column: total_rank_delta');
  });

  it('rejects duplicate columns', () => {
    expect(run(HEADER + ';total_score_1\n' + row('1001') + ';1').errors).toContain('Duplicate column: total_score_1');
  });

  it('rejects an unknown category code and an unknown column', () => {
    const r = run(HEADER + ';bonus_score_1;secret_view_score_1\n' + row('1001') + ';1;1');
    expect(r.errors).toContain('Unknown category code: bonus');
    expect(r.errors).toContain('Unknown column: secret_view_score_1');
  });

  it('rejects a row with the wrong number of cells', () => {
    const r = run([HEADER, row('1001'), '1005;1;2;3;4'].join('\n'));
    expect(r.errors).toEqual(['Line 3: expected 11 values, found 5']);
  });

  it('rejects unknown and duplicate stores', () => {
    const r = run([HEADER, row('1001'), row('9999'), row('1001')].join('\n'));
    expect(r.errors).toEqual([
      'Line 3: unknown store number 9999',
      'Line 4: duplicate store number 1001 (first seen on line 2)',
    ]);
  });

  it('rejects non-numeric scores and invalid ranks', () => {
    const r = run([HEADER, row('1001', { 1: 'abc' }), row('1005', { 4: '-1' }), row('1006', { 5: '1.5' })].join('\n'));
    expect(r.errors).toEqual([
      "Line 2: total_score_1 must be a number, found 'abc'",
      "Line 3: total_rank_position must be a whole number of 0 or more, found '-1'",
      "Line 4: total_rank_delta must be a whole number, found '1.5'",
    ]);
  });

  it('accepts rank 0 for stores that are not ranked yet', () => {
    expect(run([HEADER, row('1001', { 4: '0' })].join('\n')).errors).toEqual([]);
  });

  it('accepts prefixed category codes such as wzd26-total', () => {
    const fields = ['score_1', 'score_2', 'score_3', 'rank_position', 'rank_delta'];
    const header = ['store_number', ...['wzd26-total', 'wzd26-haccp'].flatMap((c) => fields.map((f) => `${c}_${f}`))];
    const prefixed = { storeNumbers: ['1040'], categoryCodes: ['wzd26-total', 'wzd26-haccp'] };
    const text = [header.join(';'), ['1040', ...header.slice(1).map(() => '0')].join(';')].join('\r\n');
    const r = validateScoresCsv(text, 'scores_wzd2601.csv', prefixed);
    expect(r.errors).toEqual([]);
    expect(r.rows).toHaveLength(1);
    const missing = validateScoresCsv(text.replace(';wzd26-total_rank_delta', ''), 'scores_wzd2601.csv', prefixed);
    expect(missing.errors).toContain('Missing required column: wzd26-total_rank_delta');
  });

  it('shows the first 10 errors and counts the rest', () => {
    const errors = Array.from({ length: 25 }, (_, i) => `e${i}`);
    const shown = summarizeErrors(errors);
    expect(shown).toHaveLength(11);
    expect(shown[10]).toBe('and 15 more');
  });
});

describe('sample files', () => {
  it('accepts the wzd26 sample against the mock wzd26 competition', async () => {
    const ds = createMockDataSource();
    const competition = (await ds.getCompetitionByCode('wzd26'))!;
    const stores = await ds.getCompetitionStores(competition.code);
    const categories = competitionCategories(await ds.getCategories(), competition.code);
    const r = validateScoresCsv(sample('scores_wzd2601.csv'), 'scores_wzd2601.csv', {
      storeNumbers: stores.map((s) => s.storeNumber),
      categoryCodes: categories.map((c) => c.code),
    });
    expect(r.errors).toEqual([]);
    expect(r.rows).toHaveLength(15);
  });

  it('scopes categories to the competition', async () => {
    const all = await createMockDataSource().getCategories();
    expect(competitionCategories(all, 'wzd26').every((c) => c.code.startsWith('wzd26-'))).toBe(true);
    expect(competitionCategories(all, 'demo').map((c) => c.code)).toContain('total');
    expect(competitionCategories(all, 'demo').some((c) => c.code.includes('-'))).toBe(false);
  });

  it('accepts the valid sample', () => {
    const r = validateScoresCsv(sample('scores_demo_sprint1.csv'), 'scores_demo_sprint1.csv', fullCtx);
    expect(r.errors).toEqual([]);
    expect(r.rows).toHaveLength(3);
  });

  it('rejects the invalid sample with line-numbered errors', () => {
    const r = validateScoresCsv(sample('scores_demo_invalid.csv'), 'scores_demo_invalid.csv', fullCtx);
    expect(r.ok).toBe(false);
    expect(r.errors.every((e) => e.startsWith('Line '))).toBe(true);
    expect(r.errors.length).toBeGreaterThanOrEqual(4);
  });
});
