
## Round 2: after the buddy check (work/5/QA.md, FAIL: 3 blockers, 9 should-fix, 16 notes)

Everything above this line is the first round as it was reported. What changed since is here. Files touched: `schemaPage.js`, `SchemaTab.jsx`, `tools/qa-schema-sweep.mjs`. Nothing else.

### The sweep is part of the fix

`tools/qa-schema-sweep.mjs` now:
- runs fixed cases every time: the address with no hash for a new reader and for a reader with a chart, `#/nowhere`, `#/chart-reveal`, `#/APP-TODAY` (no `__goto`), then the month reading and Life Chapters at a frame of 390 x 667 on a pinned date (2026-12-04, the chart 1995-05-13 16:00, Advisor)
- walks two frame heights: everything at 844 as before, and the readers that pack blocks by the height of the screen again at 667 (Life Chapters short and in full, four domains with their tabs, Stars, the Blueprint, the six Almanac readers with their workings, the two compatibility readers), on four charts
- tells each reader card by its own eyes (the classes and headings on the card, never `signal.test`, the rules of `work/5/qa/oracle.mjs`): the tab's first page must be the card's first block, and the tab may name no page whose block is not on the card
- checks that a card of Life Chapters that holds "The energy", a chapter's "Underneath" or "Working with it" has a row with that variable
- opens the tab itself in a 1280 wide window and holds the pages and the number of fields it draws against the hook, then opens the Axes and Flags views and taps a row
- fails on a page error and on a step the walk could not make

Proof that it sees the faults, same six runs before and after the fix (`fixed, tab, bal:advisor:667, ref:advisor, b:seeker:667, nohour:free`, 735 stops):

| | Last line |
|---|---|
| The finder before the fix (`work/5/sweep-before-fix.log`) | `SCHEMA SWEEP FAIL: 135 pages. 126 pass, 4 fail, 0 missed, 4 not walked (from code), 1 a bar and never a page. 51 thin. 23 second blocks met. Frame 844: 362 stops, 4 failed. Frame 667: 373 stops, 17 failed. 0 steps not made, 0 page errors. 735 stops on 6 runs in 332s.` |
| After (`work/5/sweep-after-fix-same-runs.log`) | `SCHEMA SWEEP PASS: 135 pages. 130 pass, 0 fail, 0 missed, 4 not walked (from code), 1 a bar and never a page. 52 thin. 8 second blocks met. Frame 844: 362 stops, 0 failed. Frame 667: 373 stops, 0 failed. 0 steps not made, 0 page errors. 735 stops on 6 runs in 332s.` |

The 21 failed stops before the fix are the checker's: 4 for B1 (no hash twice, `#/nowhere`, `#/chart-reveal`), 2 for B2 (month reading 2 of 3), 15 for B3 (Life Chapters 5 of 19, and 3, 7, 20, 24 in full, on the pinned run and on the live one. The 1990 chart at Seeker 7, 11, 18). No other stop failed, so the sweep's own telling of a card agreed with the unfixed tab everywhere else.

Two pages swapped inside a reader now fail. A scratch copy of the sweep with a stub after the hook's answer (`reading.dm.who` with `.core`, `guidance.stars.open` with `.guests`), one short run of 27 stops: 10 failed stops ("the tab names reading.dm.core, the card holds reading.dm.who"). The sweep as it is, same run: 0 failed.

FULL_SWEEP_LINE

### The blockers

