# Reading/Database/datamap: the data variable map, the source

This folder holds the one source of the data variable map: four JSON files, kept by hand, that a person can diff. Every other view of the map is generated from them. Nobody hand-edits a generated file.

The map answers one question for every data field of the Beta 1 design: which variable fills it, which axis family that variable belongs to, and how many variants that axis holds. It is shown everywhere as `[UI Field] - [Var] - [AXIS] × [Count]`.

## For a session that edits the station: three lines

1. A change of words in a station file never touches a placeholder template (`<variable>.template.json`). Nothing to do.
2. A station key added, removed or renamed leaves the template of its variable behind the station. `npm run check` stays green: it prints a warning that names the template, once from the map check and once with the recount.
3. The cure, from `Elementum_App`: `node tools/build-data-var-map.mjs`, confirm exit 0, then `node tools/build-template-twins.mjs`, then `node tools/build-data-var-map.mjs` again.

## A script that lists a station folder must skip the templates

A station folder (`templates/by_axis/json/<FOLDER>/`) holds the station files and, since 2026-12-04, the placeholder templates of the map. A template has no `candidates`, so a script that reads every `*.json` of a folder as a station file stops with an error on one. The cure is one line: skip a name that ends in `.template.json`.

```
JavaScript:  fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.endsWith('.template.json'))
Python:      [f for f in os.listdir(d) if f.endswith('.json') and not f.endswith('.template.json')]
```

Every tool under `Elementum_App/tools` and the prompt harness (`ComparativeAnalysis/Prompts/lib.mjs`, `validate-template.mjs`, `audit/pages.mjs`) already do. The dated one-off scripts of past work were left as they were written: under `ComparativeAnalysis/Handoffs/`, `ComparativeAnalysis/Evaluations/` and `ComparativeAnalysis/Prompts/out/handoff/`. One of them that is run again needs the line above first, for example `Evaluations/beta1-content-audit-2026-11-30/domains/rescore3/tools/station.py`. The same holds for a folder of `by_axis/json/` whose name starts with `00_`: it is not a station folder.

## The four files

| File | What it holds |
|---|---|
| `axes.json` | The axis family catalogue. One record an axis: id, display form, name, kind, count, the list of its members (and the rule that gives them, where it has one), the parts of a compound, the BaZi basis, the proof of the count, the station folder, status, flags. A new axis also carries `new_axis_tier`: `to_write`, `to_home` or `part_only`. A class the owner named in REA_01 on 2026-12-05 (owner answers Q8 and Q26, recorded in `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md`: 76 classes, their content stays where it is) carries `named_in: "REA_01"` in place of the tier, and the flag `NEW_AXIS` is off it, its variables and its fields. Its row is in the table under the taxonomy of REA_01, written by the map tool (the block `rea01_named`). An axis with no folder of its own whose data sits in another folder carries `held_in` (`POSITION`). Every live axis lists its members but `PART`, whose parts are named on each variable. |
| `variables.json` | Every variable: text (teaser, reading, vocabulary, sentence pattern), metric, icon, picture, derived fact. Each has its axis, count, forms, alternates, units, units written, status, where its content lives today, the pages that draw it, flags. `source.key` names a key or a line number and never holds the words of a line. A variable of text held in code that has cells with no line by design names them under `cells_with_no_line` (seven variables, 30 cells, each list made again from the code by `tools/datamap/members.mjs`). The list `keys` holds the station fields that only steer a lookup. A variable whose station key holds lines that no member of its axis keys (the rank words of a season need, the same for every state) names each such member and why under `members_beside_axis`: a line whose key starts with that word is a line of that member, a reader reaches it, and the rest of its key is its form (B26 S7, two variables). |
| `pages.json` | Every page template of the new design, with its fields from top to bottom. Each field names the variables it draws. `fixed` holds what never varies: interface labels, fixed icons and pictures. |
| `obsolete.json` | The retired rows: variables, fields, axes, icons, pictures and pages the new design does not use, with where the content still lives and why it was retired. Nothing in it is deleted from the station. |

