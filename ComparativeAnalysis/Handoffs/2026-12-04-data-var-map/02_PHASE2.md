# Phase 2: every field gets its variable, type, axis and count

Date 2026-12-04. Read `00_BRIEF.md` and `01_AXIS_RULINGS.md` first. This file fixes the final shape of the four source files and splits the work. Where this file and section 4 of the brief differ, this file wins.

Inputs, all checked by a second agent:
- `work/1a/`: `pages.json` (140 page templates and 4 obsolete pages), `fields_raw.json` (3,359 raw fields, each with `page`, `field`, `kind`, `sel`, `cls`, `tiers`, `samples`, `station` or `station_candidates`, `code`, `frame`, and where they apply `part_of`, `driven_by`, `measure`, `unproven`, `from_code`), `SUMMARY.md`, `QA.md`, `QA2.md`.
- `work/2/base/` (builder 2A, when it is there): `axes.json`, `variables.json`, `obsolete.json` in the final shape. Until it is there, use `work/1b/` and the ids it uses.
- `work/1b/`: `variables_existing.json`, `metrics_existing.json`, `icons_existing.json`, `images_existing.json`, `retired.json`, `axes_existing.json`, `SUMMARY.md`, `QA.md`, `QA2.md`.

Outputs: `work/2/datamap/axes.json`, `variables.json`, `pages.json`, `obsolete.json` (the draft of the source the owner asked for), `work/2/trace.json`, `work/2/validate.py`, `work/2/FLAGS.md`, `work/2/SUMMARY.md`.

## 1. The four files

Pretty-printed JSON, two spaces, UTF-8, keys in the order given here, lists in taxonomy order (the station's `_ORDER.json`, then the order of this file). They are a source a person diffs.

### axes.json
`{ "axes": [ ... ] }`, each:
- `id`: UPPER_SNAKE (ruling D).
- `display`: the id with `·` between the parts of a compound (`ELEMENT·GOD`).
- `name`: plain words ("The ten gods").
- `kind`: `primitive`, `compound`, `computed` (an outcome the engine works out), `calendar` (a sign of a date, not of the chart), `pair` (two charts at once), `form` (tense, depth), `alternate` (a, b).
- `count`: the variants. For a compound, the product less the cells the engine cannot reach.
- `members`: the full list of ids in taxonomy order. Over 30 members: `members_rule` in words and the first three and last as `members_sample`.
- `member_names`: display names where they differ from the ids (Chinese terms included). `aliases` where the code uses other keys (FAMILY).
- `of`: the axes a compound is made of. `unreachable`: how many cells are cut and why.
- `basis`: one or two sentences. The BaZi reason this is a class of archetypes and why the count is what it is.
- `count_source`: file, constant, line (from `work/1b/axes_existing.json`, checked again).
- `station_folder`: the folder in `Reading/Database/templates/by_axis/json/` or null.
- `status`: `live`, `planned` (ruled, nothing written), `obsolete`.
- `flags` and `flag_note` (one line for each flag, saying why).

### variables.json
`{ "variables": [ ... ] }`, each:
- `id`: `<AXIS>.<key>` for a station registry key. `<tpl file>.<unit family>` for a templated unit family (keep the ids `work/1b` already uses). `code.<file>.<export>` for text held in code. `metric.<family>.<measure>`, `icon.<family>`, `image.<family>`, `derived.<name>` for the rest.
- `type`: one of `text.teaser`, `text.reading`, `text.vocab`, `text.template`, `metric`, `icon`, `image`, `derived`. (`ui.label` strings are not variables. See pages.)
- `name`: what it is, in a designer's words.
- `axis`, `count`, `forms`, `form_axis` (or null), `alternates`, `units` (ruling A. `units = count × forms × alternates` less unreachable cells. If the real unit count differs, give `units` as counted and say why in `notes`).
- `written`: units that exist today. `status`: `live` (all written and drawn), `partial` (drawn, some variants missing), `planned` (ruled, not written), `obsolete` never appears here (obsolete things live in obsolete.json).
- `source`: `{ "kind": "station" | "code" | "engine" | "icon" | "asset", "path": ..., "key": ... }`. Station path relative to `Reading/Database/templates/by_axis/json/`. Code and engine paths relative to `Elementum_App/src/`. Asset path pattern relative to `Elementum_App/public/`.
- `outcomes` (metric only): the outcome axis and count (`LEVEL` 5, `THREAD_STAND` 5, or the plain range).
- `pages`: filled by the merge step (the page ids that draw it). Do not hand-write.
- `flags`, `flag_note`, `notes`.

### pages.json
`{ "pages": [ ... ] }`, in the order of `work/1a/pages.json`, each:
- `id`, `name`, `area` (firstrun, revelation, reading, guidance, codex, almanac, compat, profile, upgrade, app), `kind` (`catalogue`, `art`, `reading`, `flow`, `utility`), `component`, `file`, `reach`, `tiers`.
- `signal`: how code can tell this page is on screen (route, journey screen, reader id and page index, or a selector). Phase 5 builds the dev bar's page finder from it. Take it from `work/1a/scripts/pageid.py` and check it.
- `fields`: the data fields, top to bottom as drawn. Each:
  - `field`: the UI field name in a designer's plain words, unique on its page ("Headline", "Three keywords", "Sits tile: energy ink dot", "Function bar: level mark"). Not the generated name.
  - `vars`: a list, one entry for each variable the field can draw: `{ "var": id, "axis": id, "count": n }`. Most fields have one. A field that picks between sources by chart or tier lists each, with `when` in words.
  - `type`: the type as used here (a line can be a teaser on a tile and a reading on its page).
  - `from`: the lowest tier that sees it (`free`, `seeker`, `advisor`). `locked_for`: tiers that see a lock in its place, if any.
  - `singleton`: true when the item is the reader's own persistent chart data drawn once (the dominance wheel, the Day Master seal and name, the condition, an energy's ink dot and role). On a `catalogue` or `art` page the dev bar shows only the singletons by default.
  - `sel`: one stable selector from 1A, for the dev bar to point at.
  - `flags`, `note`.
