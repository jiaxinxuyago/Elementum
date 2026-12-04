# Work 9: the names with 00_, every axis folder and every template, three leftovers (B10, B16, Part C)

Date 2026-12-04, about 22:30 UTC to 03:00 UTC, and a second round to about 04:45 UTC after the director's rulings on the questions (the section "Round 2" below). One builder, in the worktree `scratchpad/wtG` (main at `2c761e3`). Nothing was committed, pushed, fetched, rebased or stashed. Nothing was deployed. No station JSON file was edited, moved or deleted, and no reading words were copied or changed. Under `Elementum_App/src` only the generated `components/dev/dataVarMap.generated.json` changed. The ledger is `PROGRESS.md`, the questions are `QUESTIONS.md`, both in this folder. The renames are staged by `git mv`. Everything else is unstaged.

## What is not done, or is weak

1. **The built JS is not byte for byte the same, and it cannot be.** The code inside every built file is the same. 25 of the 335 production files have a new name. The cause is not this work alone: the DevBar chunk names the dev map's JSON by a hash of its content, in a production build too, so any change to the map renames that chunk and every chunk that names it. Proof 6 shows it three ways. Question Q6.
2. **Four of the 359 templates list their slots by station key, not by member**, because the keys of the station do not spell the members of the axis: `tpl_cycle_line · relation_labels` and `tpl_type · mode` (the keys are own, feeds, tames, you_feed, you_tame, and FAMILY has no such spelling), `tpl_depth · STRUCTURE · reading` (the key is `jianlu_ge`, the member is 建禄) and `tpl_depth · STRUCTURE · status` (116 notes for 87 states). Every slot is there and points at its line. The member of each is not named.
3. **Eleven variables of text held in code do not reconcile to the unit.** The map counts their lines and does not name the cells, so a template has one pointer a cell: 152 fewer pointers than the map counts lines, each variable named with its reason in section 9 of `00_AXES.md`. Every station variable reconciles exactly.
4. **A pointer to text in code names the file, the table and the member, not a line for each member.** That is all the map holds for code text.
5. **Lines written and out of reach: 186 of 327 are marked on their slot.** Those are the lines written for a cell that is not a member of the axis. The other 141 sit on a member, and the map counts them without naming them, so the template says the number in its header.
6. **The year lines have no empty slots for the next year sign.** The map holds the next sign as a sentence, not as a field. Question Q5.
7. **A pointer to a station key changed by hand is a warning, not a failure.** That follows from the ruling on Q2: the check no longer compares a template with the station of today, so it cannot tell a pointer a person changed from a key the station renamed. The warning says the template is behind the station, and the next run of the tool writes the pointer again. A pointer slot deleted by hand still fails, because its member then has a cell too few. After this lands on a tree whose station has moved since `2c761e3`, the check passes with the warning, and the cure is the map tool, the twin tool and the map tool again.
8. **Dated one-off scripts still list station folders** (under `ComparativeAnalysis/Handoffs/`, `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/` and `ComparativeAnalysis/Prompts/out/handoff/`). They were not edited, as ruled. Run again, they stop with an error on a template (`candidates` is not there). `Reading/Database/datamap/README.md` now has a section with the one-line cure, and names `domains/rescore3/tools/station.py` for the content session of F10.
9. **Three files of the handoff folder still cite the old names**: `03_PHASES_3_TO_5.md`, `BACKLOG.md` and `PHASE_LOG.md`. They are the plan, the ruling and the log of that day, and the director keeps the backlog in the main tree, so they were left.
10. **Hand-written names that start with an underscore were not renamed**, because the ruling is about generated names: `Reading/Database/Prompts/fields/_CARD_FORMAT.md`, `Reading/Documents/_ARCHIVE_*.md`, `Design/Documents/_ARCHIVE_Manual_RETIRED.md`, `Memory/handoffs/_HOUSEKEEPING_2026-12-04.md`. If the owner cannot open those either, they are a second small rename.
11. **`PART` has no list of members**, by its nature: its parts are named on each variable. It is a form and has a line in the index.
12. **REA_05 was not edited** (backlog item B12).

## What was built

### Part A (B10): the generated names a person opens start with `00_`

| Was | Is | Files |
|---|---|---|
| `by_axis/{json,md}/_AXES.md` | `00_AXES.md` | 2 |
| `by_axis/{json,md}/_NEW_AXES/` | `00_NEW_AXES/` | 194 |
| `by_variable/_INDEX.md` | `00_INDEX.md` | 1 |
| `by_axis/{json,md}/<FOLDER>/_ORE_FILES.md` | `00_ORE_FILES.md` | 22 |

