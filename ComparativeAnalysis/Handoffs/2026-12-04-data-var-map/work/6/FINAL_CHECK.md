PASS WITH NOTES

# The data variable map: the final check

Date 2026-12-04, 20:40 to 20:58 UTC. Checker: the final one, who built none of it. I opened the things themselves: the source JSON, REA_03, the workbook, the cards, the code, the dev link and the readers' site. Nothing in the repo was changed outside `work/6/`. No git command that writes, no deploy, no server left running. Scripts and records are in `work/6/qa/`, screenshots in `work/6/shots/` (nine, all looked at. The folder's `.gitignore` leaves `*.png` out of git).

Tree checked: HEAD `5a8aeba`. Map hash `01523eed669f`. The dev link serves the same map file byte for byte (`dataVarMap.generated-52kfoyhp.json`, 843,260 bytes).

## The six deliverables

| # | Deliverable | Verdict | Evidence in one line |
|---|---|---|---|
| 1 | The full data var map with its axis family catalogue | Met | 133 axes, 358 variables, 135 pages, 1,045 fields, 1,606 bindings. 25 fields drawn at random on ten pages (seed 20261204): 25 right in variable, axis and count against the code. Metrics, icons and pictures are there with axis and count |
| 2 | The dev bar's Schema tab on the dev link, every page | Met | 49 stops on 48 pages in all nine areas of the app: the tab named the page on screen at 49 of 49, 698 rows of 698 in the form `UI Field - Var - AXIS × Count`. 20 of 20 route changes right at 1.2 s. 6 of 6 tapped rows lit their element. The readers' site holds no dev bar, no hook, no map |
| 3 | Axis and variable folders updated, the database folder squared away | Partly met | Cards in all 13 station folders, 96 cards for new axes, 401 by-variable files, `_AXES.md`, two READMEs. No station content touched. But eight stale things in the folder are listed "for the director" and left as they were, and the 76 written axes with no home have no home proposed |
| 4 | One large obsolete section | Met | 265 rows in one place (`obsolete.json`, REA_03 M6, the sheet Obsolete). Every row says what it is, where it lives and why it is retired. 12 rows drawn at random: the new design draws none of them |
| 5 | New fields recorded on each template | Met | By variable: 310 new record files, one a variable, with one row a member. By axis: a section "New since the Beta 1 design" on every card, and the sheet "By axis" with a column for each type |
| 6 | Archetype classes, axes and counts for the new variables | Met, with notes | 101 new axes, each with members, BaZi basis and proof of count. 16 judged from the engine and from BaZi: no basis wrong, no count that cannot be defended. 118 of 133 counts are proven by a standing test. Five rest on engine runs that the test does not repeat |

Also asked for:

| Ask | Verdict | Evidence |
|---|---|---|
| JSON is the source, document and spreadsheet generated | Met | In a scratch copy: `--check` exit 0. One count changed: exit 1, fault named. Rebuilt: REA_03, REA_03A, the workbook, the dev bar's copy and four cards all changed, `--check` exit 0 again. Real tree: `npm run check` exit 0, nothing written |
| Flag every new axis and every field on a special family, in one place | Met, with a note | REA_03 M1 is that place: counts stated in its first sentence, work to plan first. The workbook's first sheet and the dev bar's Flags view hold the same lists. Three headline numbers differ between the three (finding 2) |

## What I did, check by check

**1. The map and the catalogue (deliverables 1 and 6).**

