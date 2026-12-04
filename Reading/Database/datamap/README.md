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
| The generated blocks of `Reading/Documents/REA_03_Reading_Generation_Schema.md` | `Elementum_App/tools/datamap/docs.mjs` |
| `Reading/Database/REA_03_generation_schema.xlsx` | `Elementum_App/tools/datamap/xlsx.mjs` |
| `Elementum_App/src/components/dev/dataVarMap.generated.json`, the copy the dev bar reads | `Elementum_App/tools/datamap/devModule.mjs` |
| The axis cards, `_AXES.md`, the by-variable records and `_INDEX.md` under `Reading/Database/templates/` | `Elementum_App/tools/datamap/stationViews.mjs` |

One tool runs every writer: `Elementum_App/tools/build-data-var-map.mjs`. The loader `Elementum_App/tools/datamap/load.mjs` checks the four files against each other before anything is written.

## How to change the map

1. Edit the JSON file that owns the fact. An axis count changes in `axes.json`. A variable's status or units change in `variables.json`. A field's binding changes in `pages.json`. A retired row goes to `obsolete.json`. Keep the key order and the two-space layout, so the diff shows the change and nothing else.
2. Keep the files in step with each other. A field's binding carries the axis and count of its variable. A variable lists the pages that draw it. An axis count is the count the code proves, and `count_source` says where.
3. Regenerate, from `Elementum_App`:

```
node tools/build-data-var-map.mjs
node tools/build-template-twins.mjs
```

The first command checks the source and writes every output. The second rebuilds the station's generated views and, as its last step, writes the map's files under `templates/` again and takes away the card of a new axis that has moved. If the source is not valid, the second command still builds the station's own views, writes none of the map's, says so in one line and exits 1. Run the second after any station edit as well: it deletes and rebuilds `by_axis/md/` and `by_variable/`, and the map's files there are put back by the same run.

4. Check: `node tools/build-data-var-map.mjs --check` writes nothing and fails when a generated file differs from what the source gives. It is part of `npm run check`. It does not compare the files that repeat station text (the by-variable records of a `TEMPLATED` family and the 91 pivots), so a station edit never turns the check red. The twin tool writes those again on its next run.

## The `written` numbers are a count of one day

`written` in `variables.json` is a count taken on 2026-12-04. So are `per_written`, `per_signs_written` and a status of `partial` or `planned`. Content written after that date does not change them. They stay as they are until someone recounts and edits the source. The generated views print the source's numbers, so a card can say 0 written while the station already holds the lines.

To recount one variable by hand, open its record in `variables.json` and read `source`:

- A registry key (`source.path` is `<FOLDER>/*.json`, `source.key` is `candidates.<key>`). Open `templates/by_variable/md/<key>.md`, the pivot of that key, and count the lines of text under the folder's heading. A key that holds one line an archetype counts one for each file that has it. A key that holds a list or named parts counts every line of text in it. An empty value counts nothing.
- A templated family (`source.path` is `TEMPLATED/<file>.json`). Run the twin tool, open `templates/by_variable/md/<id>.md` (the id with ` · ` written as `.`) and count the rows that carry text. The same rows are the keys of `candidates.units` in the station file whose name begins with the family (`ENERGY <function> · day.` for `tpl_almanac · ENERGY · day`), or the lines under `candidates.<name>` for a file with no `units`.
- Text held in code (`source.kind` is `code`). Open `Elementum_App/src/<source.path>` and count the lines of the table that `source.key` names.
- A picture family (`source.kind` is `asset`). Count the files under `Elementum_App/public` that fit the pattern of `source.path`.
- A metric or a derived fact is computed, never written. Its `written` stays 0.

Then set `written` to the count, less `written_unreachable` where the record has it (lines the engine cannot reach), and never above `units`. For a variable with `per`, `written` is the count over every year sign written, and `per_written` and `per_signs_written` name the signs. Set `status` to `live` when `written` reaches `units` and the field draws it, to `partial` while some are missing. Regenerate as in step 3.

## What the map does not hold

The reading text itself. The station, `Reading/Database/templates/by_axis/json/`, stays the one place where text is written and edited. The map records where each line lives, how many must exist and how many are written.

## Known to be behind the station (the final check, evening of 2026-12-04)

Content sessions wrote into the station after the map was counted. The map holds the new family `tpl_domains · domain_note` (added the same evening). It does not yet hold these, and no check can notice:

| Variable | What the station gained | What the map still says |
|---|---|---|
| `tpl_chapters · ENERGY · year` | 38 keys `.early` and `.b.early`: the year line for a reader under sixteen (`chaptersResolve.js`:201) | 1 form, 2 alternates, 34 units |
| `tpl_chapters · ENERGY · chapter` | 10 keys `chapter.day.{side}.coming.early` (`chaptersResolve.js`:154) | 100 units |
| `tpl_chapters · TEMPLATED · ground` | 4 keys | 39 units |
| `tpl_chapters · TEMPLATED · land` | 1 key | 60 units |
| a bond line of `tpl_depth` | 1 key | as counted at midday |

No axis count is wrong. To bring a row up to date: recount the keys in the station file, then edit `forms`, `units`, `written` and `units_reason` on the variable, and run the two tools. The lasting cure is a recount inside `tools/qa-data-var-map.mjs`: count the station's lines for each variable from its `source`, compare with `written` and `units`, and list every key family of the station that no variable claims. It is not built.
