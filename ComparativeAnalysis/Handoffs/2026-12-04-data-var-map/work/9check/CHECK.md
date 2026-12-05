FAIL. Two small faults must be mended before this lands: one living tool of the prompt harness now crashes on a template, and the map tool erases words a writer typed in the wrong place without saying so. Everything else the builder claimed holds, with six things that should be mended and some notes.

# Buddy check of commit 1ddca01 (B10, B16, Part C)

Checked 2026-12-04 to 2026-12-05 against the parent `2c761e3`. I read `scratchpad/wtG` and edited nothing in it. Every test that writes ran on my own copies (`scratchpad/wtK` at `1ddca01`, `scratchpad/wtK0` at `2c761e3`), both removed at the end. Nothing was committed, pushed, fetched, rebased, stashed or deployed. The order rule was kept on every run. My scripts are in `scripts/` beside this file. `S` below is the scratchpad.

## The verdict by test

| # | Test | Result |
|---|---|---|
| 1 | Nothing that exists changed | Holds |
| 2 | No reading words copied | One template holds one reader line (S1) |
| 3 | The pointers are true | 7,610 of 7,610 station pointers true. 161 picture pointers name a pattern (S2). 31 code pointers name a cell with no line (S3) |
| 4 | The member lists are true | Holds. 19 of the 23 lists made again by me, member for member |
| 5 | The numbers reconcile | Holds. The 11 reasons of section 9 are true |
| 6 | Who owns what | A value in `value` survived every change I tried. Words typed anywhere else are erased in silence (M2) |
| 7 | The check | Fails and warns as ruled. Three weak points (M2, S4, S5) |
| 8 | Every tool that walks the station | One missed: `ComparativeAnalysis/Prompts/validate-template.mjs` crashes (M1) |
| 9 | The app | Holds, as the builder said |
| 10 | The rename | Holds. The old names remain only in dated files of the handoff folder |
| 11 | The three source corrections | True |
| 12 | Gates | `npm run check` exit 0 and wrote nothing. REA_03 is 400 KB, section 4b has 50 rows and is byte for byte the parent's |
| 13 | Words for a person | Clean |

## Must fix

### M1. A living tool of the prompt harness reads a template as a station file and crashes

Where: `ComparativeAnalysis/Prompts/validate-template.mjs`, line 47. It lists the folder `STEM/` and reads every `.json` in it. The builder taught the same line in `lib.mjs` (line 367) and missed its twin here. `file-rewrites.mjs` and `render-template.mjs` import this validator, and the handoff text of `handoff.mjs` tells an operator to run it.

```
$ cd ComparativeAnalysis/Prompts
$ node validate-template.mjs out/handoff/2026-10-01-geng-golden-v07/fable-v07/P4.geng.json --quiet
at 1ddca01:  TypeError: Cannot read properties of undefined (reading 'gifts')
             at validateTemplate (validate-template.mjs:47:175)          exit 1
at 2c761e3:  FAIL  P4.geng.json  ← manifesto :: L1 is not two or three ...   (the gate runs)
```

Any page with a gift or shadow chip of a Day Master hits it. The cure is the one line the README gives. I put it in on my copy (`&& !f2.endsWith('.template.json')`) and the validator then printed what it printed at the parent, byte for byte.

Two sentences are false until it is mended: `Reading/Database/datamap/README.md` ("Every tool under `Elementum_App/tools` and the prompt harness ... already do") and `Reading/Database/README.md` ("The tools that walk the station all do: ... and the prompt harness").

I found no other missed walker. Looked at: every file that names `by_axis` under `Elementum_App/tools`, `Elementum_App/src`, `ComparativeAnalysis/Prompts` (outside `out/`), and `Elementum_App/workers` (none names it). `synth-picks.mjs`, `file-rewrites.mjs`, `render-template.mjs` and `validate-edge.mjs` list handoff folders, not the station.

