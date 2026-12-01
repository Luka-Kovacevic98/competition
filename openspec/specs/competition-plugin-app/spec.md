# competition-plugin-app Specification

## Purpose

Defines the React plugin application that hosts the Store Competition screens inside KeepHub.

## Requirements

### Requirement: Plugin runs inside the KeepHub bridge
The plugin SHALL render inside `KeephubProvider` from `@retailintouch/keephub-plugin-bridge`, read the user, theme and `jwtPluginToken` only through the session module (`useSession()`), and use the token as a bearer token for backend calls.

#### Scenario: Themed from the host
- **WHEN** the host provides a `themeConfig` with primary colour `#1b7f3b`
- **THEN** buttons and headers in the plugin use `#1b7f3b` as the primary colour

#### Scenario: Backend call is authenticated
- **WHEN** the plugin requests `GET /api/v1/competitions`
- **THEN** the request has the header `Authorization: Bearer <jwtPluginToken>`

#### Scenario: Impersonated session
- **WHEN** the decoded `jwtPluginToken` has `userData.impersonated = true`
- **THEN** the plugin shows only the impersonation warning and does not load competition data

### Requirement: Three screens follow the mockup design
The plugin SHALL provide the screens Store contest, Leaderboard and Import scores, with the layout, colours and states of `docs/mockups/scoreboard-concepts.html`, and SHALL show only real or calculated values.

#### Scenario: Store contest values
- **WHEN** the user selects store "Amsterdam - 1001" and round "Sprint 1"
- **THEN** the score card shows the imported `total` score_1 and score_2 for that store and round, and "Last update" shows the round `lastUpdateTotal`

#### Scenario: Leaderboard ordering
- **WHEN** the leaderboard for "Sprint 1" lists Assen 317, Amsterdam 100 and Groningen 76
- **THEN** the standings show them as 1, 2, 3 in that order, sorted by score

#### Scenario: No data for a selection
- **WHEN** the selected store has no scores for the selected round
- **THEN** the screen shows an empty state message instead of zeros

### Requirement: Local development without the host
The plugin SHALL run without KeepHub when `VITE_USE_MOCK=true`, using a stand-in provider and the mock data source.

#### Scenario: Mock mode
- **WHEN** the dev server starts with `VITE_USE_MOCK=true`
- **THEN** all three screens load with mock data and no network calls to `VITE_API_URL` are made
