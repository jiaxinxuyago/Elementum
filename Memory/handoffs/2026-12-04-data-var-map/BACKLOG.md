# The data variable map: the action backlog

Made 2026-12-04, about 22:00 UTC, on the owner's word: "List [What is not done, or is weak] and [Found on the way, none fixed] into an action item backlog, prioritize them and complete them one by one. In the meantime, throw at me all the items waiting on me in questionnaire forms for me to rule."

Sources: `work/6/MORNING_REPORT.md` sections 5 and 6, `work/6/FINAL_CHECK.md`, `Reading/Database/datamap/FOUND_ON_THE_WAY.md`. Status is kept here: `todo`, `doing`, `done` with the commit, `waits` with the ruling it waits on.

## Priority 1. Keep the map true (tooling, no ruling needed)

| # | Item | Why first | Status |
|---|---|---|---|
| B1 | A recount inside `npm run check`: the station's lines counted for every variable against `written` and `units`, and every key family of the station that no variable claims listed. Then bring every variable that is behind up to date | Content sessions wrote hundreds of lines on 4 December after the map was counted. Without this the planning numbers decay with every content pass | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B2 | A guard that needs no server, inside `npm run check`: every class, route and reader id that a page signal or a field path names still exists in the app's source | The schema sweep needs a running server, so a renamed class can blind the dev bar's tab on one page without anyone knowing | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B3 | The engine runs that proved eight counts become a slow test in `tools/`, run before a release | Those counts are not proven again by the standing test | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B4 | A count is changed in one place: a helper that changes an axis count on the axis, its variables and their bindings together | Today one count is typed in three files | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B5 | One unit for the flag totals in the document, the workbook and the dev bar, named beside each number | 218, 278 and 256 for the same flag | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B6 | REA_03 opens with the numbers. The small things that age: cited code lines, the file named on the Life Chapters pages, three new labels of the welcome screen, the wording of a year-sign row in `_INDEX.md`, two cosmetic notes of the Phase 3 check | The owner reads the first screen | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B7 | A warning when an axis flagged new has station files of its own | The flag is set by hand and nothing takes it off | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |
| B8 | Walk what can be walked of the seven pages read from code (the meetings page of a year with a chart that has one, the error screen) and add them to the sweep | Seven pages no one stood on | built, gated and pushed in `2c761e3` (22:21 UTC). Buddy check: PASS WITH NOTES, no must fix (`work/7check/CHECK.md`) |

## Priority 2. Tidy (the director's own, small)

| # | Item | Status |
|---|---|---|
| B9 | Move the three active handoff folders of this session to `Memory/handoffs/` and correct every citation | todo, after B1 to B8 (the tools read the folder) |
| B10 | The names that start with an underscore (`_AXES.md`, `_NEW_AXES/`, `_INDEX.md`) | done. Pushed in `968d794` (04:57 UTC, 5 December) after five rounds and a final check of PASS WITH NOTES (`work/9check/RECHECK3.md`) |
| B11 | A one-page proposal of a home for each of the 76 written axes | waits: Q8 |
| B12 | REA_05 sections 1 to 3 name the map, the cards and the tool | done. Pushed in `9ae7216` (7 December) after its check (PASS WITH NOTES, `work/15check/CHECK.md`) |

## Priority 3. Found on the way (app code and content, most need a ruling)

| # | Item | Status |
|---|---|---|
| F1 | "What's a pillar? → Codex" under the birth chart has no tap handler | waits: Q2 (where fixes land) |
| F2 | The profile shows Beijing when no place was picked | waits: Q2 |
| F3 | 21 pieces of text typed in two or more files: one table each | waits: Q3 |
| F4 | The Mentor reads a code copy of the Day Master reading. The welcome screen and the upgrade sheet hold their own copies of the ten names | waits: Q3 |
| F5 | The side of a period for a Balanced chart's own element: heavy for a decade, helping for a day, a month or a year | waits: Q14 |
| F6 | The year switch lands on the older layout when a year has no reading, and that layout opens on the wrong year | waits: Q12 |
| F7 | The hour finder names the reader's hour by an animal | waits: Q9 |
| F8 | The upgrade sheet, the welcome screen and the Mentor's consent promise the Energy Manual and the Elemental Draw, which have no door | waits: Q10 |
| F9 | A reader who owns a Self-Report still has it sent to the Mentor | waits: Q11 |
| F10 | Content that can never show: 420 dormant units and 321 no chart reaches | waits: Q7 |
| F11 | 88 variables of reader text live in code, not the station | waits: Q4 |
| F12 | Two Day Master readings are live at once (behind the name and behind the seal) | waits: Q13 |
| F13 | The world's sign of a year is entered by hand and ends in 2032 | noted, nothing due before 2032 |

## Priority 4. Content to write (not this session's to write)

The 328 units the rulings ordered, and the year signs with their dates (the lived form of the Fire Horse year and the Fire Goat painting by 4 February 2027, the Earth Monkey year by 1 July 2027). Recorded in the map as planned. Two of them wait on a ruling: Q5 (the grain of the Free portraits) and Q6 (one or two versions of a day measure line).

## Already settled elsewhere on 4 December, not asked again

ENG1-LIVE (ruled: released with the new version), ENG3, ENG4, ENG5 and the birth instant (built by the QA and code review session, dev only), the housekeeping session's eleven items (the owner: "Backlog the pending items", now PM_02 HK-11).

## The owner's rulings on the questionnaire (2026-12-04, from 21:45 UTC)

Recorded as each set came back, in the owner's own choice of option.

- Q1 File names: "Rename to 00_ (Recommended)". `00_AXES.md`, `00_NEW_AXES/`, `00_INDEX.md`. B10 is now todo.
- Q2 Where fixes go: "Dev link only (Recommended)". F1 and F2 are fixed behind the design switch and reach readers with the release.
- Q3 Duplicates: "After the release (Recommended)". F3 and F4 wait for the release.
- Q4 Code text: "After the release (Recommended)". F11 waits for the release.
- Q5 Free portrait: "17 cells, two paragraphs (Recommended)". 34 units for the day and 34 for the month, as the map has them.
- Q6 Day lines: "Two versions, 30 lines (Recommended)". As the map has it.
- Q7 Dead content: "Retire to __ore (Recommended)". 741 units. A content session does it with the station's tool: F10 becomes a brief for that session.
- Q8 76 axes: "A row in REA_01, content stays (Recommended)". B11 is now todo: the rows as a one-page proposal first.
- Q9 Hour name: "Sign and clock, no animal (Recommended)". The hour finder's result reads by the branch character and the clock window. F7 is now todo, dev link only (Q2).
- Q10 Sold, no door: "Take both out of the wording (Recommended)". The upgrade sheet, the welcome-back screen and the Mentor's consent stop naming the Energy Manual and the Elemental Draw on the dev link. F8 is now todo, dev link only.
- Q11 Self-Report, in the owner's words: "Stop sending it, self report as a feature is removed from the scope for now". The Mentor no longer receives it. F9 is now todo, dev link only (Q2) unless the owner says both sites.
- Q12 Empty year: "A plain 'being written' page". A year with no reading opens in the new layout with its name, dates and sign, and one line that the reading is being written. The older layout is never reached. F6 is now todo, dev link only.
- Q13 Two Day Master pages: "One: the six-page reading (Recommended)". The name and the seal both open the guided reading. What only the seven-section page shows is folded in and shown to the owner before the older page is retired. F12 is now todo, dev link only.
- Q14 Balanced chart, its own element: "Ask the BaZi reader first (Recommended)". Nothing changes. F5 waits for the reader.
- Q15 BaZi reader: "Not yet, keep them held (Recommended)". The day and pair measures stay on the dev link. The director prepares the one-page list of rules for the reader, with Q14 on it.
- Q16 Seek chips, in the owner's words: "Is Seek the right word to use for now? It should be release and grow, correct?" The owner asks about the word, not the chip. Answered below once the code is read.
- Q16 again, Grow pill: "Rename, keep line signs (Recommended)". "Seek" becomes "Grow" and "Ease" becomes "Release" on Life Chapters and the Blueprint, dev link only. The energies beside the pill stay as line signs. New item F14, todo.
- Q17 Stale files: "Archive all three (Recommended)". The April profile database page, the 18 prompt field cards for retired fields and the 23 rewrite stations move to `Reading/Database/_archive`, and the four documents that call the profile page a twin of the code are corrected. New item B13, todo.
- Q18 Retired files: "Move the five dead ones now". The three retired-only templated files (`tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note`) and the two empty ones (`tpl_pattern_conclusion`, `tpl_presence_frames`) move to a retired folder, with the tool changes that needs. The files the old design reads stay. New item B14, todo.
- Q19 The 45 other judgement calls, in the owner's words: "What are the judgement calls? Can you give me examples?" Examples given in the conversation, and the question put again.

## Items added by the rulings

| # | Item | Status |
|---|---|---|
| B10 | Rename `_AXES.md`, `_NEW_AXES/`, `_INDEX.md` (and the other generated names that start with an underscore) to `00_`, in the two tools and every citation | done. Pushed in `968d794` (04:57 UTC, 5 December) after five rounds and a final check of PASS WITH NOTES (`work/9check/RECHECK3.md`) |
| B11 | The 76 written axes: a row each in REA_01, as a one-page proposal first | the proposal is written (`B11_AXES_HOMES_PROPOSAL.md`), waits on the owner's yes before the rows go in and the flag comes off |
| B13 | Archive the April profile page, 18 prompt field cards and 23 rewrite stations. Correct the four documents that cite the page as a twin | done. Pushed in `d7148d1` and `f9dfd02` (7 December) after a FAIL, the mend and its re-check (PASS WITH NOTES, `work/14check/CHECK.md`). 17 field cards and 23 rewrite stations archived. `STEM_BAND.self_card` stays, a live field reads it |
| B14 | Move the five dead templated files to a retired folder, with the tool changes | done. Pushed in `d73b74c` (7 December): the five files are in `Reading/Database/_archive/templates/TEMPLATED/` |
| B15 | The one-page list of day and pair rules for a BaZi reader, with Q14 on it | written (`B15_RULES_FOR_THE_BAZI_READER.md`, about 5,400 words: longer than the one page promised, because the reader needs each rule in full). Buddy check: FAIL on one must fix (the share rule leaves out the season factor) and seven should fix (`work/11/CHECK.md`). Every worked number and spread held. Corrected by the writer at 23:32 UTC. Second check at 23:48 UTC: PASS WITH NOTES, no must fix (`work/11/RECHECK.md`). Last corrections in at 23:50 UTC. Done: sent to the owner |
| F1, F2 | The dead Codex link and Beijing on the profile, dev link only | doing, dev link only (builder started 22:25 UTC, own worktree) |
| F6 | A year with no reading: a plain "being written" page in the new layout | doing, dev link only (builder started 22:25 UTC, own worktree) |
| F7 | The hour finder names the hour by its sign and clock window | doing, dev link only (builder started 22:25 UTC, own worktree) |
| F8 | The Energy Manual and the Elemental Draw leave the wording of the upgrade sheet, the welcome-back screen and the Mentor's consent, dev link only | doing, dev link only (builder started 22:25 UTC, own worktree) |
| F9 | The Mentor no longer receives the Self-Report | doing, dev link only (builder started 22:25 UTC, own worktree) |
| F10 | A brief for a content session: retire the 741 dead units to `__ore` | written (`F10_RETIRE_DEAD_CONTENT_BRIEF.md`, `F10_dead_units.json`): 747 units listed, 328 a content session can retire alone, 382 need a code session in the same change, 34 live in code, 2 held, 1 found reachable and kept. Buddy check: FAIL on one must fix (18 Hour Gate lines can be reached by a reader born 1900 to 1905, so they move to hold) and three should fix (`work/11/CHECK.md`). All 747 keys, the totals and steps 0 to 7 held. Corrected by the writer at 23:32 UTC. Second check at 23:48 UTC: PASS WITH NOTES, no must fix (`work/11/RECHECK.md`). Last corrections in at 23:50 UTC. Done: sent to the owner |
| F12 | One Day Master reading: the name and the seal both open the six-page reading | done on the dev link. Pushed in `a6e2a43` (7 December) after its check, the rebase and a re-check (PASS, `work/16check/CHECK.md`). The older page is not retired: that waits on the owner |
| F14 | "Seek" and "Ease" become "Grow" and "Release" | doing, dev link only (builder started 22:25 UTC, own worktree) |
- Q19 The 45 other judgement calls: "A". They stand as taken. Each stays in `Reading/Database/datamap/JUDGEMENT_CALLS.md` with the choice not taken, and any one can be reopened by its number.

## Added by the owner on 2026-12-04, about 22:05 UTC

The owner, verbatim: "Now, please check and confirm all the database folders and template files follows this new AXES map structure. No content inside the files have to be updated and written, that is massive generation work, but we need to make sure each folder and template exists, at least as placeholder files so that the engine and reading code has a place to pull data from".

| # | Item | Status |
|---|---|---|
| B16 | The audit is done (`B16_STRUCTURE_SKELETON.md`): 96 of the 122 live axes have a card and no template file, 8 have no folder, 23 have no list of members, and the 11 planned variables have no place waiting. Build: every axis folder, every member list, one template file a variable with a slot for every member, generated from the map and checked. Done together with B10 (the rename to `00_`) | done. Pushed in `968d794` (04:57 UTC, 5 December) after five rounds and a final check of PASS WITH NOTES (`work/9check/RECHECK3.md`) |

| F15 | The dev bar reads the flag totals from the map copy and no longer counts them itself (left over from B5) | doing, with the dev-link fixes |

State at 22:26 UTC, 4 December. Pushed: B1 to B8 in `2c761e3`, both deploys succeeded, elementum.life checked (no dev bar, no dev hook, no map request). Running: the buddy check of B1 to B8, the builder of B10 and B16, the builder of the dev-link fixes (F1, F2, F6, F7, F8, F9, F14, F15), the writer of the B15 and F10 briefs. Not started: B9, B12, B13, B14, F12, and B11 which waits on the owner.

## The buddy check of B1 to B8 (2026-12-04, 22:58 UTC): PASS WITH NOTES

No must fix. Four should fix, and six notes. Each is now an item.

| # | Item | State |
|---|---|---|
| B17 | The dev bar's Flags view still counts for itself (68 axes, 256 fields, 86 variables against 67, 218 and 88 in REA_03 and the workbook). It reads `totals.flags` | doing: it is F15 of the dev-link fixes |
| B18 | The static guard takes a class as found when any file sets it. 21 of 107 signal classes are set in more than one file, so a rename in one file can pass. It looks in the code that draws the page | done. Pushed in `5ac3678` (00:05 UTC, 5 December) after the second check: PASS WITH NOTES (`work/7check/RECHECK.md`). Of 35 one-file renames that should fail, 34 fail and the 35th is right to pass. A page that cannot be tied to its code is now a warning with its cure. Left, small: field paths are held against the whole source, and renaming the default `paper dpp-page` in `paperFit.jsx` alone passes (six Blueprint part pages rely on it, only the full sweep sees it) |
| B19 | The engine test compares only the number on four of its six axes, because they have no list of members. It compares the cells once B16 lists the members | done. Pushed in `e6bf9f0` and `d10430f` (7 December) after its check and a re-check of the mend (PASS, `work/15check/CHECK.md`). The engine and the map agree cell for cell |
| B20 | The sweep passes a page told by its route alone when the page draws nothing (the Mentor screen, the profile). Such a page must show one of its own fields | done. Pushed in `5ac3678` after the second check. Empty Mentor, profile, Welcome and birth chart screens each fail. 13 of the 17 route-only pages are not in the short form and were not walked empty. The tab run can give one false failure on a loaded machine (seen twice, on the Codex route) |
| B21 | Six notes of the check, all in the map's tools: the new-axis warning does not see a file put in a card folder. `set-count` exits 0 when the loader still fails. The workbook's Flags sheet says 564 rows where the totals say 552 bindings. The cited-line warning catches only a line past the end of a file. A station file that is not JSON skips the whole recount with exit 0. No check keeps `_recount.json` | done. Pushed in `4a733e3` (7 December) after its check (PASS, `work/14check/CHECK.md`) |


## B10 and B16, the builder's first report (2026-12-04, 23:10 UTC). Not pushed: a change, then its buddy check, come first

Built in a worktree of its own, gated there, nothing committed. Report: `work/9/SUMMARY.md`. Questions: `work/9/QUESTIONS.md`.

- B10. `00_AXES.md`, `00_NEW_AXES/`, `00_INDEX.md`, `00_ORE_FILES.md`. Machine files keep their underscore.
- B16. 122 live axes. All 115 classes have a folder. 121 of 122 list their members (23 lists added, each equal to its count. `PART` has none, by its nature). 359 templates, one a variable. 10,982 slots: 8,737 point at where the line lives today, 756 are worked out by the engine, 725 wait for a writer, 764 can never occur. The 725 equal the map's number to write. No station JSON changed. 363 new files, 3.6 MB.
- Weak, in the builder's words: 4 templates list slots by station key and not by member. 11 code-held variables do not reconcile to the unit (152 fewer pointers than the map counts lines). A pointer to code names the file and the table, not a line a member. 141 of the 327 written lines out of reach are counted in a header, not marked on a slot. The year lines have no empty slots for the next year sign.
- The production build: the code in every built file is the same, and 25 of 335 files get a new name, because the dev bar's chunk names the map copy by a hash. It was so before this work, with every map change.

The director's rulings on the builder's questions: Q1 A (the 12 facts keyed by no axis sit in `00_NO_AXIS/`), Q3 A (`held_in`), Q4 A (the row of the removed icon stays, marked as gone). Q2 changed: a station key that another session adds, removes or renames must never fail that session's check, so a template behind the station is a warning with its cure, and the check still fails on a missing template, a missing or unknown slot and a hand-changed pointer. The builder is making that change.