### M2. The tool erases a writer's words in silence when they are not in `value`

A value in `value` of a slot is safe. I could not make the tool lose one (the table under test 6 below). Words typed anywhere else in a slot are removed by the next run with no line in the output. In two of the three cases the failing check tells the person to run the very tool that erases them.

| What the writer did | `--check` | Then `node tools/build-data-var-map.mjs` |
|---|---|---|
| Typed the line under another key: `{"slot":"year","member":"year","state":"empty","value":"","text":"CHECKER S16 line"}` | exit 1: "1 slot differs from what the map gives (year)". "Run: node tools/build-data-var-map.mjs" | exit 0, "wrote 1". The line is in no file |
| Wrote `"state":"written","line":"..."` in place of `"value":""` | the same | the same. Gone |
| Copied a slot line and filled both copies | exit 1: "the layout of the file differs". "Run: ..." | exit 0, "wrote 3". The second copy is kept, the first is gone |
| Typed words into a pointer: `"at":{...,"copy":"A whole reader line ..."}` | exit 0, with the warning "behind the station: a station key was added, removed or renamed" | exit 0, "wrote 1". Gone |

Commands: the cases S15, S16, S16b and 12 in `scripts/t6.sh` and the runs that follow it. After each, `grep -r "CHECKER S16" Reading/Database/templates` finds nothing.

The header does say a writer edits `value` and nothing else, so this is a slip of the writer. It is still a silent loss of words, and a slip that is easy to make in a JSON file. The mend is small: when a slot on disk holds a key the tool does not write, or a slot name twice, stop as the tool already does for broken JSON, or carry the words to `values_with_no_slot`.

## Should fix

### S1. One template holds a reader line

`Reading/Database/templates/by_axis/json/TEMPLATED/tpl_hour_chip.pattern.template.json` holds the line the reader sees, three times: in `content_lives_today.words`, in `content_lives_today.source.key` and in `at.key` of its one slot.

```
"key":"line 116: \"Cast without your hour. Close, not exact.\""
src/components/reading/ReadingPillarChartCard.jsx:116  <div className="hour-chip">Cast without your hour. Close, not exact. <span ...
```

The words come from `source.key` of the variable in `variables.json`, which was there before this work. The template copies them. Mend the source (`line 116`, no quote) and the tool mends the template. Until then the sentence "A template never holds a copy of a line" in `Reading/Database/README.md` has one exception.

How I looked: every string of every template against 438,409 four-word runs of station text and 304,860 seven-word runs of code strings (`scripts/words2.mjs`). 45 station hits and 7 code hits. All but this one are four common words in a row ("and wait for a") or a name the map already held. The longest string in any slot is a reason of 222 characters from the map. No slot holds a value.

### S2. 161 picture pointers name a pattern, not a file

12 of the 13 picture families point every slot at the same pattern with the member beside it:

```
{"slot":"year","member":"year","state":"pointer","at":{"kind":"picture","file":"Elementum_App/public/concept-arts/sections/chapter_{gate}.png", ...}}
```

No file of that name exists (`scripts/ptr4.mjs`, and 6 of 6 in my sample). For most families the member gives the name (`dom_{domain}.png`, Career, `dom_career.png`). For some it does not: the four chapters are `chapter_early.png`, `chapter_rising.png`, `chapter_home.png`, `chapter_late.png`, and the members are year, month, day, hour. The stem pictures need the pinyin of the stem and its element. Done point 3 asks that a pointer "names exactly where each slot's content lives today". The year sign family already does it (`yearsign_fire_horse.png`), so the tool can. All the files are on disk: the counts match for every family (11 compat files for 11 slots, 50 strips, 30 paintings, and so on). The builder's summary names this limit for code text (item 4) and not for pictures.

### S3. 31 pointer slots say a line is written where the code holds none

In nine of the eleven code-held variables of section 9 the template has a pointer for every cell, and the map counts fewer lines. The slot state says "The line is written and lives elsewhere today". For these cells that is false:

