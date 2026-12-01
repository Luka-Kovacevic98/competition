## 1. Scaffold

- [x] 1.1 Create `plugin/` with Vite + React 19 + TypeScript + MUI (plain CSS instead of tss-react) + vitest, `.npmrc` for `@retailintouch` registry, `src` alias, env example (`VITE_API_URL`, `VITE_USE_MOCK`)
- [x] 1.2 Install `@retailintouch/keephub-plugin-bridge@2.0.1` and wrap the app in `KeephubProvider`; add `DevKeephubProvider` for mock mode
- [x] 1.3 Add `docs/decisions/0001-react-plugin-with-keephub-bridge.md` (ADR)

## 2. Data layer

- [x] 2.1 Define types (Competition, Round, Store, Category, Score) in the backend field names
- [x] 2.2 Implement `DataSource` interface, `HttpDataSource` (bearer token) and `MockDataSource` (in-memory, 3 stores, 2 rounds, Demo competition, categories `challenges`, `secretagf`, `secretbakkerij`, `secretnix18`, consistent numbers: Amsterdam 100 in Sprint 1)
- [x] 2.3 Dropdown helpers: store label and preselect, round label with language fallback, active filtering, sort by sequence

## 3. CSV validation

- [x] 3.1 Implement `validateScoresCsv` (file type, BOM, `;`, quotes, blank lines, required columns, duplicates, cell count, stores, categories, numbers, ranks, error cap of 10)
- [x] 3.2 Unit tests for every scenario in `score-csv-import`
- [x] 3.3 Create `plugin/samples/scores_demo_sprint1.csv` (valid) and `plugin/samples/scores_demo_invalid.csv` (invalid), with a test proving the first is accepted and the second rejected

## 4. Screens

- [x] 4.1 Theme + shared styles ported from the mockup; app shell with the three tabs
- [x] 4.2 Store contest screen (selectors, score card, podium, top stores, category cards, empty state)
- [x] 4.3 Leaderboard screen (round selector, standings sorted and numbered)
- [x] 4.4 Import scores screen (hero, steps, dropdowns from the data source, drop zone with Replace/Remove, rejection errors, Go disabled rules, Review & publish dialog, publish replaces round scores)

## 5. Verify

- [x] 5.1 Component tests: wrong file type, invalid data, valid file publish updates Leaderboard in mock mode
- [x] 5.2 Run `npm run lint`, `npm run test:run`, `npm run build` in `plugin/` and `openspec validate build-react-competition-plugin --strict`
- [x] 5.3 Real-browser check (puppeteer-core) in mock mode: valid sample accepted, `.txt` rejected, invalid sample rejected, dropdown change reloads data; no console errors