For the owner: Q5 (empty places for the next year sign, 戊申, about 210 slots) and Q6 (the renamed built files).

## The dev-link fixes, the builder's first report (2026-12-04, 23:27 UTC). Not pushed: two changes, then the buddy check

Built in a worktree of its own, behind the design switch. Report: `work/10/SUMMARY.md`, screens in `work/10/shots/`, the live-site proof in `work/10/live/`.

- F1 the line opens the Codex at "What is BaZi?". F2 "Not set". F6 a year with no reading stays in the new layout. F7 no animal names the hour. F8 the Energy Manual and the Elemental Draw are out of the upgrade sheet, the welcome-back screen and the Mentor's greeting and context row. F9 the Self-Report is not read or sent. F14 Grow and Release in the two places that draw under the switch (the two other places draw only with the switch off and stay). F15 the Flags view reads the map's totals.
- The live site: 14 touched screens and all 62 routes pixel identical between the builds before and after, and the Mentor's payload byte identical.
- The director's rulings: F7 the clock window is the title for all twelve hours (the romanised names read badly: "The Yin Hour", "The You Hour", "The Wu Hour"). F6 the line names the year: "The reading for the Fire Horse year is being written.", so it is true on the tab of the year before as well. The sign row stays. The Mentor's privacy notice is left as it is: it is a consent text and the owner rules on it. The worker's charter loses its two Self-Report sentences at the release, not before.
- Weak, in the builder's words: the Seeker card and the welcome-back screen now list two items each. The welcome-back screen has no door on a build without dev tools, so it has no live comparison. One stop of the schema sweep (the Codex route, not touched) failed once in three runs.

B10 and B16, round 2 (23:35 UTC, 4 December): the builder made the change the director ruled on. A template behind the station is a warning with its cure and exits 0. The check still fails on a missing template, a missing slot, a slot the map does not hold, broken JSON and a hand-changed header or pointer to code, the engine, an icon or a picture. One thing follows from the ruling: a station pointer changed by hand is now a warning too, and the next run of the tool writes it again. The work is frozen as a local commit that is not pushed (`1ddca01`), and its buddy check is running (`work/9check/CHECK.md`).


## Found by the check of B15 (23:48 UTC, 4 December): a likely fault in the engine, not fixed

| # | Item | State |
|---|---|---|
| F16 | The shares of the five elements: when a stem or a branch of a transforming pair (合化) stands in two pillars, the code moves only the first pillar that holds the letter, counted from the Year, even when the other one is the neighbour (`engine/calculator.js:267` to 271). It changes the shares on 2,705 charts in 100,000, on 1,827 of them by 5 points or more. Example: 乙未 癸未 辛亥 辛卯 reads Wood 30.8 in the engine and 73.8 by the rule as written. The shares feed the strength of a chart and what it grows and releases, on both sites | not fixed. It is an engine change that moves live readings, so it waits for the owner and for the BaZi reader: the question is now in B15, section S2 |

B10 and B16, the buddy check (00:01 UTC, 5 December): FAIL on two small must fix, with six should fix (`work/9check/CHECK.md`). Not pushed. The builder is mending all eight, then the same checker checks again.

- Must fix 1: one script of the prompt harness (`ComparativeAnalysis/Prompts/validate-template.mjs`) reads a template as a station file and stops with an error.
- Must fix 2: the map tool erases, in silence, words a person typed into a template anywhere but the `value` of a slot. The director's ruling: the tool never writes over anything a person typed. It leaves the file, names the place and the words, says what to do, and exits non-zero.
- Should fix: one template holds a reader line three times. 161 picture pointers name a pattern, not a file. 31 pointer slots say a line is written where none is. A header that says every line is written after a station line is deleted. Words typed into a station pointer pass as "behind the station". A value moved aside by the tool is moved without a line of output.
- What held under the checker's own tests: no station JSON changed, all 7,610 station pointers lead to a key that holds text on the right member, 19 of the 23 member lists made again member for member, 359 templates and 10,982 slots counted from the files, the 725 to write equal to the map variable by variable, the check's fails and its warning, every other station tool, the production build (no template and no map file in it).

The dev-link fixes, round 3 (00:09 UTC, 5 December): the hour finder's title is the clock window in lining figures (the title face drew "11am–1pm" as "ııam–ıpm" with its old-style figures. The director ruled lining figures on that one title, same face, size and colour). The year line names the year. Frozen as a local commit that is not pushed (`ab3f148`). Its buddy check is running (`work/10check/CHECK.md`). It lands after B10 and B16, because both change the map's source.

## The owner's rulings, second set (00:22 UTC, 5 December 2026)

Recorded as they came back, in the owner's own choice of option or own words.

- Q20 Empty places for the next year sign (戊申): "Add them now (Recommended)". About 210 more slots to write. New item B22.
- Q21 The dev bar's code in the live build, in the owner's words: "Take it out as long as it does not affect my dev link test". The dev link keeps the dev bar whole. New item B23.
- Q22 The 18 Hour Gate lines only a reader born 1900 to 1905 reaches: "Keep them (Recommended)". They stay in the station and leave the hold list of F10.
- Q23 The example charts in the rules for the BaZi reader, in the owner's words: "1995-04-29 is a real person's data, save it as golden chart that help me to do reading content analysis and feedback. This is the examplar reading templates to help me iterate and give feedback before scaling generation". The director's reading: the golden chart stays the golden chart inside the house, for the owner's analysis and feedback, and nothing about it changes in the tools. Because it is a real person's data, the document that goes to an outside reader works its examples on invented charts. New item B24.
- Q24 The Mentor's privacy notice: "Reword on the dev link (Recommended)". On the dev link it reads "your chart and your messages are sent to our AI provider (Anthropic)". elementum.life keeps today's wording. New item F17, dev link only.
- Q25 The likely engine fault in the shares (F16): "Ask the BaZi reader first (Recommended)". Nothing changes in the engine. The question is in the rules for the reader, section S2.
- Q26 The 76 written axes: "Yes, put them in (Recommended)". The rows of `B11_AXES_HOMES_PROPOSAL.md` go into REA_01 and the new-axis flag comes off the 76. B11 is now todo, after B10 and B16 land (the same source files).

| # | Item | State |
|---|---|---|
| B22 | Empty slots for the next year sign, 戊申, in the 12 templates of the year lines (Q20) | done. Pushed in `968d794` (04:57 UTC, 5 December) after five rounds and a final check of PASS WITH NOTES (`work/9check/RECHECK3.md`) |
| B23 | The dev bar's code leaves the live build. The dev link keeps it whole (Q21) | built at 03:01 UTC, 5 December, not pushed (local commit `308fa6d` on top of batch 1). The live build holds no dev bar code: 54 of 54 live screens pixel identical, a map change now touches 0 of 334 live files (25 of 335 before), the dev link's dev bar walks the same before and after. `work/10/b2/SUMMARY.md`. Its check follows the check of batch 1 Buddy check at 04:28 UTC, 5 December: PASS WITH NOTES, no must fix and no should fix (`work/10check/CHECK_B2.md`). |
| B24 | The rules for the BaZi reader work their examples on invented charts. The golden chart stays as it is inside the house (Q23) | written at 00:32 UTC, 5 December: Charts A and B are invented births (1984-09-13 and 1991-04-28), every example run again with the engine, the measured day is 2026-12-07. Third check at 00:35 UTC, 5 December: PASS WITH NOTES, no must fix and no should fix (`work/11/RECHECK2.md`). All thirteen worked numbers match the engine and the rules as written, and no trace of the old charts is left. Done: sent to the owner. Weaker than before in two places, in the writer's words: no example now shows 天乙, 天德, 月德 or 文昌, and the Chemistry example shows neither 五合 nor 克 |
| F17 | The Mentor's privacy notice on the dev link (Q24) | built at 03:01 UTC, 5 December, not pushed (in `308fa6d`). Dev link: "your chart and your messages are sent to our AI provider (Anthropic)". The live build keeps today's words, pixel identical. The request under the design switch carries the chart reading and the messages only Buddy check at 04:28 UTC, 5 December: PASS WITH NOTES, no must fix and no should fix (`work/10check/CHECK_B2.md`). |
| B11 | The 76 rows into REA_01 (Q26) | done. Pushed in `4a9d39d` (05:44 UTC, 5 December) after its check (PASS WITH NOTES, `work/13check/CHECK.md`) and a round of wording. The choice of `00_NAMED/` over the proposal's "beside the others" is judgement call 50 in `Reading/Database/datamap/JUDGEMENT_CALLS.md`, for the owner. Left: the dev bar's empty fold "New axes: written, in need of a name and a home (0)" still shows (dev bar only, one line in `SchemaTab.jsx` `Fold`), and the workbook's Totals keeps a row "2 to home, 0" |

The owner, 00:28 UTC, 5 December, on the director's reading of Q23 (the golden chart stays as it is inside the house, and the document for the outside BaZi reader works its examples on invented charts): "Approved". The director takes this as approval of that reading and of the hand-offs listed with it, and of nothing else.

Standing instruction from the owner, 00:34 UTC, 5 December, verbatim: "If Fable runs out, switch to Opus 5.5". How the director applies it: when an agent stops on a Fable usage limit, it is started again from its ledger on Opus (the `model` setting of a new agent), and new agents are started on Opus until Fable is back. An agent that is resumed by message keeps the model it has, so a stopped one is replaced, not resumed.

## The Fable limit (02:30 UTC, 5 December)

Three agents stopped on the Fable usage limit at about 01:00 UTC (it resets 9 December, 04:00 UTC): the builder of B16 round 3 (near the end, at its gates), the buddy check of the dev-link fixes (it had written nothing), and the builder of the dev-link fixes batch 2 (F17 and B23, two files begun). The owner switched this session to Opus 5.5 and said "Try again". Under the owner's standing instruction, each was started again on Opus from its ledger: a second builder finishes B16 round 3 in the same worktree, a new checker takes the dev-link fixes from the start, and a second builder finishes batch 2 on top of the first batch. Nothing was lost: every stopped agent's work sits uncommitted in its worktree and its notes are pushed.

B10, B16 and B22, round 3 finished (02:55 UTC, 5 December) by a second builder on Opus, in the same worktree. All eight findings of the check are mended and proved (`work/9/SUMMARY.md`, "Round 3"). It mended one more gap itself: a stray template holding a value now stops the run, as the check already did. Numbers now: 359 templates, 11,166 slots, 8,707 pointed at, 756 worked out, 909 to write (725 + 184 of the next year sign), 794 unreachable. The director's ruling on the builder's Q7: the six lived forms of the year get the slots of the sign due first for them, 丙午, as the map's own sentence says ("By 4 February 2027 the lived form of 丙午"), and the six other year lines keep 戊申. This follows the owner's Q20, whose aim was that the writer's place is ready for the next sign due. No number changes. Then a new checker on Opus checks round 3.

B16 round 3 with Q7 built (03:04 UTC, 5 December): the six lived year lines carry 丙午, the six others 戊申, 184 units of the signs due, 909 to write, 11,166 slots. Every gate passes. Frozen as a local commit that is not pushed (`eef34d6` on `1ddca01`). A new checker on Opus re-checks the whole mending round (`work/9check/RECHECK.md`).

B16, the re-check of round 3 (03:30 UTC, 5 December): FAIL on three narrow paths where typed words are still lost (`work/9check/RECHECK.md`). The checker tried 30 ways of putting words into a template, and the plain cases hold. What failed: words typed into a row of `values_with_no_slot` are dropped (MF1). A held file's advice says a hand-changed line can be deleted, which loses a value, and JSON written with `\u` escapes counts as a hand change under a false cause (MF2). A template the map no longer places is cured by deleting it, words and all (MF3). The one-time flag `--adopt-unsealed` erases words in a file with no seal (SF1). Everything else held. The director's rulings: nothing a person typed is ever dropped, merged or advised away. Files are compared by meaning, not by bytes. No message tells a person to delete anything that holds words. The flag goes. The builder is on round 4.

The dev-link fixes, batch 1, the buddy check (03:59 UTC, 5 December): PASS WITH NOTES, no must fix (`work/10check/CHECK.md`). The live site is unchanged: every hunk is behind the design switch, 183 live screens and 277 texts as Free, Seeker and Advisor, the Mentor request byte for byte. Each of the eight fixes does what was ruled. Two should fix, now batch 3 for the same builder: the Codex's own Back goes to Guidance and not back to the birth chart (F1), and the Self-Report screen still says it feeds the Mentor (F9). One note taken in batch 3: the "being written" line also shows when a written year's model fails. The same checker now checks batch 2. The batches land after B16, on main as it is then, with every gate run again.

B16 round 4 built (04:04 UTC, 5 December): all four findings mended, 44 cases of typed words and none lost (22 held, 22 taken up). Files are read by meaning. No message advises deleting words. A template whose variable is gone is never deleted. The adopt flag is gone. Numbers unchanged. Frozen as a local commit that is not pushed (`aadade3`). The same checker re-checks it (`work/9check/RECHECK2.md`).

B16, the re-check of round 4 (04:24 UTC, 5 December): FAIL on one path (`work/9check/RECHECK2.md`). 47 of 48 cases keep every word, and the builder's three weak points were judged acceptable. MF4: a stray copy of a template is deleted by a plain run when a row of its `values_with_no_slot` holds words of its own. Two small should fix: "remove the words yourself" needs "if you no longer need them", and a round 3 seal note is named as if a person typed it. The director's ruling for MF4, broader than the cure asked: the tool deletes a stray file only when it holds nothing the tool did not write itself. Round 5, then the same checker.