The shape of each record is fixed in `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/02_PHASE2.md` section 1, with the keys added by rulings 26 to 61 (`01_AXIS_RULINGS.md` and `03_PHASES_3_TO_5.md` sections 5 and 6). Beside the source sit `_generated.json`, the record of the last run of the generator, and the hand-finished lists for the owner that the generator's document links to (`JUDGEMENT_CALLS.md`, `FOUND_ON_THE_WAY.md`).

## What is generated from them

| Output | Written by |
|---|---|
| The generated blocks of `Reading/Documents/REA_03_Reading_Generation_Schema.md`: five lines of numbers under the title, then M1 to M6 | `Elementum_App/tools/datamap/docs.mjs` |
| `Reading/Database/REA_03_generation_schema.xlsx` | `Elementum_App/tools/datamap/xlsx.mjs` |
| `Elementum_App/src/components/dev/dataVarMap.generated.json`, the copy the dev bar reads | `Elementum_App/tools/datamap/devModule.mjs` |
| The axis cards, `00_AXES.md`, the by-variable records and `00_INDEX.md` under `Reading/Database/templates/` | `Elementum_App/tools/datamap/stationViews.mjs` |
| The placeholder templates: `<variable>.template.json`, one for each variable, in the folder of its axis under `templates/by_axis/json/` | `Elementum_App/tools/datamap/templates.mjs`, through `stationViews.mjs` |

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

4. Check: `node tools/build-data-var-map.mjs --check` writes nothing and fails when a generated file differs from what the source gives. It is part of `npm run check`. It does not compare the files that repeat station text (the by-variable records of a `TEMPLATED` family and the 91 pivots), so a change of words in the station never turns the check red. The twin tool writes those again on its next run. It does compare the placeholder templates, each with what the map asks of it for the station keys the file itself points at. So a station key that another session adds, removes or renames never fails the check: the template is then behind the station, which is a warning with the cure in one line, and exit 0.

## Dev only words: `dev_only` and `dev_only_units`

The owner's rule: elementum.life stays the older version for everything. A word that only the design pass draws (DP2: the year reading, the pages named B1 and B2, the day measures) must not be fetchable from the live site before its page is released. The content file is therefore kept in two files, and the map says which unit goes where.

- `"dev_only": "<why>"` on a variable: every unit of it is dev only. The line says which page of the design pass draws it.
- `"dev_only_units": { "<member> > <form>": "<why>" }` on a variable that both builds draw: the units named are dev only, the others are not. The name is the unit's member and form as the content file spells them. A name that matches no unit stops the content tool.

What the mark does. `tools/build-reading-content.mjs` writes a marked unit to `src/content/reading-content.dev.json` and every other unit to `src/content/reading-content.json`. No unit sits in both. The app reads the dev only file through one door, `src/content/readingContentDev.js`, and only code the live build drops may read through that door. So the live build holds no marked unit: `tools/qa-words-same.mjs sizes`, run after every `npm run build`, fails a live build that does. The address of a unit and `unit()` are the same through either door.

The mark is a record, not a guess from a build. Set it when a word is moved into the station for a page that only the design pass draws.

The day a page is released on elementum.life, for each variable (or unit) it draws:

