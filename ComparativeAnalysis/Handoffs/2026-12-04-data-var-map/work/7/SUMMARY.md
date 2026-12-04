# Work 7: the upkeep tools of the data variable map (B1, B3, B4, B5, B6, B7)

Date 2026-12-04, about 21:25 to 22:15 UTC. One builder. B2 and B8 are another builder's (`work/8`). No git command that writes was run, nothing was deployed, no station JSON was edited, and nothing under `src/` was touched but the generated slim copy. Scratch work is under `scratchpad/t1/` of the session. The ledger is `PROGRESS.md` in this folder.

## What was built, and how each was proven

| Item | Built | Proof |
|---|---|---|
| B1, the tool | `Elementum_App/tools/datamap/recount.mjs`, called at the end of `tools/qa-data-var-map.mjs` (inside `npm run check`). It counts the station's lines for each of the 205 station variables against `written` plus `written_unreachable` (and the year signs against `per_signs_written`), lists every registry key, template, unit family and retired set that no variable, key or obsolete row claims, and prints a short table. It only warns. `--rows` prints every variable, `--write` writes `Reading/Database/datamap/_recount.json` | Scratch source `src1`: one number changed, one key and two obsolete rows taken out, one cited line pushed past the end of its file. The tool named all of them and exit stayed 0. Scratch station `root1`: a key of a new family, a key under a new namespace, a line of a planned family, a fourth year sign and a folder for a new axis. All named, exit 0. A plain run in the real tree writes nothing (`git status` the same before and after `npm run check`) |
| B1, the source | `work/7/update_source.py` (part 1) brought six variables in step. `work/7/reach_new_keys.mjs` ran Life Chapters, the Blueprint and the Domains pages over 51,000 charts (45 seconds) to say which new keys a chart reaches. Result: `reach_new_keys.json`. README: the sections "The recount" and "Brought up to date" replace "Known to be behind" | The reach run met again the 31 lines Phase 2 found out of reach, to the key. After the script: map tool exit 0, twin tool exit 0, map tool wrote 0, `--check` exit 0, recount 197 of 197. The script stops and writes nothing if the station no longer holds what it was written for. A second run changes nothing |
| B3 | `Elementum_App/tools/qa-data-var-map-engine.mjs` and the script `datamap:engine` in `package.json`. The dense run (337,129 charts) and the calendar run (20,448 charts) of Phase 2, shared over four processes. It proves `STRUCTURE_STATE` 87, `FAMILY_ENERGY_STATE` 17, `FAMILY_PERIOD_POLE` 13, `YEAR_REACTION_FAMILY_STRENGTH` 42, `PERIOD_LEAD` 37, `TIME_SPAN` 5, `DOMAIN_MEASURE` 3 and `DOMAIN_MEASURE_BAND` 9, and names the seven axes no run can prove (one by definition, or obsolete). `--quick` runs one chart in eleven. Not in `npm run check`. The README says when to run it | Real tree, full run: 8 of 8, exit 0, 2 min 26 s. Scratch `src3` (`STRUCTURE_STATE` set to 88 with the helper): full run exit 1, "the engine reaches 87". Scratch `src3b` (`PERIOD_LEAD` 36): `--quick` exit 1, "the engine reaches 37", 17 seconds. Logs: `scratchpad/t1/engine_full.log`, `engine_fail.log` |
| B4 | `Elementum_App/tools/datamap/set-count.mjs AXIS N [--dry] [--source dir]`. It changes the axis, each variable keyed by it (`count`, `shown_as`, `units` where they are the plain product, `written` where the variable was whole, `per_count`) and each binding, prints what it changed and what it left, and runs the loader on the result | Scratch `src4`, `HEXAGRAM 65`: `--dry` left the four files byte for byte. The real run changed 1 axis, 4 variables and 5 bindings, the loader passed, `--check` named 17 outputs out of step and `qa-data-var-map.mjs` failed with "the code gives 64". `HEXAGRAM 64` brought the source back byte for byte. `FAMILY 6 --dry` lists the members list, 13 compounds and a counted variable as left for a person |
| B5 | One definition, `flagTotalsOf` in `tools/datamap/load.mjs` (`map.totals.flags`). `docs.mjs`: the first sentence of M1 and the table "Flags, counted" of M2. `xlsx.mjs`: six total rows at the head of the sheet Flags, the heads of Flags and Pages say how many fields their rows are, the sheet Totals by flag. `devModule.mjs`: `totals.flags` in the slim copy | Read back from the three outputs after the build: `SPECIAL_FAMILY` 67 axes, 116 variables, 218 fields. `NOT_IN_STATION` 88 variables, 311 fields. `NEW_AXIS` 101 axes, 188 variables, 445 fields. The workbook's rows were counted: 278 field rows of `SPECIAL_FAMILY` are 218 distinct fields, as its head says |
| B6 | REA_03 opens with five generated lines under its title (block `headline`: axes, variables by type, units to write, the three tiers of new axes, a link to M1 with the flag totals). The eight `guidance.chapters.*` pages name `ChaptersViews.jsx` and `ChaptersPaper`. Three labels joined `firstrun.welcome`. A year-sign row of `_INDEX.md` reads "2 due each year (2 years written)". `NONE` reads "No members: it ranges over no class". The units to write count a partial variable on a chart class. The recount warns on a cited code line past the end of its file, and on a cited file that is gone | The document's first screen read. Scratch `src6` (`STEM.manifesto` made partial): "Units to write on chart classes: 329, 328 on planned variables and 1 missing on 1 partial variable of a chart class". "1 cell differs" was already right in the tool. The static guard of the other builder still passes on the changed pages (exit 0) |
| B7 | In the recount: an axis flagged `NEW_AXIS` with a folder of its own under `by_axis/json/`, named by its id, that holds a station JSON file | Scratch station `root1` with `GROUND/feeds.json`: the warning names the axis and the folder. None in the real tree |

