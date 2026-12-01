# Proposal

> Retroactive change: the work was done interactively before this change was written. It records
> the decisions and steps so there is a history. All tasks are marked done.

## Why

The KeepHub "Store Competition" plugin screens (Store contest, Leaderboard, Import scores) look
plain. Stakeholders asked for a modern design example, including a proposed "Review & publish"
pop-up for the import flow, to judge a redesign before any plugin code is touched. The mockup may
only show values the real screens already show, or values calculated from them.

## What Changes

- Add a single-file, self-contained HTML mockup at `docs/mockups/scoreboard-concepts.html`
  with three tabs (Store contest, Leaderboard, Import scores) and a Wide / Mobile toggle.
- Store contest: green hero card, stat cards, "Top stores" podium labelled places 1-3, category tiles,
  custom Store and Round dropdowns that load different data with animations.
- Leaderboard: hero with the current store's position and gap to the highest score, stat cards
  (stores listed, highest score, average score), standings rows with avatar, tags, progress bar and gap.
  Rows are sorted by score and numbered 1, 2, 3.
- Import scores: step bar, upload drop zone, and a proposed "Review & publish" pop-up opened by Go.
- Sample data for 3 stores (Amsterdam - 1001, Groningen - 1005, Assen - 1006) and 2 rounds (Sprint 1, Sprint 2).

## Capabilities

### New Capabilities
- `store-contest-overview`: the Store contest screen of the redesign mockup, with store/round selection.
- `competition-leaderboard`: the Leaderboard screen of the redesign mockup.
- `score-import-review`: the Import scores screen and the proposed Review & publish pop-up.

### Modified Capabilities
<!-- None: no OpenSpec specs existed before this change. -->

## Impact

- New file `docs/mockups/scoreboard-concepts.html`. No plugin code, APIs or dependencies change.
- The "Review & publish" pop-up and step bar do not exist in the real import (it has only Cancel / Go);
  they are proposals.
- Sample data for Groningen, Assen and Sprint 2, and the Sprint 2 date, are invented for the demo.