| Variable | Pointers | Lines | Example of a cell with no line |
|---|---|---|---|
| `code.almanac.RARITY` | 36 | 27 | `quiet · day`: `RARITY.day.quiet` is `''`. `star · month`: no such key |
| `code.compatMetrics.labels` | 14 | 9 | `part 2` of the five bars with no ends |
| `code.AlmanacViews.CODEX_NOTE` | 8 | 4 | "What is BaZi?": `CODEX_NOTE` holds four other entries |
| `code.almanac.BOND_KIND` | 12 | 8 | `clash · part 2` |
| `code.dayMetrics.labels` | 10 | 7 | `drive · part 2` |
| `code.depthResolve.need_label`, `code.BlueprintFigures.TIE_ZH`, `code.CodexScreen.ref`, `code.yearReactions.REACTION_ID` | 40 | 34 | "Void & Empty Branch" in `CodexScreen.jsx` line 113: `ref: () => null` |

Section 9 says the sums do not meet and why, and each reason is true (below). The slots do not say it. So "8,737 pointed at" is 31 too many and "764 unreachable" 31 too few. Where the reason names the cell (the Void entry, `feeds_heavy`, the four Codex notes, a quiet period) the map could name it and the tool could mark it unreachable.

### S4. After the cure, a line that was deleted from the station reads "no line is due"

I deleted the one line of `tpl_depth · TEMPLATED · seen` from the station the way a session would, ran `build-depth-content.mjs`, then the cure. `--check`: exit 0, no warning. The template then says:

```
"what_this_is": "... with nothing to write: every line is written. ..."
"numbers_of_the_map": { "units": 1, "written": 1, ... }
{"slot":"one · no line","member":"one","state":"unreachable","cells":1,"why":"The map counts no unit for this cell."}
```

The map counts one unit, written. The line is gone. The slot says no line is due. The fault is not lost: section 9 of `00_AXES.md` gains a row ("The station holds another number of lines than the map counts") and the recount prints `1 written, 1 unit / 0 lines (ahead)`. Both are warnings. The template itself, the file a writer opens, states the opposite of the truth. A cell the map counts as written whose line the station does not hold needs a state of its own, or `empty`.

### S5. The warning gives one cause for every difference in a station pointer, and the check no longer guards the pointers

A station pointer changed by hand to a key that does not exist, and words typed into a pointer, both pass with:

```
! 1 placeholder template is behind the station: a station key was added, removed or renamed since it was written (STEM.manifesto.template.json). A warning, not a failure.
```

No station key had moved. The builder names this (item 7). Two things follow that the summary does not say. First, the check cannot fail on reader words inside a station pointer, so "no copy of the words" is not enforced there (case 12 of M2). Second, the warning never ends by itself: it stays on every `npm run check`, among 90 eslint warnings, until someone runs the cure. Nothing is hidden for good by the warning state alone, since the cure writes every pointer again from the station. S4 is the one case I found where the state after the cure hides a fault.

A cheap guard that keeps the ruling: in the check, each station pointer of the file must be `{kind, file, key}` and nothing more, with `file` under `by_axis/json/`.

### S6. The tool parks a value without a word, and the check is silent about parked values

When a member is renamed, an alternate count changes, an axis moves and loses a member, or the station gains the line, the writer's value goes to `values_with_no_slot` at the end of the file with a reason. That is the right thing. The run that does it prints only "wrote 16, unchanged 1400". `--check` then passes with no line about it. Section 10 of `00_AXES.md` shows it in a column ("Values kept with no slot: 1") and the count "Filled" drops from 1 to 0. A person who renames a member will not learn from the tool that a writer's line left its slot. One line in the output of the run and of `--check` would do.

Also here: when the check fails on a template that lies where the map places none and holds a value, it says "Run: node tools/build-data-var-map.mjs". The run leaves the file (rightly) and the check fails again. The true cure ("Move each value into the template of its variable, then delete the file") is printed only by the run.

