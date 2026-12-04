FAIL

# Phase 4 buddy check: the map in the database folders

Date 2026-12-04. Checker of Phase 4. I changed nothing in the repo except this file and `work/4/qa/`. Every experiment ran in scratch copies under the session scratchpad (`qa4/`). The real twin tool was run twice in the real tree only to prove it changes nothing: `git status --short -uall` and the hash of all 2,642 files under `Reading/Database/` were the same before and after.

**2 blockers, 8 should-fix, 7 notes.** The fail is narrow. No existing file was harmed, every card number a writer acts on (count, units, written, missing) equals the source, and all 310 records are right. The two blockers are one line each to correct.

## What passed (re-derived, not taken from the report)

| Check | Result |
|---|---|
| 1. Station JSON | 260 tracked files under `by_axis/json/`: 259 byte for byte as at HEAD, 1 changed (`STEM_BAND_PATTERN/README.md`). No `.json` is new, changed or gone. |
| 1. The 91 pivots, JSON | Same keys in the same order, plus `map`. With `map` dropped and the file serialised again, each is byte for byte the HEAD file. |
| 1. The 91 pivots, markdown | Each equals its HEAD text once the block between the marks and the two newlines after it are taken out. |
| 1. `by_axis/md/` | 259 tracked files: 258 the same, 1 changed (the same README). `corpus_review.html` the same. |
| 1. `STEM_BAND_PATTERN/README.md` | Both earlier lines are kept word for word under "Earlier note". |
| 2. Twin tool twice | Exit 0 and 0. The second run changes nothing (real tree and scratch copy). A scratch copy regenerated from the real tree gives the same 1,543 files, so the tree is current. |
| 2. Exit codes | `node tools/export-reading-templates.mjs --check`: 0. `npm run check` whole: 0, in 36 s. `npx eslint .`: 0 (0 errors, 86 warnings, none in the two tool files). `node tools/build-data-var-map.mjs --check`: 0 (553 agree, 478 not compared). |
| 2. Time of the twin tool | Before (HEAD tool, HEAD templates, temp copy): 0.18, 0.23, 0.18 s. After: 0.61, 0.58, 0.47 s. |
| 3. Station edit alone | One unit of `TEMPLATED/tpl_depth.json` and `STEM/jia.json · manifesto` changed, no tool run: 2 outputs differ, both marked `station: true`. The map check stays green. After the twin run the new words are in `by_variable/{json,md}/tpl_depth.GOD.season_need` and `by_variable/{json,md}/manifesto`. |
| 3. Harder station edits | A unit added and one removed, a family added, a registry key added and one removed, the `key` of a stem and of a god changed, a file added, `_ORDER.json` changed, a `TEMPLATED` file removed: 20 outputs differ with no tool run and 116 after the twin run. None is unmarked. I read every read of the station in `stationViews.mjs` (`readStation`: `pivot`, `hanzi`, `templated`, and the pivot files on disk): each reaches only outputs that carry the mark. One hole is outside the writer: see B1. |
| 4. Cards against the source | All 13 folder cards and all 96 new axis cards parsed: 115 axis sections. Count, kind, name, members or rule, made of, cells cut, flags with their notes, tier, mark, basis, proof, folder, part of, note: 0 differences. 345 variables each once, on the section of their own axis, with type, forms, alternates, units, written, missing, status, `(n to write)`, `each year sign`, pages and link: 0 differences. The 12 `per` variables are once on the `JIAZI` card. No obsolete id is listed as live. "Still to write" and "Obsolete here" equal the source. The five compounds of ruling 55 are in the cards of `ELEMENT_GOD`, `ELEMENT_PAIR`, `GOD`, `POSITION`, `TG_PATTERN`. The md view holds the same 111 files byte for byte. |
| 5. `_AXES.md` | 133 rows, each axis once, in the order of `axes.json`. 230 links, 0 dead, and each goes to the card that holds that axis. The six states are 13, 11, 76, 14, 8, 11 and add to 133. My recount gives the same. |
| 6. Records | 310, one for each variable with no pivot (358 less the 48 with a pivot). None for an obsolete id. 245 list one row a member and the rows are the axis members in order. 53 name the members in a line or give the rule. 12 have no axis. 3,242 station lines repeated: every key is found in the station and every text is equal, in the JSON and in the markdown. No line is in two records. Lines listed equal `written`, or `written` plus `written_unreachable`, for all 148. A recount of 30 families from the station by a rule of my own: 30 of 30 agree. 1,819 lines hang on the member their key names (10 are a false alarm of my own test). The map block of the 91 pivots: 100 records over 98 folder and key pairs, 0 differences. |
| 6. `_INDEX.md` | 358 variables, each once, 808 links, 0 dead, each to the right file. |
| 7. Deletions | None under `Reading/Database/`. The two deletions in `git status` are Phase 3's and Phase 5's moves. |
| 8. Tools that walk the station | `build-template-twins.mjs`, `voice-audit.mjs` (run: exit 0), `build-domains-content.mjs`, `qa-domains-gate.mjs`, `qa-seat-gate.mjs`, and the harness scripts at the top of `ComparativeAnalysis/Prompts/` filter on `.json` or open files by name (the past scripts under `out/handoff/` were not read). `export-reading-templates.mjs` never lists a folder. None trips on `_NEW_AXES`, `_AXES.md` or a README. |
| 9. House rules | The two READMEs, the 229 prose strings of `stationViews.mjs` and its comments: 0 hits. The only em dashes and semicolons in generated files are the twin tool's own older banner lines, which were there at HEAD. |

