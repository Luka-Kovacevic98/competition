# Tasks

## 1. Header, steps and form

- [x] 1.1 Add the green hero header with the mode-dependent title and a form card; verify with a screenshot that it matches the Leaderboard hero style
- [x] 1.2 Redesign the step bar with done / current / upcoming states and a connecting line; verify the states before and after choosing a file

## 2. Upload drop zone

- [x] 2.1 Add empty, drag-over and file-selected states with Replace and Remove; verify each state by script (class changes) and screenshot, and that Remove resets the steps
- [x] 2.2 Animate Category and Sequence on mode switch; verify they appear in a real-time browser run and stay still with reduced motion

## 3. Pop-up scrolling

- [x] 3.1 Restructure the pop-up so only the preview list scrolls, with a thin themed scroll bar; verify with a screenshot in a short window (list scrolls, actions visible) and a tall one (no scroll bar)

## 4. Mobile and final check

- [x] 4.1 Check the tab and pop-up at 430 px width; verify no horizontal scroll via script and screenshot
- [x] 4.2 Run `openspec validate improve-import-scores-tab --strict` and confirm no JS errors in a puppeteer-core real-time run

## 5. Follow-up fixes

- [x] 5.1 Draw the open dropdown menu above the following fields; verify in a real-time browser run that the Category options are the topmost element at their position in Scores subcategories mode
- [x] 5.2 Make Upload and Replace open the csv file picker and show the chosen file name; verify by choosing two different files with puppeteer-core and checking the drop zone and the pop-up summary
- [x] 5.3 Run `openspec validate improve-import-scores-tab --strict`
