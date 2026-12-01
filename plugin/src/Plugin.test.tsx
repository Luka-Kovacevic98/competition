import { readFileSync } from 'node:fs';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { createMockDataSource } from 'src/data/MockDataSource';
import Plugin from 'src/Plugin';

const sample = (name: string) => readFileSync(`samples/${name}`, 'utf8');

async function openImport() {
  const ds = createMockDataSource();
  render(<Plugin dataSource={ds} language="en" orgunits={[]} />);
  fireEvent.click(await screen.findByText('Import scores'));
  return ds;
}

async function upload(name: string, content: string) {
  const input = await screen.findByTestId('file-in');
  fireEvent.change(input, { target: { files: [new File([content], name, { type: 'text/csv' })] } });
}

describe('Import scores', () => {
  it('rejects a non-csv file and keeps Go disabled', async () => {
    await openImport();
    await upload('notes.txt', 'hello');
    expect(await screen.findByRole('alert')).toHaveTextContent('Only .csv files can be imported');
    expect(screen.getByRole('button', { name: 'Go' })).toBeDisabled();
  });

  it('rejects a csv with invalid data', async () => {
    await openImport();
    await upload('bad.csv', sample('scores_demo_invalid.csv'));
    expect(await screen.findByRole('alert')).toHaveTextContent('This file was not imported');
    expect(screen.getByRole('button', { name: 'Go' })).toBeDisabled();
  });

  it('publishes a valid file and updates the stored scores', async () => {
    const ds = await openImport();
    await upload('ok.csv', sample('scores_demo_sprint1.csv'));
    const go = screen.getByRole('button', { name: 'Go' });
    await waitFor(() => expect(go).toBeEnabled());
    fireEvent.click(go);
    const dialog = await screen.findByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Publish' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Scores successfully imported');
    const comp = await ds.getCompetitionByCode('demo');
    const rounds = await ds.getRounds(comp!._id);
    const sprint1 = rounds.find((r) => r.name.en === 'Sprint 1')!;
    const scores = await ds.getCategoryRoundScores(sprint1._id, 'k0');
    expect(scores.some((s) => s.score_1 === '340')).toBe(true);
  });
});
