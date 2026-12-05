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

## Round 3 (2026-12-05): the buddy check mended, and the year sign due

The buddy check (`work/9check/CHECK.md`) failed rounds 1 and 2 on M1 and M2 and named S1 to S6. The director ruled on each and the owner ruled Q5 (option A). The first builder built all of it and stopped on a usage limit while `npm run check` ran. A second builder looked over the work, mended one gap in M2, ran every gate and every proof again, and wrote this section. All of round 3 is uncommitted work on top of the local commit `1ddca01` in `wtG`. Nothing was committed, pushed, fetched, rebased or stashed. No station JSON changed. Under `src` only `components/dev/dataVarMap.generated.json` changed.

### Not done, or weak

1. **Q7 is ruled (A) and done.** See the last line of this section.
2. **The year animal has 25 slots of 戊申, and a sign reaches 13 to 21 landings.** The map does not name which. Between 4 and 12 of those slots are for a landing 戊申 does not reach. Each of the two templates says so.
3. **A picture file that goes from disk reads as "behind the station".** A picture slot names a real file. If that file is deleted or renamed later, `--check` stays at exit 0 and prints the warning for a station key ("a station key was added, removed or renamed"), which names the wrong cause. The cure (the ordered run) brings the slot in step. Tried on a scratch copy with no `public/concept-arts/stems`.
4. **A check stricter than ruling S5 in one case.** In a template whose seal is broken (a person changed it), a station pointer that names a key the station does not hold is a failure, not the warning. The tool cannot tell there a key a person retyped from a key the station dropped. A template nobody touched keeps the warning, as ruled.
5. **A deletion by hand is not held.** A slot line or header line a person deletes is written again by the tool, and nothing typed is lost. `--check` fails until the tool has run.
6. **The one-time flag `--adopt-unsealed` stays in the map tool.** It sealed the 359 templates of rounds 1 and 2 once. It is of use again only if a template from before round 3 comes back from an old branch.
7. **Three axes with slots of the due sign stay in the tier "to home"** (`LANDING`, `POLE`, `FAMILY·PERIOD·POLE`). Their cards say nothing waits to be written. The tier turns on a planned or partial variable, and the year lines are counted apart.
8. **The `VITE_DEVTOOLS=1` build was not run again.** Under `src` only the generated copy changed.
9. **The variable name `Hour chip line (cast without your hour)` is in a template header.** The map held that name before this work. Four of its words open the reader line. The line itself is in no template.
10. **Two of the checker's scripts need a reading.** `derive.mjs` reads `targets` in `TG_PATTERN` and the station key is `target_domains`, so it prints 0 for `TG_PAIRING_DOMAIN`. Made again by hand from `target_domains`: 18 equal 18. It prints 44 against 42 for `YEAR_REACTION·FAMILY·STRENGTH`, the two cells the map cuts, as the checker found. `count.mjs` does not know the sign due and lists the 12 year variables as differing.
11. **The first builder's proof log `proof_hand_changes.log` was spoiled.** It ran while the twin tool rewrote `by_variable` in `wtG` (246 lines "cannot stat"). It was run again clean: `proof_hand_changes.round3b.log`.
12. Items 1 to 5 and 8 to 12 of the first list above still stand. Item 6 is done (Q5). Item 7 is replaced by S5.

### One line per finding, with its proof

Logs are in this folder. `S` is the scratchpad.

