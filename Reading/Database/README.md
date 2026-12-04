# Reading/Database: what each folder holds

The reading data of Elementum. This file says what each part is, whether it is current, and what writes it. Read it before adding a file here.

| Path | What it holds | Current | Written by |
|---|---|---|---|
| `datamap/` | The data variable map, the source: four JSON files (axes, variables, pages, obsolete). Every field of the Beta 1 design with its variable, axis family and count. See `datamap/README.md`. | Yes | By hand |
| `templates/by_axis/json/<FOLDER>/*.json` | The station: the one place where reading text is written and edited. 13 folders, one file an archetype. `candidates` holds the live fields, `__ore` the retired content, which is kept. | Yes | By hand and by the content sessions |
| `templates/by_axis/json/_ORDER.json` | The taxonomy order of the files in each station folder. | Yes for the 13 folders. It lists 29 of the 34 `TEMPLATED` files | `Elementum_App/tools/export-reading-templates.mjs --harvest` (a bootstrap flag, never run casually) |
| `templates/by_axis/json/_AXES.md` | The index of every axis of the map: what exists, what is new with content to write, what is new and needs only a home. | Yes, generated | `Elementum_App/tools/datamap/stationViews.mjs` |
| `templates/by_axis/json/<FOLDER>/README.md` | The axis card of a station folder: the class, its count and members, the variables homed there, what is new since the Beta 1 design, what is obsolete. | Yes, generated | `stationViews.mjs` |
| `templates/by_axis/json/<FOLDER>/_ORE_FILES.md` | For each retired set of the folder (a key under `__ore`), the station files that hold it. Read from the station. | Yes, generated | `stationViews.mjs` |
| `templates/by_axis/json/_NEW_AXES/` | A card for each new axis that has no station folder yet, in three folders: `1_TO_WRITE`, `2_TO_HOME`, `3_PART_ONLY`. No JSON, so no tool reads them. | Yes, generated | `stationViews.mjs` |
| `templates/by_axis/md/` | The review view of the station: one table file for each station JSON, and a copy of every card and of `_AXES.md`. Deleted and rebuilt on every run. | Yes, generated | `Elementum_App/tools/build-template-twins.mjs` |
| `templates/by_variable/{json,md}/` | One file a variable. 91 today are pivots of the station (one station key across all its archetypes), each with a block "In the data variable map". 310 today are records of the map for a variable the station has no pivot for: a templated family, a planned text, a metric, an icon family, a picture family, text held in code. Deleted and rebuilt on every run. | Yes, generated | `build-template-twins.mjs`, whose last step runs `stationViews.mjs` |
| `templates/by_variable/_INDEX.md` | Every variable of the map, by type, with its file. | Yes, generated | `stationViews.mjs` |
| `templates/corpus_review.html` | A reading page of the ten Day Master files (manifesto, keywords, inscription, nature). | Yes, generated | `build-template-twins.mjs` |
| `REA_03_generation_schema.xlsx` | The workbook of the map: flags, pages, variables, axes, obsolete rows, totals. | Yes, generated | `Elementum_App/tools/build-data-var-map.mjs` |
| `_archive/` | The workbook as it stood before the map, kept untouched. | A record | Copied once |
| `Prompts/` | The generation prompts as data: the master prompt, the input pack, the rules register, the comparison protocol, the primer, the sources, the caps by page, the reference benchmarks (`07_REFERENCE_BENCHMARKS.md`), 38 field cards under `fields/`, and the feedback ledger under `backlog/`. Read by the harness in `ComparativeAnalysis/Prompts/`. | In part. See below | By hand |
| `Rewrites/` | One rewrite station for each model run (23, filed from 23 September to 16 October 2026) and the owner's north star. Never the truth: a line moves to the station only by a ruling. | A record of past runs | `ComparativeAnalysis/Prompts/file-rewrites.mjs` |
| `elementum_profile_database.html` | The Profile Database page, version 2.1 of April 2026: long profiles of the ten stems and the ten gods. | No. See below | By hand, long ago |

## The order of work

1. Text is edited in `templates/by_axis/json/`.
2. `node tools/build-template-twins.mjs` (from `Elementum_App`) rebuilds every generated view under `templates/`, the map's files among them.
3. The text is copied into `Elementum_App/src/content/` on purpose, and `node tools/export-reading-templates.mjs --check` proves station and code agree.
4. A change to the map itself is made in `datamap/`, then `node tools/build-data-var-map.mjs` writes the document, the workbook, the dev bar's copy and the station views.

A record under `by_variable/` that repeats the station text of its family goes out of step when a `TEMPLATED` file is edited and step 2 is skipped. `npm run check` does not fail on it: the map's check leaves out the files that repeat station text. The cure is step 2.

The numbers of the map (`written`, `missing`) are a count taken on 2026-12-04. `datamap/README.md` says how to recount one.

## Things a later tool or session must know

