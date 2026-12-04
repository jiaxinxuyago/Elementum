PASS WITH NOTES

# Buddy check of commit 2c761e3 (backlog B1 to B8 of the data variable map)

Checker: independent, 2026-12-04, ended about 23:00 UTC. Read from a clean checkout of `2c761e3` (`scratchpad/wtF`). Every break was made in a copy of my own (`scratchpad/wtC`, removed at the end). Nothing was committed, pushed, deployed or stashed. The main tree was not touched but for this file. Logs of every run are in `scratchpad/chk7/` of the session.

No finding is a must fix. Four are should fix. The rest are notes.

## What holds, with the run that shows it

| Claim | Run | Result |
|---|---|---|
| `npm run check` passes and writes nothing | `npm run check` in the copy, then `git status --short` | exit 0, 2 min 39 s, status empty |
| What the new checks cost | each tool timed alone | recount: `qa-data-var-map.mjs` 0.27 s against 0.17 s for the file of the commit before. Static guard: 0.9 s. About one second in all |
| Under `Elementum_App/src` only the generated copy changed | `git diff --stat HEAD~1 HEAD -- Elementum_App/src` | 1 file, `components/dev/dataVarMap.generated.json` |
| The committed tree is what the tools give | map tool (exit 0), twin tool (exit 0), map tool, `--check`, `git status` | wrote 0, unchanged 1055, status empty |
| `_recount.json` is what the tool writes | `node tools/qa-data-var-map.mjs --write`, `git status` | no difference |
| Recount: 197 of 197 | plain run | 197 of 197, 9 warnings (7 retired sets, 2 cited files gone) as the summary says |
| Engine test: 8 of 8 | `node tools/qa-data-var-map-engine.mjs` | exit 0, 337,129 and 20,448 charts, 3 min 11 s |
| Sweep: 106 stops, 0 failed, 0 not walked | `QA_BASE=http://localhost:5212/ SCHEMA_RUNS=fixed,tab node --import pwpatch.mjs tools/qa-schema-sweep.mjs` | `22 pass, 0 fail, 112 missed, 0 not walked ... 106 stops on 2 runs in 114s`, exit 1 as every short form |
| The five lines that open REA_03 | counted again from the four source files with a script of my own | every number agrees: 133 axes (122 live, 11 obsolete), 359 variables by type, 135 pages, 1,045 fields, 328 units on 11 planned variables, 210 units a year, 101 new axes (11, 76, 14), the three flag totals |
| The table of section 4b | the table cut out of the file before and after the commit, `cmp` | identical, 50 rows and the two head lines. `export-reading-templates.mjs --check` passes |
| The flag totals of REA_03, the workbook and the slim copy | counted again from the source, and read out of the workbook with openpyxl | the same in all three: `SPECIAL_FAMILY` 67 axes, 116 variables, 218 fields. `NOT_IN_STATION` 88 variables, 311 fields. `NEW_AXIS` 101 axes, 188 variables, 445 fields. The 278 field rows of the workbook are 218 distinct fields |
| Words | every added line of the commit searched for an em dash, an en dash, a semicolon in prose, italics, hedge words, and fate, destiny, lucky, fortune, verdict | none found. The hits were code |

## The recount against a count by hand (item 2)

`scratchpad/chk7/hand.mjs` reads the station JSON with its own logic (no code of the recount). 19 variables of seven shapes. Every one agrees with `written` plus `written_unreachable` in `variables.json` and with `_recount.json`.

