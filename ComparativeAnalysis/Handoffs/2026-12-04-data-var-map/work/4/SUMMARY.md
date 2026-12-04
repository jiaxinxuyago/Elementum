# Phase 4: the map in the database folders

Date 2026-12-04. Builder of Phase 4. Nothing was committed. No station JSON was edited, moved or deleted.

## 1. What was built

| File | What it is |
|---|---|
| `Elementum_App/tools/datamap/stationViews.mjs` | The writer. `outputs(map)` gives `[{ path, content, kind, station? }]`, 1,025 files, every path under `Reading/Database/templates/`. `writeStationViews()` loads the map and writes them. |
| `Elementum_App/tools/build-template-twins.mjs` | One call added at its end (a comment and one line). Nothing else changed. |
| `Reading/Database/README.md` | Hand-written. What each part of the folder holds, whether it is current, what writes it, and the stale list. |
| `Reading/Database/datamap/README.md` | Hand-written. The four files, how to change them, how to regenerate. |

The writer takes the map from `tools/datamap/load.mjs` (`loadMap`). If that loader is missing or the map fails its checks, it reads the four JSON files as they are, so a run of the twin tool never leaves `by_variable/` without the map's files. Both ways give the same 1,025 files, byte for byte (tested).

It holds no date and no machine path. Its inputs are the map, the station JSON (for the text of a templated family) and the pivot files the twin tool wrote (to add the block). Same inputs, same files.

## 1b. The mark `station: true` (the director's call, after the first report)

`npm run check` must never turn red because a session edited station text and did not rerun the twin tool. So every output whose content reads the station carries `station: true`. Phase 3's tool writes those in a normal run and leaves them out under `--check`.

| | Outputs | Kinds |
|---|---|---|
| Marked `station: true` | 478 | 296 record files (the json and md of 148 variables whose family sits in a `TEMPLATED` file and is written: they repeat its text and hang it on the members). 182 pivot files (the json and md of the 91 station keys: the block is the map's, the rest of the file is the twin tool's station text). |
| Not marked, checked | 547 | `_AXES.md` and `_NEW_AXES/README.md` in both views (4), `_INDEX.md` (1), 26 folder cards, 192 new axis cards, 324 record files (the json and md of 162 variables: metrics, icons, pictures, derived facts, text held in code, planned text). |

To make the unmarked files true to the source alone, the writer no longer asks the station which keys have a pivot. It tells that from the map: a variable whose source, or unread twin, is a registry key of a station folder has a pivot, and the 91 pivot keys are the station keys of the live variables, the obsolete rows and the keys. Today the map and the station agree on all 98 folder and key pairs (tested). Every number on a card (`written`, missing) is the source's.

Tested on a scratch copy: a unit edited, a unit added, a registry line edited, a registry key added and a pivot deleted, with no tool run. None of the 547 unmarked outputs changed. `node tools/build-data-var-map.mjs --check` now prints `552 generated files agree with the source` and `478 files that repeat station text were not compared`.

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

So the block went into the JSON as well as the markdown: no reader of the app or of its tools exists, and the one script that reads the JSON reads a key that is unchanged. The director confirmed it: `PIVOT_JSON_BLOCK = true` stays. Setting it to false and running the twin tool would put the 91 JSON files back to what the twin tool writes.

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

