import type { ScoreRow } from 'src/types';

export const NOT_CSV_MESSAGE = 'Only .csv files can be imported';
export const MAX_SHOWN_ERRORS = 10;

export interface CsvContext {
  storeNumbers: string[];
  categoryCodes: string[];
}

export interface CsvResult {
  ok: boolean;
  rows: ScoreRow[];
  errors: string[];
}

const COLUMN = /^([a-z0-9][a-z0-9-]*)_(score_[1-5]|rank_position|rank_delta)$/i;
const NUMBER = /^-?\d+([.,]\d+)?$/;
const NON_NEGATIVE_INT = /^\d+$/;
const INT = /^-?\d+$/;
const TOTAL_FIELDS = ['score_1', 'score_2', 'score_3', 'rank_position', 'rank_delta'];

// The total category is `total`, or `<prefix>-total` such as `wzd26-total`.
export const isTotalCode = (code: string) => code === 'total' || code.endsWith('-total');

const unquote = (cell: string) => cell.trim().replace(/^"(.*)"$/, '$1').trim();
const fail = (errors: string[]): CsvResult => ({ ok: false, rows: [], errors });

export function validateScoresCsv(text: string, fileName: string, ctx: CsvContext): CsvResult {
  if (!/\.csv$/i.test(fileName) || text.includes('\u0000')) return fail([NOT_CSV_MESSAGE]);

  const lines = text
    .replace(/^\uFEFF/, '')
    .replace(/\r/g, '')
    .split('\n')
    .map((content, i) => ({ content, line: i + 1 }))
    .filter((l) => l.content.trim() !== '');

  if (lines.length === 0) return fail(['The file is empty']);

  const [headerLine, ...dataLines] = lines;
  if (!headerLine.content.includes(';') && headerLine.content.includes(',')) {
    return fail(["Columns must be separated by ';'"]);
  }

  const header = headerLine.content.split(';').map(unquote);
  const headerErrors: string[] = [];

  const seen = new Set<string>();
  for (const name of header) {
    if (seen.has(name)) headerErrors.push(`Duplicate column: ${name}`);
    seen.add(name);
  }
  if (!seen.has('store_number')) headerErrors.push('Missing required column: store_number');
  const totalCode =
    header.map((name) => COLUMN.exec(name)?.[1]).find((code) => code !== undefined && isTotalCode(code)) ?? 'total';
  for (const field of TOTAL_FIELDS) {
    if (!seen.has(`${totalCode}_${field}`)) headerErrors.push(`Missing required column: ${totalCode}_${field}`);
  }
  const unknownCodes = new Set<string>();
  for (const name of header) {
    if (name === 'store_number') continue;
    const match = COLUMN.exec(name);
    if (!match) headerErrors.push(`Unknown column: ${name}`);
    else if (!ctx.categoryCodes.includes(match[1]) && !unknownCodes.has(match[1])) {
      unknownCodes.add(match[1]);
      headerErrors.push(`Unknown category code: ${match[1]}`);
    }
  }
  if (headerErrors.length > 0) return fail(headerErrors);
  if (dataLines.length === 0) return fail(['The file has a header but no data rows']);

  const errors: string[] = [];
  const rows: ScoreRow[] = [];
  const storeLines = new Map<string, number>();

  for (const { content, line } of dataLines) {
    const cells = content.split(';').map(unquote);
    if (cells.length !== header.length) {
      errors.push(`Line ${line}: expected ${header.length} values, found ${cells.length}`);
      continue;
    }
    const row: ScoreRow = {};
    header.forEach((name, i) => (row[name] = cells[i]));

    const store = row.store_number;
    if (!ctx.storeNumbers.includes(store)) {
      errors.push(`Line ${line}: unknown store number ${store}`);
    } else if (storeLines.has(store)) {
      errors.push(`Line ${line}: duplicate store number ${store} (first seen on line ${storeLines.get(store)})`);
    } else {
      storeLines.set(store, line);
    }

    for (const name of header) {
      if (name === 'store_number') continue;
      const value = row[name];
      if (name.endsWith('rank_position')) {
        if (!NON_NEGATIVE_INT.test(value)) errors.push(`Line ${line}: ${name} must be a whole number of 0 or more, found '${value}'`);
      } else if (name.endsWith('rank_delta')) {
        if (!INT.test(value)) errors.push(`Line ${line}: ${name} must be a whole number, found '${value}'`);
      } else if (!NUMBER.test(value)) {
        errors.push(`Line ${line}: ${name} must be a number, found '${value}'`);
      }
    }
    rows.push(row);
  }

  return errors.length > 0 ? fail(errors) : { ok: true, rows, errors: [] };
}

export function summarizeErrors(errors: string[]): string[] {
  if (errors.length <= MAX_SHOWN_ERRORS) return errors;
  return [...errors.slice(0, MAX_SHOWN_ERRORS), `and ${errors.length - MAX_SHOWN_ERRORS} more`];
}

export function readFileText(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result ?? ''));
    reader.onerror = () => reject(reader.error);
    reader.readAsText(file);
  });
}