## Notes

- N1. Member spellings. The 23 lists join their parts three ways (`甲_子`, `比肩.Family`, `正官|formed|cured|output`). Four spell a part another way than the part's own axis: `ELEMENT_GOD` (木, the axis says wood), `GOD_POSITION` and `STEM_ELEMENT` (pinyin), `FAMILY_PERIOD_POLE` (even, the axis says keep, with even as an alias), `YEAR_REACTION_FAMILY` (officer, output, seal, wealth, self, any, the axis says body to order). Each is the spelling of the engine or the station, and every pointer still sorts onto its member. No member is invented, misspelt or impossible.
- N2. `BACKLOG.md` row B6 (a todo row) still says `_INDEX.md`. The other citations in `BACKLOG.md`, `03_PHASES_3_TO_5.md` and `PHASE_LOG.md` are the rename task itself, the plan and the log.
- N3. The seven retired rows: the lines are exact. The word counts are 0 to 21 above a plain count by spaces (3,252 against 3,250 in GOD, 10,650 against 10,629 in POSITION). The builder says the words are counted the way of 3 December.
- N4. A template with `values_with_no_slot` does not say in its header what that list is. `Reading/Database/README.md` does.
- N5. The basis of `GOD_POSITION_DOMAIN` says a seat speaks to the parts of life "the god rules". 32 of its 160 cells are a part the god does not rule in `RULING` (10 more are Love at the day branch). The list equals the station's keys. The sentence was there before this work.
- N6. The header of a template is clear cold. It says it is a placeholder, the day, the variable, the axis, the numbers, where the content lives, what a writer does, what the tool does, and that no code reads it yet.

## The evidence, test by test

### 1. Nothing that exists changed

```
$ git diff --name-status -M 2c761e3 1ddca01 | cut -c1 | sort | uniq -c
    367 A     4 D     113 M     215 R            (699 files)
$ git diff --name-status --no-renames 2c761e3 1ddca01 -- Reading/Database/templates/by_axis/json | grep '\.json$' | grep -v '\.template\.json$'
(nothing)
$ git diff --name-status 2c761e3 1ddca01 -- Elementum_App/src Elementum_App/public Elementum_App/workers Elementum_App/package.json
M	Elementum_App/src/components/dev/dataVarMap.generated.json
```

Added: 359 templates, `members.mjs`, `templates.mjs`, the card of `00_NO_AXIS` twice, and four files git could not pair (below). Modified in station folders: 24 files, all `README.md`. No station JSON is modified, moved or deleted.

The renames. 215 are shown as renames and every one is an expected pair (`_AXES.md`, `_NEW_AXES/`, `_INDEX.md`, `_ORE_FILES.md` to `00_`). 14 are byte for byte (R100, the `00_ORE_FILES.md` of seven folders, twice). 201 carry regenerated text. The 4 deleted and 4 added are `00_AXES.md` twice and the card of `STRUCTURE_STATE` twice, changed too much for git to pair: 219 in all, the builder's number. That the changed text is only regenerated text is proven by the tools: on my copy the map tool wrote 0 of 1,416, the twin tool left `git status` empty (twice), and `--check` agrees on 914 files.

### 2. No reading words copied

See S1.

### 3. The pointers