| Finding | Mended by | Proof |
|---|---|---|
| M1 | `validate-template.mjs` line 47 skips `*.template.json`. | The checker's command prints the page's own FAIL line, byte for byte the output at `2c761e3`, exit 1 both. By behaviour: a preload that records every read of a `*.template.json` file, run under the whole of `npm run check`, the twin tool, `voice-audit`, the validator, `lib.mjs zoneCorpus` (2338 words) and `audit/pages.mjs`: only the map's own tools read a template. `m1_behaviour_and_build_round3b.log`, the preload is `watch-templates.cjs`. |
| M2 | A `seal` in each template. A file with anything the tool would not write is held: not written, named with file, place and first words, what to do, the run goes on and exits 1, `--check` and the twin tool say the same and exit 1. Second builder: a held stray template (one that lies where the map places none and holds a value) now ends the run and the twin tool with exit 1 and its first words, as `--check` does. Before, both ended with exit 0. | `proof_hand_changes.round3b.log` cases 1 to 4 are the checker's four (a line under another key, `"state":"written"` with `line`, a second copy of a slot, words in a pointer), 5 to 9 more: after the run and after the twin tool the file has the same sha256 and the words are on disk. Case 11: the stray, run and twin tool exit 1, the words on disk. `proof_writer_value.round3b.log`: a value in `value` survives every run. |
| S1 | `source.key` of `tpl_hour_chip · pattern` is `line 116` and of `tpl_relation_row · pattern` `line 125`. | `grep -rl "Close, not exact"` over the templates: 0. The checker's `words2.mjs`: 44 station and 4 code hits, each four common words or a name the map held. `checker_scripts_round3b.log`. |
| S2 | Each picture slot names the file found from its member. | `ptr4.mjs`: 162 picture pointers in 162 files, 0 missing, 0 patterns. `checker_scripts_round3b.log`. |
| S3 | `cells_with_no_line` on 7 variables (30 cells), made unreachable with the file and key. | `qa-data-var-map.mjs`: "the cells with no line of 7 variables of code text equal the code (30 cells)". `npm_check_round3b.log`. |
| S4 | A line the map counts and the station does not hold is an empty slot with that reason, and the first sentence of the template says so. | `proof_hand_changes.round3b.log` case 12: "1 line the map counts as written is not in the station", the slot `empty` with the reason. |
| S5 | A station pointer is read only in the tool's shape (`kind`, `file`, `key`). Anything else is a hand change under M2. | Case 4 and case 7 of `proof_hand_changes.round3b.log` fail and hold. `proof_station_behind.round3b.log`: a key another session adds or removes is a warning with exit 0, also under the whole `npm run check`, and the cure clears it. |
| S6 | The run prints a line for each value moved to `values_with_no_slot`. `--check` and the recount warn while one is held. | `proof_writer_value.round3b.log` step 7, `proof_hand_changes.round3b.log` case 10, `proof_sign_due.round3b.log` step 4. |
| Q5 | `per_next_sign: "戊申"` on the 12 year variables. Their templates hold the empty slots of that sign. | 12 templates, 184 slots of 戊申. A slot of 戊申 deleted fails `--check` ("1 missing slot (closing.戊申.release)") and the tool puts it back: `proof_sign_due.round3b.log` step 2. |

### The gates (second builder, after the mend)

| Gate | Result | Log |
|---|---|---|
| eslint on the changed tools | exit 0, no warning | |
| `node tools/build-data-var-map.mjs` | exit 0, wrote 0 | `gates_round3b.log` |
| `node tools/build-template-twins.mjs` | exit 0 | `gates_round3b.log` |
| the map tool again | wrote 0, unchanged 1416 | `gates_round3b.log` |
| `--check` | exit 0, 914 files agree, no warning | `gates_round3b.log` |
| the twin tool a second time | changed nothing (hash of every file under templates the same three times) | `gates_round3b.log` |
| `node tools/export-reading-templates.mjs --check` | exit 0 | `gates_round3b.log` |
| `npm run check` | exit 0 in 150 s, 0 errors, 90 eslint warnings, the worktree the same before and after | `npm_check_round3b.log` |
| The four proofs | each exit 0, each ends with the worktree as it was | `proof_*.round3b.log` |
| The checker's scripts | as in the table above | `checker_scripts_round3b.log` |
| Production build | exit 0, 335 files, 0 templates, 0 map files, 0 JSON files. Against the baseline: 310 the same, 25 by hashed names only, 0 in content | `m1_behaviour_and_build_round3b.log` |
| REA_03 | 410,973 bytes (limit 450 KB). §4b: 50 rows, byte for byte the parent's | |
| No station JSON changed, `src` | `git diff` against `2c761e3` and `1ddca01`: no station JSON. Under `src` only the generated copy | |

### The numbers, corrected

| | Round 2 | After S3 | With the sign due (Q5) |
|---|---|---|---|
| Templates | 359 | 359 | 359 |
| Slots | 10,982 | 10,982 | 11,166 |
| Pointed at | 8,737 | 8,707 | 8,707 |
| Worked out | 756 | 756 | 756 |
| To write | 725 | 725 | 909 (725 and 184 of 戊申) |
| Unreachable | 764 | 794 | 794 |
| Filled | 0 | 0 | 0 |

