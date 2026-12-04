PASS

# Phase 4 re-check: the map in the database folders

Date 2026-12-04. Checker of Phase 4, second pass. Every claim below was run against the files as they stand, not taken from the reports. I changed nothing in the repo except this file and `work/4/qa/`. Experiments ran in scratch copies under the scratchpad (`qa4/H1` to `H4`, `F0` to `F8`). The real twin tool was run twice in the real tree: `git status --short -uall` and the hash of all 2,664 files under `Reading/Database/` were the same before and after, and again after `npm run check`.

**Both blockers are closed. All 8 should-fix are done. 0 blockers, 0 should-fix, 5 notes remain.** None of the notes is an existing file harmed, a tool broken, a wrong number on a card or a check that goes red on a station edit.

## 1. B1: a station edit never turns the check red (closed)

Scratch copy with every writer and the real current tools (`qa/mkfull.sh H1`):

| Step | `node tools/build-data-var-map.mjs --check` |
|---|---|
| Copy as made | exit 0 (553 agree, 500 not compared) |
| One registry key added to `STEM/jia.json`, no tool run | exit 0 |
| Then the twin tool (92 pivots) | exit 0 (station writer 1,049 outputs, 502 not compared) |
| Two keys removed from all ten `GOD` files (`charge`, `keyword`), no tool run | exit 0 |
| Then the twin tool (90 pivots) | exit 0 (1,045 outputs, 498 not compared) |
| Then a normal run of the map tool | exit 0, and `_generated.json` is byte for byte the real one |

`_generated.json` now holds 547 for the station writer. The wider session test with every writer checked (`FULL=1 qa/c3_sessions.mjs`, copy `H2`): a unit edited, added and removed, a family added, a key added and removed, the `key` of a stem and a god changed, a file added, `_ORDER.json` changed, a `TEMPLATED` file removed, a retired set added and one removed. 26 outputs differ with no tool run and 122 after the twin run. None is unmarked. The check is exit 0 at every step.

## 2. B2: "New since the Beta 1 design" (closed)

My own script (`qa/r2_newsince.py`) looks for each variable's station key or `tpl_` file among the backticked names of the archived REA_03. It decides 201 variables. It differs from the files on five, and on each the builder is right:
- `CONDITION.reading` is new. The archive names `reading` only for the `POSITION` and `TG_PATTERN` axes (lines 137 and 142). My rule matched the bare key.
- `GOD.adj_catalyst` and `GOD.adj_friction` are old: line 138, "the god-grain ADJ tables, kept as defensive fallback".
- `TG_PATTERN.name_zh` and `name_en` are old: line 142, "(+ name/trigger metadata)".

The seven with no station name that are called old are each tied to a row I read: `stem_painting` and `stem_seal` (line 106), `glossary_body` (291), `elementIntro.punch/expand` (269), `pillars` (297), the stem-literacy line (285), `PERSONA_READING` (279). The six of my first report are all old now.

Totals: 44 old, 314 new, one answer a variable in all 401 by-variable JSON files. The "New since" list of all 115 card sections equals those answers, with the count in the heading: 0 differences. The `CONDITION` card shows 7, and 7 is right (my first report said 6: it took `fold_verdict` out and did not know `reading` belonged in).

## 3. The should-fix items and the notes

| Item | State | Evidence |
|---|---|---|
| S1 rows on no card | Done | `qa/c4_cards.py`, extended: 203 variable homes, 198 obsolete rows and 14 keys have a home in a station folder (415), and each is named on that folder's card. `POSITION.slot_zh` and the 13 `ore.POSITION.*` rows are on the `POSITION` card. |
| S2 keys and files of a folder | Done | The 14 keys are in a table "Keys in this folder's files". `FUNCTION_METRICS.element_note` is on the `FUNCTION_METRICS` card. The three `TEMPLATED` files with retired content only are in `TEMPLATED/_ORE_FILES.md`. |
| S3 the twin tool with a broken map | Done | `qa/c2_failmodes.sh` again. Source folder missing, one file missing, not JSON, and three kinds of failed checks: exit 1 each, one plain line that says the station's own views are complete, 258 twins, 91 pivots and `corpus_review.html` whole, and no file under `by_axis/json/` differs from the real tree. |
| S4 partial variables | Done | Recount from the station: the six partial text variables list every member as written or missing, and the written members are the signs the station holds (2, 1, 2, 1 of 9, then 2 and 3 of 60). `JIAZI` is the sixty-sign cycle in order. `WORLD_YEAR` 2026 is 丙午 and 2027 is 丁未. |
| S5 the count of one day | Done | The line is under the banner of 109 cards (the 110th is the `_NEW_AXES` index, which holds no count), `_AXES.md`, `_INDEX.md` and all 401 markdown files of `by_variable/`. |
| S6 sentences that mislead | Done | `ELEMENT` and `FAMILY`: "None of its 14 variables sits in the files of this folder". `GOD_DOMAIN_PERIOD_SIDE`: "1 of its 3 variables". `CHART`, `PAIR`, `PERIOD`, `TIME_SPAN`: "Nothing is written for it and no station file will come". |
| S7 the READMEs | Done | Item 3 of the stale list is true for all 19 files, `07_REFERENCE_BENCHMARKS.md` and `_ORE_FILES.md` are named, the builder's sentence is gone. One of my own claims was wrong: the three files do have a row, `ore.TEMPLATED.retired_2026-10-17_diagnosis.in_candidates`. I had searched for the file names. |
| S8 strays | Done, both sides | Copy `H4`: a card copied to the wrong tier folder in both views. `--check`: exit 1, both files named as "a generated card the map no longer places here". A normal run of the map tool takes both away, then `--check` is exit 0. The twin tool takes one away too. A `README.md` with no banner is left alone. |
| Note 1 | Not applied | See section 5. |
| Note 2 | Not applied | See section 5. |
| Note 3 | Done | `Reading/Database/README.md` line 37. |
| Note 4 | Done | The same file, line 38. |
| Note 5 | Done | Copy `H3`: two station files cut short. `--check` prints one warning (20 station outputs left out) and is exit 0. |
| Note 6 | Kept on purpose | See section 5. |
| Note 7 | Done | The header of the twin tool lists steps 3 and 4. |