| Variable | Shape | By hand | The map: written, out of reach, units | `_recount.json` |
|---|---|---|---|---|
| `STEM.gifts` | registry key, two leaves of six kept | 140 | 140, 0, 140 | 140 agrees |
| `CONDITION.reading` | registry key, one leaf dropped | 55 | 55, 0, 55 | 55 agrees |
| `FUNCTION_METRICS.bars` | registry key, two leaves dropped | 50 | 50, 0, 50 | 50 agrees |
| `GOD.decade_lines` | registry key, nested | 120 | 120, 0, 120 | 120 agrees |
| `REMEDY.term` and `CONDITION.term` | one key split by named files | 2 and 3 | 2 and 3 | agree |
| `ELEMENT_PAIR.carry` | registry key with lines out of reach | 330 | 230, 100, 230 | 330 agrees |
| `POSITION.domain_climb` | registry key, 70 files | 620 | 620, 0, 620 | 620 agrees |
| `tpl_domains · domain_note` | template | 10 | 9, 1, 9 | 10 agrees |
| `tpl_chapters · ENERGY · year` | unit family | 76 (38 early, 8 on mind.even and order.even) | 68, 8, 68 | 76 agrees |
| `tpl_chapters · ENERGY · chapter` | unit family beside `chapter_domain` | 110 (10 coming.early) | 110, 0, 110 | 110 agrees |
| `tpl_chapters · TEMPLATED · ground` | unit family | 44 (4 c lines) | 43, 1, 43 | 44 agrees |
| `tpl_chapters · TEMPLATED · land` | unit family | 67 | 61, 6, 61 | 67 agrees |
| `tpl_depth · TEMPLATED · bond.none_hard` and `bond` | longest prefix | 2 and 134 | 1 and 1, 97 and 37 | agree |
| `tpl_almanac · TEMPLATED · land`, `land.void`, `land.quiet` | longest prefix, three claimants | 44, 1, 1 | 44, 1, 1 | agree |
| `tpl_year · animal`, `lived.animal`, `title.star` | year signs | 50 (丙午 丁未), 25 (乙巳), 19 | 42 and 8, 13 and 12, 18 and 1 | agree, signs agree |

## The five variables brought in step (item 3)

The 54 keys are there: 10 + 38 + 1 + 4 + 1. The new numbers are right, and each line marked out of reach is out of reach in the app's code.

- `tpl_domains · domain_note`, 9 units and 1 out of reach: true. `ahead.Love` can be read at `domainsResolve.js:186` only when `laterSeat` is false and the reader is under 48. Love is ruled by one seat alone, the Day branch (10 of the 70 rows of `POSITION_READINGS` name Love, all `*_day_branch`), and every chart has that seat, so `laterSeat` (line 179) is true for every reader under 48. Line 188 is the `else` of `d === 'Love'`. So no chart reaches it.
- `bond.none_hard.nohour`: `grep -rn none_hard src tools` finds the key in `content/depth.js:438` and in no resolver. `depthResolve.js:336` builds the base key, and `unit` (line 67) adds nothing to a key.
- The cited lines `chaptersResolve.js:154`, `170`, `197`, `202` and `depthResolve.js:336` each hold the code the note describes.
- I ran `work/7/reach_new_keys.mjs` again against the commit (51,000 charts, 64 s). Its result is the builder's to the key and to the count: 986 keys drawn. Year 68 of 76 (not drawn: mind.even and order.even in the four shapes), chapter 110 of 110, land 61 of 67 (six punish b lines), ground 43 of 44 (`matches.grow.lived.b`), the four c lines drawn, `none_hard` drawn and `nohour` not, nine notes drawn and `ahead.Love` not.

## Does each check bite (item 1)

Recount, all in my copy, exit 0 each time as designed:

| Break | Caught | The line printed |
|---|---|---|
| One unit line added to the year family | yes | `tpl_chapters · ENERGY · year  68 written and 8 out of reach, 68 units  77 lines  (behind)` |
| One line taken out, or emptied | yes | `75 lines  (ahead)` |
| A line added under a registry key | yes | `GOD.decade_lines  120 written, 120 units  121 lines  (behind)` |
| A fourth year sign | yes | `tpl_year · closing  6 written, 3 units, signs 丁未 丙午   9 lines, signs 丁未 丙午 戊申  (behind)` |
| A new unit family, a new namespace, a new registry key | yes | `unit family: TEMPLATED/tpl_chapters.json · tpl_chapters · GOD · omen (1 line, for example "GOD 正官 · omen.one")` |
| A planned variable gets its lines (`FUNCTION_METRICS` `function_line`, `ELEMENT_GOD` `edge_latent`) | yes, as a key nobody claims, not under the name of the variable | `registry key: FUNCTION_METRICS/*.json · candidates.function_line (5 lines)` |
| A cited line pushed past the end of its file | yes | `cites components/reading/chaptersResolve.js:2020, and src/components/reading/chaptersResolve.js has 220 lines` |
| `written` or `units` changed in the source alone | yes, by the loader, exit 1 | `GOD.decade_lines: live and written 115 of 120` |
| One key out and one in, same family | no (the summary says so) | 197 of 197 |
| A new kind of leaf under a key with a rule `only` (`STEM.gifts`) | no | 197 of 197 |
| A station file that is not JSON | the whole recount is skipped, exit 0 | `The recount could not run and the check goes on: Expected property name or '}' in JSON at position 2`. No file is named |

