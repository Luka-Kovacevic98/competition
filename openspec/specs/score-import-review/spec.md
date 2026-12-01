# score-import-review Specification

## Purpose

Defines the Import scores screen of the redesign mockup and the proposed Review & publish pop-up that lets an admin check an upload before publishing scores.

## Requirements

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

### Requirement: Import hero header
The Import scores screen SHALL show a green hero header in the same style as the Leaderboard hero, with the screen title and the selected mode.

#### Scenario: Scores mode
- **WHEN** the Import scores tab is open in Scores mode
- **THEN** the hero shows the title "Import scores"

#### Scenario: Subcategories mode
- **WHEN** the user switches to Scores subcategories
- **THEN** the hero title changes to "Import scores subcategories"

### Requirement: Step states
The step bar SHALL show each step as done, current or upcoming, joined by a connecting line.

#### Scenario: Initial state
- **WHEN** the tab is opened and no file is chosen
- **THEN** step 1 is done, step 2 is current and step 3 is upcoming

#### Scenario: File chosen
- **WHEN** the user uploads a file
- **THEN** step 2 is done and step 3 becomes current

### Requirement: Upload drop zone states
The upload area SHALL show an empty state, a drag-over state and a file-selected state.

#### Scenario: Empty
- **WHEN** no file is chosen
- **THEN** the area shows "No file selected" and the Upload csv file button

#### Scenario: Drag over
- **WHEN** the user drags a file over the area
- **THEN** the area highlights with a green border and the text "Drop to upload"

#### Scenario: File selected
- **WHEN** a file is chosen
- **THEN** the area shows the file name scores.csv with Replace and Remove actions

#### Scenario: Remove file
- **WHEN** the user clicks Remove
- **THEN** the area returns to the empty state and step 2 is current again

### Requirement: Subcategory fields reveal
The Category and Sequence fields SHALL appear with a short animation when Scores subcategories is selected, and SHALL appear without animation when the user prefers reduced motion.

#### Scenario: Switch mode
- **WHEN** the user selects Scores subcategories
- **THEN** Category and Sequence slide in below Round

### Requirement: Pop-up scrolling
The Review & publish pop-up SHALL keep its title and its Cancel and Publish actions visible, and only its preview list SHALL scroll, with a thin scroll bar styled to the pop-up.

#### Scenario: Content fits
- **WHEN** the content fits in the pop-up
- **THEN** no scroll bar is shown

#### Scenario: Content too tall
- **WHEN** the preview has more rows than fit
- **THEN** only the preview list scrolls, the scroll bar is thin with rounded ends and no visible track, and the actions stay visible

### Requirement: Mobile layout
The Import scores screen and the pop-up SHALL fit a 430 px wide viewport without horizontal scrolling.

#### Scenario: Mobile
- **WHEN** the Mobile toggle is selected
- **THEN** the hero, steps, form, drop zone and pop-up stack in one column

### Requirement: Dropdown menu above following fields
An open dropdown menu SHALL be drawn above the fields that follow it.

#### Scenario: Category menu in subcategories mode
- **WHEN** Scores subcategories is selected and the Category dropdown is opened
- **THEN** all its options are visible and clickable, and the Sequence field is not drawn over them

### Requirement: Replace and upload choose a file
Upload csv file and Replace SHALL open the file picker for csv files, and the chosen file's own name SHALL be shown as the selected file.

#### Scenario: Replace file
- **WHEN** a file is selected and the user clicks Replace and chooses another csv file
- **THEN** the drop zone shows the new file name and the Review & publish summary lists that name

#### Scenario: Picker cancelled
- **WHEN** the user closes the file picker without choosing a file
- **THEN** the current state of the drop zone stays unchanged