- **B1, fixed.** `hashNow` reads the route as `App.jsx` `readHash()` does (lower case, the older links, an empty or unknown name is the Welcome screen), the checker's code. Checked: the five addresses are fixed cases of the sweep, and the tab opened cold names `firstrun.welcome`.
- **B2, fixed in my own file, due in the source.** The checker's correction is a change of `pages.json` (the test of `almanac.month.sits.open` and of `almanac.day.sits.open` also holds where the advice line is). The source is not mine to edit, so `schemaPage.js` mends its own copy of the map when it loads (`mend()`), skips the mend when the source already carries it, and the tab's foot says what was mended. Checked: month reading 2 of 3 at 667 is named `almanac.month.sits.open`. A guard was added too: when a reader is on screen and no test holds, the tab says so and lists that reader's templates.
- **B3, fixed in my own file, due in the source.** The same `mend()` adds the three fields of a chapter's reading to `guidance.chapters.sections` (the checker's part 1). The wrong light is cured without app code: the reader tells the paragraphs of a chapter apart by the heading over them ("The energy", "Underneath", "Working with it"), and a path is now read as the census wrote it, a chain of the nearest classed ancestors, so a paragraph inside a decade block no longer answers to a chapter's path. Checked at 667, Life Chapters 5 of 19: "Working with it line" says "not on screen", "Chapter energy reading" lights the reading, "Underneath heading of the chapter" lights "Underneath · Fire, Expression". The checker's part 2 (a class of its own in `ChaptersViews.jsx`) is app code and stays with the director.

**For the director: two edits of `Reading/Database/datamap/pages.json` are due** (then `node tools/build-data-var-map.mjs`): the two `visible` tests, and the three fields on `guidance.chapters.sections`. When they are in, `mend()` does nothing and can be deleted.

### The should-fix items

- **S1, done.** See "The sweep is part of the fix". Each of its five points is in: card by card, 667, the tab at 1280, the cold open, page errors and steps not made fail.
- **S2, done.** `app.error` leads the sheets. Not walked by the sweep (no script reaches the error screen without breaking the chart). The checker tried this same change.
- **S3, done.** The filter counts are the counts of the rows shown (catalogue: All 24 with singletons only, All 33 with every field).
- **S4, done.** "Show every field" belongs to one page. Another page shows its singletons again, and a jump opens every field of its own page only.
- **S5, done for what is mine.** A path with a space is split. A hand-written selector with brackets is tried again with ancestor steps. A path whose class changes with the chart is tried a second time with the first class of each step only, and the row then says "Found by a looser path". The 8 paths themselves are the source's to mend (`{state}`).
- **S6, done.** The lighter scrolls a sideways scroller too. An element that stays outside the phone frame gets no outline and the row says so.
- **S7, done.** A closed fold at the foot of the Page view, "What the chips mean": the row form, the three tails, the eight types, the five flags, the tier, the lock, singleton, all shown.
- **S8, done.** A variable with `per` reads "42 written over the year signs, 25 due each sign".
- **S9, done.** Under the search box: a class of more than thirty members is searched by its rule and its samples only, with the count of such classes and the path of the full lists. "For example" is dropped when there is no sample. The reader takes `members`, `samples` and `rule` in every spelling the slim copy has had.

### The notes

1. Lag: no correction named. The sweep's three tries span the worst lag measured.
2. The observer: no correction named.
3. The frame moves 25 px when the Schema tab opens: left as it is, the director approved the look and the wider panel.
4. `schemaPage` chunk in the dev link's precache: `vite.config.js` is not mine. One more entry in `globIgnores` (`'**/schemaPage-*.js'`) would do it.
5. The build without dev tools emits the dev bar's chunk: so it did before this task. Nothing loads it.
6. Done: the fold says how many axes are flagged in the source and names those that are there by a flagged field (POLE).
7. Done: the outline is cut to the phone frame, and a card beside the one in view gets none.
8. Done: a picture with no text reads its own label, then its picture, never the label of a box around it.
9. Done: with the design switch off the Page view says the map describes the new design.
10. Done: a link to an axis shows that axis alone, opened, with "show every axis" beside it. The folds of the Flags view and its open axis are kept across a jump.
11. Done: `__schemaPage()` returns `secondFields`, and `orphan` and `mended`.
12. The older year page on a later clock: the map's, not the tab's. The sweep notes it and does not fail on it.
13. The app's own console errors with no chart: not the tab.
14. Text on a card that no path finds: the paths are the census's. The chained reading of a path and the looser second try find more of them (see the last column of the table).
15. 16. The checker's own log: nothing to do.
