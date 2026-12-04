# Reading/Database/datamap: the data variable map, the source

This folder holds the one source of the data variable map: four JSON files, kept by hand, that a person can diff. Every other view of the map is generated from them. Nobody hand-edits a generated file.

The map answers one question for every data field of the Beta 1 design: which variable fills it, which axis family that variable belongs to, and how many variants that axis holds. It is shown everywhere as `[UI Field] - [Var] - [AXIS] × [Count]`.

## The four files

| File | What it holds |
|---|---|
| `axes.json` | The axis family catalogue. One record an axis: id, display form, name, kind, count, members or the rule that gives them, the parts of a compound, the BaZi basis, the proof of the count, the station folder, status, flags. A new axis also carries `new_axis_tier`: `to_write`, `to_home` or `part_only`. |
| `variables.json` | Every variable: text (teaser, reading, vocabulary, sentence pattern), metric, icon, picture, derived fact. Each has its axis, count, forms, alternates, units, units written, status, where its content lives today, the pages that draw it, flags. The list `keys` holds the station fields that only steer a lookup. |
| `pages.json` | Every page template of the new design, with its fields from top to bottom. Each field names the variables it draws. `fixed` holds what never varies: interface labels, fixed icons and pictures. |
| `obsolete.json` | The retired rows: variables, fields, axes, icons, pictures and pages the new design does not use, with where the content still lives and why it was retired. Nothing in it is deleted from the station. |

The shape of each record is fixed in `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/02_PHASE2.md` section 1, with the keys added by rulings 26 to 61 (`01_AXIS_RULINGS.md` and `03_PHASES_3_TO_5.md` sections 5 and 6). Beside the source sit `_generated.json`, the record of the last run of the generator, and the hand-finished lists for the owner that the generator's document links to (`JUDGEMENT_CALLS.md`, `FOUND_ON_THE_WAY.md`).

## What is generated from them

| Output | Written by |
|---|---|
| The generated blocks of `Reading/Documents/REA_03_Reading_Generation_Schema.md`: five lines of numbers under the title, then M1 to M6 | `Elementum_App/tools/datamap/docs.mjs` |
| `Reading/Database/REA_03_generation_schema.xlsx` | `Elementum_App/tools/datamap/xlsx.mjs` |
| `Elementum_App/src/components/dev/dataVarMap.generated.json`, the copy the dev bar reads | `Elementum_App/tools/datamap/devModule.mjs` |
| The axis cards, `_AXES.md`, the by-variable records and `_INDEX.md` under `Reading/Database/templates/` | `Elementum_App/tools/datamap/stationViews.mjs` |

One tool runs every writer: `Elementum_App/tools/build-data-var-map.mjs`. The loader `Elementum_App/tools/datamap/load.mjs` checks the four files against each other before anything is written.

## How to change the map

1. Edit the JSON file that owns the fact. An axis count changes in `axes.json`, and `node tools/datamap/set-count.mjs AXIS N` carries it to the variables and the bindings. A variable's status or units change in `variables.json`. A field's binding changes in `pages.json`. A retired row goes to `obsolete.json`. Keep the key order and the two-space layout, so the diff shows the change and nothing else.
2. Keep the files in step with each other. A field's binding carries the axis and count of its variable. A variable lists the pages that draw it. An axis count is the count the code proves, and `count_source` says where.
3. Regenerate, from `Elementum_App`:

```
node tools/build-data-var-map.mjs
node tools/build-template-twins.mjs
```

The first command checks the source and writes every output. The second rebuilds the station's generated views and, as its last step, writes the map's files under `templates/` again and takes away the card of a new axis that has moved. If the source is not valid, the second command still builds the station's own views, writes none of the map's, says so in one line and exits 1. Run the second after any station edit as well: it deletes and rebuilds `by_axis/md/` and `by_variable/`, and the map's files there are put back by the same run.

4. Check: `node tools/build-data-var-map.mjs --check` writes nothing and fails when a generated file differs from what the source gives. It is part of `npm run check`. It does not compare the files that repeat station text (the by-variable records of a `TEMPLATED` family and the 91 pivots), so a station edit never turns the check red. The twin tool writes those again on its next run.

## The upkeep tools

