import { Fragment } from 'react';
import Select from 'src/components/Select';
import { isTotalCode } from 'src/lib/csv';
import { localized, storeLabel } from 'src/lib/dropdowns';
import { formatDate, initials, rankStores, useLoad } from 'src/lib/screens';
import { usePlugin } from 'src/PluginContext';

export default function Leaderboard() {
  const { dataSource, data, selection, setSelection, language, version } = usePlugin();
  const total = data.categories.find((c) => isTotalCode(c.code));
  const round = data.rounds.find((r) => r._id === selection.roundId);
  const board = useLoad(
    async () => (total ? dataSource.getCategoryRoundScores(selection.roundId, total._id) : []),
    [dataSource, selection.roundId, total?._id, version],
  );

  const head = (
    <div className="head">
      <div>
        <div className="eyebrow">{localized(data.competition.name, language)}</div>
        <h2>Leaderboard</h2>
      </div>
      <div className="pickers">
        <Select
          label="Round"
          value={selection.roundId}
          options={data.rounds.map((r) => ({ value: r._id, label: localized(r.name, language), disabled: !r.active }))}
          onChange={(roundId) => setSelection({ roundId })}
        />
      </div>
    </div>
  );

  const ranked = rankStores(board.value ?? [], data.allStores);
  if (!round || !total || ranked.length === 0) {
    return (
      <section className="screen" id="leaderboard">
        {head}
        <div className="empty">{board.loading ? 'Loading…' : board.error || 'No scores for this round yet.'}</div>
      </section>
    );
  }

  const max = ranked[0].value;
  const avg = Math.round(ranked.reduce((a, r) => a + r.value, 0) / ranked.length);
  const me = ranked.find((r) => r.store._id === selection.storeId);
  const roundName = localized(round.name, language);

  return (
    <section className="screen" id="leaderboard">
      {head}
      <Fragment key={board.loadId}>
      <div className="lbh reveal">
        <div className="emb">🏆</div>
        <div>
          <div className="hero-label">{roundName}</div>
          <h3>{localized(total.name, language)}</h3>
          <p>
            {ranked.length} stores listed · Last update: {formatDate(round.lastUpdateTotal, language)}
          </p>
        </div>
        {me && (
          <div className="mine">
            <small>Your store</small>
            <div className="pos">#{me.rank}</div>
            <div className="nm">{storeLabel(me.store)}</div>
            <div className="gap">
              {max - me.value === 0 ? 'Highest score this round' : <><b>{max - me.value}</b> pts behind the highest score</>}
            </div>
          </div>
        )}
      </div>
      <div className="lb-stats reveal">
        <div className="stat">
          <span>Stores listed</span>
          <strong>{ranked.length}</strong>
          <small>in {roundName}</small>
        </div>
        <div className="stat">
          <span>Highest score</span>
          <strong>{max}</strong>
          <small>{storeLabel(ranked[0].store)}</small>
        </div>
        <div className="stat">
          <span>Average score</span>
          <strong>{avg}</strong>
          <small>across listed stores</small>
        </div>
      </div>
      <div className="section">
        Standings<span>bars compare each store with the highest score ({max})</span>
      </div>
      <div className="lb">
        {ranked.map((r) => {
          const lead = r.value === max;
          const mineRow = r.store._id === selection.storeId;
          return (
            <div className={`lb-row reveal${lead ? ' first' : ''}${mineRow ? ' sel' : ''}`} key={r.store._id}>
              <div className="rk">{r.rank}</div>
              <div className="av2">{initials(r.store.name)}</div>
              <div>
                <div className="n">
                  {r.store.name} <small>Store {r.store.storeNumber}</small>
                  {lead && <span className="tag lead">Highest score</span>}
                  {mineRow && <span className="tag you">Your store</span>}
                </div>
                <div className="bar">
                  <i style={{ width: `${max > 0 ? (r.value / max) * 100 : 0}%` }} />
                </div>
                <div className="meta">
                  <span>
                    <b>{max > 0 ? Math.round((r.value / max) * 100) : 0}%</b> of the highest score
                  </span>
                  <span>{lead ? 'Leading this round' : <><b>{max - r.value}</b> behind the highest</>}</span>
                  <span>
                    Change <b>● {r.score.rankDelta}</b>
                  </span>
                </div>
              </div>
              <div className="score">
                {r.value}
                <small>points</small>
              </div>
            </div>
          );
        })}
      </div>
      </Fragment>
    </section>
  );
}
