# competition-leaderboard Specification

## Purpose

Defines the Leaderboard screen of the redesign mockup, which ranks the stores of a competition round by score using only real or calculated values.

## Requirements

### Requirement: Standings ordered by score
The Leaderboard SHALL order stores by score, highest first, and SHALL number them 1, 2, 3 by position instead of showing the source rank values (2, 8, 10).

#### Scenario: Sprint 1 order
- **WHEN** Sprint 1 is selected
- **THEN** the rows are Assen - 1006 (317) as 1, Amsterdam - 1001 (100) as 2 and Groningen - 1005 (76) as 3

#### Scenario: Sprint 2 order
- **WHEN** Sprint 2 is selected
- **THEN** the rows are Assen - 1006 (471) as 1, Amsterdam - 1001 (443) as 2 and Groningen - 1005 (305) as 3

### Requirement: Current store position hero
The Leaderboard SHALL show a hero titled "Total current sprint" with the current store's position and its points behind the highest score.

#### Scenario: Store behind the leader
- **WHEN** Sprint 1 is shown for Amsterdam - 1001
- **THEN** the hero shows "#2" and "217 pts behind the highest score"

#### Scenario: Store is the leader
- **WHEN** the current store has the highest score in the round
- **THEN** the hero shows "Highest score this round" instead of a gap

### Requirement: Calculated summary stats
The Leaderboard SHALL show the number of stores listed, the highest score with its store, and the average score, all calculated from the listed rows.

#### Scenario: Sprint 1 stats
- **WHEN** Sprint 1 is selected
- **THEN** the stats show 3 stores, 317 (Assen - 1006) and 164 average

### Requirement: Standing row details
Each row SHALL show an initials avatar, store name and code, a bar scaled to the highest score, the percentage of the highest score, the points behind the highest score, the change value and the score.

#### Scenario: Leader row
- **WHEN** the row's score equals the highest score
- **THEN** it has a "Highest score" tag, shows 100% and "Leading this round", and has no "behind" value

#### Scenario: Current store row
- **WHEN** the row is the current store
- **THEN** it is highlighted and carries a "Your store" tag

### Requirement: Round selection
The Leaderboard SHALL provide a Round dropdown that reloads the hero, stats and rows with animations.

#### Scenario: Change round
- **WHEN** the user selects Sprint 2
- **THEN** all values update to the Sprint 2 data and the stores count shows 3 after the count-up