- `fixed`: what does not vary by any archetype. `{ "labels": [strings], "icons": [ids or names], "images": [paths], "marks": [names] }`. Every interface string of the page is in `labels`, so the page is fully accounted for.

### obsolete.json
`{ "obsolete": [ ... ] }`, each: `id`, `what` (`variable`, `field`, `axis`, `icon`, `image`, `page`), `type`, `axis`, `count`, `units`, `words` (where known), `lives_in` (station `__ore` path, code path, asset path), `status` (`written_no_page`, `old_design_only`, `parked_by_ruling`, `retired_ore`, `axis_obsolete`, `icon_unused`, `image_unused`), `retired` (date where known), `why`, `replaced_by`, `flags`.

## 2. Rules of the join

1. Every one of the 3,359 raw fields ends in exactly one place: a `fields` entry, a `fixed` list, or the obsolete list (the `legacy.*` pages). `trace.json` maps each raw field (`page` + `ord`) to where it went. `validate.py` fails if one is missing.
2. A raw STATION field often lists several candidate families, because short words repeat across the station. Do not take the top candidate on trust. Open the `code` line and follow the read to the content table, and bind the field to the variable the code truly reads. Where the code picks between two sources, list both with `when`.
3. A CODE-BUILT or CODE-DRAWN text that changes with the chart is a variable with `source.kind: code` and the flag `NOT_IN_STATION`. Find the table in code, count its entries, name its axis. A sentence built from slots is `text.template`, and the slots it fills are listed in `notes`.
4. A DERIVED text is a `derived` variable. Use one variable for one kind of fact wherever it shows (`derived.dm_name`, `derived.pillar_sign`, `derived.age`, `derived.date`, `derived.percent_of_chart`). Its axis is the set it ranges over when that set is a class (STEM 10 for the Day Master's name, JIAZI 60 for a pillar's sign). `NONE` with count 0 for a free number or date.
5. A mark is a `metric`. Bind it to its family in `work/1b/metrics_existing.json`. Its `axis` is what the measure is taken of (FUNCTION_MEASURE 15 and so on), its `outcomes` what the mark can show (ruling 9).
6. An icon or picture that changes with the chart is an `icon` or `image` variable bound to its family in `icons_existing.json` or `images_existing.json`. One that never changes goes to `fixed`.
7. Raw fields that are the same slot in different states, or the repeated rows of one list (five energy rows, eight domain rows), fold into one field. Say "×5 rows" in `note`.
8. The count shown for a field is the variable's axis count, never the number of values the walk happened to see.
9. Flags (brief 4b, rulings C): put them on the axis, on the variable and on every field that draws it. `flag_note` says why in one line.
10. Planned content the owner has ruled and that is not written yet is a variable with `status: planned`, bound to the field that will show it (or with `pages: []` and a note if the slot is not built): the measure lines by level (CBR-1 A: 150 units, 75 drafts to revive from `retired_gloss` and 75 new), the month's fuller parts-of-life line (CBR-2 A: 60 units), the leads for an energy to grow that the chart holds thin or absent (CBR-3 A: 50), a Free portrait for a day and a month (UX7 A), one painting a year sign (ASR-3 A: 3 to paint, JIAZI). Grep `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` and `PENDING_RULINGS.md` for each code before you write it down.
11. Nothing outside `work/2/` is written in this phase. The app, the station and the documents are not touched.