Batch 2 of the dev-link fixes, the buddy check (04:28 UTC, 5 December): PASS WITH NOTES, no must fix and no should fix. The live site unchanged on 98 screens and 125 texts, no dev bar name in any live file, a map change touches 0 of 334 live files, the owner's dev link test the same on both commits, F17's words true. Notes kept for later: other dev hooks (`DevHelpers`, `__goto`) still ship in the live bundle though they cannot run there (outside B23's wording). `DEVTOOLS_BUILD` in `App.jsx` repeats the test of `devtools.js` and nothing keeps the two the same. B23 renames 21 live files once, on the deploy that carries it.

B16 round 5 built (04:39 UTC, 5 December): a stray template is taken away only when it holds nothing the tool did not write. 56 cases, no word lost. Three tool files changed, no template. Frozen as `21bb585` (not pushed). The same checker confirms it (`work/9check/RECHECK3.md`).

Batch 3 of the dev-link fixes built (04:41 UTC, 5 December), frozen as a local commit that is not pushed on top of batches 1 and 2 (`work/10/b3/SUMMARY.md`). F1: under the design switch the Codex's own Back returns to the screen it was opened from, on all 10 doors (before: Guidance every time). F9: the Self-Report screen no longer says it feeds the Mentor, and it merges with main's change that turned the sale off. F6: "is being written" shows only for a year with no reading, and a failed page shows the Back row alone, as other failed Almanac pages do. The live build: 30 of 30 touched screens pixel identical. The owner's dev link test: the same 17 results. Its check comes with the landing on main, after B16.


## B10, B16 and B22 landed (04:57 UTC, 5 December)

Pushed in `968d794` on top of main. Applied cleanly. On main: the ordered tool sequence wrote 0, the twin tool twice changed nothing, `--check` agrees on 914 files, `export-reading-templates.mjs --check` passes, eslint 0 errors, `npm run check` exit 0 with no recount warning, both builds exit 0, the production build holds no template and no map file. No station JSON changed. Under `src` only the dev bar's map copy. Next: B11 (the 76 rows into REA_01), then the three batches of dev-link fixes on top.

04:59 UTC, 5 December: two builders on Opus started, each in a worktree of its own made from main with B16 in it. One brings the three batches of dev-link fixes onto main and proves the live site unchanged against today's main (`work/12/`). One puts the 76 rows into REA_01 and takes `NEW_AXIS` off the 76 (B11, `work/13/`). Each gets a checker before it is pushed.

05:03 UTC, 5 December: both deploys of `968d794` succeeded. elementum.life checked: no dev bar, no dev hook, no map request. dev.elementum.life now answers with a Cloudflare Access sign-in page to a browser with no sign-in. Not a change of this work: noted for the owner.

The owner, 05:54 UTC, 5 December, verbatim: "Notify me the dev link fixes when they land". The director sends a notification when the three batches are on main and both deploys have succeeded.

06:48 UTC, 5 December: the three batches of dev-link fixes are merged onto main (`4a9d39d`) in a worktree, no textual conflict, frozen as a local commit that is not pushed (`efd1186`, `work/12/SUMMARY.md`). Live site against today's main: 142 screens a run over seven runs, every screen matched (the rest noise seen within one build), texts identical, the Mentor request byte identical. The dev bar walk matches main but for the ruled changes. Every gate passes. The final check (batch 3 and the merge) is running (`work/10check/CHECK_FINAL.md`). Note: batch 3's Self-Report words cannot be seen by any reader while main's sale is off.

07:41 UTC, 5 December: the final check of the merged dev-link fixes passed (PASS WITH NOTES, no must fix and no should fix, `work/10check/CHECK_FINAL.md`: 190 of 190 live screens identical to main). Before the push, main moved: another session pushed nine CR-1 clean-ups, one of which (`280ce28`, C-L1) makes the Codex go back to the screen it was opened from on both sites. That overlaps batch 3's F1 in `App.jsx` and the rebase stopped on it. Nothing was pushed. The director's ruling: main's back mechanism stays for both sites, batch 3 keeps only what main lacks, behind the design switch and built on main's mechanism. The builder redoes the merge on today's main and proves it again, then a short re-check, then the push.

08:53 UTC, 5 December: the merge is redone on main `b0828a3` (round 2, `work/12/`, evidence `work/12/r2/`). Batch 3's own Codex back code is out. Main's `backFrom` does the Back on both sites. Two pieces stay, behind the design switch and built on `backFrom`, because main lacks them: a Codex opened from Life Chapters, Stars or the Blueprint returns to that section, and a Codex opened on the reveal returns to Your reading. Without the switch the Back is main's exactly. Live site against main: 142 of 142 screens pixel identical over four runs, texts identical, the Mentor request byte identical, every in-app Codex Back matches. The live build loses only the dev bar file. Every gate passes. Not done: the Domains section return was not walked. The live site has only three Codex doors (the Guidance tile, the word sheet, the reveal). A short re-check is running (`work/10check/CHECK_R2.md`), then the push.

## The dev-link fixes landed (09:21 UTC, 5 December)

Re-check of the round 2 merge: PASS WITH NOTES, no must fix and no should fix (`work/10check/CHECK_R2.md`). Without the design switch the Codex Back is main's own `backFrom`. The two kept pieces are switch-only and built on it, and nothing stale is left behind. 86 live screens are identical to main, and so are the three live Codex doors and both chart-resonance Backs. Note: under the switch, a Codex opened from Life Chapters on Your reading now returns to Your reading's catalogue. That is main's `backFrom` behaviour and fits the ruling. Not rerun: the journey and schema sweeps, the 64 hour-finder answer sets, and the live year pages.

Pushed in `37e2928` on top of main (F1, F2, F6, F7, F8, F9, F14, F15, F17, B23 and the map source). Gates on the pushed commit: eslint 0 errors, `npm run check` exit 0, map `--check` exit 0, live build exit 0 with no dev bar or map in it. Both deploys succeeded. elementum.life checked: no dev bar, no dev hook, no map request. dev.elementum.life sits behind the Cloudflare Access sign-in, so the director cannot look at it from here. The owner is notified, per their words: "Notify me the dev link fixes when they land".

## The owner's go-ahead on the remaining database items (06:22 UTC, 7 December)

The owner, verbatim: "Go ahead with the remaining database items". The director's reading: B21, B14, B13, B12, B19 and F12 now, then B9 last (the tools read this folder). F16 stays with the BaZi reader. Three builders on Opus (Fable is back 9 December), each in a worktree of its own from main, each frozen as a local commit and checked by an agent that did not build it before the push.
- Builder 1 (`work/14/`): B21, then B14, then B13. They share the map's tools and source.
- Builder 2 (`work/15/`): B19, then B12.
- Builder 3 (`work/16/`): F12, dev link only. The older seven-section page stays in the code. What only it shows is folded into the six-page reading and shown to the owner before that page is retired.

06:53 UTC, 7 December: builder 2 froze B19 (`720fc09`) and B12 (`c989c34`), not pushed (`work/15/SUMMARY.md`). B19: the engine test (`npm run datamap:engine`) now compares each cell on all six axes and fails on a missing or wrong-length list. The full run finds no difference between the engine and the map. Broken on purpose on both sides, it names each difference. Weak point in the builder's words: the STRUCTURE_STATE list was made from this same run, so on that axis the test catches a change, not an error that was already there. F16 is outside what this test sees. B12: REA_05 sections 1 to 3 name the map, the cards, the template files and the four tool steps (hand-written file, no generator). The check is running (`work/15check/CHECK.md`).

07:00 UTC, 7 December: builder 1 froze B21 (`ce60135`), B14 (`c0dafad`) and B13 (`cbe5396`) on `c15d6df`, not pushed (`work/14/SUMMARY.md`). B21: all six notes mended, each shown failing before and caught after. The cited-line check now also catches a line that no longer holds the cited name: it found 15 drifts in the source, set to today's line (numbers only). The Flags sheet labels its rows (106 rows against 94 bindings, each extra row says why). B14: the five files and their md twins are in `Reading/Database/_archive/templates/TEMPLATED/`, taken out of `export-reading-templates.mjs` and `_ORDER.json`. B13: 955 files moved to `_archive` at their old place under it, the four documents corrected in one sentence each. Deviation, in the builder's words: the prompt harness (`ComparativeAnalysis/Prompts/lib.mjs`, `handoff.mjs`, `adopt.mjs`) reads the cards and stations, so it was given a fallback to the archive. REA_06 still cites the old profile-page path. The check is running (`work/14check/CHECK.md`). It is asked whether the harness reaches any moved file for a live field, which would mean that file is not stale.

07:13 UTC, 7 December: the check of B19 and B12: PASS WITH NOTES (`work/15check/CHECK.md`). One should fix: the name inside a DOMAIN_MEASURE_BAND member is never checked (`weight=Effort_low` passes). Builder 2 mends it before the push. Builder 3 froze F12 (`ff14ac5`, `work/16/`): the name and the seal open the same guided reading on the dev link, now nine pages. What only the seven-section page showed is folded into pages 2, 3, 4 and a new page 9, with existing words. Five questions for the owner in `work/16/FOLD.md`. Live site 45 of 45 screens identical to main. Its check is running (`work/16check/CHECK.md`).

07:14 UTC, 7 December: the check of B21, B14 and B13: B21 and B14 pass, B13 FAIL on one must fix (`work/14check/CHECK.md`). `STEM_BAND.self_card.md` is read when a prompt is built for the live field `STEM_BAND.yourNature_desc`, so it is not stale. The director's rulings: it goes back to its place, and any other moved file a live field reaches goes back too. `Operations/README.md:120` makes the same wrong twin claim and is corrected like the four. REA_06 V4 and V6 get the archive path. The semicolon in the new `Prompts/README.md` row goes. The 2443 provenance pointers and the old evaluation records stay as written: they are records. One line in the archive's README says where the moved paths now live. Builder 1 mends, then the push.

## B19, B12, B21, B14 and B13 landed (07:43 UTC, 7 December)

B19 and B12 pushed in `e6bf9f0`, `9ae7216`, `d10430f`. B21, B14 and B13 pushed in `4a733e3`, `d73b74c`, `d7148d1`, `f9dfd02`. The checker's last should fix (the archive README claimed every `Rewrites/` and `Prompts/fields/` path had moved) was mended by the director before the push: the line names only the moved files. Gates on each pushed head: the four map steps (the third wrote 0), eslint 0 errors, `npm run check` exit 0, `datamap:engine --quick` exit 0, the live build with no dev bar or map. Both deploys succeeded for both heads, and elementum.life shows no dev bar, hook or map request. Left as records: 2443 provenance pointers and old evaluation notes still name the moved paths. The archive's README says where they now live. F12 is in its check. B9 comes last.

## F12 landed on the dev link (08:51 UTC, 7 December)

Pushed in `a6e2a43`. Behind the design switch the name and the seal open the same guided reading, now nine pages. The seven-section page's own blocks are folded into pages 2, 3, 4 and a new page 9 with the existing words: 788 folded lines matched word for word on 22 invented charts, no line twice, no page past 390 x 844. The seven-section page stays in the code and on elementum.life. Live site: text identical on 72 screens, the pixel differences are noise (control runs of main against main show the same). Both deploys succeeded, and elementum.life shows no dev bar, hook or map request. The owner's screenshots are in `work/16/shots/`. Questions for the owner from `work/16/FOLD.md` go out now. Q3 (the five energies stay on their own pages) is the owner's DMR1 and is not asked again. Q6 (the edge no chart reaches today) is the director's: if that day comes, the core element line leaves page 3 in that case. The director's own note: page 2 says "the field that turns what it holds into growth" twice, in two existing lines.

## The owner's rulings on F12 (19:06 UTC, 7 December)

The owner saw the eight before-and-after sheets (`work/16/shots/sheets/`) and ruled, verbatim:
- Q27 Paintings on pages 2 and 4: "Text on paper (Recommended)". No change.
- Q28 The taichi marks: "Add the marks". New item F18: the guided reading draws the same inline yin-yang marks as the seven-section page, in the element line, the overview and the edge line, dev link only.
- Q29 The "Try this:" step: "Let it go". No change.
- Q30 Nine pages: "Keep nine (Recommended)". No change.

| # | Item | Status |
|---|---|---|
| F18 | The inline taichi marks in the guided reading (Q28), dev link only, same mark and size as the seven-section page, no page past the screen | done on the dev link. Pushed in `ff44788e` (7 December) after its check (PASS WITH NOTES, `work/17check/CHECK.md`) |

## The owner's focus (19:09 UTC, 7 December)

The owner, verbatim: "Besides design, I'd more focus on all the reading variables are established and they have a database file and template/placeholder reading for their archetypes". The director's reading: an audit first, every reading variable in the map against three things: a database file (station) that holds its words, a template file, and a place for each of its archetypes (members) that holds a reading or a clear placeholder. Then build what is missing. F18 is the last design item in flight.

The owner, 19:10 UTC, 7 December, verbatim: "I am talking anout the data map and its associated folders and database". The director's first count from the map source: 359 variables, each with a template file and a slot per member (B16). 293 are reading words: 205 have a station file, 85 keep their words only in app code (5 of them with a station twin), 3 are written by the engine. 6 planned MEASURES variables have no station file at all. 18 variables (11 planned, 7 partial) have a station but 678 units not yet written, each with an empty slot waiting. The other 66 variables are numbers, icons and pictures, with no reading words. A careful audit follows.

## The owner's rulings on the database files (19:24 UTC, 7 December)

- Q31 Reading words held only in code: "Each reading content must have there json file as the source code file for the reading content, and a md file mirrored to it in the database folder, any questions?"
- Q32 Archetypes with no words yet: "Empty marked slot (Recommended)". An entry for every archetype, empty and marked to write, never shown to a reader. No words generated.

The director's reading of Q31, with no question back to the owner: every variable of reading words (the map's text.* types, all four kinds, short labels included) has its words in a JSON file in the map's database folders as the one source, with its md mirror beside it (the twin tool). The app reads the JSON, through a generator like the existing `build-*-content.mjs` tools or a direct import, never a hand copy. That covers the 85 variables held only in code, and every station variable the app reads from a hand-typed copy instead of its JSON. Live words stay byte for byte the same, and elementum.life must not change.

| # | Item | Status |
|---|---|---|
| B25 | Audit: each of the 293 reading variables classed as (A) JSON is the source and the app reads it, (B) JSON exists but the app reads a hand copy, (C) no JSON, words only in code, (D) written by the engine. Each JSON checked for its md mirror. A batch plan grouped by app file | doing (`work/18/`) |
| B26 | Q31 built: a JSON source and md mirror for every (B) and (C) variable, the app reading the JSON | todo, after B25 |
| B27 | Q32 built: station entries marked to write for the 6 MEASURES variables with no station and the 678 missing units, never shown | done in B28 (part 4 and the mend): 537 marked rows in 63 station files, 313 year slots not due |

19:42 UTC, 7 December: B25 audit done (`work/18/AUDIT.md`, `PLAN.md`, `audit.json`). Of the 293 reading variables: 122 have the station JSON as the one source through a checked generator, 81 have a station JSON but the app reads a hand-typed copy (2 disagree today: `tpl_hour_chip` and `tpl_relation_row`, the station holds older words than the screens, and `npm run check` does not see it), 82 hold their words only in code, 8 are planned with no words. All 253 station JSON files have their md mirror. Q32: 18 variables short 678 units, plus the 6 MEASURES variables with no station. The plan: 25 batches, no two touching the same file. Questions for the owner: whether the switch may reach the live site with the words proved identical, the 34 variables whose home is a `00_` folder, the 11 classical names the engine uses as keys, and the year lines written per sign. The director's own calls: the 2 that disagree take the live words into the station (the older words to `__ore`). The 12 `lived.animal` units no chart can reach are marked unreachable, not to write.

## The owner on the one content file (20:11 UTC, 7 December)

The owner asked, verbatim: "Answer me the question before you aks me this: For our current app, do we pull reading content data from the json file already in our reading/database folder?" The director answered: partly, 122 of 293 through build tools, 81 from hand copies, 82 only in code, 8 unwritten. The owner asked: "Which one is the most efficient and flexible consider we will need to build Android and iOS app out of this later on". The director recommended one lean content file built from the station JSON, read by every app through one shared loader, bundled now and servable later. The owner, verbatim: "I agree that we should have one source file ready to house all the reading content template, but the station files database should be kept for better classification as I need to visualize and pull them up for reference. Make sure all the content in that json file is synced with all the station files as we polished along. Clear to you?"

The director's reading (Q33): the station JSON and md files stay as the classified database, where words are written, polished and looked up. One content file is built from them by a tool, holds only live words, and is what the web app (and later iOS and Android) reads. It is never edited by hand. `npm run check` fails if it is out of step with any station, so a polish in a station reaches the app only through the tool. This replaces B26's per-area generators: one tool, one file, one loader. The live switch is part of the agreed plan, with the words and screens proved identical before each push.

The owner's rulings (20:16 UTC, 7 December), verbatim:
- Q34 The 34 classes in `00_` folders: "In their 00_ folder (Recommended)". Their station JSON and md go beside their card, and the mirror tool covers those folders.
- Q35 Classical names the engine uses as keys: "Words in station, keys stay (Recommended)".
- Q36 Year lines: "Next sign only (Recommended)".

| # | Item | Status |
|---|---|---|
| B28 | The foundation of Q33: the content file's shape, one tool that builds it from every station (live words only, nothing marked to write, no `__ore`, no provenance), one shared loader the app reads through, the check in `npm run check` that fails on any drift, the mirror tool covering `00_` folders, B27's marked empty entries, and the 2 stations that disagree taking the live words. No app screen switched yet | done. Pushed in `638b8755` and the five before it (7 December) after a FAIL, the mend and its re-check (PASS, `work/19check/CHECK.md`) |
| B26 | Q31 and Q33: every (B) and (C) variable read through the loader, in the batches of `work/18/PLAN.md` revised for the one file. Then the 122 (A) variables move to it and the six old generators retire | todo, after B28 |

20:25 UTC, 7 December: F18 landed on the dev link in `ff44788e`. The guided reading draws the old page's own taichi marks in the overview, the element line and the edge line: 48 marks on 16 invented charts match the old page in side, size and place. No word changed, no page past the screen, elementum.life text identical on 135 screens. Both deploys succeeded, and elementum.life shows no dev bar, hook or map request. Sheets for the owner in `work/17/shots/`.

20:43 UTC, 7 December: B28 built (`work/19/`), five local commits on `6d5838bd`, not pushed. The content file `Elementum_App/src/content/reading-content.json`: 7,610 units of 194 variables, 1.62 MB (404 KB compressed), keyed by variable, member, form and alternate. The tool `tools/build-reading-content.mjs` with `--check` in `npm run check`. The loader `src/content/readingContentLoader.js`, plain JS, imported by nothing yet. Proof: the 4,111 units of the 119 (A) variables with words match today's seven generated modules character for character. B27: 549 marked rows in 63 station files, 12 of them unreachable. The two stations take the live words. The live build is byte for byte main's. Weak, in the builder's words: 6 (B) variables are not in the file because the map lists code as their source. The map gives no member for 323 units and one shared form name to 2,259 list items, which needs cleaning before B26 switches a screen. The year lines "were cut to the next sign only": the check is asked to prove no written year unit the app shows is missing. The check is running (`work/19check/CHECK.md`).

20:56 UTC, 7 December: the check of B28: FAIL on one must fix (`work/19check/CHECK.md`). The 12 `lived.animal` 乙巳 cells are listed as unreachable in the station's to-write list, yet they hold written words that the app ships today, and they are in the content file. Everything else proved: every word the app gets from the generated modules is in the file, all 1,225 year units including 丙午 (the next-sign cut touched only empty rows), no retired words, deterministic, the loader matches 132 of 132 filled units, the live build byte for byte main's. The director's rulings: written words never sit in the to-write list, so the 12 come off it and stay in the file. The 313 empty template slots of the six year lines for signs not yet due are marked not due, not deleted, so the map, the templates and the station rows agree on what is to write. The cell addresses (323 units with no member, 2,259 list items) become B29, before B26.

| # | Item | Status |
|---|---|---|
| B29 | Clean the map's cell addresses before any screen switches: 323 units with no member, 2,259 list items that use their slot name as the form | done. Pushed in four commits ending `65e06e30` (7 December) after its check and a re-check of the mends (PASS, `work/20check/CHECK.md`) |

## B28 landed (21:18 UTC, 7 December)

Pushed in six commits ending `638b8755`. On main: `Elementum_App/src/content/reading-content.json` (7,610 units of 194 variables, live words only), `tools/build-reading-content.mjs` with `--check` in `npm run check`, the loader `src/content/readingContentLoader.js` (imported by no screen yet), the mirror tool covering `00_` folders, 537 rows marked to write in 63 station files, 313 year slots marked not due, the two stations with the live words. Gates on the pushed head: the four map steps, the content check, eslint 0 errors, `npm run check`, the build, the live build with no dev bar or map. Both deploys succeeded, and elementum.life shows no dev bar, hook or map request. Small note from the re-check, for B29: `00_AXES.md` counts a typed word in a not-due slot as a filled slot to write.

The director's rulings for B29 (the two choices `work/19/DESIGN.md` leaves open): the year sign is a step of its own in the address (`unit(variable, member, form, alternate, { sign })`), not joined into the member. No index by station key: the resolvers move to the map's address, which keeps the file small and the same on every platform.

