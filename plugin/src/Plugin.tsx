import { useCallback, useEffect, useState } from 'react';
import { CircularProgress } from '@mui/material';
import Page from 'src/components/Page';
import type { DataSource } from 'src/data/DataSource';
import { COMPETITION_CODE } from 'src/data';
import { competitionCategories, preselectRound, preselectStore, sortRounds, sortStores } from 'src/lib/dropdowns';
import { PluginContext, type CompetitionData, type Selection } from 'src/PluginContext';
import ImportScores from 'src/screens/ImportScores';
import Leaderboard from 'src/screens/Leaderboard';
import StoreContest from 'src/screens/StoreContest';

interface Props {
  dataSource: DataSource;
  language?: string;
  orgunits: string[];
}

type Tab = 'contest' | 'leaderboard' | 'import';
const TABS: { id: Tab; label: string }[] = [
  { id: 'contest', label: 'Store contest' },
  { id: 'leaderboard', label: 'Leaderboard' },
  { id: 'import', label: 'Import scores' },
];

export default function Plugin({ dataSource, language, orgunits }: Props) {
  const [tab, setTab] = useState<Tab>('contest');
  const [data, setData] = useState<CompetitionData | null>(null);
  const [selection, setSel] = useState<Selection | null>(null);
  const [error, setError] = useState('');
  const [version, setVersion] = useState(0);
  const orgKey = orgunits.join(',');

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const competition = await dataSource.getCompetitionByCode(COMPETITION_CODE);
        if (!competition) throw new Error(`Competition '${COMPETITION_CODE}' was not found`);
        const [rounds, stores, allStores, categories, currentRound] = await Promise.all([
          dataSource.getRounds(competition._id),
          dataSource.getAuthorizedStores(orgKey ? orgKey.split(',') : [], competition.code),
          dataSource.getCompetitionStores(competition.code),
          dataSource.getCategories(),
          dataSource.getCurrentRound(competition._id),
        ]);
        if (cancelled) return;
        const sortedRounds = sortRounds(rounds);
        const sortedStores = sortStores(stores);
        setData({
          competition,
          rounds: sortedRounds,
          stores: sortedStores,
          allStores,
          categories: competitionCategories(categories, competition.code),
          currentRound,
        });
        setSel((prev) =>
          prev ?? {
            storeId: preselectStore(sortedStores, orgKey ? orgKey.split(',') : [])?._id ?? '',
            roundId: preselectRound(sortedRounds, currentRound)?._id ?? '',
          },
        );
      } catch (e) {
        if (!cancelled) setError(e instanceof Error ? e.message : String(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [dataSource, orgKey, version]);

  const refresh = useCallback(() => setVersion((v) => v + 1), []);

  if (error) return <div className="fail">{error}</div>;
  if (!data || !selection) {
    return (
      <div className="loading">
        <CircularProgress size={28} />
      </div>
    );
  }

  return (
    <PluginContext.Provider
      value={{
        dataSource,
        language,
        orgunits,
        data,
        selection,
        setSelection: (s) => setSel({ ...selection, ...s }),
        version,
        refresh,
      }}
    >
      <Page>
      <main className="wrap">
        <div className="top">
          <div className="seg" role="tablist">
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className={tab === t.id ? 'active' : undefined}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        {tab === 'contest' && <StoreContest />}
        {tab === 'leaderboard' && <Leaderboard />}
        {tab === 'import' && <ImportScores />}
      </main>
      </Page>
    </PluginContext.Provider>
  );
}
