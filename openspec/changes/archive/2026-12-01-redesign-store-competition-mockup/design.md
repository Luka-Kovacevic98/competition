# Design

## Context

The real plugin screens are only known from screenshots the user shared: the dev.keephub.io pages
are an SPA shell that could not be read. The mockup is a single static HTML file, so it can be
opened without a build. See proposal.md for motivation.

## Goals / Non-Goals

**Goals:**
- Show a modern look for the three screens while keeping the values real or calculated.
- Let a reviewer switch store and round and see data load.

**Non-Goals:**
- No plugin code, API or data model changes.
- No invented fields. Sample data for extra stores and Sprint 2 is demo-only.

## Decisions

The decisions are listed in the order they were made in the conversation (the "brainstorming" history).

1. **Add the pop-up to the existing mockup.** The first request was a design example of the
   Review & publish pop-up. It was added as a modal on the Admin screen of the one existing mockup file.
2. **Mock only real values.** The first version contained guessed terms ("Challenges", "Secret View").
   Neither the user nor the repo could define them, so the design was rebuilt from the user's screenshots
   (Store contest, Import scores, Import subcategories, Leaderboard).
   *Alternative:* keep the guessed terms. Rejected: they were not real values.
3. **Improve the design, not copy it.** A first rebuild copied the current layout and was rejected.
   The redesign may add elements if they are calculated from received data (progress ring, stat cards,
   points mix bar, category tiles, step bar).
4. **Keep the original green hero and top-3 card.** The user liked the first version's "Your store ·
   You're on the move" hero and the "Leading stores" podium. A dark banner with a flat podium was rejected
   (did not match the design, not the card meant). The original was recovered from VS Code local history
   and its green style kept. The podium was then rebuilt as a lime panel with avatars, crown and stepped
   blocks because the first version was not noticed.
5. **Podium labels 1, 2, 3.** Source ranks 2, 8, 10 were unclear; the podium sorts by score and uses Place 1-3.
6. **Challenges 328 / 400.** A score above its maximum (428 / 400) should not be possible.
7. **Custom dropdowns.** Native selects looked outdated. A custom menu is built over a hidden `<select>`,
   so the select's value still drives the data.
8. **Per-store and per-round data.** A `DB` object holds data keyed by store and round; a render
   function writes the page and an animation pass runs on each change. *Alternative:* static values per
   tab. Rejected: the user wanted to see the page animate when selections change.
9. **Leaderboard redesign.** Hero + stat cards + richer rows in the same green language.
   A CSS class named `top` clashed with an existing `.top` rule (extra margin), so it was renamed `first`.
   The count-up animation stores its original text so repeated runs do not leave "0".
10. **Sort leaderboard by score.** Amsterdam (100) was listed below Groningen (76) because of the source
    ranks. Rows are sorted by score in the render and numbered by position.

## Risks / Trade-offs

- [Source data is inconsistent: Amsterdam is 401 on Store contest and 100 on Leaderboard; category scores
  do not sum to the total] → Left as in the screens; mentioned to the user.
- [Invented sample data could be taken as real] → Footer states the mockup nature; proposal lists the invented parts.
- [Review & publish and step bar do not exist today] → Marked as proposed in the footer.
- [Headless screenshots use virtual time, so animations look broken] → Verified in real time with
  puppeteer-core.