219 renames by `git mv`. Stay as they are: `_ORDER.json`, `datamap/_generated.json`, `datamap/_recount.json`, the keys under `__ore`, `_archive`. Tools changed: `tools/datamap/stationViews.mjs`, `tools/datamap/templates.mjs` (holds the names now), `tools/build-template-twins.mjs` (comments), `tools/datamap/recount.mjs` (a folder that starts with `00_` is not a station folder). Documents changed: `Reading/Database/README.md`, `Reading/Database/datamap/README.md`. No other living document cited the names (`Operations/`, `Design/Documents/`, `Reading/Documents/`, `Memory/`, `CLAUDE.md`, `.claude/`: none).

### Part B (B16): every axis folder and every template

| What | Number |
|---|---|
| Live axes | 122 |
| Classes of archetypes | 115, and each has a folder: 18 name a station folder (12 folders), 1 is held in a folder (`POSITION`, new key `held_in`), 96 have their folder under `00_NEW_AXES/<tier>/` |
| Not classes, a line in the index and no folder | 7: the five forms, the alternate, NONE |
| Axes that list their members | 121 of 122. 23 lists were added. Not listed: `PART` |
| Templates | 359, one for each variable, in 95 folders. 12 of them (the facts keyed by no axis) are in `00_NO_AXIS/` (question Q1) |
| Slots | 10,982 |
| Pointed at (written, lives elsewhere) | 8,737 |
| Worked out (engine values and facts, never written) | 756 |
| To write (empty) | 725 |
| Unreachable (no line is due) | 764 |
| Filled by a writer | 0 |
| New files | 363: 359 templates, 2 tools, the card of `00_NO_AXIS` twice. 3,595,862 bytes in all, 3,536,516 of them templates. The largest template is 407 KB (`ELEMENT_GOD.fn_reading`, 1,300 pointers) |

How it is made:

- `tools/datamap/members.mjs` (new). Makes the list of 22 axes again from the engine's lists and the content tables, with the cells that cannot occur cut. `STRUCTURE_STATE` can only be listed by the dense engine run, so `tools/qa-data-var-map-engine.mjs` got a flag `--dump <file>` and `members.mjs --write --engine <file>` writes the 87 states it met. Each list equals the count the map held. `tools/qa-data-var-map.mjs` now compares the 22 lists member for member on every `npm run check`, and the slow engine test compares the four engine lists with what it reaches.
- `tools/datamap/templates.mjs` (new). One template a variable, named `<variable>.template.json` with the id written as in the by-variable records (` · ` as `.`), because an id holds ` · ` and spaces. The folder of an axis is one rule: `station_folder`, else `held_in`, else the folder under `00_NEW_AXES`. The pointers of a station variable come from the same reading of the station as the recount (`recount.mjs` now exports `claimsOf` and `linesOfVariable`), so the two cannot disagree.
- `tools/datamap/stationViews.mjs` writes the templates with the cards, in the map tool and in the twin tool. It adds a table of the templates to each card, and sections 7 to 10 to `00_AXES.md`: every live axis with folder, members, templates and slots by state. Every template. The sums against the map. The slots a writer has filled.
- `tools/build-data-var-map.mjs`: `--check` says in words why a template differs (a missing slot, a slot the map does not hold, a pointer that differs), and leaves section 10 of the index out of the compare, so a filled slot never fails. Since round 2 it compares a template with the frozen build and prints the warning for the ones behind the station.
- A template that is not valid JSON stops the tool and is never written over, because a writer's line may be in it. A template that lies where the map places none is taken away only when every value in it is safe elsewhere.
- No md twin of a template. The index is the view a person reads.

The sums (section 9 of `00_AXES.md`):

| What | The templates | The map | |
|---|---|---|---|
| Templates | 359 | 359 variables | equal |
| Slots to write | 725 | 725 units missing: 328 on chart classes (the number REA_03 prints) and 397 on the 7 variables keyed by a year | equal |
| Slots pointed at | 8,737 | 8,562 written and 327 written and out of reach: 8,889 | 152 fewer, in 11 variables of code text, each listed with its reason |
| Slots worked out | 756 | 489 units of 26 metrics. 17 derived facts have no units | 489 and 267 |
| Slots unreachable | 764 | not a number of the map | the cells cut under `units`, less the lines the station writes for them all the same |

### Round 2: the director's rulings on the questions

Q1, Q3 and Q4 stand as taken. Q5 and Q6 are with the owner and nothing was done for them. Q2 was changed, with two small things.