## Blockers

### B1. A session that adds a station key and runs the twin tool turns `npm run check` red

The rule was that a station edit never turns the check red. It holds until the number of pivots changes. `Reading/Database/datamap/_generated.json` (Phase 3's record, checked, not marked) stores `writers.station.files: 1025` and the per-folder counts. That number includes the 182 pivot outputs, and their count follows the station: one pair for each registry key.

Evidence, in a scratch copy with every writer (`qa/mkfull.sh G1`): one new key added to `STEM/jia.json`.
- Station edit alone: `--check` exit 0.
- Then `node tools/build-template-twins.mjs`, as a session should: `--check` exit 1, `1 generated file out of step with the source: Reading/Database/datamap/_generated.json: differs from what the source gives` (files 1027, `by_variable/json` 402, `by_variable/md` 402).

This is not a rare edit. The map itself plans it: `ELEMENT_GOD.edge_latent` is "a new key, to be written" in `ELEMENT_GOD/*.json`, and ruling 11 has keys to delete on release. A removed key does the same.

Correction (Phase 3's file, one line, tested in `G2`): in `Elementum_App/tools/build-data-var-map.mjs`, where the record is built,
```
const list = outputs.filter((o) => o.writer === w.name)
```
becomes
```
const list = outputs.filter((o) => o.writer === w.name && !o.station)
```
Then run the map tool once so `_generated.json` holds 547 for the station writer. With that, a key added, a key removed and a twin run leave `--check` at exit 0. `datamap/README.md` step 4 ("so a station edit never turns the check red") is true only after this.

### B2. "New since the Beta 1 design" is wrong for six variables, on four folder cards

The card says "The old map (REA_03 before the Beta 1 design) did not hold these variables." The archived old map names all six:

| Variable | Where the old map names it (`_ARCHIVE_REA_03_..._2026-12-04.md`) | Card and count now | Right count |
|---|---|---|---|
| `ELEMENT_GOD.adj_chips` | line 138, section 4: "NEW `adj_chips` {catalyst ×3, friction ×3}" | `ELEMENT_GOD`, class `ELEMENT_GOD_DIRECTION`: 2 | 0 |
| `ELEMENT_GOD.fn_reading` | line 138, section 4: "NEW `fn_reading` {catalyst, friction}" | the same section | |
| `ELEMENT_PAIR.cta_verdict` | line 139, section 4: "NEW `cta_verdict` ×25" | `ELEMENT_PAIR`: 6 | 5 |
| `GOD.persona_name` | line 295, section 9: "`persona_name`(V)" | `GOD`: 6 | 5 |
| `CONDITION.fold_verdict` | line 287, section 9: "`fold_verdict`(V)" | `CONDITION`: 7 | 6 |
| `CONDITION.appr_tail` | line 287, section 9: "`appr_tail`(V)" | `CONDITION`, class `REMEDY`: 1 | 0 |

The first three are wrong by the builder's own rule (sections 3 to 5). The last three are named as variables in section 9, so the sentence on the card is false for them too. The same answer is printed in each variable's pivot (`"new_since_beta1": true`). 330 of 358 variables are called new. 324 is the right number.

Correction: add the six ids to `OLD_MAP_KEYS` in `stationViews.mjs` and run the twin tool. If the director wants section 9 left out of the rule, add the first three and change the sentence to "REA_03 sections 3 to 5 had no row for these variables."

## Should fix

**S1. One live variable and 18 station-held obsolete rows are on no card.** `POSITION.slot_zh` (live, `POSITION × 7`, read from code, with its twin in `POSITION/*.json`) has no card: the axis `POSITION` has no folder of its own in `axes.json` and is not new, so `_AXES.md` shows it as "named, no folder ... Nothing to create" with 1 variable and "no card". The 13 rows `ore.POSITION.*` (3,072 retired units inside the `POSITION` files) carry the axis `POSITION` too, so the `POSITION` folder card lists none of them under "Obsolete here". Five rows of `TEMPLATED` files sit on obsolete axes with no card (`tpl_element_verdict · clauses`, `tpl_verdict_line · clauses`, `tpl_elemental_draw · decks`, `tpl_self_report · chapter_element` and `· domain_element`). The 12 derived variables with no axis are on no card by design. Correction: in `folderCard`, add a last table for what the folder's files hold and no section above names: variables whose `source` or `source.twin` path starts with the folder, and obsolete rows whose `lives_in` starts with it.

**S2. A folder card does not account for every key and file of its folder.** 12 keys that only steer a lookup are in station files and on no card (`CONDITION.kind`, `CONDITION.remedy`, `ELEMENT_GOD.dm_element`, `FAMILY.family_key`, `FUNCTION_METRICS.function`, `FUNCTION_METRICS.gods`, `GOD.ruling_domains`, `POSITION.gate`, `POSITION.slot_kind`, `STEM.door_note`, `TG_PATTERN.trigger_gods`, `TG_PATTERN.target_domains`). `FUNCTION_METRICS.element_note` is obsolete and is listed on the `FAMILY` card only. The `TEMPLATED` card names 28 of its 34 files: `tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note`, `tpl_element_verdict`, `tpl_elemental_draw`, `tpl_self_report` are missing. Correction: the table of S1, plus a row for each key of `variables.json · keys` and each file with no row.

**S3. What the twin tool does when the map is not sound.** Tested in scratch copies (`qa/c2_failmodes.sh`). The station's own views are whole in every case and no station JSON is touched.
- Source missing, one file missing, or not JSON: exit 1 after steps 1 to 3. The 258 twins, 91 pivots and `corpus_review.html` are complete. The 310 records and the md cards are gone, the pivots have no block, and the `_INDEX.md` of the run before stays, with links to the 310 records that are gone. Loud, but the last plain line before the stack trace says "The station views are written from the source as it is", which is not what happened.
- Source parses and fails the loader's checks: exit 0, a warning in the middle of the output, and every card is rewritten from a source the map tool refuses. In `G3` (one tier changed by hand) the map tool stopped with exit 1, and a twin run then moved the `SOLAR_TERM` card to `2_TO_HOME` and took the old one away, inside `by_axis/json/`.
Correction: in `writeStationViews`, catch the failure of `readSource` and print one line ("the station's own views are complete. The map's views were not written: <reason>") before exit 1. When `loadMap` fails its checks, write only what steps 1 and 2 deleted (`by_axis/md/`, `by_variable/`), leave `by_axis/json/` cards, `_AXES.md` and the prune alone, and print the warning as the last line.

**S4. A partial variable's record does not say which members are written and which are missing.** The six partial text variables list their station rows by key and give no member state. The plan asked for "one row for every member of its axis (written or missing)", and partial is where a writer needs it. Three causes:
- `tpl_year · world`, `· lived.world`, `· worldname`, `· lived.worldname` (`WORLD_YEAR × 9`): the members in `axes.json` are `2024` to `2032` and the station keys carry the year sign (`world.丁未.asks`), so no row hangs on a member. The source needs the sign of each year (an alias on the axis would do).
- `tpl_year · tease`, `· title.animal` (`JIAZI × 60`): the axis holds a rule and no list, and the product of its parts is 120, so the writer builds no list. The sixty signs can be listed from `STEM` and `BRANCH` by polarity.
- For any later partial variable whose keys do hang: `if (!v.per && empty > leftOut) return null` in `membersWithRows` drops the member rows as soon as more members are empty than `to_write` allows. Correction: skip that guard when `v.status === 'partial'` and give the empty members the state "missing: to be written".

**S5. No card and no record says that `written` and `missing` are a count of 2026-12-04.** Both READMEs say it. A writer reads the card. A planned record never reads the station, so after tonight's writing `tpl_almanac · ENERGY · day_portrait` still says "Nothing is written yet. All 34 units are to be written." and no check turns red. Correction: one fixed line under the banner of every card, record and `_INDEX.md`: "Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount."

**S6. Sentences that are wrong or mislead** (the tables beside them are right):
- `GOD/README.md`, class `GOD_DOMAIN_PERIOD_SIDE`: "Its content sits in the files of this folder, under the keys named below." Two of its three variables are in `TEMPLATED/tpl_almanac.json` (`· GOD · favours`, 120 units written, and `· GOD · month_line`, 60 to write).
- `ELEMENT/README.md` and `FAMILY/README.md`: "This folder holds its station files. The files are the place to edit. This card is the map of what they hold." None of the 14 variables of either class lives in the folder. The files hold retired fields and a key.
- `_NEW_AXES/2_TO_HOME/CHART`, `PAIR`, `PERIOD`, `TIME_SPAN`: "Its content is written and drawn" and "When this class gets station files of its own, the folder ... is made". All their variables are metrics or derived facts. Nothing is written for them and no station file will come.
Correction: choose these sentences from the data (how many variables live in the folder, whether any variable is text).

**S7. The two READMEs.**
- `Reading/Database/README.md`, stale list item 3: "Each is a row of `datamap/obsolete.json`, and the `TEMPLATED` card lists them under 'Obsolete here'." False for six of the 19 files. `tpl_carry_row`, `tpl_pool_bridge` and `tpl_pool_note` have no row anywhere in the map (each file holds only `__ore.retired_2026-10-17_diagnosis`). `tpl_element_verdict`, `tpl_elemental_draw` and `tpl_self_report` have rows the card does not list (S1).
- The `Prompts/` row names files 00 to 06 and leaves out `07_REFERENCE_BENCHMARKS.md`.
- `datamap/README.md`: "sit beside the source when Phase 3 has placed them" is a builder's sentence. They are there.
- The rest is true where I tested it: 38 field cards and the 18 named ones, 23 rewrite stations and the north star, version 2.1 of April 2026 on the profile page, `_ORDER.json` with 29 of 34, 46 pivots with no live variable, 19 of 34 `TEMPLATED` files with no live variable.

**S8. The map tool alone leaves strays.** `build-data-var-map.mjs` writes the station outputs and never prunes. Only the twin tool takes a moved card away, and `--check` never looks for a file that should not be there. A tier change followed by the map tool alone leaves the old card in place, unlinked and unchecked. `datamap/README.md` tells the reader to run both tools, which covers it today. Correction: let the map tool call the writer's prune in a normal run, and let `--check` fail on a `README.md` under `_NEW_AXES` that carries the banner and is not an output.

## Notes

1. **The class with the most to write has no member list.** `FAMILY_ENERGY_STATE × 17` holds a rule in `axes.json` ("FAMILY × ENERGY_STATE, less the cells cut"), so the card and the two planned records (68 units) never name the 17 cells. A writer can read them off the station keys in `tpl_almanac.ENERGY.day.md`. The `JIAZI` card's Members cell is a sentence about the proof. Both are the source's. A list of 17 in `axes.json` would cure the first.
2. **Source oddities the cards repeat.** "Replaced by: the live field GOD.definition_line" and "the live field FAMILY.family_line" name fields that are themselves obsolete rows on the same card. The `NEW_AXIS` note of `ELEMENT_GOD_DIRECTION` says the content "lives in a TEMPLATED file or in code" and it lives in the folder. Three `TEMPLATED` files have no row in the map (S7). For the found-on-the-way list.
3. **Layout.** `_NEW_AXES/{1_TO_WRITE,2_TO_HOME,3_PART_ONLY}/` is safe: no JSON sits under it, so `*/*.json` and `**/*.json` find nothing new, and the leading underscore follows `_ORDER.json`. The twin tool's step 1 treats it as a folder and makes `by_axis/md/_NEW_AXES/` with its README, which is harmless. A later tool that counts the top-level folders as axes would count 14. The tier is part of the path, so a tier change moves the card.
4. **Two shapes in `by_variable/json/`.** A pivot has `axes` and `map.records[]`. A record has `axis`, `members` and `map` as the record itself. A later tool that globs the folder must branch on `axes`. The past script `work/1b/scripts/inv_station.py` reads `axes` with a default, so it would still run, and it would list the 310 records as names not in the station (not run).
5. **A station file that is not JSON** (half written by a session) makes `readStation` throw, so the map check stops with a stack trace even though station text is not compared. `export-reading-templates.mjs --check` has the same exposure.
6. **A card links to a pivot by the map alone.** If a session removes a registry key, the link on the card dies and no check sees it.
7. The header comment of `build-template-twins.mjs` lists steps 1 and 2 and not the new step 4. 7.5 MB of generated files enter git, of which 620 record files repeat 3,242 station lines.

## What I sampled, and the scripts

Read whole: `stationViews.mjs`, `build-data-var-map.mjs`, the twin tool, both READMEs. Read as a writer: `FAMILY`, `GOD`, `ELEMENT_GOD`, `FUNCTION_METRICS`, `TEMPLATED` (outline and head), `1_TO_WRITE/FAMILY_ENERGY_STATE`, `1_TO_WRITE/JIAZI`, `2_TO_HOME/CHART`, `2_TO_HOME/STAR`, `3_PART_ONLY/ENERGY_STATE`, `3_PART_ONLY/SOLAR_TERM`, and the records of `tpl_almanac · ENERGY · day_portrait`, `tpl_year · world`, `tpl_year · title.animal`. Everything else by script, over every file.

| Script (`work/4/qa/`) | What it proves |
|---|---|
| `c1_harm.py` | Check 1, against `git show HEAD:<path>` |
| `mkcopy.sh`, `mkfull.sh` | The scratch copies (templates and map, or every writer's inputs) |
| `c2_failmodes.sh` | Eight ways the map's source or the writer can be missing or broken |
| `c3_sessions.mjs` | Station edits with and without a twin run, and which outputs move |
| `c4_cards.py` | Every card against the three source files, and what a folder's files hold that its card does not name |
| `c5_axes_index.py` | `_AXES.md` |
| `c6_records.py`, `c6b_recount.py`, `c6c_pivots.py` | The records, the recount of 30 families, the map block of the pivots, `_INDEX.md` |
| `c9_house.py` | House rules |

Not done: no dev server walk (nothing a reader sees is in Phase 4), and the content of the four source files was not checked again.
