# Proposal

## Why

After reviewing the Import scores tab of the redesign mockup, the user found it bland compared with the
Store contest and Leaderboard tabs, and said the scroll bar in the Review & publish pop-up has harsh
edges and looks "slapped on" the window.

## What Changes

- Give the Import scores tab the same visual language as the other tabs: a green hero header with the
  title, and a form card instead of bare fields.
- Redesign the step bar with a connecting line and clear done / current / upcoming states.
- Give the upload drop zone three states: empty, file dragged over, and file selected (file name with
  Replace and Remove actions).
- Animate the Category and Sequence fields when switching to Scores subcategories.
- Pop-up: keep the title and the Cancel / Publish actions fixed and let only the preview list scroll,
  with a thin themed scroll bar that blends into the pop-up. No scroll bar when the content fits.
- Check the tab in the Mobile layout.

No new data fields are added. Only the known fields (Competition, Round, csv file, Category, Sequence)
and values calculated from the sample data are shown.

## Capabilities

### New Capabilities
<!-- None -->

### Modified Capabilities
- `score-import-review`: adds requirements for the hero header, step states, drop zone states,
  mode switch animation and pop-up scrolling. Existing requirements are unchanged.

## Impact

- Only `docs/mockups/scoreboard-concepts.html` (Import scores CSS, markup and script).
- No plugin code, API or data changes.