- Every station pointer, all 7,610 (`scripts/ptr.mjs`): the file exists, the key is there, the key holds text. 0 bad. No place is pointed at by two slots.
- The member (`scripts/ptr2.mjs`, `ptr3.mjs`): 7,287 station pointers carry a member. For the 4,167 that point into a member file, the file's own `key` is the member for 2,567 and for the other 1,600 (`ELEMENT_GOD_DIRECTION`) the file is the element and god and the key is the pole, 0 wrong. Where order matters (the three element pair axes, 712 pointers) the place spells the member in order, 0 wrong. The 50 bars of `FUNCTION_METRICS.bars` point at the bar of that name. The other 323 have no member (the four templates listed by station key).
- Code, engine, icons (`scripts/ptr4.mjs`): 1,721 slots (855 code, 60 engine and 50 icon pointers, 756 worked out). Every file they name exists, every key names something found in its file, no cited line is past the end of its file.
- A seeded sample of 66 (`scripts/sample64.tsv`: 20 member files, 20 `TEMPLATED`, 10 code, 6 engine, 4 icons, 6 pictures): 59 true. 6 pictures name a pattern (S2). 1 names an empty cell (`RARITY` quiet, S3).

### 4. The member lists

Made again by me from the station's keys and the engine's tables, not from `members.mjs` (`scripts/derive.mjs` and three short runs):

| List | My source | Result |
|---|---|---|
| `STEM_MONTH` 120 | station `SEASON <stem>.<branch> · reading` keys, and `SEASON_TABLE`, and 10 by 12 | equal three ways, same order |
| `GOD_POSITION` 70, `GOD_POSITION_DOMAIN` 160 | station `POSITION/*.json`, the keys of `domain_readings` | equal |
| `ELEMENT_PAIR_CARRY_STATE` 115 | station `ELEMENT_PAIR/*.json`, the keys of `carry` less the two turns | equal (thin 25, excess 25, wide, missing, spared 20 each, unrooted 5) |
| `STRUCTURE_STATE` 87 | the cells the slow engine test reached on my run (337,129 charts, exit 0), and the station's status notes | equal, member for member. Every state has a station note (85 exact, 2 by the state without its path) |
| `GOD_DOMAIN` 30 | `RULING` | equal |
| `TG_PAIRING_DOMAIN` 18 | station `TG_PATTERN/*.json` `target_domains` | equal |
| `STAR_GATE` 68 | station `tpl_stars` keys | equal |
| `DOMAIN_GATE` 21 | station `tpl_domains` `domain_gaps` | equal |
| `BOND_GATE_SET` 41 | station `tpl_depth` bond keys | equal |
| `YEAR_REACTION_FAMILY` 22, `..._STRENGTH` 42 | station `tpl_year` react keys | 22 equal. The station writes 44, the two cut are the two the map names, and the engine reached 42 |
| `FAMILY_PERIOD_POLE` 13, `PERIOD_LEAD` 37 | station `tpl_almanac` head keys, and the engine run | the station spells 15 and 37 with `mark.decade`. The engine reached exactly the 13 and the 37 of the map |
| `ELEMENT_PAIR_OTHER` 20, `CONDITION_FAMILY` 12, `ELEMENT_GOD` 50, `STEM_ELEMENT` 50, `LANDING` 25 | products, file names, picture files | equal |

Not made again: `HEXAGRAM` (1 to 64) and the three plain products (`ELEMENT_GOD_DIRECTION`, `FAMILY_GATE_DIRECTION`, `FAMILY_DOMAIN_DIRECTION`). For those I checked that every part of every cell is a member of its part axis. No list has a member twice. 121 of 122 live axes list their members, and the one without is `PART`.

### 5. The numbers

Counted from the files (`scripts/count.mjs`):

```
templates 359 (in 95 folders), slots 10,982, pointer 8,737, computed 756, empty 725, unreachable 764, filled 0
header slot_count against the slots of each file: 0 mismatches
empty slots against units less written of the map, variable by variable: equal for all 18 variables with any, 725 in all
pointer slots against written plus written out of reach: 11 variables differ, sum -152, the 11 of section 9
map sums: written 8,562, out of reach 327, metric units 489, cells 10,643
```