1. Take `dev_only` (or the unit's line in `dev_only_units`) off the record.
2. From `Elementum_App`: `node tools/build-reading-content.mjs`. The units move to `reading-content.json`. Nothing is dropped, so no `--drop` is asked for.
3. At the call sites that read those units, import `unit` from `readingContentLoader.js` again, not from `readingContentDev.js`.
4. Run the map steps and `npm run check`, then `npm run build`: `sizes` must stay green.

## The upkeep tools

| Tool | What it does | When to run it |
|---|---|---|
| `node tools/qa-data-var-map.mjs` | Proves 118 axis counts against the engine's own lists, then the members of 22 axes and the cells with no line of seven variables against the lists `tools/datamap/members.mjs` makes again from the code, then prints the recount (the section of that name below). Exit 1 when a count or a list of members differs from the code. The recount only warns | Every `npm run check` |
| `node tools/datamap/members.mjs` | Makes the list of members of 22 axes again from the engine's lists and the content tables, with the cells that cannot occur cut, and sets each against `axes.json`. It does the same for the cells with no line of seven variables of code text, against `cells_with_no_line` in `variables.json`. `--write` writes a list the map does not hold yet. `--write --engine <file>` also writes `STRUCTURE_STATE`, which only the dense engine run can list: `<file>` is the dump of `node tools/qa-data-var-map-engine.mjs --dump <file>` | When the code gains or loses a cell of a compound. Then run the two tools of step 3 |
| `node tools/qa-data-var-map-engine.mjs`, or `npm run datamap:engine` | The slow test. It repeats the engine runs of Phase 2 over 337,129 charts and 20,448 charts against the calendar, and proves the eight lists the standing test cannot: `STRUCTURE_STATE`, `FAMILY_ENERGY_STATE`, `FAMILY_PERIOD_POLE`, `YEAR_REACTION_FAMILY_STRENGTH`, `PERIOD_LEAD`, `TIME_SPAN`, `DOMAIN_MEASURE` and `DOMAIN_MEASURE_BAND`. It compares cell by cell: exit 1 when the engine reaches a cell `axes.json` does not list, when a listed member is never reached, or when one of these axes has no list, and it names each cell. About five minutes on four cores, longer on a busy machine. `--quick` runs one chart in eleven for a first look, in about thirty seconds: a sample fails only when the engine reaches a cell the map does not list | Before a release, and after any change under `src/engine` or to a resolver the runs call (`chaptersResolve.js`, `depthResolve.js`, `almanacResolve.js`). It is not in `npm run check` |
| `node tools/datamap/set-count.mjs AXIS N` | Changes the count of an axis in one place: on the axis, on every variable keyed by it (`count`, `shown_as`, and `units` where they are the plain product) and on every binding in `pages.json`. It prints what it changed and what it left for a person: the members list, a compound that has the axis as a part, a variable whose units are counted. Then it checks the result with the loader. `--dry` writes nothing | When the code gains or loses a member of a class. Then run the two tools of step 3 |

The flag totals have one unit each, in every output: a field is counted once, however many of its bindings carry the flag, and axes and variables are counted as axes and variables. The one definition is `flagTotalsOf` in `Elementum_App/tools/datamap/load.mjs`. REA_03 prints it in M2 under "Flags, counted", the workbook in the first rows of its sheet Flags and in its sheet Totals, and the dev bar's copy carries it under `totals.flags`.

## The placeholder templates

Every variable has one template file, `<variable>.template.json`, in the folder of its axis, with a slot for every member, form and alternate. `Reading/Database/README.md` says what a template holds, the four states of a slot and who owns what. In short:

- The map owns the structure. A template is made from `axes.json` (the members), `variables.json` (forms, alternates, the numbers, where the content lives) and the keys of the station (the pointers).
- A writer owns the values. The one thing a person edits in a template is the `value` of a slot whose state is `empty`. The tool keeps it.
- The tool never erases what a person typed, in any place. Each template carries a `seal`, a hash of everything in the file but the value of each slot, and `seal_parts`, a short hash of each line of the header and of each slot. The tool reads a file by meaning: key order, spacing, `\u` escapes and a byte-order mark never count as a change. If the seal is true, the file holds nothing typed by hand but values, and the tool writes it. If it is not true, or there is none, the tool compares the file with what it would itself write. What equals it is taken as the tool's own, with nothing printed. Anything else holds the file: words under another key of a slot, a second copy of a slot, a key written twice, words inside a pointer, an extra key, a line of the header typed over, JSON that cannot be read. A held file is left exactly as it is: the tool prints the file, each place with its first words and the true cause, says what to do, writes every other file and ends with exit 1. `--check` and the twin tool say the same. What to do: move the words into `value` of an empty slot, or into the station file the pointer names, or, if you no longer need them, remove them yourself. No message tells a person to delete a line or a file that holds words.
- The year sign due next has its slots. A variable written again for each year sign names the sign due next in `per_next_sign`. Its template holds a pointer for every line of the signs written and an empty slot for every cell of the sign due. A template with a slot of the due sign missing fails `--check`, as for any missing slot.
- A value that loses its slot is kept and is said. When a slot is renamed or leaves the map, or its line is now in the station, the value moves to the end of the file under `values_with_no_slot`. The run prints one line for each value (the file, the old slot, the first words). `--check` and the recount warn while any template holds one, with what to do.
- `--check` fails on a missing template, a missing slot, a slot the map does not hold, a template that is not valid JSON, a line of the header changed by hand, a pointer changed by hand (to the station, to code, to the engine, to an icon or to a picture), anything else typed outside a value, and a template that lies where the map places none. A filled slot never fails: section 10 of `templates/by_axis/json/00_AXES.md` counts the filled slots, and `--check` does not compare that section.
- `--check` never fails because the station moved. It does not compare a template with the station of today. It builds what the map asks of the file for the station keys the file points at, and compares the file with that. A file whose seal is true and that points at other keys than the station holds today is behind the station: `--check` and the recount print how many are behind, the first five by name and the cure, and the exit code stays 0. A plain run of the map tool or of the twin tool brings them in step. The cards and the index are counted the same way in `--check`, so they do not fail either.
- A template moves with its axis. When an axis gets a station folder of another name, the next run writes the template in the new folder with every value a writer put in the old one, and takes the old file away when it holds nothing a person put there. An old file that holds a value or a row is left where it is and named, with the cure: the values belong in the same slots of the new file, and when they stand there the person removes the old file.
- A template that lies where the map places none and holds a value, a row of `values_with_no_slot` or words typed by hand is never taken away, even when the same words stand in another file. The tool takes a stray file away only when, read by meaning, it holds nothing the tool did not write: no value, no row and no field of a person's own. The run, the twin tool and `--check` name each place with its first words (`seal_parts` finds a changed line even when the map no longer holds the variable) and end with exit 1. What to do: when the variable was renamed, the message names the template with the same slots, and each value and line of words goes into the same slot there. When the variable was dropped, the words go into the station file where the line belongs, or into an archive file of your choice. Then the old file holds no words you need: remove it yourself.
- `values_with_no_slot` is the writer's list. The tool keeps every row as it is on disk, with every field in it, and only adds rows: a new row is not added when a row equal to it in every field is there. It never takes a row out. Removing a row is the writer's act. The list is in the seal, so `--check` sees a hand change to it, and the run keeps every row and writes the seal again.
- A picture slot names the real file on disk, found from the member (`chapter_early.png` for the Year Gate). A cell of code text that holds no line by design is not a pointer: it is marked as a cell with no line. A line the map counts as written that the station does not hold is said in the first sentence of the template and on the slot.
- The sums. Section 9 of `00_AXES.md` sets the slots against the numbers of the map: the slots to write equal the units missing, and the slots pointed at equal the lines written, but for 6 variables of text held in code, each named there with the reason.

## The `written` numbers are a count of one day

`written` in `variables.json` is a count taken on 2026-12-04. So are `per_written`, `per_signs_written` and a status of `partial` or `planned`. Content written after that date does not change them. They stay as they are until someone edits the source. The generated views print the source's numbers, so a card can say 0 written while the station already holds the lines. The recount (the section of that name below) says so on every run of `npm run check`: it names each variable whose lines in the station are not the lines the map counts.

A planned variable may count written lines (B32, 9 December 2026). Each of its empty cells has a key in its station file that holds `null`, and a row marked to write under `__to_write` names that key. A line the owner writes in the md twin lands at the key, and `tools/sync-md-to-station.mjs` adds one to `written`. The status stays `planned`: it says that a ruling asks for the variable and no screen draws it yet, and it changes only when someone edits the source. While it is planned, its words stay out of the content file (`Elementum_App/src/content/reading-content.json`).

What making a planned variable live takes, in this order. Whoever builds its screen does it:

1. Its lines. `live` asks for `written` equal to `units`: every row marked to write of the variable is filled. With lines still to write the status is `partial`: its written words go into the content file and its empty cells stay rows marked to write. A cell that will never be written leaves the count in the record first (`to_write` with `to_write_note` for members the variable is not written for, or `units` with `units_reason`), and on an axis keyed by a year the members not due are set aside by `member_due_next`.
2. A page that binds it: a field of `pages.json` that draws the variable. The map refuses a live or partial variable with no page and no surface. Two planned variables have none today: `MEASURES.day_ask` and `MEASURES.pair_ask`.
3. The tier of its axis. On a new axis (flag `NEW_AXIS`) where it is the last variable that waits, `new_axis_tier` in `axes.json` changes from `to_write` to `to_home` in the same edit, or the map fails with "tier differs from what the variables give". That holds for each of the seven `MEASURES` lines and for `tpl_almanac · GOD · month_line`, and for the second of the two portraits of `FAMILY·ENERGY_STATE`. The card of the axis stays in its folder, named by the axis, and shows the new tier (B33). The station file stays where the record's `source.path` names it.
4. The status in `variables.json`: `planned` becomes `live` (or `partial`).
5. The four map steps, then `node tools/build-reading-content.mjs`. The words come into the content file at the map's address (variable, member, form, alternate). No flag is needed: units are added, none is dropped.

The other way round is guarded. A variable set to `planned` while the content file holds its words would lose them on the next rebuild, so the content tool stops, writes nothing and names the variable and how many units would go. It does the same for any unit the file holds that the station no longer gives. Such a unit leaves only when the run names its variable: `node tools/build-reading-content.mjs --drop "<variable id>"`.

To recount one variable by hand, open its record in `variables.json` and read `source`:

- A registry key (`source.path` is `<FOLDER>/*.json`, `source.key` is `candidates.<key>`). Open `templates/by_variable/md/<key>.md`, the pivot of that key, and count the lines of text under the folder's heading. A key that holds one line an archetype counts one for each file that has it. A key that holds a list or named parts counts every line of text in it. An empty value counts nothing.
- A templated family (`source.path` is `TEMPLATED/<file>.json`). Run the twin tool, open `templates/by_variable/md/<id>.md` (the id with ` · ` written as `.`) and count the rows that carry text. The same rows are the keys of `candidates.units` in the station file whose name begins with the family (`ENERGY <function> · day.` for `tpl_almanac · ENERGY · day`), or the lines under `candidates.<name>` for a file with no `units`.
- Text held in code (`source.kind` is `code`). Open `Elementum_App/src/<source.path>` and count the lines of the table that `source.key` names.
- A picture family (`source.kind` is `asset`). Count the files under `Elementum_App/public` that fit the pattern of `source.path`.
- A metric or a derived fact is computed, never written. Its `written` stays 0.

Then set `written` to the count, less `written_unreachable` where the record has it (lines the engine cannot reach), and never above `units`. For a variable with `per`, `written` is the count over every year sign written, and `per_written` and `per_signs_written` name the signs. `per_next_sign` names the one sign due next. Each of the 12 templates holds an empty slot for every cell of that sign, the same cells the last written sign has, and the map counts the units of one sign as to write for it. When the lines of that sign are in the station, add the sign to `per_signs_written`, raise `per_written` and `written`, and set `per_next_sign` to the sign due after it. The loader refuses a `per_next_sign` that is not one of the sixty signs, or that is a sign already written. Set `status` to `live` when `written` reaches `units` and the field draws it, to `partial` while some are missing. Regenerate as in step 3.

## What the map does not hold

The reading text itself. The station, `Reading/Database/templates/by_axis/json/`, stays the one place where text is written and edited. The map records where each line lives, how many must exist and how many are written.

## The recount

`node tools/qa-data-var-map.mjs` (it runs inside `npm run check`) counts the station again after it has proven the axis counts, and prints what it finds. The work is done by `Elementum_App/tools/datamap/recount.mjs`. It warns: a content session that writes lines keeps the check green. It fails in one case only: a station file that is not JSON, which it names (exit 1). Five things are looked at.

| What | How it is counted | The warning |
|---|---|---|
| Every variable whose source is the station | The lines of text the station holds for it, found from `source.path`, `source.key` and, for a unit family, the id of the variable. Set against `written` plus `written_unreachable`. For a line written again each year sign, the signs the station holds against `per_signs_written` | A row of the table: the variable, what the map says, what the station holds, and `behind` (the station holds more) or `ahead` (the map counts more) |
| Every key family of the station | A registry key of an axis folder, a template of a `TEMPLATED` file, a unit family, and a retired set under `__ore`. Each must be claimed by a variable, by a key of `variables.json · keys` or by an obsolete row | The family, where it lives, how many lines it holds and one key of it |
| Every code line cited in the source | A note that cites `File.js:NNN`. When a name of code follows the number (`journeyData.js:30 EL_HZ`), the line must still hold that name. Only a name that cannot be an English word is tested (a capital inside it, an underscore, or three capitals or more), and only when one file answers to the citation | The file has fewer than NNN lines, or no file of that name is left, or the cited line no longer holds the name, with the line that holds it today. A line cited with no name after it that has moved inside its file is not caught |
| Every axis flagged `NEW_AXIS` | A station JSON file in a folder of its own under `by_axis/json/`: named by the id of the axis, which is its card folder when the axis has no station folder (a file there is its home by ruling Q34, said and not warned), or named by its `station_folder` when no other axis shares that folder | The axis and the folder. If the folder is its home, the flag comes off by hand |
| Every placeholder template | The station keys it points at, against the keys the station holds today for its variable. And the values it holds with no slot | How many templates are behind the station, the first five by name, and the cure: the map tool, the twin tool, the map tool again. How many hold a value with no slot, and what to do with it |

Flags of the tool: `--rows` prints every station variable and not only those that differ. `--write` also writes the result to `Reading/Database/datamap/_recount.json`. A plain run writes nothing.

`_recount.json` is kept by the map tool. A plain run of `node tools/build-data-var-map.mjs` writes it, so the four steps of "How to change the map" leave it true. `--check` compares it with the recount of today. It fails when the part that comes from the source is not the source of today: the source hash, and each variable with its status and what the map says. It warns, exit 0, when only what the station or the code holds has moved since (lines a content session wrote, a cited line that moved), with the cure: a plain run of the map tool.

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

Settled later on 2026-12-04 (the recount now prints no warning):

- The seven retired sets of 4 December have their rows of the status `retired_ore` in `obsolete.json`: `retired_2026-12-04_beta1_rescore` in `GOD`, `POSITION`, `TEMPLATED` and `TG_PATTERN` (359 lines, the Domains corrective batch), and `retired_2026-12-04_beta1_final` in `GOD`, `POSITION` and `TEMPLATED` (429 lines, the Domains final pass). The lines and the words of each row are counted from the station.
- The axis `ALTERNATE` lists a, b and c. The four c lines of `tpl_chapters · TEMPLATED · ground` are the third use of one ground line on a page.
- The two obsolete rows that cited a removed file no longer cite a line of it: `STEM.pinyin_display` and `icon.inline:b0d306`. The three share files were removed on 2026-12-04, so the inline drawing of the second row is no longer in the code, and the row says so.

Still open:

- `bond.none_hard.nohour` is stored and no code reads it (ENG-Q3). It is counted as out of reach. If the resolver comes to read it, it becomes a second form of the variable.