- REA_03 as the owner reads it. Line 83 says: 133 axes, 358 variables, 135 pages, 1,045 fields. 101 axes are new: 11 with content to write, 76 written and in need of a home, 14 parts. 218 fields on a special family. The table under it lists the 18 variables that wait, with units (328 to write on chart classes). The catalogue of all 133 with count, basis and proof is M3. The answer is plain, and it starts after 75 lines of history and reading rules (finding 5).
- 25 fields, seeded shuffle, seed 20261204, script `qa/sample.mjs`, list `qa/sample.json`. Pages: compat.fit.reading, revelation.naming, profile.chart, upgrade.welcome, codex.entry, guidance.chapters.years, reading.daymaster.run, almanac.year.zodiac.meetings, reading.daymaster.edge, almanac.year.zodiac.animal. I opened the code that draws each. All 25 are right. Examples: the pair painting is `compatArt` in `journey/inkArt.jsx`:80, 5 feeding pairs, 5 checking pairs and one for a match, 11, and 11 files are on disk. The pair teaser is `COMPAT_TEASER`, 5 relations, with the two element names as slots. The Codex has 8 entries, 3 Free and 5 Seeker. The four meetings of a year are `yearSign.js`:53 to 56. The seat name is built by `positionTerm` in `content/positions.js`:47 and not read from the station, as the map says. Two soft spots, neither a wrong row: a code line cited in a note has moved (finding 8), and a page names its host file and not the file that draws it.
- 16 axes judged (12 were asked), weighted to the new and the special. `ENERGY_STATE` 7: `energyState` in `engine/almanac/index.js`:153 returns exactly seven. `FAMILY·ENERGY_STATE` 17: follows from that function and `CATALYST_MAP` (the own element takes the three core states, resource and officer are never even). `FUNCTION_MEASURE·BAND` 75: ten traits by three bands by two sides and five threads by three stands, and the station holds the 15 measures with their retired drafts. `STRUCTURE` 11: the eight god structures with 建禄, 月刃 and 月劫, as 子平真诠 has them. `STEM·MONTH` 120: 調候, ten stems by twelve months. `STAR` 19, `YEAR_REACTION` 14 (thirteen named classical reactions and one more), `MEET_KIND` 4 (伏吟, 反吟, the decade's pillar, the birth year's sign), `GOD·POSITION` 70 (ten gods by seven seats, the day stem holds none), `TG_PAIRING` 9, `JIAZI` 60, `HEXAGRAM` 64, `COMPAT_ART` 11, `CODEX_ENTRY` 8. No basis is wrong. Two counts are what the engine met in a run and not what a list proves: `STRUCTURE_STATE` 87 (the code allows 88) and `PERIOD_LEAD` 37. Both say so.
- By type. Variables: text 292 (reading 137, vocabulary 84, sentence patterns 68, teaser 3), metric 26, icon 10, picture 13, derived 17. Fields: text 513, icon 95, picture 144, metric 85, derived 208. Each metric names its axis and its outcomes (`metric.function_measure.level`: FUNCTION_MEASURE × 15, outcomes LEVEL 5 and THREAD_STAND 5). Icons and pictures that never change with the chart are counted apart as fixed. No type is missing.

**2. The generation chain.** Scratch copy at `scratchpad/final`, logs beside it.

- `node tools/build-data-var-map.mjs --check`: exit 0, "553 generated files agree with the source".
- `ENERGY_STATE` 7 changed to 8 in `axes.json`: exit 1. "ENERGY_STATE: 7 members, count 8" and "FAMILY_ENERGY_STATE: 40 less 18 is not 17". The tool refuses to write.
- `HEXAGRAM` 64 changed to 65: exit 1, the four variables and five fields that still say 64 are named. With those set to 65: exit 1 on units, each named. With units and written set: the check lists 19 outputs out of step. The tool then wrote 23 files. REA_03 (9 places), REA_03A (5), the workbook (10 cells), the dev bar's copy, `_AXES.md` and the HEXAGRAM card all read 65. `--check` exit 0.
- `node tools/qa-data-var-map.mjs` on that copy: exit 1, "HEXAGRAM × 65: the code gives 64 (engine/almanac/heluo.js GRID, every cell)". So a count that drifts from the engine is caught.
- Real tree: `npm run check` exit 0, `git status` clean after it.

**3. The dev link (deliverable 2).** `qa/walk.mjs`, `walk2.mjs`, `walk3.mjs`, `live.mjs`. Chart 1988-11-03 07:00, Advisor, window 1280 × 900.

- 49 stops on 48 pages: reading 12, guidance 12, Codex 2, Almanac 9, compatibility 4, profile 3, first run 5, the revelation 1, the upgrade sheet 1 (reached by a locked Codex entry at Free). At every stop the tab named the page I had gone to. 698 rows read, all in the form. 0 page errors.
- Catalogue and art pages: 14 stops. Where the page has singletons the tab draws those only, with a "Show every field" button (reading catalogue 18 of 23, an energy 11 of 24, the Guidance hub 8 of 8, the domains 2 of 8, the compatibility door 3 of 9 and reveal 3 of 18, the revelation 6 of 10). The button works both ways (18, 23, 18). The four Almanac catalogues and the welcome screen have no singleton, so the tab shows every field and says why (ruling 36). The Codex opens with its first entry open, so the tab rightly names `codex.entry` and `codex.hub` together.
- Twenty route changes between first run steps, the profile, the birth chart and the Codex, read 1.2 s after each: 20 right, 0 stale. The fault of the third Phase 5 check is cured on the live link.
- Six rows tapped on three pages: six lit (the wheel, the seal, the five seat rows and the rest), and the open row prints what the element holds now.
- Axes view: 133 rows, a tapped axis opens with members, basis, folder and its variables. Flags view: leads with "New axes: content to write, 11", then 76, then 14, then the special families, count not proven, axis changed, not in the station.
- The page picker lists 135 pages. A page nobody can walk to (`upgrade.ceremony`, `almanac.year.zodiac.meetings`) shows its rows when picked.
- https://elementum.life/ : no element of the dev bar, `window.__schemaPage` undefined, no dev hook at all, 130 requests and none names `dataVarMap`, `DevBar` or `SchemaTab`, none of the 36 scripts holds a marker of the map, `sw.js` names none, and the map file's address returns the app's own HTML.

