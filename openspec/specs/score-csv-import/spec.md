# score-csv-import Specification

## Purpose

Defines how a scores CSV file is read and validated before it is imported, so that invalid files never reach the leaderboard.

## Requirements

### Requirement: CSV format follows the original plugin
The importer SHALL read a text file with `;` as delimiter, tolerate a UTF-8 BOM, `\r\n` line endings, surrounding double quotes and blank lines, and SHALL take the first line as column names. Columns SHALL be `store_number` and, per category code, `<code>_score_1` to `<code>_score_5`, `<code>_rank_position` and `<code>_rank_delta`. The category `total` SHALL exist and its columns `total_score_1`, `total_score_2`, `total_score_3`, `total_rank_position` and `total_rank_delta` SHALL be present.

#### Scenario: Valid file
- **WHEN** the user uploads `scores_demo_sprint1.csv` whose header is `store_number;total_score_1;total_score_2;total_score_3;total_rank_position;total_rank_delta;challenges_score_1;challenges_score_2;challenges_score_3;challenges_rank_position;challenges_rank_delta` and whose rows use store numbers 1001, 1005 and 1006
- **THEN** the file is accepted and 3 rows are shown in the Review & publish preview

#### Scenario: Windows line endings and BOM
- **WHEN** a valid file starts with a BOM and uses `\r\n`
- **THEN** it is accepted and the first column is read as `store_number`

### Requirement: Wrong file type is rejected
The importer SHALL reject a file whose extension is not `.csv`, or whose content is not text, before reading any rows, with the message "Only .csv files can be imported".

#### Scenario: Wrong extension
- **WHEN** the user selects `scores.xlsx`
- **THEN** the upload is rejected with "Only .csv files can be imported" and the Go button stays disabled

#### Scenario: Renamed binary
- **WHEN** the user selects `scores.csv` that contains NUL bytes
- **THEN** the upload is rejected with "Only .csv files can be imported"

### Requirement: Structurally invalid CSV is rejected
The importer SHALL reject an empty file, a file with a header but no data rows, a file with a missing required column, duplicate column names, and any row whose number of cells differs from the header. Each error SHALL name the line number.

#### Scenario: Comma-separated file
- **WHEN** the file header is `store_number,total_score_1` (comma)
- **THEN** the upload is rejected with "Columns must be separated by ';'"

#### Scenario: Missing required column
- **WHEN** the header has no `total_rank_delta`
- **THEN** the upload is rejected with "Missing required column: total_rank_delta"

#### Scenario: Row with wrong cell count
- **WHEN** line 3 has 5 cells and the header has 11
- **THEN** the upload is rejected with "Line 3: expected 11 values, found 5"

### Requirement: Invalid data is rejected
The importer SHALL reject the whole file, without importing any row, when a store number is unknown or duplicated, a column uses an unknown category code or field, a score is not a number, or a rank is not a whole number (`rank_position` positive, `rank_delta` any integer). This is stricter than the original backend, which skips unknown stores and fails on unknown categories.

#### Scenario: Unknown store
- **WHEN** line 4 has `store_number` 9999 and the competition stores are 1001, 1005, 1006
- **THEN** the upload is rejected with "Line 4: unknown store number 9999"

#### Scenario: Duplicate store
- **WHEN** store number 1005 appears on lines 3 and 5
- **THEN** the upload is rejected with "Line 5: duplicate store number 1005 (first seen on line 3)"

#### Scenario: Unknown category
- **WHEN** the header contains `bonus_score_1` and no category has code `bonus`
- **THEN** the upload is rejected with "Unknown category code: bonus"

#### Scenario: Non-numeric score
- **WHEN** line 2 has `total_score_1` = "abc"
- **THEN** the upload is rejected with "Line 2: total_score_1 must be a number, found 'abc'"

#### Scenario: Invalid rank
- **WHEN** line 2 has `total_rank_position` = 0
- **THEN** the upload is rejected with "Line 2: total_rank_position must be a positive whole number, found '0'"

#### Scenario: Many errors
- **WHEN** a file has 25 invalid rows
- **THEN** the first 10 errors are listed followed by "and 15 more"

### Requirement: Rejection is visible and safe
On rejection the importer SHALL show the errors in the drop zone area, SHALL NOT mark the upload step as done, SHALL NOT enable Go, and SHALL leave existing scores unchanged. The user SHALL be able to choose another file with Replace.

#### Scenario: Recover after rejection
- **WHEN** an invalid file was rejected and the user selects a valid file
- **THEN** the errors disappear, step 2 is marked done and Go is enabled

### Requirement: Publishing replaces the round's scores
When the user confirms Review & publish, the importer SHALL replace all scores of the selected round with the file's rows and SHALL set the round `lastUpdateTotal` to the current time, as the original backend does.

#### Scenario: Re-import
- **WHEN** Sprint 1 has 3 stored rows and the user publishes a valid file with 2 rows
- **THEN** Sprint 1 has exactly 2 score rows afterwards

### Requirement: Sample files
The repository SHALL contain a valid sample `plugin/samples/scores_demo_sprint1.csv` and an invalid sample `plugin/samples/scores_demo_invalid.csv` that match the mock competition, rounds, stores and categories.

#### Scenario: Valid sample is accepted
- **WHEN** `scores_demo_sprint1.csv` is imported in mock mode for competition "Demo" and round "Sprint 1"
- **THEN** it is accepted

#### Scenario: Invalid sample is rejected
- **WHEN** `scores_demo_invalid.csv` is imported
- **THEN** it is rejected with at least one line-numbered error
