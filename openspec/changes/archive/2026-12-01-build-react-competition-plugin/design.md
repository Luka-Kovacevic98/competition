## Context

The mockup is a single HTML file with hard-coded data. The original plugin (InTouchPlugin-Competition) is React 16-era JavaScript with Material-UI v4, a Mongoose backend and a CSV import that is lax (no validation in the browser, unknown stores skipped, unknown categories crash). The newer plugin template (keephubplugin-exact-payslip) uses React 19, TypeScript, Vite, MUI 9, `tss-react`, i18next and `@retailintouch/keephub-plugin-bridge@2.0.1`.

Facts taken from the original code that drive this design:
- A category code is separated from the field name by splitting on the first `_`, so codes cannot contain `_` (`secret_view_score_1` would be read as category `secret`).
- Store contest score is `score_1` / `score_2` (+ `score_3` when the round or global config enables it) of the `total` category; "Last update" is round `lastUpdateTotal`.
- Leaderboard rows are sorted by the imported `rankPosition` in the original. We sort by that too; the mockup's "number rows 1..n" is the display index.

## Goals / Non-Goals

**Goals:** a runnable React plugin that matches the mockup, strict CSV validation, dropdowns from the original API contract, mock mode for local runs, sample CSVs.

**Non-Goals:** the backend, subcategories import (kept as in mockup, UI only), translations beyond English, deployment pipeline.

## Decisions

1. **New app in `plugin/`, following the payslip template** (Vite, React 19, TypeScript, MUI, tss-react, vitest). Alternative: port into the old Create-React-App plugin; rejected because it is MUI v4 / JS and not on the bridge 2.x.
2. **Bridge for host integration**: `KeephubProvider` at the root, `useKeephub()` for user and `themeConfig`, `jwtPluginToken` as bearer. Alternative: own login; rejected, the host already authenticates.
3. **API contract kept as in the original backend** under `VITE_API_URL`, behind a `DataSource` interface with two implementations: `HttpDataSource` and `MockDataSource` (`VITE_USE_MOCK=true`). Screens only know the interface, so mock to real is an env switch. The backend is out of scope.
4. **Mock mode needs a stand-in for the host**: the bridge only works inside KeepHub, so a `DevKeephubProvider` supplies the same context shape (user with `preferredLanguage`, `orgunits`, a `themeConfig`, a fake JWT) when mock mode is on.
5. **Validation lives in a pure function** `validateScoresCsv(text, fileName, ctx)` returning `{ok, rows, errors}`, where `ctx` has stores and category codes. Pure and unit-tested; the UI only renders its result.
6. **Stricter than the original, whole-file rejection.** Nothing is imported unless the whole file is valid. Reason: the original deletes the round's scores before inserting, so a half-valid file would destroy good data.
7. **Header matching by pattern** `^([a-z0-9]+)_(score_[1-5]|rank_position|rank_delta)$` with the category looked up in the loaded categories. Codes with `_` are rejected as unknown, matching the original limit.
8. **Error display**: at most 10 errors, then "and N more", each with a line number (header = line 1).
9. **Numbers**: `score_n` must parse as a number (dot or comma decimal accepted, value kept as string like the original model); `rank_position` positive integer; `rank_delta` integer (negative allowed).
10. **One source of numbers**: the earlier mockup showed Amsterdam Sprint 1 as 401 on Store contest and 100 on Leaderboard. Both screens read the same imported scores, so mock data uses 100 everywhere.
11. **Design port**: CSS from the mockup is translated to MUI theme + `tss-react` styles, using the host primary colour instead of the fixed green.

## Risks / Trade-offs

- **Backend unreachable or contract differs** → mock mode keeps the app usable; `HttpDataSource` is isolated and covered by a fetch-mocked test.
- **Private package** → needs GitHub Packages token in `~/.npmrc` (reachable now); CI needs the same.
- **Bridge cannot run outside KeepHub** → `DevKeephubProvider` in mock mode; real bridge behaviour can only be verified inside KeepHub.
- **Strict validation rejects files the original backend accepted** → intended; documented in the spec.
- **Category list needed for validation** → loaded from `/api/v1/categories`; if it fails the import is blocked with a clear error rather than skipping validation.

## Migration Plan

Additive. The HTML mockup stays as the design reference. Rollback: remove `plugin/`.

## Open Questions

- Real backend URL and whether `/api/v1/categories` is exposed to the plugin token (assumed yes; the original `Leaderboard.js` calls `/api/v1/categories/<id>`).
- Whether `score_3` is shown on Store contest (original: round or global config; mock mode enables score_1 and score_2 only).
