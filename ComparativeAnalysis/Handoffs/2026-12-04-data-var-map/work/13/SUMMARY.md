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
