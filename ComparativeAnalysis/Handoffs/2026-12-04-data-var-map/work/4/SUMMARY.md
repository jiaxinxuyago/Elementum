# Phase 4: the map in the database folders

Date 2026-12-04. Builder of Phase 4. Nothing was committed. No station JSON was edited, moved or deleted.

## 1. What was built

| File | What it is |
|---|---|
| `Elementum_App/tools/datamap/stationViews.mjs` | The writer. `outputs(map)` gives `[{ path, content, kind }]`, 1,025 files, every path under `Reading/Database/templates/`. `writeStationViews()` loads the map and writes them. |
| `Elementum_App/tools/build-template-twins.mjs` | One call added at its end (a comment and one line). Nothing else changed. |
| `Reading/Database/README.md` | Hand-written. What each part of the folder holds, whether it is current, what writes it, and the stale list. |
| `Reading/Database/datamap/README.md` | Hand-written. The four files, how to change them, how to regenerate. |

The writer takes the map from `tools/datamap/load.mjs` (`loadMap`). If that loader is missing or the map fails its checks, it reads the four JSON files as they are, so a run of the twin tool never leaves `by_variable/` without the map's files. Both ways give the same 1,025 files, byte for byte (tested).

It holds no date and no machine path. Its inputs are the map, the station JSON (for the text of a templated family) and the pivot files the twin tool wrote (to add the block). Same inputs, same files.

## 2. The layout, and why

### By axis

- `by_axis/json/_AXES.md`: the index. A table of the six states with counts, then the three tiers of new axes each in its own table (what waits, where the content lives today, what it is a part of), then all 133 axes in taxonomy order with count, kind, state, variables, flags and a link to the card, then the obsolete axes, then the 13 station folders with the axes each holds.
- `by_axis/json/<FOLDER>/README.md`: one card in each of the 13 station folders. The first line carries the marker: `AXIS`, `NEW AXIS, CONTENT TO WRITE`, `NEW AXIS, WRITTEN, NEEDS A HOME`, `NEW AXIS, A PART OR A SET` or `OBSOLETE AXIS`.
- `by_axis/json/_NEW_AXES/{1_TO_WRITE,2_TO_HOME,3_PART_ONLY}/<AXIS>/README.md`: 96 cards, one for each new axis with no folder (10, 72 and 14). Each folder holds only its card.
- `by_axis/md/`: the same cards and index. The twin tool deletes that folder on every run, so the writer puts them back.

Why one folder `_NEW_AXES` and not 96 folders beside the 13: the top level of the station still shows the 13 folders that hold files, with two new names (`_AXES.md`, `_NEW_AXES/`). The three tier folders make the owner's three questions visible in the tree itself: what must be written, what needs only a home, what is only a part. The numbers in the folder names keep the work to plan first. No tool reads a folder with no JSON (checked: the twin tool, `voice-audit.mjs`, `build-domains-content.mjs`, `qa-domains-gate.mjs`, `qa-seat-gate.mjs` and the prompt harness all filter on `.json`. `export-reading-templates.mjs` opens files by name and never lists a folder).

A card moves when the map moves it. When an axis changes tier, or gets a station folder of its own (`station_folder` set in `axes.json`), the next run writes the card in its new place and takes the old one away. Only a `README.md` under `_NEW_AXES` that carries the generated banner is ever removed (tested on a scratch copy).

### The five compounds of ruling 55

`ELEMENT_GOD_DIRECTION`, `ELEMENT_PAIR_CARRY_STATE`, `GOD_DOMAIN_PERIOD_SIDE`, `GOD_POSITION_DOMAIN` and `TG_PAIRING_DOMAIN` get a full card inside the README of the folder that holds them (`ELEMENT_GOD`, `ELEMENT_PAIR`, `GOD`, `POSITION`, `TG_PATTERN`), under "Classes held inside this folder". `REMEDY` sits the same way inside `CONDITION`. They get no folder of their own. Why: their content already has a home, and a second, empty folder with nearly the same name would give one class two homes and invite a writer to put files in the wrong one. `_AXES.md` lists each of the five on its own row, with its tier and a link to the folder card, so none is hidden.

### What a card holds

The axis record (id, display, name, kind, count, made of, cells cut, members or the rule, other keys for a member, basis, proof of the count, folder, status, tier, flags with their notes, part of). "Still to write" where a variable waits. "Variables homed here", one table for text, metrics, icons, pictures and derived facts: variable (linked to its by-variable file), name, type, axis and count, forms, alternates, units, written, missing, status, where the content lives today, the pages that draw it. "Written again for each member of this class" on a calendar class (the 12 variables of a year sign on `JIAZI`). "New since the Beta 1 design". "Obsolete here", with the `__ore` path. A folder card also lists the variables of other classes whose content sits in its files (115 on `TEMPLATED`, by file). `STEM_BAND_PATTERN` is marked obsolete and keeps its earlier words under "Earlier note".

"New since the Beta 1 design" is decided against what the old map named: the 36 registry keys and 20 templated files that REA_03 sections 3 to 5 listed (from the Phase 1B inventory, field `rea03`). The list is a constant in the writer, since the old map is frozen in the archive.

