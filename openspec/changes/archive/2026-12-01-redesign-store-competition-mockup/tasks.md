# Tasks

All tasks were completed before this change was written (retroactive record).

## 1. Review & publish pop-up

- [x] 1.1 Add a Review & publish modal to the mockup; verified by opening it with Go in a screenshot

## 2. Real values only

- [x] 2.1 Collect the real screens from user screenshots and rebuild the mockup from them; verified by comparing each value with a screenshot
- [x] 2.2 Omit unknown values (second "100", "bla bla"); verified they are absent from the page

## 3. Store contest redesign

- [x] 3.1 Add green hero, stat cards, progress ring, category tiles; verified in a screenshot
- [x] 3.2 Rebuild the Top stores podium with Place 1/2/3 labels; verified Sprint 1 order Assen, Amsterdam, Groningen
- [x] 3.3 Change Challenges to 328 / 400; verified in a screenshot

## 4. Dropdowns and data switching

- [x] 4.1 Replace native selects with custom dropdowns; verified menu, check mark and focus ring in a screenshot
- [x] 4.2 Add 3 stores and 2 rounds with data and animations; verified with puppeteer-core in real time and no JS errors

## 5. Leaderboard redesign

- [x] 5.1 Add hero, stats row and rich standings rows; verified wide and mobile screenshots
- [x] 5.2 Fix the `.top` class clash and the count-up showing 0; verified stats show 3 and row scores 317/100/76
- [x] 5.3 Sort rows by score and number them 1-3; verified Sprint 1 order and hero "#2"

## 6. Final check

- [x] 6.1 Run `openspec validate redesign-store-competition-mockup` and confirm it passes
