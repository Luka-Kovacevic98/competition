import { Fragment } from 'react';
import Select from 'src/components/Select';
import { isTotalCode } from 'src/lib/csv';
import { localized, num, storeLabel } from 'src/lib/dropdowns';
import { formatDate, initials, pct, rankStores, useLoad, type RankedStore } from 'src/lib/screens';
import { usePlugin } from 'src/PluginContext';

const COLORS = ['var(--green)', '#d7f36a', '#7cc4a1', '#b7791f'];

function Podium({ top, storeId }: { top: RankedStore[]; storeId: string }) {
  const order = [top[1], top[0], top[2]].filter(Boolean);
  const cls = (r: RankedStore) => (r === top[0] ? ' first' : r === top[2] ? ' third' : ' second');
  return (
    <div className="podium">
      {order.map((r) => (
        <div className={`pod${cls(r)}`} key={r.store._id}>
          <div className="av">
            {r === top[0] && <span className="crown">👑</span>}
            {initials(r.store.name)}
            {r.store._id === storeId && <span className="you">Your store</span>}
          </div>
          <strong>{r.store.name}</strong>
          <small>Store {r.store.storeNumber}</small>
          <div className="points">
            {r.value}
            <small>pts</small>
          </div>
          <div className="step">
            <small>Place</small>
            {top.indexOf(r) + 1}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function StoreContest() {
  const { dataSource, data, selection, setSelection, language, version } = usePlugin();
  const total = data.categories.find((c) => isTotalCode(c.code));
  const round = data.rounds.find((r) => r._id === selection.roundId);
  const store = data.stores.find((s) => s._id === selection.storeId);

  const mine = useLoad(
    () => dataSource.getStoreRoundScores(selection.roundId, selection.storeId),
    [dataSource, selection.roundId, selection.storeId, version],
  );
  const board = useLoad(
    async () => (total ? dataSource.getCategoryRoundScores(selection.roundId, total._id) : []),
    [dataSource, selection.roundId, total?._id, version],
  );

  const pickers = (
    <div className="pickers">
      <Select
        label="Store"
        value={selection.storeId}
        options={data.stores.map((s) => ({ value: s._id, label: storeLabel(s) }))}
        onChange={(storeId) => setSelection({ storeId })}
      />
      <Select
        label="Round"
        value={selection.roundId}
        options={data.rounds.filter((r) => r.active).map((r) => ({ value: r._id, label: localized(r.name, language) }))}
        onChange={(roundId) => setSelection({ roundId })}
      />
    </div>
  );
  const head = (
    <div className="head">
      <div>
        <div className="eyebrow">Store contest</div>
        <h2>{localized(data.competition.name, language)}</h2>
      </div>
      {pickers}
    </div>
  );

  const scores = mine.value ?? [];
  const totalScore = total ? scores.find((s) => s.category === total._id) : undefined;
  if (!store || !round || !total || !totalScore) {
    return (
      <section className="screen" id="contest">
        {head}
        <div className="empty">{mine.loading ? 'Loading…' : mine.error || 'No scores for this store in this round yet.'}</div>
      </section>
    );
  }

  const roundName = localized(round.name, language);
  const score = num(totalScore.score_1);
  const max = num(totalScore.score_2);
  const p = pct(score, max);
  const left = Math.max(max - score, 0);
  const C = 2 * Math.PI * 60;
  const cats = data.categories
    .filter((c) => !isTotalCode(c.code))
    .sort((a, b) => a.sequence - b.sequence)
    .map((c) => {
      const s = scores.find((x) => x.category === c._id);
      return { cat: c, score: num(s?.score_1), max: num(s?.score_2) };
    });
  const sum = cats.reduce((a, c) => a + c.score, 0);
  const withTarget = cats.filter((c) => c.max > 0);
  const reached = withTarget.filter((c) => c.score >= c.max).length;
  const contributing = cats.filter((c) => c.score > 0);
  const top = rankStores(board.value ?? [], data.allStores).slice(0, 3);

  return (
    <section className="screen" id="contest">
      {head}
      <Fragment key={mine.loadId}>
      <div className="ring-card reveal">
        <div className="hero-copy">
          <div className="hero-label">Your store · {storeLabel(store)}</div>
          <h3>Challenge accepted.</h3>
          <p>
            {localized(data.competition.name, language)} is on. {score} of {max} points so far in {roundName} — {left} to go to the target.
          </p>
          <span className="badge">
            {roundName} · {p ?? 0}% of target
          </span>
        </div>
        <div className="ring">
          <svg width="150" height="150">
            <circle cx="75" cy="75" r="60" fill="none" stroke="#ffffff30" strokeWidth="12" />
            <circle cx="75" cy="75" r="60" fill="none" stroke="#d7f36a" strokeWidth="12" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - Math.min(p ?? 0, 100) / 100)} />
          </svg>
          <div className="c">
            <strong>{p ?? 0}%</strong>
            <small>of target</small>
          </div>
        </div>
      </div>
      <div className="stats3 reveal">
        <div className="stat">
          <span>Points to target</span>
          <strong>{left}</strong>
          <small>of {max}</small>
        </div>
        <div className="stat">
          <span>Targets reached</span>
          <strong>
            {reached} / {withTarget.length}
          </strong>
          <small>categories with a target</small>
        </div>
        <div className="stat">
          <span>Where the points come from</span>
          <div className="mix">
            {contributing.map((c, i) => (
              <i key={c.cat._id} style={{ width: `${(c.score / sum) * 100}%`, background: COLORS[i % 4] }} />
            ))}
          </div>
          <div className="legend">
            {contributing.map((c, i) => (
              <span key={c.cat._id}>
                <b style={{ background: COLORS[i % 4] }} />
                {localized(c.cat.name, language)} {Math.round((c.score / sum) * 100)}%
              </span>
            ))}
          </div>
        </div>
      </div>
      {top.length > 0 && (
        <div className="podium-card reveal">
          <div className="podium-title">
            <div>
              <div className="eyebrow">Leading stores</div>
              <h3>Top stores this round</h3>
            </div>
            <span className="sub">
              {roundName} · {localized(total.name, language)}
            </span>
          </div>
          <Podium top={top} storeId={store._id} />
        </div>
      )}
      <div className="section">
        Competition position<span>{cats.length} categories</span>
      </div>
      <div className="tiles">
        {cats.map(({ cat, score: s, max: m }) => {
          const cp = pct(s, m);
          return (
            <div className="tile reveal" key={cat._id}>
              <div className="row1">
                <span className="icon">{cat.icon ?? '★'}</span>
                <span className="name">{localized(cat.name, language)}</span>
                {cp === null ? (
                  <span className="chip">No target</span>
                ) : s >= m ? (
                  <span className="chip ok">{s > m ? `+${s - m} over target` : 'Target reached'}</span>
                ) : (
                  <span className="chip warn">{m - s} to go</span>
                )}
              </div>
              <div className="val">
                {s}
                {m > 0 && <small> / {m}</small>}
              </div>
              {cp !== null && (
                <div className="bar">
                  <i style={{ width: `${Math.min(cp, 100)}%` }} />
                  {cp > 100 && <u style={{ left: `${(100 / cp) * 100}%` }} />}
                </div>
              )}
              <div className="foot">
                {cp === null ? (
                  <>
                    <span>Points earned</span>
                    <span>{s}</span>
                  </>
                ) : (
                  <>
                    <span>{cp}% of target</span>
                    <span>Target {m}</span>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="updated">Last update: {formatDate(round.lastUpdateTotal, language)}</div>
      </Fragment>
    </section>
  );
}
