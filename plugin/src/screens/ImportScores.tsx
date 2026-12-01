import { useMemo, useRef, useState, type DragEvent } from 'react';
import Select from 'src/components/Select';
import { localized, num, storeLabel } from 'src/lib/dropdowns';
import { isTotalCode, readFileText, summarizeErrors, validateScoresCsv } from 'src/lib/csv';
import { useLoad } from 'src/lib/screens';
import { usePlugin } from 'src/PluginContext';

interface PickedFile {
  name: string;
  text: string;
}

export default function ImportScores() {
  const { dataSource, data, selection, language, refresh } = usePlugin();
  const [competitionId, setCompetitionId] = useState(data.competition._id);
  const [roundId, setRoundId] = useState(selection.roundId);
  const [mode, setMode] = useState<'scores' | 'sub'>('scores');
  const [categoryId, setCategoryId] = useState('');
  const [sequence, setSequence] = useState('');
  const [file, setFile] = useState<PickedFile | null>(null);
  const [over, setOver] = useState(false);
  const [modal, setModal] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [publishError, setPublishError] = useState('');
  const [notice, setNotice] = useState('');
  const input = useRef<HTMLInputElement>(null);

  const competitions = useLoad(() => dataSource.getCompetitions(), [dataSource]);
  const competition = competitions.value?.find((c) => c._id === competitionId);
  const context = useLoad(
    async () => {
      if (!competition) return { rounds: [], stores: [] };
      const [rounds, stores] = await Promise.all([
        dataSource.getRounds(competition._id),
        dataSource.getCompetitionStores(competition.code),
      ]);
      return { rounds, stores };
    },
    [dataSource, competition?._id],
  );
  const rounds = useMemo(() => context.value?.rounds ?? [], [context.value]);
  const stores = useMemo(() => context.value?.stores ?? [], [context.value]);
  const round = rounds.find((r) => r._id === roundId);

  const result = useMemo(
    () =>
      file
        ? validateScoresCsv(file.text, file.name, {
            storeNumbers: stores.map((s) => s.storeNumber),
            categoryCodes: data.categories.map((c) => c.code),
          })
        : null,
    [file, stores, data.categories],
  );
  const accepted = !!result?.ok;
  const formReady = !!competition && !!round;
  const canGo = formReady && accepted && mode === 'scores';

  async function pick(f: File | undefined) {
    if (!f) return;
    setNotice('');
    setFile({ name: f.name, text: await readFileText(f) });
  }
  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    void pick(e.dataTransfer?.files[0]);
  };

  const rows = result?.rows ?? [];
  const values = rows.map((r) => num(r.total_score_1));
  const storeName = (number: string) => {
    const s = stores.find((x) => x.storeNumber === number);
    return s ? storeLabel(s) : number;
  };

  async function publish() {
    if (!round || !result?.ok) return;
    setPublishing(true);
    setPublishError('');
    try {
      const res = await dataSource.importScores(round._id, result.rows);
      setModal(false);
      setFile(null);
      setNotice(res.message);
      refresh();
    } catch (e) {
      setPublishError(e instanceof Error ? e.message : String(e));
    } finally {
      setPublishing(false);
    }
  }

  const step = (n: number, label: string, done: boolean, current: boolean) => (
    <div className={`step${done ? ' done' : ''}${current ? ' cur' : ''}`} data-testid={`step-${n}`}>
      <b>{done ? '✓' : <span>{n}</span>}</b>
      {label}
    </div>
  );

  return (
    <section className="screen" id="import">
      <div className="lbh import-hero">
        <div className="emb">⬆</div>
        <div>
          <div className="hero-label">Admin</div>
          <h3>{mode === 'sub' ? 'Import scores subcategories' : 'Import scores'}</h3>
          <p>{competition ? localized(competition.name, language) : ''}</p>
        </div>
        <div className="mine">
          <small>Round</small>
          <div className="nm">{round ? localized(round.name, language) : '—'}</div>
          <div className="gap">Upload a csv file with the scores</div>
        </div>
      </div>

      <div className="steps">
        {step(1, 'Competition & round', formReady, !formReady)}
        {step(2, 'Upload csv file', accepted, formReady && !accepted)}
        {step(3, 'Review & publish', modal, accepted && !modal)}
      </div>

      <div className="mode">
        <button className={mode === 'scores' ? 'active' : undefined} onClick={() => setMode('scores')}>
          Scores
        </button>
        <button className={mode === 'sub' ? 'active' : undefined} onClick={() => setMode('sub')}>
          Scores subcategories
        </button>
      </div>

      <div className="import-grid">
        <div className="form">
          <Select
            label="Competition *"
            value={competitionId}
            options={(competitions.value ?? []).map((c) => ({ value: c._id, label: localized(c.name, language) }))}
            onChange={(id) => {
              setCompetitionId(id);
              setRoundId('');
            }}
            error={competitionId ? undefined : 'Competition is required'}
          />
          <Select
            label="Round *"
            value={roundId}
            options={rounds.map((r) => ({ value: r._id, label: localized(r.name, language) }))}
            onChange={setRoundId}
            error={roundId ? undefined : 'Round is required'}
          />
          {mode === 'sub' && (
            <>
              <div className="sub-in">
                <Select
                  label="Category *"
                  value={categoryId}
                  options={data.categories
                    .filter((c) => !isTotalCode(c.code))
                    .map((c) => ({ value: c._id, label: localized(c.name, language) }))}
                  onChange={setCategoryId}
                />
              </div>
              <div className="field sub-in">
                <label htmlFor="f-sequence">Sequence *</label>
                <input id="f-sequence" placeholder="Required" value={sequence} onChange={(e) => setSequence(e.target.value)} />
              </div>
            </>
          )}
        </div>

        <div
          className={`drop${over ? ' over' : ''}${accepted ? ' has-file' : ''}${result && !accepted ? ' has-error' : ''}`}
          id="drop"
          onDragEnter={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragOver={(e) => e.preventDefault()}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
        >
          <input
            ref={input}
            type="file"
            id="file-in"
            data-testid="file-in"
            accept=".csv,text/csv"
            hidden
            onChange={(e) => {
              void pick(e.target.files?.[0]);
              e.target.value = '';
            }}
          />
          <span className="ico">{result && !accepted ? '!' : '⬆'}</span>
          {over ? (
            <div style={{ color: 'var(--deep)', fontWeight: 800 }}>Drop to upload</div>
          ) : !file ? (
            <div className="dz-empty">
              <button className="btn" onClick={() => input.current?.click()}>
                Upload csv file
              </button>
              <em>No file selected</em>
            </div>
          ) : (
            <div className="dz-file">
              <span className="fname">{file.name}</span>
              {result && !accepted && (
                <ul className="dz-errors" role="alert">
                  <li className="title">This file was not imported</li>
                  {summarizeErrors(result.errors).map((e) => (
                    <li key={e}>{e}</li>
                  ))}
                </ul>
              )}
              {accepted && <em>{rows.length} stores ready to import</em>}
              <div className="dz-actions">
                <button className="btn ghost sm" onClick={() => input.current?.click()}>
                  Replace
                </button>
                <button className="btn ghost sm" onClick={() => setFile(null)}>
                  Remove
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {mode === 'sub' && <div className="notice">Scores subcategories cannot be imported in this plugin yet.</div>}
      {notice && <div className="notice" role="status">{notice}</div>}

      <div className="actions">
        <button className="btn ghost" onClick={() => setFile(null)}>
          Cancel
        </button>
        <button className="btn" disabled={!canGo} onClick={() => setModal(true)}>
          Go
        </button>
      </div>

      {modal && round && competition && (
        <div className="backdrop" onClick={(e) => e.target === e.currentTarget && setModal(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="publish-title">
            <div className="eyebrow">Final check</div>
            <h3 id="publish-title">Review &amp; publish</h3>
            <p>Check what you are about to import before it goes live.</p>
            <ul className="kv">
              <li><span>Competition</span>{localized(competition.name, language)}</li>
              <li><span>Round</span>{localized(round.name, language)}</li>
              <li><span>File</span>{file?.name}</li>
            </ul>
            <div className="msum">
              {[
                ['Stores', rows.length],
                ['Total points', values.reduce((a, b) => a + b, 0)],
                ['Highest', Math.max(...values)],
                ['Lowest', Math.min(...values)],
              ].map(([label, value]) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <small>{label}</small>
                </div>
              ))}
            </div>
            <h4>Preview of imported scores</h4>
            <div className="scroll">
              <ul className="kv">
                {[...rows]
                  .sort((a, b) => num(b.total_score_1) - num(a.total_score_1))
                  .map((r) => (
                    <li key={r.store_number}>
                      {storeName(r.store_number)} <span className="num">{r.total_score_1}</span>
                    </li>
                  ))}
              </ul>
            </div>
            {publishError && <p className="publish-error" role="alert">{publishError}</p>}
            <div className="modal-actions">
              <button className="btn ghost" onClick={() => setModal(false)}>
                Cancel
              </button>
              <button className="btn" disabled={publishing} onClick={publish}>
                Publish
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