**4. The database folders (deliverables 3 and 5).**

- `_AXES.md` lists all 133 with count, kind, state and card. Cards read: `STEM` and `GOD` (existing), `FAMILY_ENERGY_STATE` and `FUNCTION_MEASURE_BAND` (to write), `STEM_MONTH` and `COMPAT_ART` (to home). Records read: `tpl_almanac · ENERGY · day_portrait` and `MEASURES.function_line` (text), `metric.function_measure.level`, `icon.fn`, `image.scroll_strip`.
- Can a writer work from the two cards? Yes for which cells: the FAMILY_ENERGY_STATE card names the 17 cells, says two variables wait with 34 units each (two paragraphs a cell), and each record lists the 17 members one a row as "missing: to be written". The FUNCTION_MEASURE_BAND record lists all 75 cells and says the 75 drafts sit under `retired_gloss` to be revived. What a writer does not get on the card: the meaning of each state in a sentence (it is on the ENERGY_STATE card, one folder away) and the key name the line will carry ("to be written").
- No station content was changed by this work. The four map commits (`e61649f`, `5fe18d5`, `ad0d9fa`, `4c17d71`) touch 0 station JSON files. `STEM/` gained only `README.md` and `_ORE_FILES.md`. `STEM/geng.json`, `ELEMENT_PAIR/土_土.json` and `CONDITION/balanced.json` have 0 diff lines against `b223d72`, the last commit of 3 December. The station files that did change that day (84) were changed by the content sessions' own commits.

**5. Obsolete (deliverable 4).** 265 rows, none without what, where and why. Sample of 12, seed 20261204, across all eight statuses (`qa/obsolete_sample.json`). All 12 hold: no reader in `src` for `tpl_element_verdict · clauses`, `tpl_cast_line · example` and `tpl_verdict_line · clauses` beyond the retired dev module, `CONDITION.zh` is read by nothing, `DayMasterMark` (the `dm-geng` icon) has no importer, no file names `fan_`, `tpl_pattern_conclusion` holds nulls, the two `__ore` sets are in `__ore`. One soft spot: `GOD.domains` is read at `JourneyStage.jsx`:1584, in a branch that a live flag turns off, not the design switch. The row's verdict stands.

**6. The flags.** One place to read first: REA_03 M1. Its first sentence gives the counts. Part 1 is the work to plan (11 axes, 18 variables, 328 units), parts 2 and 3 the 76 and the 14, part 4 the special families with the reason for each, part 7 every such field page by page. The three outputs agree on: new axes 101 (11, 76, 14), axis changed 10 axes and 119 variables, no door 78 rows, count not proven 2 variables and 4 fields. They differ on three numbers (finding 2).

