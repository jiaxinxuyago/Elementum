# B11 build: summary

Worktree `$S/wtN` (detached at origin/main b59139d). Nothing committed, pushed or stashed. The new folders `00_NAMED` are marked intent-to-add (`git add -N`) so that `git status` shows the moves as renames. Nothing else is staged.

## Not done, or left open

- Not committed. The other builder's change (`$S/wtM`) conflicts on 9 lines of the source (variables.json 6, pages.json 3) and on the hash line of REA_01's generated block. Each is the NEW_AXIS note next to a line they changed. Cure, tested on their files: take theirs, run `node work/13/apply_b11.mjs <repo>`, then the ordered sequence. The tools and READMEs merge clean.
- At git's default rename threshold 26 of the 285 moved files show as delete and add (large cards whose variable rows all change: link depth and flags). At `--find-renames=30` all 285 are renames.
- `new_axis_check.rea01_line` stays null on the 76: it records the check of 2026-12-04 and no code reads it. The REA_01 metadata table (version 2.2) was not changed.
- The state "NEW, to home" stays in the tools with 0 axes, so a later class of that tier still has a place.

## The rule for the folder

A class named in REA_01 with no station folder of its own has its card and templates in `by_axis/json/00_NAMED/<AXIS>/`. One new line in `folderOfAxis`, after `station_folder` and `held_in`, keyed by `named_in: "REA_01"`, which takes the place of `new_axis_tier` on the axis. Why this rule: `held_in` is true only where a station folder holds the data, and about a third of the 72 live only in code, the engine, the icon set or the pictures. A folder `by_axis/json/<AXIS>/` would read as a station folder to the twin tool, the recount, the export and REA_01's own taxonomy text. A name that starts with `00_` is already the rule for "not a station folder", so no reader of the station changes. The 4 classes held inside a station folder keep it.

## The numbers

- Source: 76 axes, 147 variables, 461 bindings, 364 fields lose the flag, 14 fields keep it with a note of their other new axes.
- New axes 101 -> 25 (to write 11, to home 76 -> 0, part only 14).
- REA_03 headline and M1 opening: 101 -> 25. M2 Flags, counted: NEW_AXIS 101 axes, 188 variables, 445 fields, 552 bindings -> 25, 41, 81, 91. Totals row "New": 101 (76 to home) -> 25 (0 to home).
- 00_AXES.md: "101 are new" -> "25 are new". New state row NAMED in REA_01: 76. Section 2 lists the 76 with state and card.
- Workbook: Totals C13 101 -> 25, C15 76 -> 0, C160 to C163 101, 188, 445, 552 -> 25, 41, 81, 91. Flags sheet first rows the same, 2,085 rows -> 1,401.
- Dev bar copy `totals.flags.NEW_AXIS`: 101, 188, 445, 552 -> 25, 41, 81, 91, tiers to_home 76 -> 0.
- Cards: 109 (13 station folders, 24 new axes, 72 named). Templates 359, one a variable.

## Files changed by hand or by script

- `Reading/Database/datamap/axes.json`, `variables.json`, `pages.json`: by `work/13/apply_b11.mjs` only.
- `Elementum_App/tools/datamap/templates.mjs`, `stationViews.mjs`, `docs.mjs`, `load.mjs`, `Elementum_App/tools/build-data-var-map.mjs` (one note).
- `Reading/Documents/REA_01_Archetype_System.md`: heading, intro and the two marks of `rea01_named` under the taxonomy, one sentence in the dated addendum. The rows are generated.
- `Reading/Database/datamap/README.md`, `Reading/Database/README.md`.
- Everything else is written by the two tools.

## Proof scripts

- `work/13/check_rows.mjs <repo> <proposal>`: every REA_01 row against the source and the proposal.
- `work/13/check_flags.mjs <repo> origin/main`: no flag changed but NEW_AXIS on the 76.

## Round 2: the five points of the check (work/13check/CHECK.md), on top of local commit 3b1b855, uncommitted

Not done:
- The dev bar's empty fold "New axes: written, in need of a name and a home (0)". The edit was one line in `Fold` of `Elementum_App/src/components/dev/SchemaTab.jsx` (return null when its list is empty). It was refused by the session's permission check, because the task's hard rule keeps app code under `src` unchanged. It needs the director's or the owner's go-ahead. wtM also edits the lines of that fold, so the line in `Fold` (line 84, outside their hunks) is the place that merges clean.
- The workbook's Totals sheet keeps its data row "New axes by tier, 2 to home, 0". It is a row of a table, not a sentence.

Done:
1. REA_03 M1 part 2 (`docs.mjs`): one paragraph, "Every written axis now has a name and a home in REA_01. ..." with where the owner answers are recorded. The ruling-55 paragraph now looks only at held to-home classes, so the to-write `GOD·DOMAIN·PERIOD_SIDE` (in part 1) is not named here. The double blank line is gone.
2. `00_NEW_AXES/README.md` (`stationViews.mjs`): "The 76 classes ... 72 have their cards in `00_NAMED/`, 4 in the README of the station folder that holds them."
3. REA_01: version 2.3 · 2026-12-05. Addendum: "The taxonomy table was left as it was finalized until 2026-12-05, when the owner named 76 ... That table is made from the map's source, so a change to `axes.json` rewrites its rows on the next run of the map tool." "does not name" became "did not name". Intro: none has a station folder of its own, four have their content inside a coarser one and the row says which.
4. Zero counts: the REA_03 headline and M1 opening name only the tiers that hold an axis ("25 in two tiers. 11 have content still to write and 14 are parts or sets of outcomes. Every written axis now has a name and a home in REA_01."). The M2 Totals and Flags rows drop "to home 0". In `00_AXES.md` the state row "NEW, to home" is left out at 0, and section 2 says "Every written axis now has a name and a home in REA_01."
5. `Reading/Database/README.md`: `2_TO_HOME` was taken away on 2026-12-05. REA_03's `NEW_AXIS` definition: the flag also comes off when the owner names the class in REA_01 (`named_in`). "Rulings Q8 and Q26" became "owner answers Q8 and Q26, recorded in `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md`" in REA_01, REA_03 M1, `datamap/README.md` and the `00_NAMED` README.

Gates: map exit 0 (wrote 7), twin, map "wrote 0", twin again (tree hash the same), `--check` exit 0, export `--check` exit 0, eslint exit 0 (91 warnings, as before), `npm run check` exit 0 with "No warning of the recount". check_rows and check_flags: PASS. Word scan of the added text: no em dash, no semicolon in new prose, no italic, no banned or hedge word, no "0 are" or "0 still". `JUDGEMENT_CALLS.md` not touched. Nothing under `src` changed but the generated copy (unchanged in this round).