New-axis warning: `GROUND/feeds.json` made, and the line reads `GROUND is flagged NEW_AXIS and has a folder of its own with 1 station file (...). If that folder is its home, take the flag and new_axis_tier off the axis, its variables and its fields in the source.` Clear. What it misses is note N1.

Engine test: the builder's two map-side breaks stand (same branch of the code). The engine-side break I made is finding S3.

Static guard: `lc-board` renamed in `ChaptersViews.jsx` gives exit 1 and names four pages. A class of a field path alone (`dmr-ground`) gives a warning and exit 0. A class in the map that is nowhere in the source (`.lc-bord`) gives exit 1. What it misses is finding S2.

## Findings

### S1. B5 is half done: the dev bar on screen still prints its own count. Should fix

- What: the slim copy carries `totals.flags`, and nothing reads it. The Flags view counts for itself. With today's copy it prints `Special families and their fields: 68 axes · 256 fields` and `Text a reader sees that is not in the station: 86 variables`. REA_03 and the workbook say 67 axes and 218 fields, and 88 variables. The 256 of the backlog row is still on screen.
- Where: `Elementum_App/src/components/dev/SchemaTab.jsx:507` to 515 (the count), 569 and 584 (the labels). `grep -n "totals.flags" src/components/dev/*.jsx src/components/dev/*.js` finds nothing.
- Two generated sentences say otherwise today: `tools/datamap/docs.mjs:397`, printed at `REA_03_Reading_Generation_Schema.md:701` ("the same numbers in this document, in the workbook and in the dev bar"), and the comment at `tools/datamap/devModule.mjs:11`.
- How I counted: the loop of `FlagsView` run over `dataVarMap.generated.json` in node. Output: `Special families: 68 axes · 256 fields | Count not proven: 4 | not in the station: 86 variables`.
- The builder says this in `work/7/SUMMARY.md` ("The Flags view still counts for itself"), and the backlog row reads built. Either `SchemaTab.jsx` prints `totals.flags[...].words`, or the sentence of `docs.mjs:397` says "the dev bar's copy" until it does.

### S2. The static guard takes a class as found when any file sets it. Should fix

- What: 21 of the 107 classes the signals name are set in more than one file. A rename in the file of one page leaves the guard green while the tab goes blind on that page.
- Where: `tools/qa-schema-static.mjs:441` (`if (sites) return done({ ok: true, how: 'set' ...`). The page's own file (`p.file`) is used for the words of a text test and not for a class.
- Runs, each exit 0 with `SCHEMA STATIC PASS ... 0 missing on 0 pages`:
  - `alp-work` renamed in `AlmanacMonthB1.jsx` alone. Three pages are told by it (`almanac.month.sits.work.energy`, `.five`, `.land`).
  - `adb` renamed in `AlmanacDayB1.jsx` alone. The page `almanac.day` is told by it.
  - `dpp-page` renamed in `DepthViews.jsx` alone (10 places). 17 pages of that file are told by it, the Blueprint pages among them.
- The builder's trial renamed each class in every file at once, so it could not meet this.
- A cure in the tool's own terms: look in `p.file` first, and when only another file sets the class print a line (a warning is enough, as for `elsewhere`).
- Also true and smaller: a class kept alive by a component nobody draws passes (I moved `lc-board` into a function that is never called: exit 0). A static test cannot see that. The sweep can.

### S3. The engine test compares a number, not the cells, on four of its six axes. Should fix

- What: `STRUCTURE_STATE`, `FAMILY_PERIOD_POLE`, `YEAR_REACTION_FAMILY_STRENGTH` and `PERIOD_LEAD` have no members list in `axes.json`, so the test holds only the count. An engine change that loses one cell and gains another passes.
- Where: `tools/qa-data-var-map-engine.mjs:223` (`members` is null when the axis lists none).
- Run: in a copy of `src` and `tools`, `mark: 'gate'` renamed to `mark: 'door'` at `src/engine/almanac/index.js:166`. Full run: `✓ PERIOD_LEAD × 37  calendar  37 reached`, `8 of 8`, exit 0. The cells printed show `mark.gate` gone and `mark.decade` in its place.
- A cure: list the members of those four axes in `axes.json` (the test then names a stray and an unmet cell, as it does for `FAMILY_ENERGY_STATE`), or keep the cells in a small file beside the test.