- The 725 fall on 18 variables, each equal to the map's units less written: `tpl_year · tease` 116, `lived.world` 80, `MEASURES.function_line` 75, `tpl_year · world` 70, `tpl_almanac · GOD · month_line` 60, `image.year_sign` 59, `tpl_year · title.animal` 57, `ELEMENT_GOD.edge_latent` 50, `ENERGY · day_portrait` 34, `ENERGY · month_portrait` 34, `MEASURES.day_line` 30, `MEASURES.pair_line` 21, `MEASURES.domain_line` 9, `lived.worldname` 8, `MEASURES.pair_ask` 7, `tpl_year · worldname` 7, `MEASURES.day_ask` 5, `MEASURES.domain_ask` 3 (`to_write_by_variable_round3b.txt`).
- 8,737 fell by 30, not by the checker's 31. Thirty cells hold no line by design. They are now unreachable rows that name the file and the key: `code.almanac.RARITY` 11, `code.compatMetrics.labels` 5, `code.AlmanacViews.CODEX_NOTE` 4, `code.almanac.BOND_KIND` 4, `code.dayMetrics.labels` 4, `code.CodexScreen.ref` 1, `code.yearReactions.REACTION_ID` 1. The checker's 31 is pointers less lines over nine variables. It nets these 30 with four variables where the two differ for another reason: `need_label` +2 and `TIE_ZH` +2 (two cells share a line), `RARITY` -2 and `dayMetrics.labels` -1 (a cell holds two lines). 30 + 4 - 3 = 31.
- Section 9 of `00_AXES.md` now lists 6 variables, not 11. Pointed at: 8,707 against 8,889 in the map, -182, each with its reason (`derived` facts -137 and -46 as before, `need_label` +2, `TIE_ZH` +2, `dayMetrics.labels` -1, `RARITY` -2). To write: 909 against 909, equal, no variable differs.
- The map names the 30 cells: `cells_with_no_line` on 7 variables in `variables.json`, written by `node tools/datamap/members.mjs --write` from the code, and proved against the code by `node tools/qa-data-var-map.mjs` on every check.
- The 184 of 戊申: `animal` 25, `closing` 3, `feel` 17, `makeup` 17, `mantra` 17, `seasons` 13, and the same six in the lived form.
- REA_03 line 8 keeps "328 on chart classes" and "210 units" and adds "The sign due next is 戊申: 184 units on 12 variables". Its table of the 12 has the columns "sign due" and "to write". `00_AXES.md` section 7 ends 11,166 / 8,707 / 756 / 909 / 794, section 9 reads "909 in all ... Equal", section 10 "Filled: 0 of 909". The workbook: sheet Variables has "Year sign due next" and "To write for the sign due" (12 rows, 184). Sheet Totals has "of the sign due next" (150 reading, 34 template, 184 in all) and the 12 rows name 戊申.
- Numbers given before that this changes: `BACKLOG.md` lines 129 and 160 (10,982, 8,737, 725, 764), `work/9check/CHECK.md`, and the round 1 and 2 parts of this summary.

The first builder's full account of round 3 follows, with its open places filled.

### Details of round 3 (the first builder)

#### The owner's ruling on Q5: the next year sign has its slots