`node tools/build-data-var-map.mjs --check` (Phase 3's tool, all writers), before the mark: `1030 generated files agree with the source. Writers: docs 2, xlsx 1, dev 1, station 1025`. With the mark: 552 agree and 478 are not compared. Exit 0.

`npx eslint .`: 0 errors, 86 warnings (none in the two tool files of this phase).

`npm run check`, whole, run twice. Phase 3's two steps are not in `package.json` yet, so the chain is the 22 steps of before. 21 pass:
- eslint 0 errors. Engine regression 6 cases. Pillar cross-check, all cases. Depth golden PASS. Almanac golden. Flow calendar. 河洛理数. `build-lunar-new-year --check` current. Selection fixtures. Measures spread, 17 families. Domains coverage. Domains gate PASS, 1,177 units. Seat gate PASS, 650 units. Blend clashes 0 failures. `build-dm-pools --check` current. `build-domains-content --check` in sync (70 seats, 10 gods, 9 pairs). `build-depth-content --check` 533 units. `build-chapters-content --check` 554 units. `build-stars-content --check` 287 units. `build-almanac-content --check` 384 units. `build-year-content --check` 1,225 units. Year coverage 4,860 charts.
- The last step fails: `export-reading-templates.mjs --check` prints 100 OWED lines and exits 1. See section 6, point 1. It is not caused by the cards or the new folders.

## 5b. After Phase 3 restored REA_03 section 4b: the last run

- The twin tool, run twice: the second run changes nothing (same `git status`, same hash of every file under `templates/`). `git diff --stat` under `by_axis/json` still shows one file, the `STEM_BAND_PATTERN` README.
- `npm run check`, whole, with Phase 3's two steps in the chain: exit 0. eslint 0 errors and 86 warnings. `export-reading-templates.mjs --check`: `every code-mapped field in sync across 253 files`. `build-data-var-map.mjs --check`: `552 generated files agree with the source`, `478 files that repeat station text were not compared`. `qa-data-var-map.mjs`: 118 of 133 axis counts equal the code.
- No station JSON changed. No pivot lost a key or a line.

Point 1 of section 6 is closed.

## 6. For the director

1. **`export-reading-templates.mjs --check` fails, and the cause is the rewrite of REA_03.** The tool parses the table of REA_03 section 4b (`tools/export-reading-templates.mjs` lines 104 to 110: 50 rows `| 金_比肩 | persona | element | interaction |`) to fill `ELEMENT_GOD.structural_interaction` and `ELEMENT_GOD.dm_element`. REA_03 at HEAD and its archive copy hold the 50 rows. The rewritten REA_03 holds none, so the check reports both fields owed in all 50 files. Proof that the station and the cards are sound: a read-only scratch copy of the tool with its REA_03 path set to `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md` prints `✓ station ↔ live code: every code-mapped field in sync across 253 files`. The cure is Phase 3's or the director's: keep the section 4b table in the hand-written part of REA_03, or point the tool at the archive. `npm run check` stays red until then. In the map `ELEMENT_GOD.structural_interaction` is a row of the obsolete list (`written_no_page`) and `ELEMENT_GOD.dm_element` is a key, so the table could also leave the tool, by a ruling.
2. **A record repeats station text.** Settled by the director: such a file carries `station: true` and the check leaves it out (section 1b). A station edit with no twin run leaves the record out of step until the next twin run, and no check turns red.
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

## 9. After the buddy check (QA.md): each item in one line

The numbers of sections 1 to 5 are those of the first build. After these corrections the writer gives 1,047 outputs: 547 made from the source alone (5 index files, 26 folder cards, 192 new axis cards, 324 record files) and 500 marked `station: true` (296 record files, 182 pivot files, 22 `_ORE_FILES.md`). The proof scripts are in `work/4/scripts/`.

Blockers
- **B1** (`_generated.json` counts the pivots): Phase 3's file, not edited. My side is in place: every pivot output, every record that repeats station text and every `_ORE_FILES.md` carries `station: true`, and the 547 unmarked outputs are the same list whatever the station holds (tested with keys added and removed).
- **B2** ("New since the Beta 1 design"): the old map's list is now derived by script from the archive copy of REA_03 (`scripts/oldmap.mjs`, `oldmap2.mjs`: every backticked name in a table row, 174 names, plus nine ids the old map holds under an older name, each tied to its row). 18 variables were wrong in all, not six. 17 were called new and the old map names them: the checker's six, and `GOD.adj_catalyst`, `GOD.adj_friction`, `TG_PATTERN.name_zh`, `TG_PATTERN.name_en`, `image.stem_seal`, `image.stem_medallion`, `derived.birth_chart`, `derived.dm_name`, `code.journeyData.words_sheet`, `code.facesContent.PERSONA_READING`, `code.archetypeSource.STEM_CARD_DATA.elementIntro`. One was called old and is new: `CONDITION.reading` (Phase 1B had matched the word CONDITIONAL in the TG_PATTERN row). 314 of 358 variables are new, 44 are named by the old map. A recount of every card and pivot against the script: 0 wrong. The `CONDITION` card therefore shows 7, not the checker's 6.

Should fix
- **S1** (rows on no card): done. A folder card now ends with "Other classes with content in this folder's files" (a source or an unread twin there), "Obsolete rows of other classes in this folder's files" and "Keys in this folder's files". Proof (`scripts/s1proof.mjs`): 415 source rows have a station home (203 variable homes, 198 obsolete rows, 14 keys) and each is named on that folder's card. All 346 live variables with an axis are in a table of a card. `POSITION.slot_zh` and the 13 `ore.POSITION.*` rows are on the `POSITION` card.
- **S2** (keys and files of a folder): done. The 14 keys are on their folder cards. `FUNCTION_METRICS.element_note` is on the `FUNCTION_METRICS` card. The three `TEMPLATED` files with retired content only are named in the new `TEMPLATED/_ORE_FILES.md`: all 34 files are on the card or in that list.
- **S3** (the twin tool with a broken map): done. If the map is missing, is not JSON or fails the loader's checks, the last step writes nothing and removes nothing, prints one line (the map is not valid, the station's own views are complete, run `node tools/build-data-var-map.mjs --check`) and the exit code is 1. Tested in a scratch copy (`scripts/s3test.sh`), five broken cases: exit 1 each, `by_axis/json` byte for byte as before, 258 twins, 91 pivots and `corpus_review.html` whole. The pivots carry no block and the records are gone until the map is mended, because steps 1 and 2 of the twin tool delete those two folders on every run. `by_variable/_INDEX.md` of the run before stays.
- **S4** (member rows of a partial variable): done, on the director's patch of `axes.json`. The six partial text variables list every member as written or missing: `tpl_year · world` 2 of 9, `· lived.world` 1 of 9, `· worldname` 2 of 9, `· lived.worldname` 1 of 9, `· tease` 2 of 60, `· title.animal` 3 of 60. The guard is gone for a partial variable.
- **S5** (the count of one day): done. One fixed line under the banner of every card, record, `_AXES.md`, `_INDEX.md` and in the block of every pivot.
- **S6** (sentences that mislead): done. The opening lines are chosen from the data: how many variables of the class sit in the folder's files, and whether anything of the class is written at all (`CHART`, `PAIR`, `PERIOD`, `TIME_SPAN` now say that nothing is written and no station file will come).
- **S7** (the READMEs): done. Item 3 of the stale list is true for all 19 files, `07_REFERENCE_BENCHMARKS.md` is named, the builder's sentence is gone.
- **S8** (strays after the map tool alone): my side done, Phase 3's not. The writer exports `strayCards(outputs)` and `pruneStrayCards(outputs)`. The twin tool uses them. `build-data-var-map.mjs` must call the first under `--check` and the second in a normal run. Until then the README says to run the twin tool after the map tool.