- **A station key added, removed or renamed by another session never fails the check.** `templates.mjs` has a second build, the frozen build: the structure the map asks of a template for the station keys the file on disk points at. `--check` compares each file with that, exactly, and counts the cards and the index from the same build. So nothing in `--check` reads the station of today as a thing to agree with. A file that is in order and points at other keys than the station holds today is behind the station: a warning, exit 0. `--check` prints how many are behind, the first five by name and the cure in one line, and the recount prints the same with its other warnings (`recount.mjs`, item 5). A plain run of the map tool or of the twin tool brings them in step.
- **`--check` still fails on:** a missing template, a missing slot (an empty slot, an unreachable row, or a pointer slot whose member is then a cell short), a slot the map does not hold, a template that is not JSON, a line of the header changed by hand, a pointer to code, the engine, an icon or a picture changed by hand, and a template that lies where the map places none.
- **The first sentence of a template is true for both kinds.** `"placeholder": true` stays. `what_this_is` now opens with what waits: "with nothing to write: every line is written" (264 templates, and 12 for the year lines), "nothing is written yet, and all N slots are empty" (11), "N of its M slots are empty and wait for a writer" (6), and the like for values the engine works out (43), icons (10) and pictures (13). A new header key, `slots_listed`, says whether the slots are listed by member or by station key.
- **The READMEs.** `Reading/Database/datamap/README.md` opens with three lines for a session that edits the station, then a short section "A script that lists a station folder must skip the templates" with the one-line cure in JavaScript and Python. The rule of `--check` is rewritten there and in `Reading/Database/README.md`. The header text of a template was not wrong and was left, but for `what_this_is`.
- The dated one-off scripts were not edited.

Two orders are now fixed inside the generator (the names of the cells of a member, and the year signs), so that the names of empty slots never turn on the order of lines in a station file. No slot changed its name by it.

### Part C: three leftovers in the source

All three were clear from the repository and are corrected by `work/9/source_edits.mjs`, which counts from the station and changes nothing on a second run.

- Seven rows of the status `retired_ore` in `obsolete.json` (265 rows to 272). `retired_2026-12-04_beta1_rescore` in GOD (2 lines), POSITION (222), TEMPLATED (131) and TG_PATTERN (4): 359 in all, the number the commit `1832055` names. `retired_2026-12-04_beta1_final` in GOD (102), POSITION (206) and TEMPLATED (121): 429, the number of `c961787`. The words are counted the way that gives the three rows of 3 December again.
- `STEM.pinyin_display` no longer cites a line of `share/ShareIdentityCard.jsx`. `icon.inline:b0d306` says its file was removed in `06f6eaf` and carries `lives_in_exists: false`. The row stays as the record (question Q4).
- `ALTERNATE` lists a, b and c, count 3. The resolver reads c on the third use of a ground line (`chaptersResolve.js`, `nth`, line 170) and the station holds four c lines. The proof in `qa-data-var-map.mjs` counts all three.

The recount now prints no warning (it printed nine). `datamap/_recount.json` was written again with `--write`.

## The proofs

### 1. The old names are gone

```
$ grep -rn -I -E "(^|[^A-Za-z0-9])_(AXES\.md|NEW_AXES|INDEX\.md|ORE_FILES)" --exclude-dir=node_modules --exclude-dir=.git . | grep -v "ComparativeAnalysis/Handoffs/.*/work/" | awk -F: '{print $1}' | sort | uniq -c
      1 ./ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/03_PHASES_3_TO_5.md
      3 ./ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md
      1 ./ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/PHASE_LOG.md
```

### 2. No existing station JSON changed

```
$ git status --short -uall | grep "Reading/Database/templates/by_axis/json/" | grep "\.json$" | grep -v "\.template\.json$" | wc -l
0
$ git status --short -uall | awk '{print $1}' | sort | uniq -c
    363 ??     113 M      14 R     205 RM
```

`??` are the 359 templates, the two new tools and the card of `00_NO_AXIS` twice. `R` and `RM` are the 219 renames of Part A (205 of them also regenerated). `M` are 11 tools, 2 files of the prompt harness, 3 source files, 2 README files, the generated documents, the workbook, the dev copy, `_generated.json`, `_recount.json`, 12 folder cards twice and 32 by-variable records twice.

### 3. The gates (round 1: `work/9/gates.log`, `work/9/npm_check.log`. Run again at the end of round 2 with the same results: `work/9/gates_round2.log`, `work/9/npm_check_round2.log`)