| Tool | What it does | When to run it |
|---|---|---|
| `node tools/qa-data-var-map.mjs` | Proves 118 axis counts against the engine's own lists, then prints the recount (the section of that name below). Exit 1 when a count differs from the code. The recount only warns | Every `npm run check` |
| `node tools/qa-data-var-map-engine.mjs`, or `npm run datamap:engine` | The slow test. It repeats the engine runs of Phase 2 over 337,129 charts and 20,448 charts against the calendar, and proves the eight counts the standing test cannot: `STRUCTURE_STATE`, `FAMILY_ENERGY_STATE`, `FAMILY_PERIOD_POLE`, `YEAR_REACTION_FAMILY_STRENGTH`, `PERIOD_LEAD`, `TIME_SPAN`, `DOMAIN_MEASURE` and `DOMAIN_MEASURE_BAND`. Exit 1 when the engine reaches another number than `axes.json` holds. Two and a half to four minutes on four cores. `--quick` runs one chart in eleven for a first look, in about twenty seconds: a sample fails only when the engine reaches more than the map holds | Before a release, and after any change under `src/engine` or to a resolver the runs call (`chaptersResolve.js`, `depthResolve.js`, `almanacResolve.js`). It is not in `npm run check` |
| `node tools/datamap/set-count.mjs AXIS N` | Changes the count of an axis in one place: on the axis, on every variable keyed by it (`count`, `shown_as`, and `units` where they are the plain product) and on every binding in `pages.json`. It prints what it changed and what it left for a person: the members list, a compound that has the axis as a part, a variable whose units are counted. Then it checks the result with the loader. `--dry` writes nothing | When the code gains or loses a member of a class. Then run the two tools of step 3 |

The flag totals have one unit each, in every output: a field is counted once, however many of its bindings carry the flag, and axes and variables are counted as axes and variables. The one definition is `flagTotalsOf` in `Elementum_App/tools/datamap/load.mjs`. REA_03 prints it in M2 under "Flags, counted", the workbook in the first rows of its sheet Flags and in its sheet Totals, and the dev bar's copy carries it under `totals.flags`.

## The `written` numbers are a count of one day

`written` in `variables.json` is a count taken on 2026-12-04. So are `per_written`, `per_signs_written` and a status of `partial` or `planned`. Content written after that date does not change them. They stay as they are until someone edits the source. The generated views print the source's numbers, so a card can say 0 written while the station already holds the lines. The recount (the section of that name below) says so on every run of `npm run check`: it names each variable whose lines in the station are not the lines the map counts.

To recount one variable by hand, open its record in `variables.json` and read `source`:

- A registry key (`source.path` is `<FOLDER>/*.json`, `source.key` is `candidates.<key>`). Open `templates/by_variable/md/<key>.md`, the pivot of that key, and count the lines of text under the folder's heading. A key that holds one line an archetype counts one for each file that has it. A key that holds a list or named parts counts every line of text in it. An empty value counts nothing.
- A templated family (`source.path` is `TEMPLATED/<file>.json`). Run the twin tool, open `templates/by_variable/md/<id>.md` (the id with ` · ` written as `.`) and count the rows that carry text. The same rows are the keys of `candidates.units` in the station file whose name begins with the family (`ENERGY <function> · day.` for `tpl_almanac · ENERGY · day`), or the lines under `candidates.<name>` for a file with no `units`.
- Text held in code (`source.kind` is `code`). Open `Elementum_App/src/<source.path>` and count the lines of the table that `source.key` names.
- A picture family (`source.kind` is `asset`). Count the files under `Elementum_App/public` that fit the pattern of `source.path`.
- A metric or a derived fact is computed, never written. Its `written` stays 0.

Then set `written` to the count, less `written_unreachable` where the record has it (lines the engine cannot reach), and never above `units`. For a variable with `per`, `written` is the count over every year sign written, and `per_written` and `per_signs_written` name the signs. Set `status` to `live` when `written` reaches `units` and the field draws it, to `partial` while some are missing. Regenerate as in step 3.

## What the map does not hold

The reading text itself. The station, `Reading/Database/templates/by_axis/json/`, stays the one place where text is written and edited. The map records where each line lives, how many must exist and how many are written.

## The recount

`node tools/qa-data-var-map.mjs` (it runs inside `npm run check`) counts the station again after it has proven the axis counts, and prints what it finds. The work is done by `Elementum_App/tools/datamap/recount.mjs`. It warns and never fails: a content session that writes lines keeps the check green. Four things are looked at.