Notes
- **1** (`FAMILY_ENERGY_STATE` has no member list): not applied. The list belongs in `axes.json`, as the director did for `JIAZI`. A card is made from the source alone, so it cannot read the 17 cells off the station.
- **2** (oddities of the source the cards repeat): not applied here. They are faults of the four source files, for the found-on-the-way list.
- **3** (a tool that counts folders): `Reading/Database/README.md` now says to skip a name that starts with `_`.
- **4** (two shapes in `by_variable/json`): the same README now says to branch on `axes`.
- **5** (a station file that is not JSON): done. The outputs that read the station are left out with one warning line, and the 547 others are still given, so the map check does not stop.
- **6** (a card links to a pivot by the map alone): kept on purpose. Reading the station for the link would make every card station-dependent and take the cards out of the check.
- **7** (header comment, size): the header of the twin tool now lists steps 3 and 4. The size stays: the records are the by-variable view the owner asked for.

Also changed: the pivots to mark are now found as the files of `by_variable/json` that hold `axes`, so no output reads `_ORDER.json` any more.


### The runs after the corrections

- Twin tool twice: the second run changes nothing (same `git status`, same hash of the 1,565 files under `templates/`). No station JSON changed: `git diff --stat` under `by_axis/json` shows one file, the `STEM_BAND_PATTERN` README. No pivot lost a key or a line.
- `node tools/build-data-var-map.mjs --check --only station`: 547 agree, 500 not compared, exit 0.
- `node tools/export-reading-templates.mjs --check`: in sync across 253 files, exit 0.
- `npx eslint .`: 0 errors, 86 warnings.
- `npm run check`: exit 1, at the map step alone. Every step before it passes. The six files it names are Phase 3's generated files (REA_03, REA_03A, REA_01, the workbook, the dev bar's copy, `_generated.json`), out of step with the director's patch of `axes.json`. None is a station view. They come right when the map tool is run in write mode, which I left to Phase 3 with its B1 change, since they are not my files.
- Proof that nothing else is needed, in a scratch copy with the checker's one-line B1 change in the map tool: one write run (6 files written), then `--check` exit 0 (553 agree, 500 not compared, `_generated.json` holds 547 for the station writer). A registry key added, a key removed and a unit added leave the check at exit 0, before and after a twin run.