### S4. The sweep passes a page told by its route alone when the page draws nothing. Should fix

- What: `guidance.mentor` has the test `{ hash: 'app-consultant' }`, and `profile` has the route and no sheet. A stop passes when the tab names the page. So "walked" for these two proves the route, not the screen.
- Where: `tools/qa-schema-sweep.mjs:398` to 420 (a stop fails on no rows of the map, never on no field found on the page), and the two signals in `pages.json`.
- Run: `AIConsultantScreen` made to return an empty `div`. `SCHEMA_RUNS=fixed`: `guidance.mentor  pass  1  a  844  0% of 3  (read from code, stood on by this sweep)`.
- The three screens reached through React's tree are sound. In the same run the error text was changed and the ceremony screen returned nothing, and both failed: `FAIL fixed-error:advisor app.error ... no id`, `FAIL fixed-ceremony:free upgrade.ceremony ... got reading.catalogue`. `profile.recovery`, left whole, passed. A pass there needs the words or the sheet on the page.
- A cure: a page read from code that has fields fails when none of its fields is found (`0% of N`), or the Mentor's test gains its heading.
- Two more limits of the same kind, both as the builder wrote them: when React's tree cannot be read the page is "not walked" with a note and `not_walked` is no part of the exit (line 853). And no floor holds the count of stops. I ran the short form again with four engine processes beside it (load 7): 75 stops, 0 failed, the same as at rest. I could not make the drop the builder saw.

### Notes

- N1. The new-axis warning looks for a folder named by the id of the axis, straight under `by_axis/json/` (`recount.mjs:307`). A station file put into the card folder (`_NEW_AXES/1_TO_WRITE/JIAZI/丙午.json`) is seen by nothing: no warning of any kind, since `readStation` leaves out every folder that starts with an underscore (`recount.mjs:75`). A home under another name with `station_folder` set on the axis (`YEAR_SIGN/`) gives the "nobody claims" line and not the new-axis line. A folder that holds only a README gives nothing, by design.
- N2. `set-count.mjs` exits 0 and writes the source when the loader fails on the result (`GOD 11`: "The loader still fails 7 rules", 3 files written). The text is clear and the map tool then stops with the same seven lines, exit 1. Axis, variables and bindings moved together (6 variables, 19 bindings, none left at 10), and `GOD 10` brought the files back byte for byte.
- N3. `set-count.mjs` raises `written` with `units` on a whole variable of any source (`DOMAIN 9`: `icon.dom`, `image.domain`, two code tables go from 8 to 9 written). It says so and names them. For pictures and text in code no tool then says the ninth is missing (`set-count.mjs:114`). The builder lists this as open.
- N4. The workbook's sheet Flags says "A field row is one binding: NEW_AXIS 564 rows are 445 fields". REA_03 M2 and the sheet Totals give 552 bindings. 12 bindings of lines written each year sign are listed twice, under their class and under the year sign (`xlsx.mjs:77` and the column head). The field totals agree everywhere.
- N5. The short form of the brief, `SCHEMA_RUNS=fixed`, gives 75 stops. The 106 needs `SCHEMA_RUNS=fixed,tab`, as `work/8/SUMMARY.md` has it.
- N6. Cited lines: only a line past the end of its file warns. Of 987 citations I could place, 84 fall on an empty line, a comment or a closing bracket. One I opened had moved two lines (`axis PERIOD_SIDE`, `almanacResolve.js:102` is `}`, the statement is at 104). The message counts one line too many (`has 220 lines`, `wc -l` gives 219, `recount.mjs:353`).
- N7. `_recount.json` (2,426 lines) is a record of one run that no check keeps. It is true today and goes stale with the next content pass. The README says so.
- N8. Obsolete rows carry `AXIS_CHANGED` (4) and `NOT_IN_STATION` (8) and are in no total. This follows the stated unit.
- N9. The line "7,845 are written" counts chart classes without the dormant variables (8,265 with them). The line does not say which.

## What I did not get to

- The full sweep (24 minutes) and the three frames. Only the short forms `fixed` and `fixed,tab`.
- An engine-side break that loses a cell without gaining one. The map-side break of the builder runs the same branch.
- The other 178 station variables by hand. The nine patterns of the static guard one by one, and the builder's 18 bite cases beyond the six I made.
- A break of the recovery sheet. `REA_03A`, the other sheets of the workbook, and `npm run build`.
- The words were searched by pattern over every added line. I did not read each string.