21:31 UTC, 7 December: B29 built (`work/20/`), two local commits on `d5b5aec5`, not pushed: every slot of the map has a member and a cell of its own (0 left with no member, 0 shared), list items take their number as their form, the year sign is its own step of the address, `00_AXES.md` counts a typed word in a not-due slot as not due. The 4,111 (A) units still match the generated modules through the new address, 7,610 units in all. The live build is byte for byte main's. Weak, in the builder's words: a line no reader reaches takes its key's spelling as its member, and one fallback rule copies the depth resolver's logic. The check is running (`work/20check/CHECK.md`).

21:45 UTC, 7 December: the B26 plan revised for the one content file (`work/21/PLAN.md`, checked by `work/21/scripts/plan21.py`): 27 batches in 12 rounds of one to three. L0 alone first (the content file in its own chunk, a small early file of the ten archetype names for the first screens, a size guard, the proof tool). S1 to S8 write the station files for the (C) variables. Then the content tables, the resolvers (`depthResolve.js` alone), the engine words, the inline labels, and last T retires the old generators (domains and dm-pools deleted, almanac, depth, stars and chapters to `tools/obsolete/` for their adopt modes, the year tool stays for its voice gate). Size: about 1.70 MB on disk, 445 KB compressed, growing about 70 KB a year sign. No split now, a guard warns at 1.8 MB.

The director's rulings on the plan: the app's content modules may keep their export names as long as they hold no words and read through the loader, since the JSON stays the one source and the compare stays exact. The early file of archetype names is built by the same tool from the same stations and checked by the same `--check`, so it is part of the one content build, not a second source. Each round gets one checker for all its batches before the push.

## B29 landed, and the owner on the md files (22:01 UTC, 7 December)

B29 pushed in four commits ending `65e06e30`: every slot has a member and a cell of its own, the year sign is its own step, 228 out-of-reach units listed in one place in the content file, and `--check` fails on any unit with no member or a shared cell. Both deploys succeeded, elementum.life shows no dev bar, hook or map request.

The owner asked, verbatim: "2 questions: 1. Are folders named after 00_ the actual source folder of the content we have now? The folders outside that tree is outdated version of our data? What are to writes, to home and partly representing? 2. Since json files will be compiled into one large source file, so we only need md files in this reorg folder structure for my own better file directory to read. Have we established a file link on which md file is tracking which variables from json? And if I want to view and edit a variable from md file, the associated json field will also get updated too?" The director answered: the class folders outside `00_` are the live source, the `00_` folders are the index of classes with no station folder yet, and the md files are one-way mirrors today. Then asked how the owner wants to edit. The owner chose, verbatim: "Edit md, sync to JSON (Recommended)" (Q37).

| # | Item | Status |
|---|---|---|
| B30 | Q37: the md files can be edited. Each md line carries its address, a tool writes md edits into the station JSON and rebuilds the content file, `npm run check` fails if md and JSON disagree, and if both were changed the tool stops and shows the clash | todo |

The owner, 22:04 UTC, 7 December, verbatim: "So after this push, we would see one large json file with all the md files for each varaibles and axes?" Answered by the director. Then, verbatim: "Will old data files be removed or stored in a ORE folder and it will not affect the app running, presenting all the reading content? QA sweep after you are done with the entire database structuring and retire old files if not needed. If the new md and json file already recorded the reading data and migrate over to the new structure, the old ones can be deleted. What do you think"

The director's view, given to the owner (Q38): a copy whose every word is proved in a station JSON is deleted, not kept: the hand-typed copies in app code, the generated content modules of the six old tools, and the tools no longer needed. Git keeps their history. Retired words (`__ore` inside a station) and retired whole files (`Reading/Database/_archive/`) stay: they are the only place an old wording lives outside git history, they are small, and neither reaches the app, because the content file is built from live words only. Deletion happens only after the full QA sweep passes.

| # | Item | Status |
|---|---|---|
| B31 | After the last B26 batch: the full QA sweep (route, journey and schema sweeps, every route's text as Free, Seeker and Advisor against a baseline taken before B26, the dev link walk, the content check), then delete every copy proved redundant and list each deleted file with the station that holds its words | todo, after B26 |

The owner, 22:22 UTC, 7 December, verbatim: "Delete after the QA sweep that confirms no error with the new json database piped" (Q39). B31 stands as written: the deletion of the redundant copies waits for a QA sweep that passes with the app reading every reading word from the new JSON database through the content file. Retired words in `__ore` and `_archive` stay.

The owner, 22:54 UTC, 7 December, verbatim: "I expect once the builder land the new database and a QA sweep confirms the app still pipes the correct data, all the outdated folders will be removed" (Q40). This widens B31: after the sweep passes, the outdated folders go too, not only the code copies. The director's list: `Reading/Database/_archive/` (11 MB: the April profile page, 17 prompt field cards, 23 rewrite stations, 5 retired templated files, the old workbook) is deleted, git keeps its history, and the three prompt tools lose their fallback to it. Kept, because they are live, not outdated: `Reading/Database/Prompts/` (the generation harness reads it), `Rewrites/owner-northstar/` (the owner's north star), `datamap/`, `templates/`. The `__ore` areas inside station files are not folders and stay, under the owner's standing rule that retired content is kept, unless the owner says otherwise.

23:10 UTC, 7 December: B30 built in three local commits on `59773b90` (head `36afe2e0`, `work/22/`), not pushed. The 259 station md files carry an editable table of reading words, each with its key. `tools/sync-md-to-station.mjs` writes md edits into the station JSON (old word to `__ore` with provenance), stops on a clash (`--keep md` or `--keep json`), then runs the map steps and the content tool. The twin and map tools stop on an unsynced md edit or a hand-edited by_variable page (`--restore` keeps a copy). `npm run check` fails when md and JSON differ. All 537 to-write rows show in the md: 209 can be written now (the year families), 328 have no station key yet and show read-only with that reason. 71 of 71 proofs pass, the live build byte for byte main's. The check is running (`work/22check/CHECK.md`).

| # | Item | Status |
|---|---|---|
| B32 | Give the 328 to-write rows that have no station key a key of their own, so every empty archetype can be written from the md | done. Pushed ending `6ceacb57` (9 December) |

23:34 UTC, 7 December: the check of B30: FAIL on three paths that lose typed words with no message (`work/22check/CHECK.md`): M1 the sync's base goes stale when the twin tool holds, so a revert is undone. M2 a by_variable page is guarded only by its last line. M3 the twin tool deletes a file it did not write in its folders and overwrites notes in generated files. The director's ruling: no tool loses a typed word or file, and when in doubt it stops and names the file. The sync records its own base per word. Every generated file is guarded by a hash of the whole file as last written. The twin tool deletes only files it wrote and that still match. All four should fix mended too (a clash on a removed key, naming each code copy, listing every difference, the README, engine settings read-only). The builder mends, then a re-check.

00:48 UTC, 8 December: the re-check of B30: FAIL on two new paths (`work/22check/CHECK.md`). Every earlier path now keeps the word. R1: with the record of written files deleted or a row removed, a hand-edited view page is written over. R2: with the sync's base deleted, the twin tool writes over a changed twin header or note. Should fix R3: the code-copy check counts a word as written if it appears anywhere in the file. The director's ruling: a missing record never means safe. The tools compare an unrecorded file or word with what they would write and stop and name it on any difference. The code-copy check compares the exact place the audit cites, or says it cannot verify. The builder mends, then the same checker.

## B30 landed (8 December, pushed before a container restart, recorded 02:00 UTC)

Pushed in five commits ending `c30d6ec4`, after a FAIL, a second FAIL, and a third check PASS WITH NOTES (`work/22check/CHECK.md`). The owner can now edit the station md files under `Reading/Database/templates/by_axis/md/` and run `node tools/sync-md-to-station.mjs` in `Elementum_App`: the words go into the station JSON (the old word to `__ore` with provenance), the map and the content file follow, and `npm run check` fails if md and JSON disagree. 209 rows marked to write can be filled from the md today. No tool loses a typed word or file: every path the checker tried (records deleted or corrupt, drafts, clashes, 1,027 edits at once) kept the word and named it. How-to: `Reading/Database/templates/README.md`. Both deploys succeeded, elementum.life shows no dev bar, hook or map request. Left: one should fix (with the sync base missing, the tools blame a retired-word row on the owner, and a capital letter in one message), and a word whose copy still lives in code fails `npm run check` until its B26 batch.

The owner, 04:10 UTC, 8 December, verbatim: "What is your estimate in percentage how much left for this task?" The director: about 65% left, most of it B26. Then, verbatim: "keep going". To save time, round 2 of B26 (S1, S2, S3: station files for code-held words, no app file) starts beside L0, each in its own worktree, and rebases onto L0 when it lands (`work/BRIEF_S.md`, notes in `work/24/`).

The owner asked, verbatim: "Are you generating all the content for all the archetypes? Or just placeholders? I am wondering why it is taking so long". The director: no words are generated, the batches move words that exist and add marked empty rows, and most of the time is proof. Offered to group S4 to S8 under one builder and one check. The owner, 04:36 UTC, 8 December, verbatim: "Quality assurance matters, I want to make sure the new database structure doesn't affect both the written content and the app should also be safely running after" (Q41). The director's reading: no shortcut in the proof. The batches stay as planned, each with its own proof and a check by an agent that did not build it, the screen-by-screen proof on every batch that changes the app, and the full QA sweep (B31) against the pre-B26 baseline before anything is deleted.

05:11 UTC, 8 December: B26 round 2 (S1, S2, S3) built, merged into one stack and checked: PASS WITH NOTES, no must fix (`work/24check/CHECK.md`). 32 variables, 270 words moved into the station by script, 339 checks against the app code with 0 differences, main's 7,610 units unchanged, the live build byte for byte main's. Three generator tools that could drop or lose words were mended on the way (chapters, depth --adopt, stars --adopt). Words the app still reads from code are locked in the md. Being mended before the push: the lock also holds when the station JSON is edited by hand, one rule for the NOT_IN_STATION flag, the stars tool keeps its header. Words found only in code and never counted (the RelationMark line, the RELATIONS tone tags, the GATE_SPAN age words) are listed for the J batches.

## B26 round 2 landed (05:39 UTC, 8 December)

S1, S2 and S3 pushed in eight commits ending `572a3c2d`, after the check (PASS WITH NOTES) and a re-check of the mends (PASS WITH NOTES, `work/24check/CHECK.md`). 32 variables, 270 words, in the station by script, 0 differences against the app code. Locked in the md and from the JSON side until their screen batches switch. Under `Elementum_App/src` only the content file and the dev map copy changed, neither read by a live screen. Gates on the pushed head pass. Both deploys succeeded, and elementum.life shows no dev bar, hook or map request. Round 2 went ahead of L0, whose baseline was still recording: L0 rebases onto it. Note from the re-check: a person who deletes a lock base and writes a new one by hand can still turn an edited word green, which is a deliberate act, not an accident. A stray scratch file `/ids.txt` (outside the repo) was left by a builder: a safety check stops the director from deleting at the root, so it is left for the owner or the next container.

05:54 UTC, 8 December: round 3 of B26 started beside L0: S4 (tpl_almanac and tpl_compat keys, the 5 code-sourced (B) records, and `lock_whole_year` from S3), S5 (new tpl_journey and tpl_hour_finder), S6 (00_ station files, part 1). Notes in `work/25/`. The S brief now binds the round 2 lessons: `source.also`, the lock and its base, NOT_IN_STATION off, new keys beside `units`, every mode of every tool tested, uncounted words listed for the J batches.

The owner, 06:21 UTC, 8 December, verbatim: "Budget the token left and see if we can finish the left". The director cannot see the plan's remaining usage. Estimate from the agents' own counts: about 12M tokens for the rest of B26, 0.6M for B32, 1.5M for B31, 0.3M for B9 and small fixes, about 14 to 15M in all (plus or minus a third). Savings that keep the owner's quality bar (Q41): one checker a round, proofs on the routes a batch touches, resume an existing builder for a like batch from round 4, and new agents on Fable once it is back (9 December, 04:00 UTC). Work survives a stop: ledgers, nothing on main unchecked.
S5 built (`work/25/S5/`, commit `e1f537b3`, 8 variables, 42 words, two new station files tpl_journey and tpl_hour_finder). S4 built (`work/25/S4/`, 14 variables, 237 words, and the almanac tool's --adopt mended: on main it would drop every S4 key and lose 769 strings).

06:26 UTC, 8 December: S6 built (`work/25/S6/`, 14 variables, 244 words in 9 station files beside their cards in the 00_ folders, the map tools taught to read station files there). Round 3 is built: S4, S5, S6, 36 variables and 523 words. The S4 builder merges them into one stack (`work/25/R3/`), then one checker.

## Paused (06:37 UTC, 8 December)

The owner, verbatim: "I am at 90% of my weekly limit". The director asked how to spend what was left. The owner chose, verbatim: "Save work, pause (Recommended)". Then, verbatim: "Save the memory and track it please, we will resume the session tomorrow". All agents stopped. Built but unchecked work saved on branches, not main: `claude/wip-b26-R3` (round 3 merged), `claude/wip-b26-S4`, `-S5`, `-S6`, `claude/wip-b26-L0`. Where to start again: `RESUME.md` in this folder.

## Resumed (22:24 UTC, 8 December)

The owner switched the session to Fable 5.2 and said, verbatim: "Now resume on where you left off". New agents run on Fable. Everything in the container survived the pause. Started: the baseline second pass again (run by the director as a detached script, no agent waiting on it), the checker of round 3 on the merged stack `1482a04d` (`work/25check/`, it also covers the merge proofs the stopped builder had left), and round 4's two station batches S7 and S8 (00_ station files parts 2 and 3, `work/26/`), built on the round 3 stack because they need S6's tool changes. R1 waits for L0.

22:56 UTC, 8 December: the check of B26 round 3 (S4, S5, S6, head `1482a04d`): PASS WITH NOTES, no must fix (`work/25check/CHECK.md`). 74,389 checks over the 36 variables, 0 differences, 523 of 523 units, main's 7,880 units unchanged, every tool mode loses nothing, the lock holds from the md and the JSON side, the live build byte for byte main's. Being mended before the push: nine code places missing from `source.also` on five records (two on live almanac pages), and a few uncounted words missing from the J lists. Not done by the check: the dev build compare.

23:11 UTC, 8 December: S7 built (`work/26/S7/`, 10 variables, 125 words, 7 new station files, two map tool files changed for ten units keyed by no axis member) and S8 built (`work/26/S8/`, 10 variables, 182 words, 9 new station files in 00_NAMED). All eight S batches are built. The director's rulings on S8: the 11 engine-key places of BOND_KIND leave `source.also` for a field of their own that the lock does not wait on (Q35, the engine keeps its keys). The two words of energy_current typed as choice labels in onboarding and the two friend forms stay listed, and J4 switches those three screens.

## B26 round 3 landed (23:30 UTC, 8 December)

S4, S5 and S6 pushed in six commits ending `84d3016f`, after the check (PASS WITH NOTES, `work/25check/CHECK.md`) and the mend of its two should fix (nine code places added to `source.also`, six lines added to the J lists). The mend was read by the director: it changes only the five records and their generated views, and the content file is byte for byte the same as before it. 36 variables, 523 words, in the station by script, 0 differences in 74,389 checks, all locked. Gates on the pushed head pass. Both deploys succeeded, and elementum.life shows no dev bar, hook or map request. On main now: rounds 2 and 3, 68 variables and 793 words. S7 and S8 (round 4, built) now merge onto main for one check. S8's dev build compare: 336 of 338 files the same, the two others the dev map data and sw.js.

00:17 UTC, 9 December: the check of B26 round 4 (S7, S8, head `27885547`): PASS WITH NOTES, no must fix, six should fix (`work/26check/CHECK.md`). The builder mends five before the push: four code places of pillOf added to `source.also`, `engine_keys` checked by the loader, the four rarity words no reading can lead with marked out of reach, NOT_IN_STATION taken off the 457 page bindings whose variable is now in the station (with a loader check so the two cannot drift), and two gaps of `members_beside_axis`. The sixth is the director's: J4's file list gains the three screens of energy_current (`work/21/PLAN.md`, section 10). The baseline's second pass stopped at 36 and 34 of 81 when the container's worker restarted, and was started again (it reads back finished jobs).

## B26 round 4 landed (01:12 UTC, 9 December)

S7 and S8 pushed ending `296945cc`, after the check (PASS WITH NOTES, 53,791 checks, 0 differences) and the re-check of the five mends (PASS WITH NOTES, `work/26check/CHECK.md`). 20 variables, 307 words. All eight S batches are on main: 88 code-held variables and 1,100 words now have their station JSON and md, each copied by script, proved against the app code, locked until its screen switches. Gates on the pushed head pass, both deploys succeeded, elementum.life shows no dev bar, hook or map request. Left for a later batch: two failure messages (a `members_beside_axis` fault at the content tool and lockBase) name the fault under a raw trace. Next: L0's check once the baseline's second pass ends, then R1 and the rounds that switch the app.

01:13 UTC, 9 December: started on Fable while the baseline's second pass runs (53 and 46 of 81): an agent that finishes L0 (rebase onto main in `wt23b`, the baseline closed and checked, the controls and L0's proof, notes in `work/23/`), and the builder of B32 (a station key for each row marked to write that has none, `work/27/`).