### By variable

- `by_variable/_INDEX.md`: every variable by type, with its file and whether the file is a station pivot or a map record. Then the 46 pivots with no live variable, the 14 keys, and where the obsolete list is.
- 310 record files, `by_variable/json/<id>.json` and `by_variable/md/<id>.md`, for every variable the twin tool has no pivot for. The file name is the id with ` · ` made `.` (all 358 ids give different names, and none meets one of the 91). Each holds the map's record, the fields that draw it as `[UI Field] - [Var] - [AXIS] × [Count]`, and the members of its axis.
- The 91 pivots keep every line and key the twin tool wrote. A block "In the data variable map" is added before the first section of the markdown, between the marks `<!-- GENERATED:datamap:variable START -->` and `END`. The JSON gains one key, `map`, set before `axes`.

Member rows: 245 of the 310 records list one row a member. 108 of them carry station text, read from the `TEMPLATED` file and hung on the member it is written for. 40 list the station rows by their key, because the map holds the rule of the class and no member list, or the keys do not sort cleanly onto the members. 25 hold the record alone (12 have no axis, 13 are a rule-only class with nothing in the station). 3,242 station lines are repeated in the records. The station file stays the place to edit them, and each record says so.

A unit key is given to the variable whose name is the longest leading part of it, and the split families of ruling 44 take what is left. Checked against the map: of the 140 templated variables that carry `station_units`, 135 list exactly that many station lines. The five that differ are the parents of a split (`land`, `rule`, `bond`, `star_void`, `hex`), short by the keys their children took.

### Why this format for the owner's "new data fields on each template"

By axis the owner asked for a new section or a spreadsheet column. A card as `README.md` is the section: it sits in the folder it describes, reads in any viewer, and no tool trips on it. The spreadsheet column is Phase 3's sheet "By axis". By variable the owner asked for a new file: each variable has one, in both views, and the 91 that already had a file gained a block.

## 3. The readers of the generated views

