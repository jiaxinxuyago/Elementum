# B11 build: progress

Worktree: `$S/wtN` at origin/main b59139d (S = the session scratchpad).

## Step 0. Read and decide (done)

- Read the proposal, the map README (templates sections), rulings 29 and 55, `templates.mjs` (folderOfAxis) and `stationViews.mjs` (cardHome, hasCard, prune).
- 76 axes carry NEW_AXIS with tier `to_home`. 4 of them already sit in a station folder (`ELEMENT_GOD_DIRECTION` in ELEMENT_GOD, `ELEMENT_PAIR_CARRY_STATE` in ELEMENT_PAIR, `GOD_POSITION_DOMAIN` in POSITION, `TG_PAIRING_DOMAIN` in TG_PATTERN): their cards are in those folders' README and do not move. The other 72 have a card folder under `00_NEW_AXES/2_TO_HOME/`.
- The proposal's five groups are the axis `kind` of the map: primitive 16, compound 21, computed 30, calendar 4, pair 5.
- Taking the flag off alone makes the 72 "homeless": the writer then stops (`folderOfAxis` returns null). A rule is needed.
- Baseline: `build-data-var-map.mjs --check` passes on clean main.

## Step 1. The rule for the folder (done)

- Rule chosen: a class named in REA_01 that has no station folder of its own has its folder at `by_axis/json/00_NAMED/<AXIS>/` (card and templates). One line in `folderOfAxis` (templates.mjs), after `station_folder` and `held_in`, keyed by a new axis key `named_in: "REA_01"` that takes the place of `new_axis_tier`.
- Why: `held_in` (the existing rule for a class whose data sits in another folder) is true for only part of the 72: 26 or so live only in code, the engine, the icon set or the pictures, and no folder holds their data. A folder `by_axis/json/<AXIS>/` would read as a station folder to every tool that lists that folder (twin tool, recount, export, harness) and to REA_01's own rule that a folder there holds archetype files. A name that starts with `00_` is already the rule for "not a station folder", so no reader of the station needs a change. The 4 held inside a station folder keep it (rule 1, `station_folder`), unchanged.
- Code: templates.mjs (NAMED_DIR, one line in folderOfAxis), stationViews.mjs (card home, state NAMED, card lead and rows, depth of a card, README of 00_NAMED, 00_NEW_AXES README lists only tiers that hold an axis, 00_AXES section 2, stray sweep and prune also under 00_NAMED), load.mjs (one rule: named_in is REA_01 on a live axis that is not new), docs.mjs (a second REA_01 block `rea01_named`, and the old block says 76 named, 25 still new).

## Step 2. The source (done)

- `work/13/apply_b11.mjs`, by id, twice: first run axes 76, variables 147, bindings 461, fields that lose the flag 364, fields that keep it with a shorter note 14. Second run: all 0.

## Step 3. The ordered sequence (done)

- map exit 0 (took away 285: 141 templates and 72 + 72 cards from 2_TO_HOME) then twin exit 0 then map "wrote 0" then twin then map "wrote 0" then --check exit 0. A twin run on top changes no file (tree hash the same before and after).

## Step 4. Words in REA_03 and the docs (done)

- docs.mjs M1 part 2: says none is left and points at REA_01 and `00_NAMED/` when every to-home class is named. "Five compounds" sentence now reads for one compound (only `GOD·DOMAIN·PERIOD_SIDE`, to write, is left). Headline and M1 intro add one sentence: 76 more are named in REA_01 since 2026-12-05.
- Hand-written: REA_01 heading and intro above the new marks, one sentence in the dated addendum. `datamap/README.md` (named_in), `Reading/Database/README.md` (00_NAMED in four places), the NEW_AXIS note of `_generated.json` in build-data-var-map.mjs.

## Step 5. Proofs (done)

- `check_rows.mjs`: PASS, 76 rows, groups 16, 21, 30, 4, 5, each true against axes.json and variables.json, card and templates on disk, same as its proposal row. Negative test (two changed proposal cells) fails on both.
- `check_flags.mjs` against origin/main: PASS. new axes 101 -> 25, variables with the flag 188 -> 41, fields 445 -> 81, bindings 552 -> 91. 269 other axes and variables the same in every key.
- Final ordered sequence: map wrote 0, twin, map wrote 0, twin (tree hash the same), --check exit 0.
- export --check exit 0. eslint exit 0 (91 warnings, the same 91 as on clean main). npm run check exit 0, "No warning of the recount". build exit 0. REA_03 397,293 bytes (was 411,234), the 50 rows of §4b the same and Part B byte for byte the same.
- git status: 259 renames at git's default, all 285 at --find-renames=30 (141 templates, 144 cards). 0 files in 2_TO_HOME.
- Trial merge with the files of `$S/wtM` (read only): tools and READMEs merge clean. axes.json clean. variables.json 6 and pages.json 3 conflicts, each the NEW_AXIS note line next to a line they changed. Cure tested: take theirs, run apply_b11.mjs again (it ran clean on their source: 76, 147, 460, 363, 14), then the ordered sequence. REA_01: the hash line of a generated block only.