- **Source.** `per_next_sign: "戊申"` beside `per_due_next` on the 12 variables (`work/9/source_edits_round3b.mjs`). The loader takes the field only on a variable written again for each year sign, and refuses a value that is not one of the 60 members of `JIAZI` or that is in `per_signs_written`.
- **The number follows from the source.** `dueOfSign(v)` in `load.mjs` is the units of one sign for a variable that names a sign due, and 0 for any other. The map already counted this as "the need of one sign". Sum: 184.
- **What changes, variable by variable.** To write was 0 on each of the 12. It is now the units of one sign: `tpl_year · animal` 25, `closing` 3, `feel` 17, `makeup` 17, `mantra` 17, `seasons` 13 (92 for the sign in progress), and `lived.animal` 25, `lived.closing` 3, `lived.feel` 17, `lived.makeup` 17, `lived.mantra` 17, `lived.seasons` 13 (92 for its lived form). 725 + 184 = 909.
- **REA_03, opening lines.** "Units to write: 328 on chart classes" and "A year adds the lines of one year sign: 210 units" stand unchanged. One sentence is added: "The sign due next is 戊申: 184 units on 12 variables, each with an empty slot in the placeholder template of its variable." The 184 are part of the 210 (the other 26 are the variables keyed by the calendar alone). The table of units has a new last column, "Of the sign due next", and the table "Written again each year sign" has two new columns, the sign and the units to write for it. The line of `JIAZI` in M3 says the same sentence. REA_03 is 401 KB.
- **The index.** Section 7, last line: 11,166 slots, 909 to write. Section 9: "725 units missing ... And 184 units of the year sign due next (戊申) on the 12 variables written again for each year sign: 909 in all. Equal." Section 10: "Filled: 0 of 909".
- **The workbook.** Sheet Variables: two new columns after "Year signs written" ("Year sign due next", "To write for the sign due"). Sheet Totals: a row "of the sign due next" for each type, and the 12 rows "Written again each year sign" name the sign.
- **The templates.** Each of the 12 holds, on every member, an empty slot of 戊申 for each cell the last written sign has, named as the station names the line (`closing.戊申.grow`). `each_year_sign` says the signs written, the sign due, the slots and the number of the map. The first sentence of the file says the slots of the due sign wait for a writer.
- **The check.** A template with a slot of the due sign missing fails `--check` ("1 missing slot (closing.戊申.release)"), and the tool puts it back.
- **When the line arrives in the station** the slot becomes a pointer, a value typed there is kept under `values_with_no_slot` and said, and the recount names the variable as behind until the map names the sign as written.
- **Proof.** `work/9/proof_sign_due.sh`, log `proof_sign_due.log`, five steps on a scratch copy.
- **Numbers the owner was given before, which this changes.** `BACKLOG.md` line 129 ("10,982 slots: 8,737 point at where the line lives today, 756 are worked out by the engine, 725 wait for a writer, 764 can never occur. The 725 equal the map's number to write") and line 160 ("359 templates and 10,982 slots ... the 725 to write equal to the map"). `work/9check/CHECK.md` (10,982, 8,737, 725, 764). The round 1 and 2 parts of this summary and of `PROGRESS.md`. In the repository only `00_AXES.md` printed these numbers, and it is generated. REA_03 printed none of them. The 328 and the 210 of REA_03 are unchanged.

#### The eight findings

**M1. `validate-template.mjs` read a template as a station file.** Line 47 now skips `*.template.json`. The validator prints its gate line where it crashed before. Then a search by behaviour: every call that lists a folder or reads a `.json` by pattern, in `Elementum_App/tools`, `ComparativeAnalysis/Prompts`, `Elementum_App/workers`, `supabase` and the root `tools`.

| Place | What it lists | Meets a template? |
|---|---|---|
| `Prompts/lib.mjs` 367, 445, 467, 468, 489, 490 | station folders | skips `*.template.json` (round 1) |
| `Prompts/audit/pages.mjs` 302 | station folders | skips (round 1) |
| `Prompts/validate-template.mjs` 47 | `STEM` | skips (round 3) |
| `Prompts/validate-template.mjs` 110, `validate-edge.mjs` 42 | the file named on the command line | cannot: one file by name |
| `Prompts/read-sheet.mjs` 15, `handoff.mjs` 148, `file-rewrites.mjs` 17, `render-template.mjs` 10, `synth-picks.mjs` 18, `audit/consolidate.mjs` 12 | `Prompts/out`, the prompt files, a handoff folder | cannot: not the station |
| `tools/build-template-twins.mjs` 60, 65 | station folders | skips (round 1) |
| `tools/voice-audit.mjs` 113, 117, 224 | station folders | skips (round 1) |
| `tools/qa-domains-gate.mjs` 30, 61, `qa-seat-gate.mjs` 110, `build-domains-content.mjs` 28, 39, `qa-schema-static.mjs` 139 | station folders | skips (round 1) |
| `tools/datamap/recount.mjs` 80, 86, 366 | station folders | skips |
| `tools/datamap/stationViews.mjs` 163, `templates.mjs` 91 | station folders | skips |
| `tools/datamap/stationViews.mjs` 1031, 1074, 1101, 1122, `templates.mjs` 475 | `by_variable`, and the sweeps for templates and cards | reads templates on purpose |
| `tools/build-year-content.mjs` 81, `build-almanac-content.mjs` 27, `build-chapters-content.mjs` 45, 58, 76, `build-stars-content.mjs` 33, `build-depth-content.mjs` 32 | a handoff folder | cannot: not the station. They read a station file by its name |
| `tools/datamap/members.mjs` 87, `qa-data-var-map.mjs` 117, `compress-art.mjs` 23, `build-ink-art.mjs` 50 | picture folders | cannot |
| `tools/datamap/recount.mjs` 394, `qa-depth-golden.mjs` 128 | `src` | cannot |
| `tools/backup-customer-data.mjs` 100 | the backup folder | cannot (never edited) |
| `tools/domains-gate`, `tools/routines`, the `.ps1` files, root `tools/*.mjs`, `Elementum_App/workers`, `supabase/migrations` | no station folder | no mention of the station |