Grep of the whole repo for `by_variable` and `by_axis/md`:
- No code in `Elementum_App/src` reads either (one dev string names the folders).
- No tool in `Elementum_App/tools` reads either. The twin tool writes them.
- `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/scripts/inv_station.py` (this task's Phase 1B inventory) reads `by_variable/json/*.json`, the key `axes` only. `2026-12-03-content-coverage/scripts/inventory.py` counts the files.

So the block went into the JSON as well as the markdown: no reader of the app or of its tools exists, and the one script that reads the JSON reads a key that is unchanged. If the director reads the rule more strictly, set `PIVOT_JSON_BLOCK = false` at the top of `stationViews.mjs` and run the twin tool: the 91 JSON files go back to what the twin tool writes, and the block stays in the markdown.

## 4. Files written, by kind

| Kind | Files |
|---|---|
| `_AXES.md` (json and md view) | 2 |
| `_NEW_AXES/README.md` (json and md view) | 2 |
| Folder cards, 13 folders (json and md view) | 26 |
| New axis cards, 96 axes (json and md view) | 192 |
| `by_variable/_INDEX.md` | 1 |
| Variable records, 310 variables (json and md) | 620 |
| Pivots with the map block, 91 keys (json and md) | 182 |
| All | 1,025 (7.5 MB, the largest 295 KB) |

Against HEAD under `Reading/Database/templates/`: 184 files modified (the 182 pivots and the two copies of the `STEM_BAND_PATTERN` README), the rest new. 6,040 lines added, 4 taken out (the older `STEM_BAND_PATTERN` note, twice, whose words are kept inside the card).

## 5. Proofs

Baseline, before any change: `node tools/build-template-twins.mjs` gave no diff against HEAD. No other session's content was waiting to be regenerated, so the whole diff under `templates/` is this phase's.

The twin tool, after the change:
```
✓ 258 axis twins in Reading/Database/templates/by_axis/md
✓ 91 variable pivots (json + md) in Reading/Database/templates/by_variable
✓ corpus_review.html (10 stems) in Reading/Database/templates
✓ 109 axis cards (13 station folders, 96 new axes) and _AXES.md in Reading/Database/templates/by_axis/json, copied to by_axis/md
✓ 310 variable records (json + md), the map block in 91 pivots and _INDEX.md in Reading/Database/templates/by_variable
```
Run twice: `git status --short` is the same after both runs, and the hash of every file under `templates/` (1,543 files) is the same.

No station JSON changed: `git diff --stat -- Reading/Database/templates/by_axis/json` shows one file, `STEM_BAND_PATTERN/README.md` (42 added, 2 taken out). Untracked there: 12 `README.md`, `_AXES.md` and `_NEW_AXES/`. No `.json` file is new, changed or gone under `by_axis/json`.

No pivot lost anything: of the 91 `by_variable/json` files at HEAD, 0 are missing, 0 keys are lost, 0 values changed, and each gained the one key `map`. Of the 91 `by_variable/md` files at HEAD, each equals its HEAD text once the block is taken out.

`node tools/build-data-var-map.mjs --check` (Phase 3's tool, all writers): `1030 generated files agree with the source. Writers: docs 2, xlsx 1, dev 1, station 1025`. Exit 0.

`npx eslint .`: 0 errors, 86 warnings (none in the two tool files of this phase).

`npm run check`, whole, run twice. Phase 3's two steps are not in `package.json` yet, so the chain is the 22 steps of before. 21 pass:
- eslint 0 errors. Engine regression 6 cases. Pillar cross-check, all cases. Depth golden PASS. Almanac golden. Flow calendar. 河洛理数. `build-lunar-new-year --check` current. Selection fixtures. Measures spread, 17 families. Domains coverage. Domains gate PASS, 1,177 units. Seat gate PASS, 650 units. Blend clashes 0 failures. `build-dm-pools --check` current. `build-domains-content --check` in sync (70 seats, 10 gods, 9 pairs). `build-depth-content --check` 533 units. `build-chapters-content --check` 554 units. `build-stars-content --check` 287 units. `build-almanac-content --check` 384 units. `build-year-content --check` 1,225 units. Year coverage 4,860 charts.
- The last step fails: `export-reading-templates.mjs --check` prints 100 OWED lines and exits 1. See section 6, point 1. It is not caused by the cards or the new folders.

## 6. For the director

1. **`export-reading-templates.mjs --check` fails, and the cause is the rewrite of REA_03.** The tool parses the table of REA_03 section 4b (`tools/export-reading-templates.mjs` lines 104 to 110: 50 rows `| 金_比肩 | persona | element | interaction |`) to fill `ELEMENT_GOD.structural_interaction` and `ELEMENT_GOD.dm_element`. REA_03 at HEAD and its archive copy hold the 50 rows. The rewritten REA_03 holds none, so the check reports both fields owed in all 50 files. Proof that the station and the cards are sound: a read-only scratch copy of the tool with its REA_03 path set to `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md` prints `✓ station ↔ live code: every code-mapped field in sync across 253 files`. The cure is Phase 3's or the director's: keep the section 4b table in the hand-written part of REA_03, or point the tool at the archive. `npm run check` stays red until then. In the map `ELEMENT_GOD.structural_interaction` is a row of the obsolete list (`written_no_page`) and `ELEMENT_GOD.dm_element` is a key, so the table could also leave the tool, by a ruling.
2. **A record repeats station text.** When a `TEMPLATED` file is edited and the twin tool is not run, `build-data-var-map.mjs --check` fails and names the record. Running the twin tool cures it (the map tool's own write cures it too, without the md twins). The content sessions of tonight all ran the twin tool before they committed (the baseline was clean), so this follows the law of REA_05 that already stands. It is new that a check enforces it. Edits to a registry file do not trip it: the block of a pivot is made from the map alone.
3. **One past script lists a station folder with no `.json` filter**: `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/domains/scan.mjs` line 34 (`POSITION`). It would stop on `README.md` if run again. No tool of `npm run check`, no tool in `Elementum_App/tools` and no script of the prompt harness does this.
4. **`export-reading-templates.mjs --harvest`** writes the older note over the `STEM_BAND_PATTERN` card. The next twin run puts the card back. Nobody ran it.
5. **Where a card is, for Phase 3's document.** `axes.json` has no folder for a new axis. The writer exports `NEW_AXES_DIR` and `TIER_DIR`, and the path of a card is `by_axis/json/_NEW_AXES/<TIER_DIR[tier]>/<AXIS>/README.md`.
6. **Not edited, outside this phase's files**: REA_05 sections 1 to 3 do not name the map, the cards or `_NEW_AXES`, and section 3 still names `build-field-map-xlsx.mjs`. The header comment of the twin tool does not list its new step 4 (only the one call was added, as asked).

## 7. Stale-looking files under `Reading/Database/` (nothing moved or deleted)

The full list with reasons is in `Reading/Database/README.md`, section "Looks stale". In short:
1. `elementum_profile_database.html`: version 2.1, April 2026, older god names, two known defects in REA_06. Four documents still call it a twin of the code.
2. `Prompts/fields/`: 18 of 38 field cards are for a field the map holds as obsolete or does not hold. `Prompts/06_CAPS_BY_PAGE.md` gives word ranges by the older pages.
3. `templates/by_axis/json/TEMPLATED/`: 19 of 34 files hold no live variable (3 retired content only, 2 held empty, 1 parked, 3 drawn only with the switch off, 10 written with no page).
4. `templates/by_axis/json/_ORDER.json`: lists 29 of the 34 `TEMPLATED` files.
5. `templates/by_variable/`: 46 of the 91 pivots are for a station key with no live variable.
6. `templates/by_axis/json/STEM_BAND_PATTERN/`: an obsolete axis, a folder with a card and no file.
7. `Rewrites/`: 23 model stations of September and October 2026 and the owner's north star. A record.
8. `REA_05` section 3 (outside the folder): names the retired workbook tool.

## 8. Where the work files are

- Ledger: `work/4/PROGRESS.md`.
- Scratch proofs (not in the repo): the proof script and the scratch copy of the export check are in the session scratchpad under `p4/`.
