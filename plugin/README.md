# Competition plugin

React plugin for KeepHub (bridge: `@retailintouch/keephub-plugin-bridge`) with Store contest, Leaderboard and Import scores.

## Run

```bash
npm install          # needs a GitHub Packages token for @retailintouch in ~/.npmrc
npm run dev:mock     # standalone, in-memory data, no KeepHub needed
npm run dev          # inside KeepHub, uses VITE_API_URL
npm run lint && npm run test:run && npm run build
```

Env vars: see `.env.example` (`VITE_API_URL`, `VITE_USE_MOCK`, `VITE_COMPETITION_CODE`).

## CSV import

Semicolon-separated, columns `store_number` plus `<category>_score_1..5`, `<category>_rank_position`, `<category>_rank_delta` (`total` is a category). The whole file is rejected if anything is invalid.

Samples: `samples/scores_demo_sprint1.csv` (valid), `samples/scores_demo_invalid.csv` (rejected).