New file kind: `_ORE_FILES.md`, in 11 station folders and their md twins, marked `station: true`. My scan of the station (`qa/r2_orefiles.py`): 120 rows for the 120 `retired_ore` rows of the map, and every list of files is the one the station holds. Where the map carries `file_names`, they agree with the station.

## 4. Nothing regressed

| Check | Result |
|---|---|
| Station JSON | 260 tracked files under `by_axis/json/`: one changed, the `STEM_BAND_PATTERN` README, which keeps its earlier lines. No `.json` new, changed or gone. |
| The 91 pivots | JSON: the same keys in the same order plus `map`, byte for byte the HEAD file once `map` is dropped. Markdown: the HEAD text once the block is taken out. `by_axis/md/` and `corpus_review.html` the same. |
| Cards against the source | 13 folder cards and 96 new axis cards, 115 axis sections, every field and every variable row: 0 differences. The md view is the same byte for byte. |
| `_AXES.md` | 133 axes, each once, in order. 230 links, 0 dead. The six states add to 133. |
| Records | 310, none for an obsolete id. 3,242 station lines, each equal to the station. 30 of 30 families recounted. The map block of the 91 pivots: 0 differences. |
| `_INDEX.md` | 358 variables, each once. 808 links, 0 dead. |
| House rules | 0 hits in the two READMEs and the 254 prose strings of the writer. |
| Twin tool twice | Exit 0 and 0, in 0.60 and 0.52 s. The second run changes nothing. |
| Exit codes | `node tools/export-reading-templates.mjs --check`: 0. `npm run check`: 0, in 34 s (553 agree, 500 not compared, 118 of 133 axis counts). `npx eslint .`: 0 (0 errors, 86 warnings, none in the three tool files). `node tools/build-data-var-map.mjs --check`: 0. |

## 5. The three notes the builder did not apply

None should block.

- **Note 1, `FAMILY_ENERGY_STATE × 17` has no member list.** Not a fault of Phase 4 and not a wrong number: the card gives the count, the rule and the cells cut, and the units to write (34 and 34) are right. It is still the class with the most to write, and a writer cannot read the 17 cells off the card. The cure is in the source, as was done for `JIAZI`. The list, read from the station keys of `tpl_almanac · ENERGY · day` less the two cells the engine never reaches (`mind.even`, `order.even`): `body` with `core_over`, `core_under`, `core_even`. `mind` and `order` with `grow`, `need`, `heavy`. `expression` and `action` with `grow`, `need`, `heavy`, `even`. That is 3 + 3 + 3 + 4 + 4 = 17. Worth doing before the portraits are commissioned.
- **Note 2, oddities of the source the cards repeat.** Faults of the four source files, and the cards repeat them truly. For the found-on-the-way list.
- **Note 6, a card links to a pivot by the map alone.** The builder's reason holds. A link from the station would put every card under `station: true` and take the cards out of the check, which is the worse trade. The link dies only when a session removes a key the map still calls live, and that is a disagreement the map must settle anyway.

## 6. What is left, as notes

1. Note 1 above: a list of 17 for `axes.json`.
2. `POSITION/README.md` says "Its 3 variables all sit in the files of this folder". Two of them (`POSITION.term`, `POSITION.term_zh`) are read from code, and the folder holds their unread twin. The table beside it says so. The held-class line reads "1 of its 3 variables sit".
3. By reading the code: `_ORE_FILES.md` is written only while a folder holds a retired set, and nothing takes the file away from `by_axis/json/<FOLDER>/` if the last set goes. The md view is rebuilt on every run, so only the json copy could linger.
4. If `tools/datamap/load.mjs` itself is missing, the twin tool reads the four files unchecked and writes, exit 0 (`F7`). The file is part of the repo, so this is a deleted-tool case only.
5. With a broken map the 310 records and the map block of the pivots are absent until the map is mended, because steps 1 and 2 of the twin tool delete those folders first. `_INDEX.md` of the run before stays and links to them. The one line the tool prints says what to do.

## Scripts

All in `work/4/qa/`. New or changed for this pass: `r2_newsince.py` (B2), `r2_orefiles.py` (`_ORE_FILES.md`), `c4_cards.py` (the three new card sections and the 415 rows), `c3_sessions.mjs` (`FULL=1`, and retired sets), `c2_failmodes.sh` (counts any changed file under `by_axis/json/`). The others ran unchanged.
