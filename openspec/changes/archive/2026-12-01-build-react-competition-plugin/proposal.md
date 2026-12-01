## Why

The Store Competition design only exists as a static HTML mockup (`docs/mockups/scoreboard-concepts.html`) with hard-coded data. The trigger is the request to turn it into a real KeepHub plugin: score CSV files must be imported with the same rules as the original plugin (RetailInTouch/InTouchPlugin-Competition), invalid files must be rejected, and the store and round dropdowns must be filled from real data instead of mocks. The plugin must be integrated through the KeepHub bridge, the same way as RetailInTouch/keephubplugin-exact-payslip.

## What Changes

- Add a new React + TypeScript + Vite + MUI plugin application under `plugin/`, wrapped in `KeephubProvider` from `@retailintouch/keephub-plugin-bridge`, and themed from the bridge `themeConfig`.
- Port the three mockup screens (Store contest, Leaderboard, Import scores) with the same design and only real or calculated values.
- Add CSV score import following the original rules: `;` delimiter, BOM tolerated, `store_number` plus `<category-code>_<field>` columns, `total` as a category.
- Reject uploads with a wrong file type, and files of the right type whose content is invalid. Rejection is stricter than the original backend, which silently skips unknown stores and crashes on unknown categories.
- Fill the Store, Round, Competition and Category dropdowns from the original `/api/v1` contract through a data layer, with a mock mode that serves the same shapes for local runs.
- Ship a valid sample CSV and an invalid sample CSV.
- Record the decision to build a separate React plugin in an ADR (`docs/decisions/0001-react-plugin-with-keephub-bridge.md`).

The HTML mockup stays in the repository as the design reference and is not changed.

## Capabilities

### New Capabilities
- `competition-plugin-app`: the React plugin shell, bridge integration, theming and the three screens.
- `score-csv-import`: CSV parsing, validation and rejection rules, and the sample files.
- `competition-data-source`: where the dropdowns and screens get their data (real API contract, mock mode).

### Modified Capabilities
None. The existing mockup specs (`store-contest-overview`, `competition-leaderboard`, `score-import-review`) describe the HTML mockup, which is untouched.

## Impact

- New folder `plugin/` (frontend app, tests, sample CSV files).
- New dependency on the private package `@retailintouch/keephub-plugin-bridge@2.0.1` from GitHub Packages (needs `.npmrc` with `@retailintouch:registry=https://npm.pkg.github.com`; verified reachable from this machine).
- The competition backend (Express + MongoDB) is not part of this change. The plugin talks to it through `VITE_API_URL` and the bridge `jwtPluginToken`.
- New ADR in `docs/decisions/`.