```
$ node tools/build-data-var-map.mjs            wrote 0, unchanged 1416                       exit 0
$ node tools/build-template-twins.mjs          258 twins, 91 pivots, 109 cards, 359 templates exit 0
$ node tools/build-data-var-map.mjs            wrote 0, unchanged 1416                       exit 0
$ node tools/build-data-var-map.mjs --check    914 generated files agree with the source     exit 0
$ node tools/build-template-twins.mjs          second run: the hashes of git status, of git diff and of every file under templates/ are the same as before it
$ node tools/export-reading-templates.mjs --check    every code-mapped field in sync across 253 files    exit 0
$ npm run check                                exit 0, 0 errors (90 warnings of eslint, the same as before), and it wrote nothing
$ node tools/qa-data-var-map-engine.mjs        8 of 8 axis counts equal what the engine reaches, 176 seconds    exit 0   (work/9/engine_run2.log)
```

REA_03 is 400 KB (it was 391) and REA_03A 275 KB, under the limit of 450 KB. §4b is in the hand-written part and was not touched.

### 4. Who owns what (`work/9/proof_writer_value.sh`, log `proof_writer_value.log`, on a scratch copy)

| Step | Result |
|---|---|
| A writer fills the slot `drive` of `MEASURES.day_ask` by hand | |
| `--check` before the tool has run | exit 0: a filled slot never fails |
| The tool runs | wrote 2 (the index, twice). The value is still in the slot. The index says "Filled: 1 of 725 slots to write. Still empty: 724" and names the variable |
| The twin tool, the map tool, `--check` | the value is still there, wrote 0, exit 0 |
| A slot is deleted | `--check` exit 1: "1 missing slot (mood)" |
| A slot is added that the map does not hold | `--check` exit 1: "1 slot the map does not hold (courage)". The tool then moves its value to `values_with_no_slot` and keeps it |
| A pointer to a station key is changed by hand | Since round 2 a warning and exit 0: "1 placeholder template is behind the station (STEM.manifesto.template.json)". The tool writes it again. A code pointer changed by hand fails: proof 7 |
| A template is deleted | `--check` exit 1: "missing". The tool makes it again |
| A template lies where the map places none | `--check` exit 1. The tool takes it away when it holds no value, and leaves it and says so when it holds one |
| The worktree after the proof | untouched: `git status` has the same 680 lines |