- `templates/by_axis/json/` holds 13 station folders and one folder that is not an axis: `_NEW_AXES`. A tool that counts the folders there as axes must skip a name that starts with `_`.
- `templates/by_variable/json/` holds two shapes. A station pivot has the key `axes` (and `map.records`). A map record has `axis`, `members` or `station_rows`, and `map` as the record itself. A tool that reads the folder must branch on `axes`.
- A card of a new axis moves when its tier changes. The twin tool takes the old card away. `build-data-var-map.mjs` alone writes the new card and leaves the old one, so run the twin tool after it, as `datamap/README.md` says.
- If the map is not valid, the twin tool builds the station's own views, writes none of the map's views, says so in one line and exits 1.

## How the new data fields are stored

- By axis: each axis has a card. A station folder carries it as `README.md`. A new axis with no folder carries it under `_NEW_AXES/`. `_AXES.md` lists all 133 axes in taxonomy order with count, kind, state and card. A card is Markdown, so it reads in any viewer, and it sits beside the files it describes.
- By variable: each variable has a file in `by_variable/md/` and a twin in `by_variable/json/`. A station key keeps its pivot and gains the map block. Every other variable has a record with one row for each member of its axis, with the station text where the text is held in a `TEMPLATED` file.
- The spreadsheet view of the same data is the workbook, sheet "By axis".

## Looks stale: for the director

Nothing below was moved, edited or deleted.

1. `elementum_profile_database.html`. Version 2.1, April 2026. Its ten god names (The Flow, The Trial, The Well, The Root and so on) are not the persona names the app uses, and REA_06 already lists two defects in it. The tables it mirrors, `STEM_CARD_DATA` and `TG_CARD_DATA`, are mostly rows of the obsolete list. REA_01, REA_02, DEV_02 and `src/contract/archetypeSchema.js` still name it as a twin of the code.
2. `Prompts/fields/`: 18 of the 38 field cards are for a field the map holds as obsolete or does not hold. `ELEMENT_GOD.k2_domain_readings`, `ELEMENT_GOD.k2_functional`, `ELEMENT_GOD.k2_overview`, `GOD.definition_line`, `GOD.face_kw`, `GOD.family_brief`, `POSITION.defline`, `POSITION.domain_readings`, `POSITION.health_line`, `POSITION.life_chapter`, `POSITION.reading`, `POSITION.relations`, `POSITION.shadow_line`, `POSITION.teaser`, `POSITION.turn_catalyst`, `TG_PATTERN.line`, `TG_PATTERN.reading`, and `STEM_BAND.self_card`, which the map does not hold. `Prompts/06_CAPS_BY_PAGE.md` gives word ranges by the pages of the older design.
3. `templates/by_axis/json/TEMPLATED/`: 19 of the 34 files hold no live variable of the map. Three hold retired content only: `tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note`. Two are held empty: `tpl_pattern_conclusion`, `tpl_presence_frames`. One is parked by ruling GD14: `tpl_self_report`. Three are drawn only with the design switch off: `tpl_elemental_draw`, `tpl_verdict_line`, and part of `tpl_section_teasers`. Ten are written and no page of the new design draws them: `tpl_carry_lead`, `tpl_cast_line`, `tpl_core_energy_line`, `tpl_core_own_element`, `tpl_core_seal_explainer`, `tpl_dm_prescription`, `tpl_dx_line`, `tpl_element_verdict`, `tpl_pill_title`, `tpl_share_coreline`. Each is in `datamap/obsolete.json`, and the `TEMPLATED` card lists its rows: under "Obsolete here" for a row keyed by `TEMPLATED`, under "Obsolete rows of other classes in this folder's files" for the rest. The three files that hold retired content only have no row of their own: they are the three files of the retired set `ore.TEMPLATED.retired_2026-10-17_diagnosis.in_candidates`, and `TEMPLATED/_ORE_FILES.md` names them.
4. `templates/by_axis/json/_ORDER.json` does not list five `TEMPLATED` files: `tpl_chapters`, `tpl_depth`, `tpl_domains`, `tpl_stars`, `tpl_year`. The twin tool skips `TEMPLATED` in its pivot, so nothing breaks.
5. `templates/by_variable/`: 46 of the 91 pivot files are for a station key with no live variable (obsolete, or a key that steers a lookup). The twin tool writes a pivot for every station key. The block in each file says what the map holds, and `_INDEX.md` lists the 46.
6. `templates/by_axis/json/STEM_BAND_PATTERN/`: the axis is obsolete (ruling 13). The folder holds its card and no file. `export-reading-templates.mjs --harvest` would write the older note over the card. The next run of the twin tool puts the card back.
7. `Rewrites/`: 23 model stations from September and October 2026, and the owner's north star. They mirror the station as it stood then, and some of their fields are now obsolete. They are a record. Nothing regenerates them.
8. `Reading/Documents/REA_05_Generation_Architecture.md` section 3 still names `build-field-map-xlsx.mjs` as the tool of the workbook, and its sections 1 to 3 do not name the map, the cards or `_NEW_AXES`. It is outside this folder and was not edited.