Section 9, the 11 reasons, read against the code: `RARITY` holds 11, 7 and 7 phrases and `RARITY_EXACT` 2 (27). `BOND_KIND` has 7 keys and 伏吟 at line 196 (8). `CODEX_NOTE` has 4 keys. `TIE_ZH` has 6 kinds and 4 signs. `REACTION_ID` has 14 ids. `CodexScreen.jsx` has 8 `ref` and one returns null (7). `dayMetrics.js` has five labels and one `ends` (7). `compatMetrics.js` has seven labels and one pair of ends used twice (9). `need_label`: three state words in `STATE_WORD`. The two fact counts are marked not recounted. All true.

Also: 115 live classes, each with a folder and a card. Every template sits in the folder of its axis. Section 7 has 122 rows and section 8 has 359.

### 6. Who owns what

On my copy, a value put by hand into an empty slot, then the ordered sequence and `--check`: the value stayed, exit 0, and section 10 said "Filled: 1 of 725 slots to write".

Then every way I could think of to move the slot's key:

| Change after the writer filled a slot | The value |
|---|---|
| A member renamed in `axes.json` (year to annual) | Kept, in `values_with_no_slot` with the reason. Counted in section 10 |
| Alternates 2 to 1 on `MEASURES.day_line` | Kept, parked |
| The axis given `held_in` (the template moves folder) and a member renamed in the same edit | The file moved with both values: one still in its slot, one parked. The old file was taken away |
| The variable id renamed in the source | The old file is left, the tool says so on every run, `--check` fails on it |
| The tier of the axis changed by hand | The loader refuses the source. Nothing is written |
| A content session writes the line into the station (`worldname.戊申`) | The slot becomes a pointer. The value is parked. The other filled slot stays filled |
| A second slot of the same file, untouched by the change | Stays in its slot every time |

Kept every time, never dropped. It is moved quietly (S6). The losses are in M2.

### 7. The check

Fails, exit 1, with a message that names the file and the slot: a template deleted. An empty slot deleted ("1 missing slot (year)"). An unreachable row deleted. A station pointer slot deleted. A slot the map does not hold ("(courage)"). Broken JSON and an empty file ("not valid JSON and was left as it is, because a line a writer typed may be in it ... Mend the JSON"). The header changed by hand in three places ("the header differs (made)", "(axis)", "(placeholder)"). A pointer changed by hand to code ("1 slot differs from what the map gives (bind)"), to the engine, to an icon, to a picture. A template where the map places none. A file that is JSON and not a template. A station pointer slot added by hand ("the header differs (slot_count)").

Warns, exit 0: a station key added by a content session. I added `TEMPLATED tpl_depth · bridge.checker_new` to `tpl_depth.json`, ran `build-depth-content.mjs` and then the whole of `npm run check`: exit 0, it wrote nothing more, and it printed the warning twice (the map check and the recount), each with the template by name and the cure in the right order. The cure then wrote 7 files and `--check` was quiet. The same for a key removed.

The messages are clear to a session that knows nothing of this work, but for the three of M2 and S6 where "Run: node tools/build-data-var-map.mjs" is the wrong advice, and the one cause of S5.

### 8. The other tools

| Tool | Result |
|---|---|
| The ordered sequence on my copy | map: wrote 0 of 1,416, exit 0. twins: exit 0, 258 twins, 91 pivots, 109 cards, 359 templates, `git status` empty. twins again: `git status` empty. map: wrote 0. `--check`: 914 files agree, exit 0 |
| `export-reading-templates.mjs --check` | in sync across 253 files, exit 0 |
| `build-almanac-content`, `build-year-content`, `build-chapters-content`, `build-stars-content`, `build-depth-content`, `build-domains-content`, `build-dm-pools`, each run plain with no station change | each exit 0, `git status` empty after each |
| `voice-audit.mjs`, `qa-domains-gate.mjs --au`, `qa-seat-gate.mjs` | each prints the same at both commits (71 rows clean, 1,191 units clean, 650 seat units clean) |
| `ComparativeAnalysis/Prompts/lib.mjs` `zoneCorpus()` | the same at both commits (same hash of the result) |
| `ComparativeAnalysis/Prompts/validate-template.mjs` | crashes (M1) |
| `qa-data-var-map-engine.mjs`, the full run | 8 of 8, exit 0 |

