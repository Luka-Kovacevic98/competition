# store-contest-overview Specification

## Purpose

Defines the Store contest screen of the redesign mockup, which shows one store's standing in a competition round using only real or calculated values.

## Requirements

### Requirement: Only real or calculated values
The Store contest screen SHALL display only values shown by the current Store contest screen, or values calculated from them.

#### Scenario: Calculated value
- **WHEN** the screen shows the percentage of the total reached for Amsterdam - 1001 in Sprint 1
- **THEN** the percentage is calculated from the total score and its maximum, not entered separately

#### Scenario: Unknown value omitted
- **WHEN** the real screen has a number whose meaning is unknown (the second number "100" next to 401 / 500)
- **THEN** the mockup does not display it

### Requirement: Store and round selection
The screen SHALL provide a Store dropdown and a Round dropdown, and SHALL reload the page content with animations when either changes.

#### Scenario: Switch store and round
- **WHEN** the user selects Groningen - 1005 and Sprint 2
- **THEN** the hero, stats, podium and category tiles show the data for that store and round, and numbers count up

#### Scenario: Reduced motion
- **WHEN** the user's system prefers reduced motion
- **THEN** the animations are disabled and the data still switches

### Requirement: Competition position values stay within the maximum
The screen SHALL NOT show an achieved score above its maximum.

#### Scenario: Challenges score
- **WHEN** the Challenges row for Amsterdam - 1001 is shown
- **THEN** it shows 328 / 400, not 428 / 400

### Requirement: Top stores podium
The screen SHALL show a "Top stores" podium of the three highest-scoring stores for the selected round, labelled Place 1, Place 2 and Place 3 by score order.

#### Scenario: Sprint 1 podium
- **WHEN** Sprint 1 is selected
- **THEN** the podium shows Assen - 1006 (317) as Place 1, Amsterdam - 1001 (100) as Place 2 and Groningen - 1005 (76) as Place 3, and marks the current store as "Your store"

### Requirement: Current store call-out
The screen SHALL show a hero card telling the current store that the competition is on, using the same green style as the rest of the page.

#### Scenario: Hero shown
- **WHEN** the Store contest tab is open for Amsterdam - 1001
- **THEN** a green hero card with the store name and the text "Challenge accepted." is shown above the stats

### Requirement: Modern dropdown styling
The Store and Round dropdowns SHALL use a custom menu with a chevron, a check mark on the selected item and a visible focus ring instead of the browser default.

#### Scenario: Open a dropdown
- **WHEN** the user clicks the Store dropdown
- **THEN** a floating menu lists Amsterdam - 1001, Groningen - 1005 and Assen - 1006 with the selected one checked

### Requirement: Your store label stays visible
The podium SHALL show the "Your store" label without it overlapping the crown or any other element, and SHALL NOT move any podium avatar or text when the label is shown.

#### Scenario: Current store is Place 1
- **WHEN** Assen - 1006 is selected in Sprint 1 and is Place 1
- **THEN** the crown is above the avatar, the "Your store" label is fully visible on the avatar's bottom edge, and the crown and label do not overlap

#### Scenario: Current store is not on the podium side
- **WHEN** a store that is not Place 1 is selected
- **THEN** its podium shows the label on the avatar's bottom edge, and the avatars sit at the same positions as when no store is labelled
