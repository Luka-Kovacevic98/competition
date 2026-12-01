# Spec Delta

## Purpose

Defines the Import scores screen of the redesign mockup and the proposed Review & publish pop-up that lets an admin check an upload before publishing scores.

## ADDED Requirements

### Requirement: Import form fields
The Import scores screen SHALL offer Scores and Scores subcategories modes with Competition, Round and a csv upload, plus Category and Sequence for subcategories, and Cancel and Go actions.

#### Scenario: Subcategories mode
- **WHEN** the user switches to Scores subcategories
- **THEN** Category and Sequence fields appear in addition to Competition, Round and the file upload

### Requirement: Proposed step bar
The screen SHALL show a step bar marked as a proposal, since the current import has only Cancel and Go.

#### Scenario: Step bar shown
- **WHEN** the Import scores tab is open
- **THEN** the steps are shown and the page footer states that they are proposed

### Requirement: Review & publish pop-up
Go SHALL open a Review & publish pop-up summarising the import before it is published.

#### Scenario: Open pop-up
- **WHEN** the user clicks Go
- **THEN** the pop-up shows Competition, Round, file, Category and Sequence, summary tiles and a preview of rows

#### Scenario: Close pop-up
- **WHEN** the user cancels the pop-up
- **THEN** it closes and no scores change

### Requirement: Placeholder import data marked
Values that are not known from the real screens (file name, Sequence, preview rows) SHALL be treated as placeholders.

#### Scenario: Preview rows
- **WHEN** the pop-up preview is shown
- **THEN** its rows come from the leaderboard rows, not from a real csv