01:24 UTC, 9 December: L0 is rebased onto main (gates pass, live and dev builds byte for byte main's). The L0 agent found the baseline's second pass repeats the first's fault: route start screens caught on the "A MOMENT…" fallback while the app core chunk is parsed (live 38 screens in 23 of 58 jobs, dev 60 in 30 of 49). The director's ruling: fix the tool (a still screen shows no fallback), prove it under load, stop the pass, delete only the jobs holding a mid-load screen, walk them again, and at the end scan every job of both builds for the fallback.

01:53 UTC, 9 December: B32 built (`work/27/`, three local commits ending `910d46f3`, not pushed): all 328 rows of 11 planned variables in 62 station files have a key holding null, all 537 rows marked to write are writable from the md, the map, templates and station rows agree at 537. No word written, the content file unchanged. The builder found that a planned variable's word typed in the md would enter the content file. The director's ruling: a planned variable's words stay in the station and out of the content file until its status in the map becomes live. The builder applies its patch and proves the flip both ways, then one checker.

02:14 UTC, 9 December: the L0 agent proved the fallback fix under load (six jobs, 0 fallback screens, one job's walk from 56 to 224 screens) and found two more faults of the same family in the old passes: (a) after a tap to another route the old screen's words kept under the new address (live 19 screens in 17 of 65 jobs, dev 9 in 4 of 58), (b) on a starved page, words missing or early on a screen that looks sound, about 1 to 2 screens in 1,000, which no scan of kept jobs can find. The tool now waits out both. The director's ruling: the whole baseline is walked again with the final tool, one tool version, about 4.5 hours as a detached script. L0 does not wait for it: once the third proof is clean the tool is committed, L0 proves itself against a main build and goes to its check. The baseline is closed as a last separate step.

02:46 UTC, 9 December: the check of B32 (head `f3ed3566`): PASS WITH NOTES, no must fix (`work/27check/CHECK.md`). Being mended before the push: a null key filled by hand in the JSON leaves its row and the counts stale with every check green. `planned` typed on a live variable would let a content rebuild drop its words: the content tool will never drop a variable or unit the committed file holds unless the run names it. The READMEs say what going live takes.

The owner, 03:03 UTC, 9 December, verbatim: "Why this database restructure is taking incredibly long? it's been days!" The director answered plainly: the job changed size on 7 December (from folders and templates to rewiring how the app gets its words), the process is heavy (build, check, mend, re-check, every note mended before a push), the baseline was taken three times because the capture tool had faults the director should have proved on a small sample first, L0 was left blocking the app batches for over a day, and the pause and four container restarts. Asked how to go on. The owner chose, verbatim: "Faster rewiring (Recommended)" (Q42): about 6 larger batches by app area, three at a time, the full screen-by-screen proof and one independent check a round, minor notes saved for one cleanup at the end.

03:05 UTC, 9 December: the faster rewiring is planned (`work/21/PLAN.md` section 11, `work/BRIEF_G.md`, minor notes kept in `work/CLEANUP.md`). Wave 1 started on Fable, three builders beside each other on top of L0's frozen commits (`29903c08`): G1 (R1 to R5, the reading content modules), G2 (R6 to R9, positions, journeyData and the reading resolvers), G3 (R10, R11, E1, J3, the Almanac whole). Notes in `work/28/`. L0's own proof and the full baseline run on. B32's mends run on.

03:29 UTC, 9 December: the machine is overloaded (load 38 on 4 cores: L0's proof, the baseline, three builders and B32's gates at once, and B32's gate run was stopped at its 15 minute limit before the push). The director paused the baseline's third take (not on the critical path until B31, resumable with `scratchpad/L0b/run_baseline3.sh 1`, finished jobs are read back) and runs B32's gates again with a longer limit.

03:31 UTC, 9 December: G1 found a fault in L0's chunk rule: as soon as a module of the `content` chunk imports the loader, the content file joins that chunk (2,343 KB, over the 2 MiB precache line) and the start-up load goes from 803 KB to 3,148 KB, while the size guard stays green because no chunk is named reading-content any more. G1's fix (chunk groups with priorities) keeps the start-up load at 806 KB, and main's source built with it is byte for byte main's live build. The director's rulings: G2 and G3 take G1's block as it is, L0 takes it too as its part 4, and L0's guard fails when the reading-content chunk is missing, when a precached file passes 2 MiB, or when the start-up load grows past a stated limit.

03:51 UTC, 9 December: the container ran out of memory (about 150 browser processes of the L0 proof and three G builders at once) and restarted, the fifth restart. The director's fault: three builders and a proof were let loose on a 4 core, 15 GB machine with no limit on captures. Mended: a machine-wide limiter (`scratchpad/capture-slot.sh`, 2 slots, `--par 2` at most) that every browser run goes through, written into the rules, sent to G1, G2, G3 and the L0 agent. Committed work survived in every worktree. L0's agent was resumed. B32's gates run again.

## B32 landed (04:05 UTC, 9 December)

Pushed in five commits ending `6ceacb57`, after its check (PASS WITH NOTES, `work/27check/CHECK.md`) and the mend of its three should fix. All 537 rows marked to write can be written from the md. A planned variable's words stay in the station and out of the content file until it is made live. The content tool never drops a unit the committed file holds unless the run names it (`--drop`). Gates on the pushed head pass (the last rebase before the push took in notes only). Both deploys succeeded, and elementum.life shows no dev bar, hook or map request. Under Q42 the mend was not sent back for a re-check: the wave 1 checker reads it with its own work.

04:21 UTC, 9 December: B32 landed, see above. Wave 1: G1 (8 commits), G2 (7), G3 (4) and L0 (4 parts on main, final gates pass) have their code committed and are in their screen walks. G1 found the capture limiter unfair (a chain of captures kept its slot, G1 waited from 03:53 with no screen walked): the director made it a first-come ticket queue.

The owner asked, 9 December, verbatim: "Is the database file: one json and structured md files axis by axis, vars by vars have been built?" The director: yes, on main. One content file (8,710 units of 282 variables, check current), 284 station JSON and md pairs in 16 axis folders (8,147 editable words, md check agrees), one JSON and md page for each of 402 variables. Not finished: the app does not read the content file yet (wave 1 in its proof), 233 units out of reach, 537 slots to write. Not confirmed file by file: that the 360 `.template.json` cards have their readable page in `by_variable/md/`.

The owner, 9 December, verbatim: "keep going, and after a final QA sweep, retire the temp folders with 00_ before them" (Q43).

- The folders: `by_axis/{json,md}/00_NAMED/` (73 named sets), `00_NEW_AXES/{1_TO_WRITE,3_PART_ONLY}/`, `00_NO_AXIS/`.
- The director's reading, to be confirmed by the owner before the move: these folders hold source words the app will read (Q34 put station files there), so retiring them means no folder is left with `00_` before its name and every station file and card in them moves to a plain axis folder of its own name (`00_NAMED/STAR/` becomes `STAR/`, and so on), with the map, the content file, the md twins and the by_variable pages following by tool. No word is deleted. `00_AXES.md` (the index page) is a file, not a folder.
- When: after B31's QA sweep passes, as its own batch (B33), then one more content check and screen compare, because every station path changes.
- This settles judgement call 50 (the choice of `00_NAMED/`): the holding folders go.

| B33 | Retire the `00_` holding folders (Q43): move every station file and card under `00_NAMED/`, `00_NEW_AXES/`, `00_NO_AXIS/` to plain axis folders, by tool, no word lost, after B31 | waits for B31 |

The owner, 9 December, verbatim: "Yes, move them to plain axis folders, no words deleted" (Q44). The director's reading of Q43 is confirmed: B33 moves every station file and card under the `00_` folders to plain axis folders by tool, deletes no word, and runs after B31's QA sweep.

06:50 UTC, 9 December: L0 reported and is frozen for its check (`scratchpad/wt23b`, five commits on main, head 9189dd6a, not pushed). Its builds are byte for byte main's. Proof on c08: live 1,628 of 1,628 screens the same at three tiers, dev 937 of 937 at Free with the part 5 tool, planted word caught on 219 screens. Part 5 is new: under load two walks of the same bytes differed on 8 of 1,738 screens (the share card's status line, a year wheel still scrolling), so the tool never taps "Share to" and counts a scroll as a change. The director's ruling on pixels and the plan of the merged stack: `work/28/MERGE.md` (text is the gate, pixels are read against the control and by box pattern). A trial merge of the four heads shows the expected conflicts only (generated files, the two tools, `tpl_almanac`, the docs). The baseline stays unstarted until wave 1's walks end: one baseline capture holds a slot for its whole run.

07:12 UTC, 9 December: L0's check (`work/28/L0check/CHECK.md`, a checker that built none of it): FAIL on the proof tool only. Passed, built and run by the checker itself: both builds byte for byte main's, all gates, the chunk rule and the size guard (red on the old rule even with `--no-content-yet`), the loader (no path to a wrong word), and B32's three mends. Must fix in `tools/qa-words-same.mjs`: M1 with `--control` a real word difference can be forgiven and the run ends green, M2 a route that cannot be opened is skipped in silence (dev build: `compat-reveal` never walked), M3 a job is read back with no check of the dist's bytes. Seven should fix (the 120 screen cap, coverage, placeholders, the never list, empty runs, `sizes` in no gate, no loader test in `npm run check`).

The director's rulings:
- L0 mends all of it as part 6 (the same builder, resumed). The baseline is still at 0 of 81, so it is taken once with the part 6 tool.
- G1, G2, G3 cut their remaining walks, read their compares by the `text:` line and the raw list (not the exit code), name every screen set aside as noise, and report. Their own walks are evidence, not the gate.
- The gate for the push of wave 1 is one whole walk of the merged stack with the mended tool, live and dev, main against the stack, each differing screen walked again and read by hand.
- Noise rule for `--control`: a difference is noise only when the control holds the screen and B's text equals A's or the control's. Every forgiven screen is printed by name.

G2 reported (9 December): frozen at `scratchpad/wtG2` head ae47ed88, eight commits of its own, gates green. Values: 0 differences over 117 cases (1,439,844 leaves) and 3,000 more births. Screens, c08, old tool: live 1,628 with 1,626 the same and the other 2 the same on a second walk, dev 2,549 with 2,542 the same and the 7 named (six share sheet status lines, one year wheel, no reading word). Planted break caught. Not walked: `compat-reveal` on dev, any chart but c08, taps past the 120 cap. The director accepts its three choices: uncounted words stay for `work/CLEANUP.md`, `archetypeSchema.js` unchanged, four lines of `qa-depth-golden.mjs`. Start-up load 802.71 KB to 802.89 KB.

G1 reported (9 December): frozen at `scratchpad/wtG1` head bf635048, eight commits of its own (the first, 30a299ba, is the chunk rule L0 already carries), gates green. 71 variables switched in 15 files, 140 more words unlocked (960 left). Values: 72 of 72 exports byte for byte, resolvers and the Mentor payload on 27 cases byte for byte. Screens, c08, old tool: live 1,627 of 1,628 the same (the seeker month page read before its reader bar came on, identical in three walks of the route alone), dev Free and Seeker 1,733 of 1,738 (four share card status lines, one year wheel). Planted break caught. Not walked: dev Advisor, any chart but c08, `compat-reveal` on dev. Start-up load 802.71 KB to 806.23 KB.

| F19 | For the owner, found by G1: `Elementum_App/workers/llm/index.js:65` calls 丁 "The Ember". The station says "The Candle". No word changed by the director. | open, owner's call |

The merger starts now on G1 and G2 over L0's head 9189dd6a (`work/28/MERGE.md`). G3 and L0's part 6 join when they are frozen.

The merged stack, first pass (9 December): `scratchpad/wtW1` head c864ae58, L0 part 5 then G1 then G2, 16 commits. Every conflict was in a generated file and was rebuilt by its tool, no tool asked for `--drop` or lost a word. Proofs by values: the content file holds every unit of both batches with the same words (8,715 units), 0 station leaves or md lines of either batch missing, G1's 72 exports and G2's 1,439,844 leaves byte for byte main's on the stack. Gates all exit 0, `sizes` green with no flag. Live build against main: start-up load 802.71 KB to 806.23 KB (limit 900), a new `reading-content` chunk of 1,427 KB (404 KB gzip), the old `content` chunk 1,260 KB to 819 KB, precache 3,177 KiB to 4,124 KiB until the old generated modules retire in G6. Not done yet: any screen walk of the stack, G3, L0's part 6.

07:40 UTC, 9 December: L0's part 6 is frozen (`scratchpad/wt23b` head c5ebc96f, six commits on main, both builds still byte for byte main's). M1, M2, M3 mended: a difference is set aside only when the control holds the screen and B reads what the control reads, each printed with the three reads. A route not walked gives exit 1 (`compat-reveal` now opens on dev, 21 screens). Each job records the capture logic version, the dist digest and the scope. All seven should fix done: `sizes` runs after every build, a loader test (29 checks) and the tool's self test (22 tests) are in `npm run check`, a miss is loud in dev builds. Left: the cap of 120 screens (named in the output now), timers of 1.4 to 3.3 s not waited for, `upgrade-welcome` not walked on live. The baseline worktree is repinned to part 6, still 0 of 81.

The cold open load, gzip, from the new `sizes`: main live 797 KB whole (app core's part 557 KB). G1's stack alone 1,085 KB whole (843 KB), because the content file (404 KB gzip) ships beside the old generated modules that unswitched screens still read. The watchdog of `App.jsx` (30 s) is sized by its comment for about 730 KB. The director's ruling: the merged stack's number is measured (it is lower than G1's alone: G2 took 440 KB raw out of the old chunk) and reported to the owner before the push. It falls with each wave and ends below main's when the old modules retire in G6.

Now: the merger rebases the stack onto part 6 and runs every proof again. The checker of L0 checks the mend (`work/28/L0check/CHECK2.md`). G3 is finishing its cut walks.

G3 reported (9 December): frozen at `scratchpad/wtG3` head ad3d16be, six commits of its own, gates green. The Almanac reads the content file: 56 `tpl_year` and 25 `tpl_almanac` variables, 24 code-held records, 18 J list words moved into the station by script, one new variable `code.almanacResolve.who`. The engine keeps its keys (Q35) and the Almanac prints the station word for each. Values: 6,709 keys and 12,114 resolver outputs, 0 differ. Screens, read with no forgiving: dev 2,676 of 2,676 on 14 cases, live 541 of 542 on the quick cases and 3,002 of 3,003 on all 27 at part 4 (both the seeker month page caught before its reader bar, equal to the control). Planted break named on 196 screens. Pixels not closed: 11 of 542 live screenshots over the control, noise shaped. Start-up load 802.71 KB to 802.86 KB. The merger adds it to the stack after the rebase onto part 6.

08:10 UTC, 9 December: the merged stack of wave 1 is whole: `scratchpad/wtW1` head 8cb8ac27, L0 part 6 then G1, G2, G3 (26 commits), every gate green with the strict size guard. Proofs by values on the stack, all 0 differences: G1's 72 exports, G2's 1,439,844 leaves and 3,000 more births, G3's 6,709 keys and 12,114 outputs. The content file holds 8,733 units of 283 variables, every unit of each batch with the same words. 285 station files, none lost, one merged by leaves (`tpl_almanac.json`, every word of both sides). The merger's own changes: four locks went with their last code place (21 words, 456 locked words left on 40 records, none in a file wave 1 changed), one cited line, `postbuild` strict.

The cold open, gzip, measured on the stack: live 796.97 KB to 991.72 KB whole (the app core's part 556.89 to 749.20), dev 949.38 to 1,021.68. Start-up load 802.71 KB to 806.58 KB raw. The old `content` chunk fell from 1,260 KB to 537 KB raw. The watchdog question is with the checker (item 7 of its brief).

Open, for wave 2's briefs or a small mend: a dev build of the stack writes 306 distinct "no unit at" lines to the console (the batches were built before part 6 made a miss loud and do not pass `{ optional: true }`). The values are main's. The checker judges a sample.

Running: the gate walk (main's side started 07:43, the stack's side queued behind it, then the Almanac routes on the quick cases: `scratchpad/W1/run_gate_rest.sh`), the checker of the stack (`work/28/W1check/CHECK.md`), the checker of L0's mend (`work/28/L0check/CHECK2.md`).

08:16 UTC, 9 December: the check of L0's part 6 (`work/28/L0check/CHECK2.md`): PASS WITH NOTES, no must fix. Every fault of the first check is mended, seen by the checker's own runs, the builds are still main's to the byte, and the new tests go red when a fault is put back. Six should fix, all in the proof tool's compare and bookkeeping (a control of other bytes or scope, the count of screens set aside, a run with no logic record, the hand bumped logic number, a stopped job kept). The director: they are mended as part 7 on top of the stack in `scratchpad/wtP7`, tool only, no re-check (a small mend after a passed check), and the gate's compare is read with no control and every differing screen by hand, so none of the six can hide a difference in this gate. On the checker's advice the three reading routes are walked again with the cap raised from 120 to 400 screens, main and the stack, live, Free and Advisor (`scratchpad/W1/run_gate_cap.sh`).

Part 7 of L0 is frozen (9 December): `scratchpad/wtP7` head 6388ec45, one commit on the stack 8cb8ac27, the proof tool and its self test only, nothing under `src`, both builds the stack's to the byte. The six should fix of CHECK2 are mended: a control of other bytes or scope is refused, the last line counts the screens set aside, a run with no logic record fails, the logic number is pinned to the sha1 of the walking code (it stayed 6, so the gate walk's jobs stay readable), a stopped job is not kept. Self test 41 tests. Not done: a run with no browser of the capture's own exit 1. The push of wave 1 is the stack plus this commit.

08:40 UTC, 9 December: the check of the merged stack (`work/28/W1check/CHECK.md`, a checker that built none of it): PASS WITH NOTES, no must fix. Run by the checker: all gates, the walked dists are the head's bytes, the value proofs load main's real modules and go red on planted words, the content file against main's has 23 units added and 0 removed or changed (each of the 23 byte for byte a string main typed), no reader can run before its words, and of 4,932 misses traced by script 0 are a word main shows that the stack loses.

Five should fix. The director's rulings:
- S2 STOPS THE PUSH. The live build of the stack ships the year reading (`tpl_year`, 1,225 units, 121 KB gzip of the 192 KB growth) that main's live build dropped. Unreleased words would be fetchable from elementum.life, against the owner's rule that the live site stays the older version. Mend: the year units go to a part of their own that only the year readers import, so the live build drops it, with a gate that the live dist holds no dev only unit, and a script that proves every reading word in the stack's live dist is in main's live dist.
- S4: the six probing call sites pass `{ optional: true }` (the 306 console lines of a dev build).
- S1: the locks of `ELEMENTS` and `K2_FUNCTIONS` go back on (typed copies are still printed in six places).
- S5: the checker's `frames.mjs` (718 Almanac frames against main's typed expressions, 0 differ) joins the kit.
- S3: the watchdog stays as it is, since the year part leaving the live build should bring the app core's part back under the 730 KB it is sized for. The checker's judgement on the size was "push as is" even before that (a trip is one reload then a wait, a first time visitor never meets it).

The mend is with L0's builder in `scratchpad/wtP7` (on part 7). The stack's side of the gate walk was stopped at 08:29 (its dist changes with the mend) and starts again from the mended builds. Main's side stays valid and goes on: A_live whole, A_dev on its last tier, the reading routes at the raised cap walking, the Almanac routes on the quick cases queued. The mend gets its own check by the stack's checker.

08:55 UTC, 9 December: the builder's wider test (`work/28/W1/scripts/live-words-in-main.mjs`, every unit the stack's live build ships held against main's live dist) found more than the year: of 8,733 units, 1,258 are words only main's dev build holds (`tpl_year` 1,199 and 59 more in 12 code-held variables of the day metrics, the Compatibility and Almanac DP2 screens), 165 are lines main builds from smaller pieces, 8 are frames with no typed letters. The director's ruling: all 1,258 leave the live build by reachability (a dev only part read through its own module, no flag in the loader), which units are dev only is recorded in the map and read by the content tool, the 173 others pass only through an exact list that names main's file and line, and a `postbuild` gate fails a live build that holds a unit marked dev only.

09:05 UTC, 9 December: the mend of the stack is frozen: `scratchpad/wtP7` head 37779ec7 (part 7, then S2, S4, S1 on the stack 8cb8ac27). The content file is in two parts: `reading-content.json` (7,409 units, what the live build ships) and `reading-content.dev.json` (1,324 units, read only through `src/content/readingContentDev.js`, a chunk of its own in the dev build). The marks are in the map (`dev_only` on 66 variables, `dev_only_units` on 3 mixed ones). The live build's words against main's live dist: 7,409 units ship, 0 dev only, 0 not explained (6,927 word for word, 106 by the typed parts of a fill-in line, 213 under four letters, 163 built from pieces and on a list of 13 entries with main's file and line). A `postbuild` gate fails a live dist that holds a dev only unit (red on the old `dist_w1_live`). Console miss lines of a dev build: 306 to 0. Gates all green, every value proof 0 differences against main.

The cold open of the live build, gzip: main 796.97 KB, the stack before the mend 991.72 KB, now 870.54 KB (the app core's part 556.89, 749.20, 627.48: back under the 730 KB the watchdog is sized for, so S3 needs no change on live). The dev build's app core part is 781.06 KB.

Running: the stack's side of the gate walk from the mended builds (`scratchpad/W1/run_gate_B.sh one|two`), main's last walk (the reading routes at the raised cap), and the check of the mend by the stack's checker (`work/28/W1check/CHECK2.md`).

09:25 UTC, 9 December: the check of the mend (`work/28/W1check/CHECK2.md`): PASS WITH NOTES, no must fix. The worst fault is not there: no unit marked dev only is read by a live screen, derived three ways without the marks (the readers all stand behind the DP2 door, main's live dist parsed holds none of the dev words but 52 coincidences, and the value proofs with the dev part withheld equal main). The two files joined are the old file to the unit, the gate is red on the old live dist and green on the new, the dev link's values hold, S4 and S1 agreed. Main's side of the gate walk is whole: four captures, each passes the tool's `check`.

Two should fix, which the checker would leave for wave 2. The director mends both now, because the push should hold no dev only word at all and the cost is a restart of the stack's walks (15 minutes in):
- T2: one dev only unit is still in the live part (`code.AlmanacViews.CUE`, `label > read`, ". Read it"). The builder's word test passed it by chance. It is marked and its reader moved to the dev door, and the word test becomes strict (a unit is a whole string or template of main's live code, parsed).
- T1: the kit runs the value proofs once more with the dev part withheld, so a live reader of a dev only unit (a blank on elementum.life, none today) is seen. Both proofs join the list every batch gives in `work/BRIEF_G.md`.
A small mend after a passed check: no further check, the gate walk reads the new builds (`dist_w3_*`).

09:45 UTC, 9 December: the last small mend is frozen: `scratchpad/wtP7` head 6416a8e6. The live part holds 7,408 units, the dev part 1,325 units of 70 variables, the digest of the whole unchanged. The strict word test (main's live dist parsed, a unit is a string to the character, a template with the same typed parts, or on the list): 7,408 units ship, 7,130 strings, 67 templates, 211 on a list of 33 entries with main's file and line and pieces, 0 not explained, 0 dev only. Before the mend it found the one unit (". Read it") and no other. With the dev part withheld the value proofs equal main (G1 72 of 72, G2 0 differences, the Almanac 0 of 9,225). Gates green. `dist_w3_live` differs from `dist_w2_live` in the content chunk only (the other 30 files name its hash). `work/BRIEF_G.md` has the two new proofs every batch gives (7 the live word test, 8 the withheld part run).

Accepted by the director, for `work/CLEANUP.md`: two units of `code.DomainsViews.claim` in the live part end with a full stop that main's live lines do not print (the stop is typed in a file the live build drops). The words are main's live words. The gate walk shows whether any live screen prints the stop.

The stack's side of the gate walk started again from `dist_w3_*` (both chains, `scratchpad/W1/run_gate_B.sh one|two`).

09:55 UTC, 9 December: wave 2 started on the frozen stack of wave 1 (6416a8e6), so it builds while wave 1's gate walk finishes: G4 (E2, J4: the engine tables of metrics and depth, Compatibility, Codex, profile, hour finder, chart card, onboarding, the friend forms) in `scratchpad/wtG4`, notes `work/29/G4/`, and G5 (J1, J2: the Reading and Guidance screens, and the typed copies of the two locked variables the checker named) in `scratchpad/wtG5`, notes `work/29/G5/`. Their brief is `work/BRIEF_G.md` with its wave 2 note (what wave 1 learned: the dev only part, optional probes, the live word test, the withheld part run, no browser run until the slots are open). They rebase when wave 1 lands on main.

16:30 UTC, 9 December: the Fable limit was reached (resets 16 December, 04:00 UTC). The owner switched the session to Opus 5.5 and said "Try again". The two wave 2 builders had stopped after reading only (worktrees clean at 6416a8e6). They were started again on Opus 5.5 from briefs written as files (`work/29/COMMON.md`, `work/29/G4/BRIEF.md`, `work/29/G5/BRIEF.md`), so a stopped builder can be replaced from the file. Commit trailer from now: `Co-Authored-By: Claude Opus 5.5`.

THE GATE WALK OF WAVE 1 (main 's builds against the stack 6416a8e6, part 6 tool, every capture `check` sound, compares in `scratchpad/W1/cmp/`, read with no control):
- Dev, c08 three tiers: 2,616 of 2,616 screens the same byte for byte.
- Live, c08 three tiers: 1,627 of 1,631 the same, 4 differ, 1 only in the stack: three year wheels a row apart (onboarding step 1, the friend form twice) and the seeker month page caught before its reader bar (with the one tap that follows from it).
- Live, the Almanac on the quick cases: 540 of 542, 2 differ, 1 only in main: the same month page the other way round (main's walk caught it, the stack's did not), and c13's chapter sheet read before its content.
- Live, the reading routes at a cap of 400, Free and Advisor: 2,377 of 2,380, 3 differ: the advisor domain sheet read as "Tap to go on" in one walk and with its content in the other, both directions.
No reading word differs in any of them. Every differing screen is walked again on both sides (`scratchpad/W1/run_rewalk.sh A|B`) and read by hand before the push.

17:15 UTC, 9 December: THE GATE OF WAVE 1 IS PASSED. Every screen that differed was walked again on both sides (`scratchpad/W1/cmp/rw1..4.txt`): onboarding step 1, the seeker month page and the friend form, c13's today page, the advisor reading and reveal at a cap of 400. 873 of 873 screens the same byte for byte, 0 only in one run. So every difference of the gate walk was the walk's own timing, and no reading word differs anywhere. The screenshots over 1% of the frame (the month page 21.6%, c13's chapter sheet 18.0%, the advisor domain sheet 2.7%) are exactly those screens. Every other screenshot differs by at most 0.6% of the frame, as main against main does.

The push: the stack 6416a8e6 rebased onto origin/main in `scratchpad/wtPush` (37 commits, no conflict, the app tree outside the notes equal to the walked stack's). Gates run again there, and its two builds must be byte for byte the walked dists (`scratchpad/push1/gates.log`). Then push, both deploy runs, the site check.

## Wave 1 landed (17:18 UTC, 9 December)

Pushed as `13384e5e` (37 commits: L0 parts 1 to 7, G1, G2, G3, the merger's commits, the mends S2, S4, S1, T2), rebased onto the notes of main with no conflict and the app tree equal to the walked stack. Gates on the pushed tree, all exit 0: eslint 0 errors and 91 warnings, `npm run check`, the four map steps (wrote 0), content and md checks, both builds with the strict `sizes`, 0 dev markers in the live dist, tree clean. Both builds byte for byte the dists the gate walk read (live d0803d7d, dev 92a52c3a). Deploy elementum.life: success. Deploy elementum-dev: success. elementum.life serves the pushed build: `index.html`, `sw.js` and the `reading-content` chunk byte for byte the dist. The site check: no dev bar, no dev requests.

This is the first push that changes what elementum.life runs: the reading content modules, the resolvers and the Almanac now read the one content file. Every word and every screen walked is the same as before. Live cold open 796.97 KB to 870.54 KB gzip (it falls with each wave and when the old generated modules retire in G6). The words only the dev build prints are in a part of their own that the live build does not ship.

Next: wave 2's screen walks (G4 done but its screens, G5 building), and the baseline of B31 started on one slot now that the gate walk is over.

G4 reported (9 December, done but its screens): `scratchpad/wtG4`, six commits. The engine words of stars, structures, the hour finder, the Codex, the hour chip, `stand_words`, `energy_current` read the live part. The compat facts, labels and `TIE_WORD` and the onboarding's `energy_current` join the early slice (`compatMetrics` is in the start-up load). The day metrics and CompatB1 words read the dev part. 21 J list words moved by script, 20 locks off (151 locked words left on its side). Values: the engine on 400 charts 0 differ, 313 rendered states live and dev byte for byte, planted words caught, goldens and `almanacCopy` pass, proofs 7 and 8 pass, 0 dev console misses. Start-up load 808.14 KB to 811.19 KB, app core 627.48 KB to 627.77 KB gzip. Walking its screens now (c08, three tiers, every route, live and dev, against the gate walk's walks of main as it is).

G5 reported (9 December, done but its screens): `scratchpad/wtG5` head 907a37d6, seven commits, rebased on main. 22 variables switched (all live but the dev only forms of `DomainsViews.claim`), 12 new J variables (11 live, `life_key` dev only). Units 7,438 live and 1,335 dev, against main 0 changed and 0 removed. 14 locks off (385 left), the others kept because printed copies remain in files no wave 2 batch owns (named). Values: every kit proof 0 differences, 8,019 static renders a design, dev all the same, live the same text but 1,218 renders split into other text nodes at `DepthViews.jsx:307`. The director: mend it as G3 did (it shows as one-word pixel boxes), then walk. Sizes: cold open 870.54 KB to 826.03 KB gzip, app core 627.48 to 582.97, the old `content` chunk 537 KB to 376 KB raw. One tool outside its list: `export-reading-templates.mjs`, 5 lines (its check accepts `journeyWords.js`): for the checker.

The QA baseline was paused at 7 of 81 live jobs (17:40) so G4 and G5 walk side by side. It resumes with the same line when wave 2's walks end.

### 2026-12-09: G4 screen walk passed (head a93590a3 on main 75c51161)

- Rebased with no change to either build (byte for byte `dist_g4_live`, `dist_g4_dev`).
- Walk: c08, three tiers, every route, against `W1/gate/B_*`, `--lines all`, no control.
  - Live: 1,632 in both, 1,631 the same, 1 differs, 0 only in one run. The one (`c08|seeker|app-pillars|…Life Chapters ›#0`) is the hint screen read early on one side. Rewalked on both sides: 3 of 3 the same.
  - Dev: 2,616 of 2,616 the same.
- Planted break ("Discover your true hour") caught on `c08|free|chart-resonance|`.
- Pixels, read: live 126 differ (main vs wave 1 gave 88), largest 0.60% apart from the hint screen. Dev 206 (159), largest 0.53%. The boxes that repeat (Codex column, compat measures tile, friend form year wheel) repeat the same way in main vs wave 1. Nothing over 1%.
- Report: `work/29/G4/SUMMARY.md`. Walks: `scratchpad/G4/walk/`.
- Disk: the scratch disk hit 99% during G5's walk. I removed 14 worktrees of landed batches and 10 scratch folders from before wave 1 (all landed work, no repo file touched). 24 GB free.

### 2026-12-09: G5 screen walk passed (head 9cd19836 on 533dbb9c)

- The text-node split at `DepthViews.jsx:307` is mended by `seatHeadParts` in journeyWords.js (cuts the station line by shape, no word typed). SSR proof: 8,019 of 8,019 renders with the same markup.
- Walk: c08, three tiers, every route, against `W1/gate/B_*`. Live 1,632 of 1,632 the same. Dev 2,616 of 2,616 the same.
- Planted break ("When it arrives") caught on `…> button:Read Metal, your Order#0`.
- Pixels, read: live 157 (wave 1 control 88), dev 204 (159). One dev box (the "Ask your Mentor" heading of the upgrade modal, not a G5 file) sat on 12 screens. Rewalked with screenshots: it moved to another screen, walk noise.
- Sizes: cold open 826.11 KB gzip (main 870.54), app core 583.04 KB, old content chunk 376.27 KB raw.
- Report: `work/29/G5/SUMMARY.md`.

### 2026-12-09: wave 2 merge started

- Brief: `work/29/MERGE2.md`. G4 and G5 share no app source file. They share generated files and one station (`code.AlmanacViews.CODEX_NOTE` and its md twin), the map records and the REA docs.
- The QA baseline resumed at 7 of the live jobs, one slot.

### 2026-12-09: wave 2 merged (head b3de6e95 in scratchpad/wtM2, 16 commits on 008f0eaa), check and gate walk started

- Merger report: `work/29/M2/SUMMARY.md`. Two conflicts, both in variables.json on code.AlmanacViews.CODEX_NOTE, both kept. No reading word changed by both sides.
- Content units against main: live 21 (G4) + 30 (G5), dev 10 (G5), eager 70 (G4), 0 other. 8,794 units.
- Locks 466 to 63. CODEX_NOTE came off on the stack: each batch kept it for the other's typed copy, and the stack has none left.
- Values: engine 303,762 leaves 0 differ, SSR 313/313, G5 render 8,019/8,019, proof 7 exit 0, proof 8 0 differ except dayMetrics of G1's resolvers with the dev part withheld (dev-only page, the same line as G4's own proof 8).
- Gates all green. Dists: live 1b65c1ad7e04, dev 53cc6524cb88. Start-up 811.19 KB, app core 583.33 KB gzip. Dev app core 736.96 KB gzip (warning over 730, not a failure: sent to the checker).
- Checker: `work/29/M2check/CHECK.md` (running).
- Gate walk: `scratchpad/M2/run_gate2.sh` (c08 three tiers live and dev, plus the reading routes to 400), out `scratchpad/W1/gate/M2_*`, against `W1/gate/B_*` and `Bc_live`. One slot, beside the baseline.

### 2026-12-09: the check of wave 2: PASS WITH NOTES (`work/29/M2check/CHECK.md`)

- No must fix. One should fix, S1: G5 took the lock off `code.positions.DOMAIN_TAXONOMY`, but the eight domain names are engine keys (`positions.js:32`, matched in `domainsResolve.js:103` against RULING). An edit in the md twin passes the lock, content and map checks and breaks the domain pages (`qa-domains-coverage` in `npm run check` catches it before a deploy). Ruled: put the lock back as on main (no app change). The merger mends it, with the CODEX_NOTE notes sentence that contradicts itself.
- Confirmed by the checker: content file changed only by added units, each main's code words. CODEX_NOTE lock off is right. Merge keeps both batches. dayMetrics unreachable on live. Dev app core went down with wave 2 (781.08 to 736.96 KB). Main's dev build already warned.
- Notes for CLEANUP: `nodes()` keeps a `{token}` on a null value and MetricBars prints nothing outside 1 to 5 (no input reaches either). G5's in-step check in the template tool is loose for screens added later. Proof 7 is valid only against the pre-switch main build (L0b), by design.
- G6 (wave 3) started on b3de6e95 from `work/30/G6/BRIEF.md`. It rebases when wave 2 lands.

### 2026-12-09: G6 done but the screens (head 25c627f9 on b3de6e95, 19 commits)

- T: the seven generated modules deleted (every string also in the station, checked by script). build-domains-content and build-dm-pools deleted. Four generators and export-reading-templates moved to tools/obsolete with their adopt paths. build-year-content stays live, --check by voice only. build-push-copy reads the content file: almanacCopy.js sha1 7edf06b0 before and after. QA tools read the loader or the station tables. The md check no longer counts the deleted modules as copies.
- Cleanup: tool messages, the content-chunk guard of sizes, headers, 39 line cites, map notes, 25 fixed labels, GATE_ZH (four words to __ore by script), three level aria labels, a pool-order check.
- For the owner (listed, not chosen): the draft lines, a gate-name form without "Gate", calculator PATTERNS, "Keep the mix." in two files.
- Kept on: the ELEMENTS, EL_HZ and GATES locks (screens print engine keys as words).
- Proofs: render 8,019/8,019, proof 7 exit 0, proof 8 0 of 1,439,840 values differ beside the two export keys changed on purpose. Gates green. Sizes unchanged.
- Sent back: rebase onto the mended wave 2 head 25538569, gates and proofs again, a file-by-file live dist diff against the walked wave 2 build.

### 2026-12-09: the check of G6: PASS WITH NOTES (`work/30/G6check/CHECK.md`)

- Holds: all 4,469 strings of the seven deleted modules stand in the station. No importer left. almanacCopy.js byte for byte (7edf06b0). Year voice gate unchanged. levelAria 0 of 343 differ. Live dist: only appCore, readingResolve and sw.js differ from wave 2's, each explained. Self test 47/47. Gates green.
- S1 (should fix, ruled to mend first): retiring `export-reading-templates --check` removed the guard for tables still typed in code (POSITION_READINGS, elementalDraw.js, selfReportContent.js, cycles.js and others). Two planted station edits passed `npm run check`. G6 restores the guard (the old check for those tables, or locks with code places), proved by the planted edits.
- S2: `AlmanacDayB1.jsx:211` (dev only) types "{label}: level {n} of 5" with no code place or lock.
- S3: mechanical cleanup items passed up instead of done (NUMW/NUM, MetricBars labels, ReadingDayMasterCard and FnMark list words), STEM_EL and wave 2 check notes 2, 3, 6 not accounted for. PATTERNS gets a lock or a reason.
- G6's screen walk is held until the mends land. S1 goes back to the checker after the mend, the others need no re-check.
- Wave 2 dev walk: 2,614 of 2,616 the same. The 2 are the friend-form date wheels. Rewalks queued.

### 2026-12-09: G6 mends done (head e1bce9aa)

- S1: export-reading-templates --check back in npm run check (less the two deleted modules' comparisons). 33 of 33 planted words fail it, and the checker's two plants make npm run check exit 1.
- S2: AlmanacDayB1.jsx:211 reads the station frame (132 cases, 0 differ).
- S3: NUMW (new variable code.DepthViews.NUMW), MetricBars labels, ReadingDayMasterCard and FnMark words, wave 2 note 2. STEM_EL was already done. Locks off: pillOf, body_mind_line. tpl_relation_row stays on (copy at journeyData.js:692). PATTERNS: read by nothing, no station word, listed for the owner.
- Dists live 80b25f19, dev 9d6b67a2. 7 of 335 live files differ from wave 2's, each explained, printed text proved the same.
- The checker re-checks S1. G6's walk queued behind the Social domain page rewalk of wave 2.

### 2026-12-10: wave 2 landed (60fd6ef7), both deploys green

- Gate walk of the stack against main's walk (`W1/gate/B_*`): live 1,629 of 1,632, dev 2,614 of 2,616, reading routes to 400: 2,378 of 2,380. Every difference was walked again on both sides: the friend-form date wheels (106 of 106 the same), the Life Chapters hint (it swapped sides on the rewalk), the Social domain page hint (400 of 400 the same, 0.05% pixels). All timing. Pixels: largest 0.59% outside the hint screens.
- Container restart at about 23:00 UTC stopped the walks, the baseline and the re-check. All resumed from disk. The push worktree's node_modules pointed at a worktree removed in the disk cleanup: repointed to the main folder's, gates run again.
- Push gates on the rebased stack (18 commits on 7cf244d3, no code change against 25538569): eslint 0 errors (91 warnings), npm run check 0, map steps 0, content and md checks 0, both builds green, 0 dev markers, tree clean. Live dist 1b65c1ad7e04 and dev dist bf8bbbc54f30, byte for byte the builds walked.
- Pushed 7cf244d3..60fd6ef7. Remote head checked. Deploy elementum.life, Deploy elementum-dev and pages: success. Site check: no dev bar, no dev requests. Served root page, sw.js and the entry chunk equal the dist.
- The re-check of G6 at e1bce9aa: PASS (work/30/G6check/CHECK.md, Re-check). 10 of 10 planted edits of typed words fail the restored export check, 8 content-file words pass as they should, clean tree 0. 5,700 renders and 343 aria cases the same. G6's walk is running.

### 2026-12-10: two slips of the director, mended

- `push-work.sh` still wrote the Fable 5.2 co-author line after the switch to Opus 5.5, so the notes-only commits since the switch carry the wrong trailer (code commits carry the right one). Mended in the script. The pushed history is left as it is: rewriting main would need a force push.
- `push-work.sh` resets the main folder's HEAD to origin/main without touching files, so after a code push from another worktree the main folder showed the old app files as 312 changes. Checked equal to the pre-push tree (0 files outside the notes differ from 7cf244d3), then restored to HEAD. Nothing was lost.

### 2026-12-10: the owner on the 00_ folders (Q45)

The owner, verbatim: "Every file under the 00_NAMED, 00_NEW_AXES and 00_NO_AXIS folders goes into a plain axis folder, with no word lost (B33)
This can be deleted if they are temp files, but only with a safe call after QA sweep" (Q45).

B33 amended: after B31's sweep, each file under the three folders is sorted by a script into one of three, and the director makes the call per file:
- feeds the content file (live or dev part): moved to a plain axis folder, never deleted;
- a marked slot to write (Q32) or a station holding any word: moved, never deleted;
- a temp file (no word, read by no tool, screen or map record): deleted, with the list and the reason for each in the backlog before the delete.

What the folders hold today (10 December, by script against the content file): 00_NAMED 144 stations, 28 feed the live part and 5 the dev part. 00_NEW_AXES 38 stations, 2 live and 2 dev, with the `1_TO_WRITE` and `3_PART_ONLY` subfolders. 00_NO_AXIS 12 `derived.*` records (age, date, birth chart and the like), none in the content file.

### 2026-12-10: the owner reports missing images on the dev link (F20)

The owner, verbatim: "While I am running the app, I noticed a lot of images are gone and miss the reference, is that being fixed now or an item you are aware of?" Then: "For example, the revelation sequence pages are all missing background images, I believe there are plenty of pages missing as I move on. I am testing on dev.elementum.life" (screenshot: the card "Earth is your Mind.", plain page, a broken-image icon top left, a thin line at the left with the content pushed right).

- Not known before. The 287 image files are in every build since before B26 and are served (checked on elementum.life). The screen walks never reached the revelation function cards, so their pixel proofs say nothing about this page.
- A route sweep of the current dev build (87 routes, first screens) found 0 broken images: the fault is deeper in the pages.
- An investigator reproduces it on the pre-switch dev build, current main and G6, and names the cause and the commit (work/31/IMAGES.md).
- Wave 3 (G6) is held until the cause is known, even though its gates passed.

The owner, verbatim: "That is a systematic issue i want you to pay attention to holistically, since we just restructured our database, please consider sweep through the app t make sure it loads all the reading, image and iconography data" (Q46).

B34 (new, before B31's deletions): the load sweep. Every page of the map, reached by its own recipe, on charts that cover every stem, element and function, three tiers, live and dev, on the current build and on the pre-switch build. Each screen is checked for: every reading slot filled (no loader miss, no raw token, no "undefined", "null", "NaN", no empty slot that the pre-switch build fills), every image loaded (img, CSS background, SVG image), every icon resolved (each `<use href="#id">` finds its symbol and draws). Every finding is marked a regression (the pre-switch build has it right) or older. Brief: `work/31/LOADSWEEP.md`. Wave 3 stays held until F20 and B34 report.

The owner, verbatim, 10 December: "Keep going and please proceed with a full QA sweep to investigate this issue and make sure the app runs procedurally and visually bug-free, after that we wrap it up with folder cleanup. I am about to go to bed, please keep it up and complete it safe and sound until the last step, thank you" (Q47).

The director's order of work for the night: F20 and B34 find and fix (each fix with its proofs, a check and a walk, pushed only when green, the live site unchanged in words), then wave 3, then B31 (baseline dev half, the sweep against it), then the deletions, B33 and B9, each step only when the one before passed. Every rule of the brief stays: no wrangler, no hand deploy, no word edited, __ore kept, no live design change.

- 06:25 UTC: the live half of the baseline ended (81 of 81). Its screens.json (34 MB) went into one notes commit (b464238d) by the stop hook's push. From now on `23/baseline/*/screens.json` is ignored by git and kept on disk only. The copy in history stays.

### 2026-12-10: F20 found and mended (not yet pushed)

- Cause (work/31/IMAGES.md): not B26 and not a wrong path. All three dev builds (pre-switch, main 60fd6ef7, main plus G6) load every story card, 29 routes and 32 reading sub-screens with 0 broken images on four invented charts. The fault is the service worker's art rule (`vite.config.js:193-198`, CacheFirst, `elementum-art`, statuses [0, 200], 30 days). Since the dev link went behind Cloudflare Access (about 5 December), the app opens from the service worker while signed out, each painting request follows Access's redirect to its sign-in page, and that opaque answer is stored under the painting's URL for 30 days. Signing in does not clear it. In DP2, useArtSrc trusts the art manifest and draws the `<img>` at once, so the page shows a broken picture (the owner's screenshot exactly).
- Mend (commit 2fd7dce1 in scratchpad/wtF20 on adbbf78c): the art rule keeps only 200, the cache is renamed `elementum-art-v2`, and push-sw.js deletes the old `elementum-art` on activate. No word, no layout, no picture changes. On elementum.life (not behind Access) the rule now also refuses an error answer stored as art.
- Proof under way: gates and both builds, the investigator's own reproduction (old build broken, upgrade heals, fresh build never stores a redirect, live still caches a real painting), a check by another agent, then the push. Wave 3 rebases on it.

### 2026-12-10: wave 3 (G6) landed (62c65341), both deploys green

- Walks against wave 2's: live 1,628 of 1,632 (4 timing screens, rewalked 15/15 and 25/25 the same), dev 2,614 of 2,616 (the friend-form wheels, rewalked 106/106). Check PASS WITH NOTES, re-check PASS.
- Push gates on the rebased stack (24 commits, code equal to e1bce9aa): all green, live dist 80b25f19 and dev dist 9d6b67a2 byte for byte the walked builds. Pushed d91f40c7..62c65341. Deploy elementum.life and Deploy elementum-dev: success (the Pages run was cancelled by a newer notes push, it does not serve the app). Site check clean. Served root, sw.js and entry chunk equal the dist.
- The main folder held the 13 files wave 3 deleted or moved, each byte for byte its last committed version: removed from the folder.
- F20 verified by the investigator on the rebuilt fix (IMAGES.md, Fix verified): old cache heals after one reload, 35 of 35 redirects refused, a missing PNG answered with index.html refused, live still caches art offline. The fix is rebased on wave 3 and in its gates.
- B26 is complete: every reading word the app prints comes from the content file or is locked to its code copy, the six generators are retired.

### 2026-12-10: F20 landed (2a874e77), both deploys green

- Two commits on wave 3: the art cache keeps only a 200 image in `elementum-art-v2`, and push-sw.js deletes the old `elementum-art` on activate. Gates green. Against wave 3's builds only sw.js and push-sw.js differ, live and dev. Served sw.js, push-sw.js and the root page equal the dist.
- For the owner: the dev link heals by itself. On the next visit signed in, the new service worker takes over, deletes the old cache, and the paintings load once more. If a page still shows a broken picture, one reload finishes it.

### 2026-12-10, 07:15 UTC: B31 sweep capture started

- Side B: origin/main 2a874e77 (B26 complete plus F20), builds copied to `scratchpad/B31/dist_{live,dev}` (live tree 25ec03ae, dev 058e10a3, see the .sha1 files), the same tool (wt23cap, part 6) and the same options as the baseline (27 cases x 3 tiers = 81 jobs a build). Script `scratchpad/B31/run_sweep.sh`, resumable.
- Side A: the baseline, live done (81/81), dev at 14/81.
- B34 (the load sweep) is in its full run: dev builds A, B, C at 15 charts x 3 tiers, live at 5 charts x 3 tiers.

### 2026-12-10, about 11:30 UTC: B34 (the load sweep) done, nothing found

- Report: work/31/LOADSWEEP_REPORT.md. 33,914 screens across six builds: the pre-switch build, main 60fd6ef7 and main plus G6, each live and dev. Dev B met all 139 pages of the map, dev A and C 138 (only `almanac.year.unwritten`, run on B alone). Live met 54 pages: it draws the older design, and every live card was still walked. Ten stems, three tiers, each element seen as each of the five functions.
- Findings: words 0, images 0, icons 0, console 0 (only the harness's own lines: blocked service worker, aborted off-machine requests). The visible text of B and C equals A byte for byte on every shared screen. So the database switch dropped no word, image or icon.
- Fault proof first: on a copy of dev B with one painting removed and one icon id renamed, both were reported (404, naturalWidth 0, failed CSS background; `<use>` with no target, icon draws nothing).
- Director's own spot check: the sweep's image field holds only failures. The revelation function cards (465 stops across dev A, B and C) hold none. Every strip painting (50) and every stem card painting (d1, d3, stage, ten stems) is in both main builds.
- So the owner's missing pictures on dev.elementum.life were the service worker art cache alone (F20, landed in 2a874e77). Not seen by the sweep by design, since it blocks the service worker.

### 2026-12-10, 14:51 UTC: the baseline is whole, and the B31 live compare

- The container restarted at about 12:17 and again at about 13:19. Each time the captures were started again from disk, no finished job lost. The baseline wrapper reads the live half back on each start and rewrites its log.txt and meta.json: those were put back to the committed record each time.
- Baseline dev half: 81 of 81, 30,475 screens, map pages met 109 of 139. The capture tool's own walk does not reach the 30 others (the reader steps of the revelation, the day master and the energy readers, the friend form's steps, the ceremony, the error screen). B34's reach recipes met all 139 on dev, with no finding.
- B31 live compare (baseline live, main 65e06e30, against B31 live, main 2a874e77, `--lines all`, out scratchpad/B31/cmp/live.txt): 23,906 screens in both, 23,896 the same byte for byte, 10 differ, plus 1 screen on each side only. All of them are timing: the "N min left" label in or out on 7 app-pillars screens, a tap one card apart on 2 app-month screens, and 2 Life Chapters screens read one step early. Pixels over 1% are the same 3 screens. A rewalk of all 10 on both sides is running (scratchpad/B31/run_rewalk_live.sh, out W1/gate/B31R{A,B}{1..4}).
- B31 dev half: 8 of 81 at 14:51.
- 14:54 UTC, the live rewalk (both sides, shots none, W1/gate/B31R{A,B}{1..4}): 49 screens, 48 the same. The one left, c17 seeker app-pillars, had the "N min left" label (V5Views.jsx:105) on A this time and not on B. In the first compare the label was on either side, at 5 to 11 minutes: it races the load. c17 walked twice more on both sides (B31R{A,B}5r{1,2}): 3 of 3 the same each time. **B31 live passes: no word, screen or step of the live site changed between main 65e06e30 and main 2a874e77.**

### 2026-12-10, 15:30 UTC: the deletions prepared (not landed)

- Brief work/32/DELETIONS.md, report work/32/DELETIONS_REPORT.md. Branch `b31-deletions` in scratchpad/wtDel on b4be8eb8: D1 d33c9929 (tools/obsolete/, 5 tools), D2 63b8c4da (`_archive/` less `templates/TEMPLATED/`, 974 files).
- The director sent D2 back once: the first pass deleted `_archive/templates/TEMPLATED/`, whose four station files hold `__ore` words (16 units, 257 words). Retired words are never deleted, so that folder stays, with `_archive/README.md` saying why. The harness lost its fallback and stopped at 12 retired-field templates: those are now a retired list, refused with a plain message, and `--reach` adds no row for them.
- Gates all rc 0. Live and dev dists byte for byte main's (25ec03ae, 058e10a3).
- Found, older than this work: the prompt harness's chart reader (`ComparativeAnalysis/Prompts/chart.mjs`) calls `poolDoors` and `buildCarryModel`, which journeyData.js no longer exports. `--reach`, `--plan`, `--chart`, `handoff --chart` and `--run` stop on main with "poolDoors is not a function". Not repaired: it needs its own item. For the owner's list.
- Left as is: `TEMPLATED/tpl_almanac.json` candidate_note names `build-almanac-content.mjs` (station JSON is not edited).
- Next: an independent check (work/32/CHECK.md), then landing only after B31's dev half passes.
- 15:50 UTC: the check (work/32/CHECK.md): PASS WITH NOTES, nothing must be fixed. Gates green, dists 25ec03ae and 058e10a3. The director took N1 (Operations/README.md: four of the five TEMPLATED files hold `__ore`, not five) and N2 (three tool comments name the deleted tools as if they stood) as D3 9de79426, comments and one count only, map check green. N3 to N8 left as records (N8 is the chart.mjs break above). The branch now: D1 d33c9929, D2 63b8c4da, D3 9de79426. It lands after B31's dev half passes.

### 2026-12-10, about 16:30 UTC: B33 prepared (not landed)

- Brief work/32/B33.md, report work/32/B33_REPORT.md. Branch `b33-move` in scratchpad/wtB33 on the deletions branch 9de79426: 9483d6d1 (194 folder moves carrying 446 files, `00_NO_AXIS` becomes `DERIVED`, tool changes, regenerated files), 5a76d3c2 (the 4 temp files: the two README files of `00_NAMED` and `00_NEW_AXES`, json and md, whose facts are in 00_AXES.md, the cards, axes.json `new_axis_tier` and REA_03), 60c52758 (documents).
- Sort (scratchpad/B33/scripts/sort.mjs, 450 files): feeds the content file 25, holds a word or a slot 421, temp 4.
- The builder's proofs: 87,748 strings in 285 station files equal before and after, md twins equal apart from path lines, the three content files byte for byte the same, live dist 25ec03ae unchanged, dev dist differs only in chunk names and the dev map copy. Gates all rc 0. The md round trip works on a moved twin.
- The tools told station folders from card folders by the `00_` prefix. They now read it from axes.json (`station_folder`, `held_in`). So a new station folder needs its axis record first.
- For the owner: `voice-audit.mjs` (not a gate) reads the station folders only, as before. Reading the 29 station files now in card folders would add 43 UNREGISTERED findings.
- Next: an independent check (work/32/B33_CHECK.md).
- 17:00 UTC: the B33 check (work/32/B33_CHECK.md): PASS WITH NOTES, nothing must be fixed. The checker's own proofs: 222,050 of 223,702 json strings unchanged, 920 differ by path only, 732 are hashes (seal, `_written_files.json`, `_sync_base.json`). Every `__ore` area the same. The rule finds the same 13 station folders as on base. The tiers are kept in axes.json (`to_write` 10, `part_only` 14). Content files byte for byte. Live dist 25ec03ae, dev 8bd53abb (confirmed). The md round trip works. The director took N1 and N2 (two document sentences) as 8ce09a33. N3 to N5 go to CLEANUP. The B33 branch head is 8ce09a33. It lands after the deletions, after B31's dev half passes.

### 2026-12-10, 18:00 UTC: why the container restarts

- Restarts at about 12:17, 13:19, 17:10 and 17:58, each in an hour when no background task of this session ran. None while B34's agent ran (overnight) or while a waiter ran (13:20 to 14:51, 14:55 to 16:55). Each restart drops the capture's job in flight. The director now keeps an overlapping waiter running at every check-in. B31 dev at 36 of 81, restarted at 17:59.

### 2026-12-10, 19:20 UTC: F21, the dev link still shows broken paintings

The owner, verbatim: "The image missing issue still occur, will that be fixed after the screen by screen check?"

- The screen check cannot see it: the capture blocks the service worker, and the fault lives there.
- Checked 19:15 UTC: elementum.life serves F20's sw.js (`elementum-art-v2`) and paintings answer 200. dev.elementum.life answers every request, `/sw.js` and the paintings included, with a 302 to the Access login when the session has lapsed.
- The director's reading, to be proved: with a lapsed Access session the update check of `/sw.js` gets a 302 and fails, so the pre-F20 service worker stays in control. It opens the app from its precache, so no page load reaches Access and the owner is never asked to sign in. Every painting request follows the 302 and draws broken. F20's "heals on the next signed-in visit" never comes.
- Brief work/33/BRIEF.md: reproduce with the F20 harness, then mend on the dev build only (page loads to the network first, paintings not cached past the session, or no service worker on dev). Live dist must stay byte for byte. An agent works on it beside the capture.
- About 20:00 UTC: F21 reproduced and mended (work/33/REPORT.md). The reading is proved, and it goes further: a browser already on F20's worker is trapped the same way when the session lapses. Mend c5ce1faa on `f21-devsw` (scratchpad/wtF21), `vite.config.js` only, dev build only: no page in the dev precache (a page load always reaches Access) and no painting cache on dev. push-sw.js unchanged. Live dist 25ec03ae byte for byte, dev dist c6795a25 (sw.js and the workbox runtime file only). Proofs: lapsed goes to the sign-in page, valid draws 0 broken on 29 routes, a browser stuck on the old or the F20 worker heals after one page load with a valid session, push still runs. Edge left: a page already open when the session lapses draws broken art until its next reload. Sent to an independent check (work/33/CHECK.md).
- About 20:40 UTC: the F21 check (work/33/CHECK.md): PASS WITH NOTES, nothing must be fixed. The checker built both sides itself: live 25ec03ae on both, dev differs in sw.js (53 to 50 precache entries, the html out, the painting route gone, push-sw.js still imported) and the workbox runtime file only. In its own harness: valid session 0 of 326 broken, hash routes, dev bar, /paid.html and /legal.html all fine; lapsed session lands on the sign-in page from every address; stuck on F20 heals in one load, stuck on the pre-F20 worker heals in one load plus one reload, `/?signin` plus sign-in plus one reload heals. The director took note 3 as a comment (`vite.config.js`: why navigateFallback stays unset on dev). Notes 1 (a leftover `elementum-art-v2` cache on a healed dev profile, read by nothing) and 2 (dev no longer opens offline, so check offline and painting caching on a live-mode build) go to CLEANUP.
- **F21 landed: ca99e087..3bd12c94.** Gates all rc 0 (eslint 0 errors, check, content, map, md, both builds), live dist 25ec03ae byte for byte as before, dev c6795a25 equal to the checked one. Deploy elementum.life, Deploy elementum-dev and Pages: success. elementum.life serves root, sw.js, push-sw.js and the entry chunk equal to the dist. The dev link is behind Access (302), so its deploy run is the proof there.
- For the owner, once on each device that opens the dev link: open https://dev.elementum.life/?signin, sign in with the email code, reload once.

### 2026-12-10, 21:50 to 22:15 UTC: B31 passes, the deletions and B33 landed

- B31 dev half: 81 of 81. Compare (baseline dev, main 65e06e30, against B31 dev, main 2a874e77, `--lines all`, scratchpad/B31/cmp/dev.txt): **30,475 screens in both, 30,475 the same byte for byte, 0 only on one side.** Pixels: one screenshot over 1%, c13 seeker app-draw "Unroll" (17.89%): the Guidance scroll caught at two points of its unroll, same text and pictures (scratchpad/B31/look/unroll_{A,B}.png). Rewalk of c13 seeker app-draw on both sides (W1/gate/B31DR{A,B}): 120 of 120 text the same, the Unroll screen within noise, the largest pixel difference 0.09%.
- Route sweep (tools/qa-route-sweep.mjs) on the dev build of the stack about to land (push5/dist_dev): 0 sweep errors, 0 page errors, 0 console lines, 0 failed requests, 0 clipping, 0 broken images. It needs the dev hooks, so it does not run on a live build (its header says so). Live is covered by B31 live and B34. Content check and md check green in the gates.
- **B31 passes.** With B34 (no finding on 33,914 screens) and B31 (live 23,906 and dev 30,475 screens the same as before B26), the app reads every reading word, image and icon from the new database as it did before.
- Landed: the deletions (D1 to D3) and B33 (four commits), rebased on F21, `68cc2f75..1bd15c69`. Gates on the stack (push5/gates.log): eslint 0 errors, check, the four map steps (0 writes), content, md, both builds, tree clean. Live dist 25ec03ae byte for byte as before, dev 9d77e766. Deploy elementum.life, Deploy elementum-dev and Pages: success. elementum.life serves root, sw.js, push-sw.js and the entry chunk equal to the dist.
- The main folder levelled: 1,429 files the commits deleted or moved were left on disk, each byte for byte its version in 68cc2f75, then removed. `tools/obsolete/` is gone, `_archive/` holds only `README.md` and `templates/TEMPLATED/`, `by_axis/{json,md}` hold no `00_` folder (the guide file `00_AXES.md` stays, it is a file).
- Next: B9, then the final report.

### 2026-12-10, about 23:00 UTC: F21 confirmed by the owner, B9 landed

The owner, verbatim, 10 December: "Images are loaded after clear cache data and a cloudflare re-sign in from dev link! thank you"

- B9 (brief work/32/B9.md, report work/32/B9_REPORT.md): the three folders `2026-11-29-pre-beta`, `2026-12-03-content-coverage` and `2026-12-04-data-var-map` moved from `ComparativeAnalysis/Handoffs/` to `Memory/handoffs/`, 2,226 tracked files, every citation rewritten (275 lines in 132 files, path text only) but 18 lines of dated records that name the old places (`Memory/handoffs/_HOUSEKEEPING_2026-12-04.md` 16, the B9 brief 2). The one tool that reads the folder at run time (`tools/datamap/codeCopies.mjs`, `work/18/audit.json`) finds its file: 293 variables, 98 code places, as before.
- The check (independent, in the director's record here): PASS WITH NOTES, nothing must be fixed. 2,226 files moved, 297 changed lines each equal to its base line with the path swapped, station json changed only in `sources`, content files byte for byte, BACKLOG's 34 verbatim quotes byte for byte, 778 broken relative links before and the same 778 after. The director took notes 1 to 3 (PM_02 row m marked done, the citers of the two folders listed in Memory/handoffs/README.md, the dated records named in ComparativeAnalysis/Handoffs/README.md) as one commit, check and live build green after.
- **Landed: 21269b6e..50c0caac.** Gates (builder, checker, director after the mends): eslint 0 errors, check, the four map steps (0 writes), content, md, both builds. Live dist 25ec03ae byte for byte, dev 9d77e766 unchanged. Deploy elementum.life, Deploy elementum-dev and Pages: success. elementum.life serves root and sw.js equal to the dist.
- The main folder levelled: the 2,226 old copies (each byte for byte its 21269b6e version) removed, the 16,162 git-ignored files of the capture data (2.9 GB, work/23/baseline and others) moved on disk to the new place, no clash. `ComparativeAnalysis/Handoffs/` holds four folders and its README. The director's scratchpad scripts name the new path.

### 2026-12-10, after the final report: two rulings

The owner, verbatim, 10 December: "Use The Candle for 丁 and repair the chart reader" (Q48).

- F19: the Mentor's instructions (`Elementum_App/workers/llm/index.js:65`) say "The Candle" for 丁, as the station and every screen do.
- B35 (new): repair the prompt harness's chart reader (`ComparativeAnalysis/Prompts/chart.mjs`), broken since before this work (it calls `poolDoors` and `buildCarryModel`, which `journeyData.js` no longer exports).

### 2026-12-10, late: Q48 landed, and Q49

- **F19 and B35 landed: 72ba8610..6cfdced9.** The check (independent): PASS WITH NOTES, nothing must be fixed. F19: no "Ember" left in live code, the station, the documents or the harness, 丁 is The Candle everywhere it is named. B35: the harness's doors, chips, carry lead and nature equal what RunSequence.jsx and ReadingDayMasterCard.jsx draw on 9 charts (a Balanced 丁 and a Balanced 庚 among them), every broken entry point runs to the end. The director took note 1 (the comment names the dev site and the screen lines it restates). Gates: eslint 0 errors, check, content, map, md, both builds. Live dist 25ec03ae byte for byte, dev 9d77e766. Both deploys success, elementum.life serves root and sw.js equal to the dist.
- The llm and push workers are not deployed by CI: the Mentor and the daily push say The Candle once the owner redeploys them.
- A slip of the checker, in its own words: it ran `assemble.mjs --run runs/2026-09-21-comparison.json` in a scratch copy, a filed manifest with 11 rows on the `golden` chart, so the 1995-04-29 18:00 birth was computed there. It deleted the 22 files and the log it wrote. Nothing reached the repo. Future briefs name the filed manifests that hold the golden chart.

The owner, verbatim, 10 December, on the decision list of the final report (Q49):
"1. Keep the mix, with capital
2. Remove them
3. What is a Gate?
4. Delete
5. Include them
6. Delete

Fix the prompt tools as well"

The director's reading of each, against the list as it was given (the list numbered after the two ruled in Q48):
1. "Keep the mix." with the capital K is the one wording: the code line and the station agree on it.
2. The draft lines in code that show only when a station unit is missing (depthResolve.js, chaptersResolve.js, almanacResolve.js, AlmanacViews.jsx) are removed.
3. A question, answered to the owner. Not ruled yet.
4. `engine/calculator.js` PATTERNS (three older pattern names no screen reads) is deleted.
5. `tools/voice-audit.mjs` reads the 29 station files that sit in card folders (43 more findings to review).
6. `Reading/Database/_archive/` is deleted whole, `templates/TEMPLATED/` with its 257 retired words included (git keeps them).
7. The prompt tools are fixed: selftest skips retired rows, `self_card` leaves the live field list, `audit/pages.mjs` reads the content file in place of the five deleted modules, and the stale texts (the ding-weak label, the ledger `undefined`, the fixed "nine").

### 2026-12-11, about 00:30 UTC: the Q49 tools batch landed

- Rulings 5, 6 and the prompt tools: commits e2da1b2c (5, voice-audit reads the 29 station files in card folders), ae9f5614 (6, `Reading/Database/_archive/` deleted whole, last in git at 97e07a65), fc1a2445 (the prompt tools: selftest skips retired rows, the band prompt asks only for live fields with filed row ids kept, audit/pages.mjs reads the five deleted modules' words through the app's readers, the ding-weak label, the ledger rows, the pool count), b4ad4f11 (the director's mends of the check). Report work/35/TOOLS_REPORT.md.
- The check (independent): PASS WITH NOTES, nothing must be fixed. Its own proofs: the voice audit's 22 old lines unchanged, the 43 new ones exactly the card-folder station files' fields. `_archive` read by nothing, the six obsolete.json rows true against git. The audit's words equal the deleted modules key for key (chapters 607, almanac 384, stars 287, domains 620, depth 515 of 534, the 19 left out are `season_job` units no surface reads). The director took N1 (no caps or rules for the retired self_card in 06_CAPS_BY_PAGE, 02_RULES_REGISTER, Prompts/README) and N2 (DEV_02's tree and REA_16:194 say `_archive` is deleted), voice-audit output identical after. N3 and N4 to CLEANUP. N5 is the owner's.
- **Landed: faeb764d..b4ad4f11.** Gates: eslint 0 errors, check, the four map steps (0 writes), content, md, both builds. Live dist 25ec03ae byte for byte, dev 29fca272 (the map hash and chunk names only). Both deploys success, elementum.life serves root and sw.js equal to the dist.
- The disk was at 60 MB free when the builder started. The director removed the worktrees and scratch of landed batches: 35 GB free.
- For the owner: the 43 fields the voice audit now lists as UNREGISTERED need REA_16 §2c rows (a register, a budget and a status each).

### 2026-12-11, about 15:00 UTC: the Q49 app batch (ruling 2) landed, rulings 1 and 4 stopped

- **Ruling 2 landed: 86dda191..9263d32b.** Commits 6d3bc85c (the draft lines removed from depthResolve.js, chaptersResolve.js, almanacResolve.js and the views that draw them), 8852d8f7 (the mends of the first check: the coverage tools see missing units through a `misses` side list no view reads, a missing unit draws nothing, 'your own strength' removed, map lines, the proof script saves its hash), 9263d32b (map only: 469 cited code lines in pages.json, variables.json and axes.json set to today's lines). Reports work/35/APP_REPORT.md, APP_CHECK.md, APP_MENDS_REPORT.md, APP_CHECK2.md.
- The proof (the owner's rule: live code changes only when words and screens are proved identical): no draft line reached any page model before the change. The page models of 3,027 and 30,022 invented charts, with and without the dev setting, hash the same on main and the branch (e6a58e98, 707edce0, 7a9ebe43, 73c0c9c4), rerun by both checkers. The full capture of both builds (W1/gate/Q49BL, Q49BD, capture logic 6, 27 cases, 3 tiers) against B31: live 23,907 screens, 9 differ, all timing and identical when walked again (46 of 46); dev 30,475 screens, all the same.
- Two independent checks: both PASS WITH MENDS. The first's F1 to F4 were mended (8852d8f7), the second's map citations were mended (9263d32b, no code, live dist unchanged). Its leftovers reached only with a missing unit went to CLEANUP.md.
- **Landed.** Gates: eslint 0 errors, the four map steps (0 writes), the 19 parts of npm run check that never compute the real birth, content, md, both builds. Live dist ae910d49 (was 25ec03ae: the code changed, the screens are proved the same), dev 5990e0c0. Both deploys success, elementum.life serves root and sw.js equal to the dist.
- **A breach of the rule on the real birth, the director's fault:** the brief APP.md told the builder to run `npm run check` whole, and eleven of its parts (qa-engine-regression, qa-pillar-crosscheck, qa-depth-golden, qa-almanac-golden, qa-birth-instant, qa-heluo, qa-selection-fixtures, qa-domains-coverage, qa-year-coverage, export-reading-templates --check, qa-data-var-map) compute 1995-04-29 18:00 as their fixed chart. They printed only pass lines. From the mends round on, only the 19 safe parts are run (scratchpad Q49A/gates/safe.txt). Future briefs name the safe list, never `npm run check` whole.
- **Ruling 1 stopped, nothing changed.** The line the owner ruled on already reads "Keep the mix." from the station (`tpl_journey` keep_line, since G5). The station's other "keep the mix." (`CONDITION/balanced.json` fold_verdict) is printed mid-sentence: "Nothing to force; keep the mix." on 9 Balanced screens, and `JourneyStage.jsx:848`. Asked the owner whether it stays lowercase.
- **Ruling 4 stopped, nothing deleted.** `chart.pattern` (calculator.js PATTERNS) reaches no screen and not the Mentor, but is stored unread in each browser's localStorage chart `elementum_chart_v1` and printed as a "pattern" line by the prompt harness chart sheet (`ComparativeAnalysis/Prompts/chart.mjs:98, 107`). Asked the owner whether to delete it anyway.