**7. Honesty of the record.** FOUND_ON_THE_WAY: six rows held against the code, six true (Beijing as the default place, the dead Codex link under the birth chart, "The {animal} Hour", the two `TIE_WORD` tables, the two verb tables, the two homes of a period's side). JUDGEMENT_CALLS: five held, five true (the arrows draw nothing for an even energy, three confidence lines, eight star days, the eleven paintings, the library tile table has no importer). PHASE_LOG against the QA files: two lines claim a pass that no checker's file states (finding 7).

## Findings, by weight

No blocker.

**1. Should fix. The map was already behind the station on the day it was pushed, and nothing can notice.**
Between 18:37 and 19:35 UTC the content sessions added 64 new lines to `TEMPLATED` (and reworded 1,112). The map's source was counted before that and pushed after it (20:32). What the map does not hold:
- `tpl_chapters · ENERGY · year`: 38 new keys `.early` and `.b.early`, the year line for a reader under sixteen. The code reads them (`chaptersResolve.js`:201). The map still says 1 form, 34 units.
- `tpl_chapters · ENERGY · chapter`: 10 new keys `chapter.day.{side}.coming.early` (`chaptersResolve.js`:154). Ground 4, land 1, and 1 bond line in `tpl_depth`.
- `tpl_domains · domain_note`: a new family of 10 lines (one for each of the 8 parts of life, two for Love by age). The code reads it first since 18:47 (`domainsResolve.js`:182 to 187). The map has no such variable, and the field "Closing note" on three domain pages is still bound to the code text `code.domainsResolve.notes` on TEMPLATED × 1. Its true home is now DOMAIN × 8.
No axis count is wrong. The gap is one variable, three bindings and 64 units of about 7,800. But `npm run check` is green over it, by design: a station key added or removed never turns the check red, and `written` is a count of one day (the README says so).
Fix: add the variable, the early forms and the three bindings. Then add a recount to `qa-data-var-map.mjs`: count the station's lines for each variable from its `source`, compare with `written` and `units`, and list every station key family that no variable claims. A warning is enough. Without it the planning numbers decay with every content pass.

**2. Should fix. Three outputs give three numbers for the same flag.**
Fields on a special family: REA_03 says 218 (fields), the workbook's Flags sheet holds 278 rows (one a binding), the dev bar says 256 (field and family pairs). Special axes: 67 in REA_03 and the workbook, 68 in the dev bar (it adds POLE, which holds two lines written again each year). Text not in the station: 88 variables in REA_03 and the workbook, 86 in the dev bar (those bound to a field). Inside REA_03, JIAZI has 33 fields in M1 part 4 and 32 in M3. Each number is right for its own unit, and I traced each to the source. An owner who compares them will not know that.
Fix: one definition in the three writers, or the unit named beside each number.

**3. Note. Eight live counts cannot be proven again by the standing test.**
`FAMILY·ENERGY_STATE` 17, `FAMILY·PERIOD·POLE` 13, `STRUCTURE_STATE` 87, `YEAR_REACTION·FAMILY·STRENGTH` 42 and `PERIOD_LEAD` 37 were counted by engine runs in Phase 2 (42,600 and 337,129 charts). `DOMAIN_MEASURE` 3 (and with it `DOMAIN_MEASURE·BAND` 9) and `TIME_SPAN` 5 are read from function bodies. The test prints all of them as "not proven here". If the engine changes, these stay as they are. I did not repeat the runs.
Fix: move the run scripts from `work/2` into `tools/` as a slow test, run before a release.

**4. Note. A count is typed in three files.**
An axis count sits in `axes.json`, again on each variable (`count`, `shown_as`, `units`, `written`) and again on every field binding in `pages.json`. To change HEXAGRAM by one I edited 1 axis, 4 variables and 5 bindings by hand. The check names every miss, so nothing can go wrong in silence. It is hand work all the same.
Fix: let the loader fill a binding's axis and count from its variable, or add a helper that changes a count everywhere.

**5. Note. REA_03 opens with history.**
The first number is on line 83, after the contents, how to read, and the two definitions. The second line of the file is about the names the document had in July. And the file is 389 KB against a limit of 450 KB that fails the tool when passed: about 60 KB of room.
Fix: five lines at the very top (the totals, the three tiers of new axes, the units to write, a link to M1). Move the obsolete block or the member lists to a companion before the limit is met.

**6. Note. Two piles wait on the owner and say so only in passing.**
76 axes are "written and in need of a name and a home". No output proposes a home for any of them (a folder of its own, or a row in REA_01 and stay inside `TEMPLATED`). And `Reading/Database/README.md` lists eight stale things it did not touch: the April profile page, 18 of 38 prompt field cards for retired fields, 19 of 34 `TEMPLATED` files with no live variable, five files missing from `_ORDER.json`, 46 pivots for keys with no live variable, the empty `STEM_BAND_PATTERN` folder, the 23 rewrite stations, REA_05 section 3. That is the honest state of "squared away": sorted and labelled, not tidied.
Fix: a one-page proposal for the 76 (most can stay where they are with a row in REA_01) and a ruling on the eight.

**7. Note. Two lines of the phase log say more than a checker's file does.**
Phase 1: "Check passed 09:58". The last check of the inventory, `work/1b/QA3.md`, reads FAIL. Its two fields were carried into Phase 2 by ruling, and both are right in the map today (`GOD.decade_lines` on GOD·DOMAIN·PERIOD_SIDE × 60, the element intro as Mentor context). Phase 5: "Check passed 20:39". The third check, `work/5/QA3.md`, reads FAIL on one blocker. The director applied the checker's own three lines and proved them with the sweep. No second agent passed that tree. This check now has: 20 of 20 on the live link, and the two upkeep items of that file are in the source.
Fix: word the two entries as they happened.

**8. Note. Small things that will age.**
- Notes cite code lines, and code moves: `UpgradeModal.jsx`:594 for the flood colour is now lines 502 and 612, `JourneyStage.jsx`:717 is 716. Nothing checks a cited line.
- `guidance.chapters.*` name `DepthViews.jsx` as their file. The cards are drawn in `ChaptersViews.jsx`.
- The welcome screen gained three interface labels at 20:15 ("Open Your Reading", "Start a new chart", "Have an account?"). They are not in the page's fixed labels.
- `by_variable/_INDEX.md` gives `tpl_year · tease` as 116 missing of 120, where REA_03 says 2 are due each year. Both are true. They read as a contradiction.

## What is not done, or is weak: for the owner before relying on this

1. **The numbers written and missing are a snapshot of midday 4 December.** They were already short by 64 lines and one variable that evening (finding 1). No tool recounts.
2. **328 units to write is partly a proposal.** 68 of them are the Free portraits of a day and a month at a grain the director proposed and the owner has not confirmed (ruling 30). 30 are day measure lines in two alternates where the owner's ruling asks for one (15). The 75 function measure lines exist as retired drafts to revive, not blank cells.
3. **Pages no one stood on.** Seven pages are read from code and never walked: the paid upgrade ceremony, password recovery, the sign-in sheet, the error screen, the meetings page of a year (drawn only in a rare year), the profile and the Mentor in part. Four fields have no path on the page. Eight pages hold no data field at all.
4. **What I did not repeat.** The full sweep (3,862 stops, 24 minutes) and the engine runs. I walked 48 of the 135 pages on the live link and sampled 25 of 1,045 fields and 12 of 265 obsolete rows.
5. **The sweep is not in `npm run check`.** The tab finds a page by CSS classes and routes. A class renamed in the app can blind the tab on that page until someone runs `tools/qa-schema-sweep.mjs` against a dev server.
6. **Counts by engine run are not re-proven** (finding 3). `STRUCTURE_STATE` is 87 where the code allows 88. Two variables carry COUNT_UNPROVEN: 142 day sentences and 53 pair sentences taken from an audit and not recounted.
7. **NEW_AXIS is set by hand.** No tool takes it off or tests it against the disk. When a home is made, someone must clear the flag on the axis, its variables and its fields.
8. **Generated records that repeat station text can go stale.** The check skips them (500 files). They are right only after `build-template-twins.mjs` runs. The order of the two tools matters and is written only in the README.
9. **88 variables and 311 fields are text held in code**, against the rule that every line a reader sees comes from the station. The map records each. It moves none.
10. **46 defects and duplicates were found on the way and none is fixed**: among them the older year layout a reader can meet from 4 February 2027, the world's sign that ends in 2032, the dead Codex link under the birth chart, and names typed in two or three tables.
11. **Calendar content has dates.** The lived form of the Fire Horse year and the Fire Goat painting are due by 4 February 2027, the Earth Monkey year by 1 July 2027.
12. **The map is the new design only.** 20 rows are drawn only with the design switch off and are to be deleted on release. Until release the readers' site shows screens the map does not describe.
13. **On the four Almanac catalogues the tab shows every field**, since nothing there is the reader's persistent data. That is ruling 36, not the owner's own words ("singletons only").
14. **The three totals differ between document, workbook and dev bar** on special-family fields (finding 2).

## Files of this check

- `work/6/qa/sample.mjs`, `sample.json`: the 25 fields.
- `work/6/qa/walk.mjs`, `walk_result.json`: the 49 stops. `walk2.mjs`, `walk2_result.json`: route changes, taps, Axes, Flags. `walk3.mjs`: the picker. `live.mjs`: the readers' site. `lib.mjs`: shared.
- `work/6/qa/flags_view.txt`, `workbook_dump.json`, `obsolete_sample.json`.
- `work/6/shots/01` to `09`: the catalogue with singletons, a function page with its rows, the Almanac year, a tapped row with its element lit, the Axes view, the Flags view closed and open, the readers' site, a picked page.