## The end proofs, in the real tree

- `node tools/build-data-var-map.mjs`: exit 0. The twin tool: exit 0. The map tool again: wrote 0. `--check`: exit 0, 553 files agree.
- `node tools/qa-data-var-map.mjs`: exit 0, 118 of 133 counts, then the recount.
- `npx eslint .`: 0 errors (90 warnings, none in a file of this work).
- `npm run check`: exit 0, and it wrote nothing.
- `npm run build -- --outDir scratchpad/t1/dist`: passed.
- REA_03 391 KB, REA_03A 275 KB. The limit is 450 KB each.

## The recount as it stands

197 of 197 station variables hold the lines the map counts. 8 are planned with no key of their own yet and are not counted. Every registry key, template and unit family is claimed. The six variables the source update changed:

| Variable | The map says | The station holds |
|---|---|---|
| `tpl_chapters · ENERGY · chapter` | 110 written, 110 units | 110 lines |
| `tpl_chapters · ENERGY · year` | 68 written and 8 out of reach, 68 units | 76 lines |
| `tpl_chapters · TEMPLATED · land` | 61 written and 6 out of reach, 61 units | 67 lines |
| `tpl_chapters · TEMPLATED · ground` | 43 written and 1 out of reach, 43 units | 44 lines |
| `tpl_depth · TEMPLATED · bond.none_hard` | 1 written and 1 out of reach, 1 unit | 2 lines |
| `tpl_domains · domain_note` | 9 written and 1 out of reach, 9 units | 10 lines |

Before the update the first five read 100, 34 and 4, 60 and 6, 39 and 1, and 1, against 110, 76, 67, 44 and 2 lines. The station gained 54 keys in these five families and no other family differs. The whole table is in `Reading/Database/datamap/_recount.json`, written once with `--write`.

Nine warnings stand, and each is for the director:

- Seven retired sets have no obsolete row: `__ore.retired_2026-12-04_beta1_rescore` in `GOD` (2 files), `POSITION` (62), `TEMPLATED` (2) and `TG_PATTERN` (4), and `__ore.retired_2026-12-04_beta1_final` in `GOD` (10), `POSITION` (59) and `TEMPLATED` (2).
- Two obsolete rows cite a file that was removed: `STEM.pinyin_display` (`share/ShareIdentityCard.jsx:37`) and `icon.inline:b0d306` (`src/components/share/ShareCardOverlay.jsx:73`).

## For the dev bar's builder

The slim copy `src/components/dev/dataVarMap.generated.json` has one new key and no other change of shape: `totals.flags`. It holds `unit` (the rule in a sentence) and one entry for each of `NEW_AXIS`, `SPECIAL_FAMILY`, `COUNT_UNPROVEN`, `AXIS_CHANGED`, `NO_DOOR` and `NOT_IN_STATION`, with the numbers `axes`, `variables`, `fields`, `bindings` or `rows` where the flag has them, `tiers` on `NEW_AXIS`, and `words`, the line to print ("67 axes, 116 variables, 218 fields"). The Flags view still counts for itself (256 pairs, 68 axes, 86 variables) until it reads this key. No file under `src/components/dev/` was edited.

## What I could not settle

1. `tpl_domains · domain_note` was set by the director at 10 units that evening. The reach run met its line `ahead.Love` in 0 of 51,000 charts, and the content session's own commit says no chart reaches it, so the source now says 9 units and 1 out of reach. If the director's 10 was meant, part 1 of `update_source.py` holds the one entry to take out.
2. `bond.none_hard.nohour` is stored and no code reads it (ENG-Q3). It is counted as out of reach, not as a second form.
3. The axis `ALTERNATE` lists a and b. `tpl_chapters · TEMPLATED · ground` now has 3 alternates, for four c lines. The axis was not edited: `axes.json` was outside what this task could change.
4. The seven retired sets and the two stale citations above need rows or edits in `obsolete.json`, which this task could not change.
5. The other builder's guard `tools/qa-schema-static.mjs` is not in the `check` script of `package.json`. It passes today (exit 0, 1.4 s). Adding it is one line, and it was not among my items.
6. `set-count.mjs` moves `written` with `units` on a variable that was whole, so that the source stays valid. It says so each time and names the variables. For a station variable the recount then tells whether the lines exist. For text in code and for pictures a person must look.
7. The engine test reads the day leads over the 400 days from 2026-01-15. The 365 days from 2026-02-04 of Phase 2 meet 36 of the 37 on their own: the lead of a new year came from the main run then.
8. The recount compares counts. A key taken out and another put in on the same day, or a code line that moved inside its file, is not caught.