## 3. The split

- **2A, the variable base.** Turns `work/1b` into the final shape: `axes.json` whole (every live, planned and obsolete axis, with basis and proof), `variables.json` for every station variable, every templated unit family, every measure, every icon family and picture family the new design draws, and `obsolete.json`. Counts the axes that carry `COUNT_UNPROVEN` by running the engine (ruling 10: the reachable cells of STRUCTURE with its status and of the Blueprint's season, the pair's picture class, and any other). Writes `work/2/base/`. Then, when the three page builders are done, merges: resolves their `vars_needed` into `variables.json`, fills `pages` on each variable, moves a base variable no page draws to the obsolete list (`written_no_page`, `NO_DOOR`) unless it is `planned`, writes `work/2/datamap/`, `validate.py`, `FLAGS.md` and `SUMMARY.md`.
- **2P1 to 2P4, the pages.** Each takes an area and writes `work/2/pages_<n>.json` (the pages in the final shape), `work/2/vars_needed_<n>.json` (variables it met that the base does not hold: code text, derived facts, with proposed id, type, axis, count, source and proof), `work/2/trace_<n>.json` and `work/2/disputes_<n>.md`. The census was rebuilt after its check: 140 pages, 3,359 raw fields, 4 obsolete pages.
  - 2P1: firstrun, revelation, reading, app (45 pages, 895 raw fields).
  - 2P2: guidance, codex (30 pages, 822 raw fields).
  - 2P3: almanac.hub, almanac.day, almanac.month, compat (37 pages, 873 raw fields).
  - 2P4: almanac.year with its fallback pages, profile, upgrade (28 pages, 769 raw fields).
  - The 4 `obsolete_pages` of `work/1a/pages.json` go to the obsolete list. 2P1 writes their rows (`work/2/obsolete_pages.json`): `legacy.*` as `old_design_only` or `parked_by_ruling`, `almanac.year.old` as `old_design_only`.
- New keys of the rebuilt census, and how to read them: `station` is ONE candidate source, proven only by its values, so still open the code. `station_candidates` means the matcher could not choose. `part_of` marks fields that are parts of one slot with different sources: they become ONE map field with several `vars`. `driven_by` and `measure` say what a mark shows. `unproven` means seen on fewer than two charts: settle it from the code. `from_code: true` pages were not walked: read their component. `sections_by_tier` on an Almanac page says which sections pack onto it at each tier: the map's page is the section.
- Read `work/1a/QA2.md` before you start: its "notes for Phase 2" list fields whose census source is known to be wrong, with the true source.
- Variable ids: use the ids of `work/1b/variables_existing.json` as they stand. A page builder never renames a base variable. If it thinks an axis or a count in `work/1b` is wrong, it writes the case to `work/2/disputes_<n>.md` with the code proof, and binds the field as the code reads.

## 4. validate.py (2A writes it, the checker runs it)

Fails, with a list, on: a raw field with no place in the trace. A field whose var is not in variables.json. A var or field whose axis is not in axes.json. A count that differs from the axis count. `units` that is not `count × forms × alternates` with no reason in `notes`. A flag on an axis that its variables and fields do not carry. A `NEW_AXIS` axis with no basis. A live variable with no page. A page with no fields and no fixed items. A field name used twice on a page. A generated field name left in (a name that holds "(16px)" or a tag-and-size key).
Prints totals: axes by kind and status, variables by type and status, units written and missing by type, fields by type, flags by kind.

## 5. FLAGS.md (the owner reads this first in the morning)

Plain words. Four lists, each row with the fields that need it:
1. New axes that must be created (`NEW_AXIS`): id, count, members, basis, what is written of it today, which pages need it.
2. Fields that home to a special family (`SPECIAL_FAMILY`): the field, its family, why it is special.
3. Counts not proven (`COUNT_UNPROVEN`), axes that changed (`AXIS_CHANGED`), written content with no door (`NO_DOOR`), text a reader sees that is not in the station (`NOT_IN_STATION`).
4. Judgement calls the director should look at: any field whose axis you chose between two reasonable homes, with both and your reason.