The two READMEs name `validate-template.mjs` and say the rule for a script that lists a station folder. Proof: the checker's command now ends with the validator's own result line, and `npm run check` passes.

**M2. The tool never erases what a person typed.** Each template carries a `seal`: a sha256 of the whole file as the tool writes it, less the values. A true seal means the file holds nothing typed by hand but values. A broken seal makes the tool compare the file with what it would itself write. Anything on disk the tool would not write holds the file: it is not written, the tool prints the file, the place and the first words, says what to do, writes the other files and exits 1. `--check` and the twin tool say the same words and exit 1. No message for a held file says "run the tool". Proof: `work/9/proof_hand_changes.sh`, log `proof_hand_changes.log`. The checker's cases: (1) a line under another key of a slot, (2) `"state":"written"` with a key `line`, (3) a second copy of a slot with its own value, (4) words typed into a station pointer. Mine: (5) a key of the person's own at the top and words over a header line, (6) words over the reason of a row and the same key twice in one slot, (8) a code pointer changed, (9) a row of another shape in `values_with_no_slot`. In each: check exit 1, run exit 1, the file byte for byte the same (sha256 printed), and grep finds the words on disk after the tool and after the twin tool.

**S5. Words cannot ride in under the warning.** A station pointer is read from a file only in the exact shape the tool writes (`kind`, `file`, `key`, a station file, a key of `candidates`). In step and "behind the station" are as ruled. Anything else in a pointer is a hand change and holds the file (case 4 above: `slot "jia · manifesto", at.copy: CHECKER 12 ...`). Case 7: a pointer changed by hand to a key the station does not hold fails. `proof_station_behind.sh` still passes: a key another session adds, removes or renames is a warning with exit 0.

**S6. A value that leaves its slot is said.** The tool prints one line for each value moved to `values_with_no_slot` (file, old slot, first words in quotes). `--check` and the recount warn while any template holds one (how many, the first by name, what to do). A template that lies where the map places none and holds a value or typed words is never removed: `--check` fails and says to move each value into the template of its variable and then delete the file. Proof: cases 10 and 11 of `proof_hand_changes.log`.

**S1. No reader line in a template.** The line came from `source.key` of `tpl_hour_chip · pattern`, which held the reader line where a key belongs. Changed in `variables.json` (`work/9/source_edits_round3.mjs`): `source.key` of `tpl_hour_chip · pattern` is now `"line 116"` and of `tpl_relation_row · pattern`, which had the same fault, `"line 125"`. The scan, with the checker's `scripts/words2.mjs` on the new templates: every string of the 359 templates against 438,409 four-word runs of station text and 304,860 seven-word runs of code strings. 44 station hits and 4 code hits. Each is four common words in a row ("as it is and") or a name the map held before (item 8 above). No whole reader line, and no slot holds a value.

**S2. A picture pointer names the real file.** 162 picture pointers in 13 families. Each names one file, and each file is on disk (0 with a pattern in the name, 0 missing). The file is found from the member: its own spelling, its aliases, the element of a stem, the words of `member_names`. Where a family is not whole the slot says what picks the picture and the header lists the files once. No family needs that today.

