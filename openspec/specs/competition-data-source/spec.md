# competition-data-source Specification

## Purpose

Defines where the plugin gets competitions, rounds, stores, categories and scores, so the dropdowns show real data instead of mocks.

## Requirements

### Requirement: Data comes from the original API contract
The plugin SHALL read competitions, rounds, stores, categories and scores through the original backend `/api/v1` endpoints under `VITE_API_URL`, and SHALL import with `POST /api/v1/import/scores/round/<roundId>`.

#### Scenario: Round list request
- **WHEN** the user opens Store contest for competition id `c1`
- **THEN** the plugin requests `GET /api/v1/rounds/competition/c1` and `GET /api/v1/stores/authorized/<orgunits>/competition/<code>`

#### Scenario: Import request body
- **WHEN** the user publishes a valid file for round `r2`
- **THEN** the plugin sends `POST /api/v1/import/scores/round/r2` with a JSON array of row objects keyed by column name

### Requirement: Store dropdown
The Store dropdown SHALL list the stores returned for the user's org units and the current competition, sorted by name, labelled "<name> - <storeNumber>", and SHALL preselect the store whose `storeNumber` equals the user's first org unit, else the first store.

#### Scenario: Preselect own store
- **WHEN** the user's first org unit is 1005 and the stores are Amsterdam 1001, Groningen 1005
- **THEN** "Groningen - 1005" is preselected

### Requirement: Round dropdown
The Round dropdown SHALL list the competition's rounds sorted by `sequence` then `onlineDate`, labelled with the round name in the user's preferred language, falling back to the first available language, and SHALL preselect the current round. On Store contest only rounds with `active = true` are selectable; on Leaderboard inactive rounds are shown disabled.

#### Scenario: Inactive round on Leaderboard
- **WHEN** Sprint 3 has `active = false`
- **THEN** it is listed disabled on Leaderboard and not listed on Store contest

#### Scenario: Language fallback
- **WHEN** the user language is `fr` and a round name only has `nl` and `en`
- **THEN** the round is labelled with the `nl` name

### Requirement: Import dropdowns
The Import scores Competition dropdown SHALL list all competitions, and changing it SHALL reload the Round dropdown for that competition. Go SHALL stay disabled and a required-field error SHALL show for each of Competition and Round that is not selected.

#### Scenario: Competition change reloads rounds
- **WHEN** the user changes the competition from "Demo" to "Spring"
- **THEN** the Round dropdown lists the rounds of "Spring" and the previous round selection is cleared

### Requirement: Mock mode serves the same shapes
With `VITE_USE_MOCK=true` the data layer SHALL return mock data with the same field names as the backend (`_id`, `name` as language map, `active`, `sequence`, `onlineDate`, `lastUpdateTotal`, `storeNumber`, `region`, `code`) and SHALL store imported scores in memory so the screens show them after publishing.

#### Scenario: Imported scores appear
- **WHEN** the valid sample is published for "Sprint 1" in mock mode
- **THEN** Leaderboard for "Sprint 1" lists the stores from the file ordered by `total_rank_position`

### Requirement: Single source of numbers
Store contest and Leaderboard SHALL read from the same imported scores, so a store has one total per round on every screen.

#### Scenario: Same total everywhere
- **WHEN** Amsterdam has `total_score_1` = 100 in Sprint 1
- **THEN** Store contest and Leaderboard both show 100