A template with broken JSON (a missing quote in a writer's line): the map tool exits 1, `--check` exits 1, the twin tool exits 1, each names the file, and the file is left as it is.

### 5. Every tool that walks the station

| Tool | What it does with a station folder | Evidence |
|---|---|---|
| `build-template-twins.mjs` | Step 1 listed every `.json` of every folder. Taught to skip `.template.json`. Step 2 reads the files `_ORDER.json` names | 258 twins as before. The second run changes nothing |
| `export-reading-templates.mjs` | Reads and writes each station file by its name from the code, and `_ORDER.json`. Lists no folder | `--check`: 253 files in sync |
| `build-almanac-content.mjs`, `build-year-content.mjs`, `build-chapters-content.mjs`, `build-stars-content.mjs`, `build-depth-content.mjs` | Each reads one named `TEMPLATED/tpl_*.json`. The folders they list are handoff folders (`out-*.json`) | Each `--check` passes inside `npm run check` |
| `build-domains-content.mjs` | Listed `POSITION/*.json` and `TG_PATTERN/*.json`. Taught (2 lines) | "domains.js in sync (70 seats, 10 gods, 9 pairs)" |
| `build-dm-pools.mjs` | Reads `STEM/<id>.json` by name | `--check` passes |
| `voice-audit.mjs` | Listed every `.json` of every folder. Taught (2 lines) | Its output is the same before and after, line for line |
| `qa-domains-gate.mjs`, `qa-seat-gate.mjs` | Listed `POSITION` and `TG_PATTERN`. Taught (3 lines) | "1191 units clean", "650 seat units clean" |
| `qa-schema-static.mjs` | Read every JSON under the station for its text tests. Taught, so a template can never make a text test pass | SCHEMA STATIC PASS: 135 pages |
| `qa-data-var-map.mjs` with `datamap/recount.mjs` | Listed every folder. Taught, and a folder that starts with `00_` is skipped | 197 of 197 station variables |
| `datamap/stationViews.mjs` | Its reader of a folder is taught | `--check` agrees |
| `qa-domains-coverage.mjs`, `qa-domains-shape.mjs`, `qa-year-coverage.mjs`, `qa-reading-coverage.mjs`, `qa-schema-sweep.mjs` | Do not name the station folder | grep: no `by_axis` |
| `ComparativeAnalysis/Prompts/lib.mjs`, `audit/pages.mjs` (the prompt harness, not on the list I was given) | 8 listings of station folders. Taught | `zoneCorpus()` gives 2,338 words before and after |
| The app | Reads `src/content`, never the station folder | The control build of proof 6 |

### 6. The app is untouched (`work/9/builds_compare.log`, the script is `work/9/cmp_builds_norm.mjs`)

Production and `VITE_DEVTOOLS=1` were built before any change and after.

- Production, raw bytes: 310 of 335 files are the same. Every CSS file is the same. 25 differ: 23 chunks, `index.html` and `sw.js`.
- Production, with the hash taken out of every built file name inside the files: the 25 are the same as before. 0 differ in content. The one origin is the line ``d=`/assets/dataVarMap.generated-<hash>.json` `` in the DevBar chunk. The JSON itself is not in a production build.
- Control: the dev copy of `HEAD` was put back for one build. All 335 production files were then byte for byte the baseline. So nothing in this work but the map's dev copy reaches the build. The new copy was put back and `--check` agrees.
- `VITE_DEVTOOLS=1`: the map copy differs (848,042 bytes to 850,986, 2,944 more, a third of one percent). `sw.js` differs by the names in its list and by one letter the minifier chose. 25 files differ by names only. 311 of 338 are the same.

The dev bar's copy grew because eight axes of up to thirty members now print their list in place of a rule, and the 15 longer lists print four samples beside their rule where they printed none. A list of more than thirty is never printed whole there.

### 7. The station moves and the check stays green (`work/9/proof_station_behind.sh`, log `proof_station_behind.log`, the full check of step 3 in `proof_station_behind_npm_check.log`, on a full scratch copy)

| Step | Result |
|---|---|
| (a) A content session adds one key to `TEMPLATED/tpl_stars.json` and transcribes it with `build-stars-content.mjs`. It does not run the twin tool | |
| `--check` | exit 0, with: "! 1 placeholder template is behind the station: a station key was added, removed or renamed since it was written (tpl_stars.STAR.arriving.template.json). A warning, not a failure." and the cure on the next line |
| `npm run check` | exit 0. The warning is printed by the map check and again with the recount, which also says the variable holds 55 lines against 54 |
| The cure: the map tool, the twin tool, the map tool | wrote 7, then wrote 0. `--check` exit 0 with no warning. The template points at the new key |
| The key is taken out of the station again | `--check` exit 0 with the same warning. The tools clear it, and the station folder is again the worktree's, file for file |
| (b) An empty slot is deleted by hand | `--check` exit 1: "1 missing slot (mood)" |
| A pointer slot of a station variable is deleted by hand | `--check` exit 1: "1 missing slot (甲 · no line). the header differs (slot_states, slot_count)" |
| A code pointer is changed by hand | `--check` exit 1: "1 slot differs from what the map gives (year_stem)" |
| A line of the header is changed by hand | `--check` exit 1: "the header differs (numbers_of_the_map)" |
| A slot the map does not hold is added | `--check` exit 1: "1 slot the map does not hold (courage)" |
| A template is deleted. A template is broken JSON | `--check` exit 1 on each |
| All put back | `--check` exit 0, no warning. The worktree is untouched |

## Decisions I took

- The template name is the id as the by-variable records write it. An id holds ` · ` and spaces.
- `held_in` for POSITION, not `station_folder`, so the card of the folder keeps its head (Q3).
- `00_NO_AXIS/` for the 12 facts keyed by no axis (Q1).
- A slot has four states, not three: `computed` is apart from `pointer`, because a metric is never written and the map counts it apart.
- A line written for a cell that is not a member is listed as a pointer and marked out of reach, when the map counts that many lines out of reach. More than that, and the template lists by station key.
- The row of the removed icon stays (Q4).
- The two files of the prompt harness were taught the skip, though they were not on the list.

## Found on the way, not fixed

- `node chart.mjs golden` in `ComparativeAnalysis/Prompts/` fails at `HEAD` too: "poolDoors is not a function". The harness has fallen behind the app.
- A map change renames 25 built files of the app (Q6).

## Files of this folder

`PROGRESS.md` (the ledger), `QUESTIONS.md` (with the rulings), `SUMMARY.md`, `source_edits.mjs` (Part C and `held_in`), `proof_writer_value.sh` and its log (run again after round 2), `proof_station_behind.sh` with its log and the log of its full check, `cmp_builds_norm.mjs` and `builds_compare.log`, `gates.log` and `npm_check.log` (round 1), `gates_round2.log` and `npm_check_round2.log`, `engine_run2.log`. The builds were not run again in round 2: the map's source did not change, so the dev copy is byte for byte the one the builds of proof 6 used. Scratch output (the six builds, the engine dump, the copies of the source before the edits) is under `scratchpad/t9/`.