**S3. Cells with no line.** See the numbers above. 30 slots in 7 variables are now `unreachable` with the reason "No line by design" and the file and key. The map names them and the check proves them against the code.

**S4. The header and the slots say the same thing.** The first sentence of a template and the state of its slots come from one count: the lines the map counts as written, less the lines the station holds. When a line is gone the first sentence reads "1 line the map counts as written is not in the station", the cell is an `empty` slot whose reason says that, and the writer's note says to put the line back in the station or correct the map. Proof: case 12 of `proof_hand_changes.log` (a line deleted from `tpl_depth.json` on the scratch copy, the cure run).

#### Files of round 3 in this folder

`source_edits_round3.mjs` (S1), `source_edits_round3b.mjs` (Q5), `proof_hand_changes.sh` and `.log` (M2, S4, S5, S6), `proof_sign_due.sh` and `.log` (Q5), `proof_writer_value.sh` and `.log`, `proof_station_behind.sh`, `.log` and `proof_station_behind_npm_check.log` (run again), `gates_round3.log`, `npm_check_round3.log`, `builds_compare_round3.log`.


Added by the second builder: `gates_r3b.sh` and `gates_round3b.log`, `npm_check_round3b.log`, `proof_*.round3b.log` (the four proofs run again after the mend), `proof_station_behind_npm_check.round3b.log`, `checker_scripts_round3b.log`, `watch-templates.cjs` and `m1_behaviour_and_build_round3b.log`, `to_write_by_variable_round3b.txt`. The first builder's draft of this section is `_round3_section.md`.

**Q7 (ruled A by the director, 2026-12-05).** `work/9/source_edits_round3c.mjs` sets `per_next_sign` of the six lived variables to 丙午 (a second run changes nothing). The loader needed no change: its rule "not a sign already written" already reads the variable's own `per_signs_written` (乙巳 for the lived forms). The sentence on the signs due in REA_03 and in section 9 of `00_AXES.md` now says each sign on its own (`load.mjs` `signsDueWords`): "戊申 (92 units on 6 variables) and the lived form of 丙午 (92 units on 6 variables). In all 184 units on 12 variables". The numbers do not change: 184 units, 909 to write, 11,166 slots. The 92 lived slots are now named `lived.<x>.丙午.<...>` (`lived.closing.丙午.grow`), none is named with 戊申. The workbook gives 丙午 for the six lived and 戊申 for the six others, in Variables and in Totals. Proof: the ordered sequence, the twin tool twice and export --check (`gates_round3c.log`), `npm run check` exit 0 with no warning of the recount and the worktree unchanged by it (`npm_check_round3c.log`), `proof_sign_due.round3c.log` (every variable with its sign, 184 slots, the worktree as it was). REA_03 is 411,234 bytes, §4b unchanged.

## Round 4 (2026-12-05): the re-check mended

The re-check (`work/9check/RECHECK.md`) failed round 3 on three paths that still lost typed words (MF1, MF2, MF3) and named one should-fix (SF1). The director ruled on each. Round 4 is uncommitted work on top of `eef34d6` in `wtG`: three tools (`tools/datamap/templates.mjs`, `tools/datamap/stationViews.mjs`, `tools/build-data-var-map.mjs`), the two READMEs, and the 359 templates written again with the new seal. No station JSON and nothing under `src` changed. Nothing was committed.

### Not done, or weak

1. **`--check` fails on a file that differs only in layout or in its list of values with no slot, until the run writes it.** It names the true cause ("the same content in another layout (key order, spacing or escapes). The run writes it in the layout of the tool and loses nothing", or "the seal is missing or does not match the file: values_with_no_slot or the seal was changed by hand. The run keeps every row and every value ..."). Nothing is held and nothing is lost (`round4_checkfirst.log`).
2. **A rename is found by the same axis, the same type and the same slot names.** A variable renamed and given other slots in the same edit reads as dropped: the words are still kept and named, and the cure points at the station or an archive file, not at the new template.
3. **A stray template from before round 4 with a broken seal cannot be read place by place.** It has no `seal_parts`, so it is held as "the whole file" and the person reads it through. Every template written by round 4 has `seal_parts`.
4. **`seal_parts` makes the templates larger:** 4,054,067 bytes against 3,778,437 (about 0.28 MB more).
5. **A true seal of round 3 is still read as sealed.** This is not the adopt flag: the hash must be true. It let the first run take up the 359 templates of round 3 and write them with the new seal ("wrote 359"). A file whose seal is not true is held or taken up by meaning, as ruled.
6. **`proof_hand_changes.sh` was not rewritten.** Its case 9 (a row of another shape under `values_with_no_slot`) now prints "THE FILE CHANGED", because the run keeps the row and writes the seal again, as MF1 rules. The words are on disk (`proof_hand_changes.round4.log`).
7. **The production build was not run again.** Nothing under `src` changed in round 4.
8. The disclosed points of round 3 (N4 of the re-check) stand: a pointer in a changed file that names a gone key fails, a whole line deleted by hand is written again, a picture removed from disk reads as "behind the station", and the year animal has 25 slots of the sign due.