| What | How it is counted | The warning |
|---|---|---|
| Every variable whose source is the station | The lines of text the station holds for it, found from `source.path`, `source.key` and, for a unit family, the id of the variable. Set against `written` plus `written_unreachable`. For a line written again each year sign, the signs the station holds against `per_signs_written` | A row of the table: the variable, what the map says, what the station holds, and `behind` (the station holds more) or `ahead` (the map counts more) |
| Every key family of the station | A registry key of an axis folder, a template of a `TEMPLATED` file, a unit family, and a retired set under `__ore`. Each must be claimed by a variable, by a key of `variables.json · keys` or by an obsolete row | The family, where it lives, how many lines it holds and one key of it |
| Every code line cited in the source | A note that cites `File.js:NNN` | The file has fewer than NNN lines, or no file of that name is left. A line that has only moved inside its file is not caught |
| Every axis flagged `NEW_AXIS` | A folder of its own under `by_axis/json/` named by the id of the axis, with a station JSON file in it | The axis and the folder. If the folder is its home, the flag comes off by hand |

Flags of the tool: `--rows` prints every station variable and not only those that differ. `--write` also writes the result to `Reading/Database/datamap/_recount.json`. A plain run writes nothing. That file is a record of one run and no check keeps it up.

How a unit key finds its variable. A unit key reads `<NS> <value> · <part>.<part>...` (`ENERGY action · day.even.a`). The keys of `tpl_year` have no namespace. The id of a variable names its family: `<file> · <NS> · <part>[.<part>]`. A key belongs to the variable whose parts are the longest prefix of the key's parts, so `tpl_almanac · TEMPLATED · land.void` takes its one key from `tpl_almanac · TEMPLATED · land`. A variable whose id names no key (`head.lead`) takes what is left of the family its example key names. A leaf that is not a line to write (a code key, a tag, a status word) is named in `LEAF_RULES` at the top of `recount.mjs`.

To bring a row that is behind in step:

1. Read the code that reads the new keys, and find out whether a chart can reach them. `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/7/reach_new_keys.mjs` runs Life Chapters, the Blueprint and the Domains pages over 51,000 charts in under a minute and lists every unit key met.
2. Edit the variable: `forms`, `alternates`, `units`, `written`, `written_unreachable`, `units_reason` and `notes`. A new form of every cell is a form. A second or third version of the same line is an alternate. A line no chart reaches is counted in `written_unreachable` and not in `units`.
3. A family nobody claims: if a page draws it, it becomes a new variable with its field bindings (`work/6/patch_domain_note.py` shows how). If no page draws it, it is a question for the director, and it stays in the warning until it is ruled.
4. Run the two tools as in "How to change the map", then the recount again.

## Brought up to date on 2026-12-04, and what is still open

The final check found the map behind the station on the evening it was pushed. The recount was built that night and the source was brought in step by one script, `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/7/update_source.py`. After it the recount reads 197 of 197.

| Variable | What the station had gained | The source now says |
|---|---|---|
| `tpl_chapters · ENERGY · chapter` | 10 keys `chapter.day.{side}.coming.early`: the Home Chapter ahead for a reader under sixteen | 4 forms, 110 units, 110 written |
| `tpl_chapters · ENERGY · year` | 38 keys `.early` and `.b.early`: the year line for a reader under sixteen | 2 forms, 2 alternates, 68 units, 68 written, 8 out of reach |
| `tpl_chapters · TEMPLATED · land` | 1 key `land.year.frame.year.early.b` | 61 units, 61 written, 6 out of reach |
| `tpl_chapters · TEMPLATED · ground` | 4 keys ending in `.c`: the third use of one ground line on a page | 3 alternates, 43 units, 43 written, 1 out of reach |
| `tpl_depth · TEMPLATED · bond.none_hard` | 1 key `bond.none_hard.nohour` | 1 unit, 1 written, 1 out of reach: no code builds the key |
| `tpl_domains · domain_note` | nothing new. Its line `ahead.Love` is reached by no chart | 9 units, 9 written, 1 out of reach |

Still open, each printed by the recount until it is settled:

- Seven retired sets of 4 December have no obsolete row: `__ore.retired_2026-12-04_beta1_rescore` in `GOD`, `POSITION`, `TEMPLATED` and `TG_PATTERN`, and `__ore.retired_2026-12-04_beta1_final` in `GOD`, `POSITION` and `TEMPLATED`. Each needs a row of the status `retired_ore` in `obsolete.json`.
- `bond.none_hard.nohour` is stored and no code reads it (ENG-Q3). It is counted as out of reach. If the resolver comes to read it, it becomes a second form of the variable.
- The axis `ALTERNATE` lists a and b. The station now holds four c lines, all in `tpl_chapters · TEMPLATED · ground`.
- Two obsolete rows cite a file that was removed: `STEM.pinyin_display` (`share/ShareIdentityCard.jsx`) and `icon.inline:b0d306` (`share/ShareCardOverlay.jsx`).