### 9. The app

Production built from each commit (`npm run build -- --outDir S/k9/dist-old` and `dist-new`), 335 files each.

- 310 files are the same in name and bytes. 25 differ: 23 chunks, `index.html`, `sw.js`. The builder's numbers.
- With every hash taken out of every name inside the files, the 23 chunks and `index.html` are the same. `DevBar` differs in 15 bytes raw: the hash of `index-*.js` and the hash in the name `dataVarMap.generated-B6AgexjZ.json`. `sw.js` holds the same 52 entries. Two change place in the list because it is sorted by name, and the revision of `index.html` differs. The code outside the list is the same.
- The production build holds no `*.template.json`, no `dataVarMap*` file and no JSON file at all. `grep -rl 'slots_listed\|members_rule\|what_this_is' dist-new` finds nothing. The name of the map's JSON is written in the DevBar chunk and the file is not shipped (the builder's Q6).

Not done: the `VITE_DEVTOOLS=1` build.

### 10. The rename

`grep -rn -I -E "(^|[^A-Za-z0-9])_(AXES\.md|NEW_AXES|INDEX\.md|ORE_FILES)"` over the repository: hits only under `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/`. The dated work folders `work/3`, `work/4`, `work/6`, `work/7` (logs, reports and one-off scripts), and `BACKLOG.md` (3), `03_PHASES_3_TO_5.md` (1), `PHASE_LOG.md` (1). No living document and no tool. No file or folder carries an old name. The workbook, unzipped, holds none.

### 11. The source corrections

- The seven retired rows. Counted from the station by me: `retired_2026-12-04_beta1_rescore` holds 2, 222, 131 and 4 lines in GOD, POSITION, TEMPLATED and TG_PATTERN (359). `retired_2026-12-04_beta1_final` holds 102, 206 and 121 (429). The file lists of each row equal the station's. The commits `1832055` and `c961787` say 359 and 429 rows. 272 rows in `obsolete.json`.
- The two citations. `src/components/share/` is gone (commit `06f6eaf` removes the three files). `STEM.pinyin_display`: no file under `src` reads `pinyin_display` but a dev list of obsolete names.
- `ALTERNATE`. `chaptersResolve.js` line 170: `n === 2 ? 'b' : n === 3 ? 'c'`. The station holds four keys that end in `.c`, all `ground` lines of `tpl_chapters`.

### 12. Gates

`npm run check` on my copy of `1ddca01`: exit 0, 0 errors, 90 eslint warnings, `git status` empty after it. `Reading/Documents/REA_03_Reading_Generation_Schema.md`: 410,084 bytes (400 KB). Section 4b: 50 rows, and the section is byte for byte the parent's.

### 13. Words for a person

Scanned: the 916 distinct header and slot strings of the 359 templates, every line the commit adds to the two READMEs, to the cards and to the two indexes (1,858 distinct lines), and every line it adds to the tools. No em dash, no semicolon in prose, no italic, no hedge word, none of the five barred words. The only hits are quoted reasons of obsolete rows (data, as the generator's own note says) and one variable name the map held before ("You might notice").

## What I did not get to

- `STRUCTURE_STATE` is proven by the cells the builder's engine test reached on my own run (the reached sets predate this work, and `--dump` only writes them out). I did not write an engine loop of my own.
- The `VITE_DEVTOOLS=1` build was not compared.
- The workbook was searched for the old names and not read cell by cell. `--check` reads its cells.
- The by-variable records and the generated blocks of REA_03 were not read beyond what `--check` proves.
- The prose rules were checked on what this commit adds, not on text the generated files held before.
- The dated one-off scripts were not run. 119 of them name the station folder.
- How this lands on today's main, whose station has moved since `2c761e3`, was not tried. The check will pass with the warning and the cure will be due.