### One line per finding, with its proof

| Finding | Mended by | Proof |
|---|---|---|
| MF1 | `values_with_no_slot` is the writer's list: every row is kept as on disk, with every field, in order. A new row is added unless a row equal in every field is there. No row is ever taken out. The list is in the seal, so `--check` sees a hand change to it. | Cases `whynote`, `duprow`, `mf1all` (the re-check's three rows), `looserow`: the map tool and the twin tool exit 0, every phrase is on disk as often as before. `--check` before the run fails and names the cause (`round4_checkfirst.log`). |
| MF2 (a) | The file is read by meaning: the seal is a hash of the parsed file with sorted keys. A byte-order mark is stripped. The old layout test is gone. The one layout fault left is a key written twice, which is held. | Cases `pyjson` (Python's `json.dump`, 4 spaces, `\u` escapes, a value), `sorted`, `pretty`, `escaped`, `bom`: exit 0, nothing held, nothing printed, the value kept. `pyjsonwords`: held, and the cause is the typed note, not the escapes. `twicekey`: held, "The key "value" is written twice here ..." |
| MF2 (b) | WHAT_TO_DO: "move the words into "value" of a slot whose state is empty, or into the station file the pointer names, or remove the words yourself". No message says to delete a line. A second copy of a slot and a key written twice each carry their own cause, with the step that keeps the words first. | `grep` over the 44 case logs for "deleted whole", "delete the file", "delete them" and the old layout cause: 0. `proof_round4_cures.round4.log` steps 1 and 2: the person follows the message (removes the note, or keeps one copy of the key), the run exits 0 and the value is on disk. |
| MF3 | `seal_parts`, a short hash of each header line and each slot, lets the tool name each changed place of a template whose variable the map no longer holds. A stray template lists every place with its first words: values, rows and changed lines. It is never deleted. The cure names the template with the same slots (renamed), or the station or an archive file (dropped). | Cases `renamevar`, `renamevarwords`, `renamevarall`, `dropvar`, `dropvarwords`: the run, `--check` and the twin tool exit 1 and name each place, and the words stay. `proof_round4_cures.round4.log` steps 4 and 5: the person moves the value into the new template and the other words into an archive file, removes the old file, then the run exits 0, `--check` passes and every word is on disk. |
| SF1 | `--adopt-unsealed` is gone. A file with no seal is read by meaning: taken up silently when it equals what the tool writes, held otherwise. | `proof_round4_cures.round4.log` step 6: a run with `--adopt-unsealed` holds a file with a typed key, exactly as a plain run does, and the tools name "adopt" 0 times. Step 7 and case `noseal`: a file with no seal and nothing typed is taken up with exit 0. Case `unsealed`: held, words kept. |

### All cases and the gates

- Every case of the re-check (30) and 14 more, with the final code (`round4_cases.log`, one log a case in `round4/m2/`). The words were kept in 44 of 44. The 22 cases with words outside a value (or broken JSON) are held: the map tool, `--check` and the twin tool exit 1, or the ordered run stops. The 22 cases with only values, rows, layout or a source change exit 0, and each value that leaves its slot is printed.
- Earlier proofs, run again on the round 4 tools, each exit 0 with the worktree unchanged: `proof_writer_value.round4.log`, `proof_hand_changes.round4.log`, `proof_station_behind.round4.log`, `proof_sign_due.round4.log`.
- Ordered sequence in `wtG`: the map tool exits 0 and wrote 359 (the new seal) on its first run, then 0 on every run after. `--check`: 914 files agree, no warning. The twin tool's second run changed nothing. `export-reading-templates.mjs --check`: exit 0. Log: `gates_round4.log`.
- `npm run check`: exit 0, 0 errors, 90 eslint warnings, no warning of the recount, and the worktree was the same before and after (`npm_check_round4.log`).
- The numbers are unchanged: 359 templates, 11,166 slots (8,707 pointed at, 756 worked out, 909 to write, 794 unreachable), 0 filled.

## Round 5 (2026-12-05): the second re-check mended

The second re-check (`work/9check/RECHECK2.md`) found one must-fix (MF4) and two should-fixes (SF2, SF3). Round 5 is uncommitted on top of `aadade3` in `wtG`: two tools (`tools/datamap/stationViews.mjs`, `tools/datamap/templates.mjs`) and `Reading/Database/datamap/README.md`. No template, no station JSON and nothing under `src` changed. Nothing was committed.

### Not done, or weak

1. **A template moved to a new folder with a value in it now leaves its old file behind.** The run writes the template at its new place with every value. The old file still holds the value, so it is held and named, and the person removes it ("Each value named above belongs in "value" of the same slot in that file: move any that is not there yet ... Then this file holds no words you need: remove it yourself."). This follows the ruling: never delete because the same words stand elsewhere. Until the person removes it, the map tool, `--check` and the twin tool end with exit 1 (case `moved`).
2. **The 56 cases ran while one message changed.** The cure for a stray copy under another file name was mended during the run: it now names the placed template of the same variable instead of "the map no longer holds the variable". No case of the 56 copies a template under another name. `proof_writer_value.round5.log` (step 10) shows the new message, run after the change.
3. The weak points of round 4 stand as the re-check judged them: layout-only differences fail `--check` until the run, a rename with other slots reads as dropped, an old stray with no `seal_parts` is held as "the whole file", and the templates are 0.28 MB larger.

### One line per finding, with its proof

| Finding | Mended by | Proof |
|---|---|---|
| MF4 | A stray file is taken away only when, read by meaning, it holds nothing the tool did not write: no slot value, no row of `values_with_no_slot`, no field or key of a person's own. Nothing is taken away because the same words stand in another file. | `round5_cases.log`. `strayrowwhy` (the re-check's case) and `straypairwhy` (its second form): held by the map tool, `--check` and the twin tool with the row named, the words the same. `strayvalue` (a value that also stands in the placed template) and `strayroweq` (a row equal in every field to a row of the placed template): held, the words the same. `strayclean` (a clean copy of the tool's own): taken away with exit 0. |
| SF2 | One wording wherever a person is told to remove words: "or, if you no longer need them, remove them yourself". Every "remove it yourself" comes after the step that keeps the words: "Then this file holds no words you need: remove it yourself." | No line of the 56 case logs says "or remove the words yourself". Logs in `round5/m5/`. |
| SF3 | The round 3 `seal_note` is held in a list of the tool's former texts and is never named as typed. | `r3sealhead`: held, and the one place named is `what_this_is` with the typed words. No case log names `seal_note`. |

### Cases and gates

- 56 cases (`round5_cases.log`): the checker's 48-case script, 6 more of mine, and 4 stray cases. No word was lost in any of them.
  - `escaped` shows a difference only because `café` is written back as `café`, the same words.
  - `moved` shows the phrase twice: once in the template at its new place and once in the held old file.
- The proofs were run again on the round 5 tools: `proof_writer_value`, `proof_hand_changes`, `proof_sign_due`, `proof_station_behind` and `proof_round4_cures` (`*.round5.log`). Each exits 0 with the worktree unchanged.
- Ordered sequence (`gates_round5.log`): the map tool exits 0 and says "wrote 0". `--check` agrees on 914 files with no warning. The twin tool's second run changed nothing. `export-reading-templates.mjs --check` exits 0.
- `npm run check`: exit 0, 0 errors, no recount warning, and the worktree was the same before and after (`npm_check_round5.log`).
- The numbers are unchanged: 359 templates, 11,166 slots (8,707 pointed at, 756 worked out, 909 to write, 794 unreachable), 0 filled.
