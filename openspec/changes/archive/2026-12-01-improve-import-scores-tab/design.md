# Design

## Context

The Import tab is plain HTML/CSS in `docs/mockups/scoreboard-concepts.html`. The pop-up is a `.modal`
with `overflow:auto` and `max-height:100%` inside the screen, so when the screen is short the whole
pop-up gets a default browser scroll bar. See proposal.md.

## Goals / Non-Goals

**Goals:**
- Match the look of the Store contest and Leaderboard tabs.
- Remove the harsh scroll bar from the pop-up.

**Non-Goals:**
- No new fields, no real csv parsing, no validation or disabled Go (not requested).

## Decisions

1. **Reuse the hero style** (`.lbh`) for the Import header rather than a new look, for consistency.
2. **Pop-up as a flex column**: header, summary and actions are fixed; only the preview list gets
   `overflow:auto` with a max height, thin `scrollbar-width` plus a `::-webkit-scrollbar` fallback,
   transparent track and a rounded thumb. *Alternative:* hide the scroll bar. Rejected: users would
   not see that more rows exist.
3. **Drop zone state in a class** (`empty`, `over`, `has-file`) switched by the script; drag events are
   used only for styling, the file is still the placeholder scores.csv.
4. **Step state derived from one function** that reads whether a file is chosen, so upload, Remove and
   Go keep the steps consistent.
5. **Reveal animation** for sub fields reuses the existing `rise` keyframes, so reduced motion is already handled.

## Risks / Trade-offs

- [Drag-and-drop does not read the dropped file] → It only styles the zone; the mockup still uses the placeholder name.
- [Webkit scroll bar styling is not supported everywhere] → Fall back to `scrollbar-width:thin` and `scrollbar-color`.
- [Assumption] Replace and Remove are proposed controls that do not exist in the real import.
