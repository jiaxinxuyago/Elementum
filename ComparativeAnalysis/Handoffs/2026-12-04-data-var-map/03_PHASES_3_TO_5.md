# Phases 3 to 5: the generator, the database folders, the dev bar

Date 2026-12-04. Read `00_BRIEF.md`, `01_AXIS_RULINGS.md` and `02_PHASE2.md` first. The source is the four JSON files of `02_PHASE2.md` section 1. They move from `work/2/datamap/` to `Reading/Database/datamap/` when Phase 2 has passed its check. Everything else is generated from them by one tool. Nobody hand-edits a generated file.

## 1. One tool, four writers

`Elementum_App/tools/build-data-var-map.mjs` reads `Reading/Database/datamap/{axes,variables,pages,obsolete}.json`, validates them, and asks each writer module in `Elementum_App/tools/datamap/` for its outputs. A writer exports `outputs(map)` and returns a list of `{ path, content }` (text) or `{ path, build }` (binary, with `hash`). The tool writes them. With `--check` it writes nothing and fails if a file on disk differs from what it would write. `--check` goes into `npm run check`.

| Writer | Owner | Writes |
|---|---|---|
| `datamap/load.mjs` | Phase 3 | Loads and validates the source (the rules of `02_PHASE2.md` section 4, without the trace). Exports `loadMap()` |
| `datamap/docs.mjs` | Phase 3 | The generated blocks of `Reading/Documents/REA_03_Reading_Generation_Schema.md`, between `<!-- GENERATED:datamap:<name> START -->` and `END` marks |
| `datamap/xlsx.mjs` | Phase 3 | `Reading/Database/REA_03_generation_schema.xlsx` |
| `datamap/devModule.mjs` | Phase 3 | `Elementum_App/src/components/dev/dataVarMap.generated.json`, the slim copy the dev bar reads |
| `datamap/stationViews.mjs` | Phase 4 | The axis cards and the by-variable files (section 3) |

Also Phase 3: `Elementum_App/tools/qa-data-var-map.mjs`, a test that imports the engine's own lists and fails when an axis count in `axes.json` no longer equals the code (one row for every axis whose `count_source` is a constant that can be imported). It goes into `npm run check`.

A binary file cannot be compared byte for byte. The tool writes `Reading/Database/datamap/_generated.json` with the hash of the source, and the workbook carries the same hash in a hidden sheet. `--check` compares the hashes.

## 2. Phase 3: the document and the spreadsheet

- Archive first, untouched: `Reading/Documents/REA_03_Reading_Generation_Schema.md` to `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md`, and `Reading/Database/REA_03_generation_schema.xlsx` to `Reading/Database/_archive/REA_03_generation_schema_2026-12-04.xlsx` (use `git mv` semantics by copying then writing the new file: the director commits).
- REA_03 keeps its number, path and name. Hand-written and kept: the two definitions, the assembly model (§2), the decisions log (§7), the standing rules (§10), Appendix A, the metadata. Each is read and corrected where the new map makes it false (a count, an axis name, a retired variable), and nothing else is reworded.
- Generated blocks, in this order after the two definitions:
  1. `flags`: what the owner must see first. New axes to create. Fields that home to a special family. Counts not proven. Axes that changed. Written content with no door. Text not in the station.
  2. `totals`: axes, variables by type and status, units written and missing by type, pages and fields.
  3. `axes`: the axis family catalogue. One row an axis: id, name, kind, count, made of, basis, proof, station folder, status, flags. Then the member lists.
  4. `variables`: by type, then by axis: id, name, axis × count, forms, alternates, units, written, status, source, flags.
  5. `pages`: the full map, page by page, one row a field: `[UI Field] - [Var] - [AXIS] × [Count]`, type, tier, flags. Catalogue and art pages show their singletons first.
  6. `obsolete`: the obsolete section, every row of `obsolete.json`, grouped by status.
- The old §1, §3 to §6, §8, §9 and §11 are replaced by the generated blocks. What they held that the map does not hold (a note on voice, a sizing remark) stays in the archive copy, and the new file says where the archive is.
- `REA_01_Archetype_System.md` owns the taxonomy in words. Add one short dated section at its end: the axes the map adds, the axes it retires, and a pointer to REA_03's catalogue. Do not rewrite REA_01.
- The workbook's sheets: Flags, Pages (one row a field and variable), Variables, Axes, Axis members, By axis (one row an axis, one column a variable type, the variables in each cell), Obsolete, Keys, Totals. Arial 10, frozen header row, filters on, column widths set. The display column `[UI Field] - [Var] - [AXIS] × [Count]` is the first column of Pages.
- `tools/build-field-map-xlsx.mjs` is retired: move it to `tools/obsolete/` with a first-line note, and keep lint clean.
- `Operations/README.md` is the document registry. Update the REA_03 row and add the tool, the test and the datamap folder.

## 3. Phase 4: the database folders

The station's JSON files are not edited tonight. Other sessions are writing them. The map reaches the folders through new, generated files.

- `Reading/Database/datamap/README.md` (hand-written, short): what the four files are, how to change them, how to regenerate.
- **By axis.** Every axis of the map with `station_folder`, and every `NEW_AXIS`, gets an axis card: `Reading/Database/templates/by_axis/json/<FOLDER>/README.md`. A new axis gets a new folder that holds only its card (the folder `STEM_BAND_PATTERN` is the precedent: tools skip a folder with no JSON). The card: id, name, count, members, basis, proof, flags. Then "Variables homed here", one table a type (text, metric, icon, image): variable, name, forms, units, written, missing, status, where its content lives today (this folder's key, a `TEMPLATED` file, or a code path), the pages that draw it. Then "New since the Beta 1 design" (the variables the old map did not have). Then "Obsolete here" (retired keys, with the `__ore` path).
  - The folder `STEM_BAND_PATTERN` keeps its README's words under "Earlier note" and is marked obsolete.
  - Prove that `build-template-twins.mjs`, `export-reading-templates.mjs --check` and every `--check` of `npm run check` still pass with the cards and new folders in place. If a tool trips on a README or an empty folder, make the smallest change to the tool that skips them, and say so.
- **By variable.** `build-template-twins.mjs` deletes and rebuilds `by_variable/` and `by_axis/md/` on every run, so the map's files there must be written by the same run. Add one call at the end of the twin tool that runs `stationViews.mjs`. It writes:
  - for every variable of the map that has no by-variable file today (a templated family, a planned text, a measure, an icon family, a picture family, code text): `by_variable/json/<id>.json` and `by_variable/md/<id>.md`, with the map's record and one row for every member of its axis (written or missing, and the text where it is station text held in a `TEMPLATED` file).
  - for the 91 files the twin tool already writes: a map block at the top (type, axis × count, forms, units, status, flags, the fields that draw it). First check what reads `by_variable/json` (grep the repo). If code or a tool reads it, add the block to the markdown only.
  - `by_variable/_INDEX.md`: every variable, by type, with its file.
  - `by_axis/md/<FOLDER>/README.md`: the same card as the JSON folder's.
  - Files for obsolete variables are not written. The obsolete list is `datamap/obsolete.json` and REA_03's obsolete block.
- **The rest of `Reading/Database/`.** Read every file and folder there (`Prompts/`, `Rewrites/`, `elementum_profile_database.html`, `templates/corpus_review.html`). Write `Reading/Database/README.md`: what each holds, whether it is current, what generates it. Move nothing and delete nothing except the old workbook (Phase 3 archives it). List what looks stale for the director.

## 4. Phase 5: the dev bar

All of it is dev tooling, loaded only inside the dev bar's own chunk. Nothing a reader sees changes.

- `src/components/dev/dataVarMap.generated.json` is loaded with a dynamic import when the Schema tab opens, so no other chunk grows.
- `src/components/dev/schemaPage.js`: `findPageId()` tells which page template is on screen from each page's `signal` (the route, the journey screen, the open reader and its active page, a selector). It updates while the tab is open (a throttled observer). Expose `window.__schemaPage()` in dev: it returns `{ id, rows }` for tests.
- The Schema tab, rebuilt:
  - Head: the page's id, name and kind. A page picker (every page of the map, by area) to read a page without going there. "Follow the screen" turns the picker off.
  - Rows, top to bottom as drawn: `[UI Field] - [Var] - [AXIS] × [Count]`, a chip for the type, a chip for each flag, the tier. Tap a row: the element lights up on the page (its `sel`) and the row opens to show forms, units, written, status, source, note.
  - Filters: All, Text, Metrics, Icons, Pictures, Derived, Flagged.
  - A catalogue or art page shows its singletons only, with "Show every field" to open the rest.
  - "Interface labels (n)" and "Fixed icons and pictures (n)" closed at the foot.
  - Second view, Axes: the catalogue, one row an axis with count, kind, flags and the number of fields that use it. Tap: its members and variables.
  - Third view, Flags: the flagged axes and fields, by flag.
  - A count of obsolete items with the path of the obsolete list.
- The older Schema view and `devVariables.js` (35 variables on 5 old surfaces) are retired: move the file to `src/components/dev/obsolete/` if nothing else imports it.
- The dev bar's own look stays as it is (its fonts, its dark panel). No new colours beyond what it uses.
- `tools/qa-schema-sweep.mjs`: with a dev server, visits every page of the map by its `reach` (the walker steps of `work/1a/scripts/` show how), and fails when `__schemaPage()` gives no id, a wrong id, no rows, or a row with no variable, axis or count. Pages marked `from_code` are listed as not walked. Its last line is a total.
- Gates before the director pushes: eslint, `npm run build`, `npm run check`, the journey sweep, the route sweep, the schema sweep, and the switch-off check (the live build must show no change).

## 5. Added after Phase 2's rulings (26 to 53)

The source carries keys that section 1 of `02_PHASE2.md` did not have. Every writer and the dev bar must show them:
- `per`, `per_count`, `per_written` on a variable and on a field's `vars` entry: a line written again for each year sign. Show it as `[UI Field] - [Var] - [AXIS] × [Count], each year sign`. Totals keep the need of one year sign apart from the chart classes.
- `new_axis_tier` on a `NEW_AXIS` axis: `to_write`, `to_home`, `part_only`. The flags block, the Flags sheet and the dev bar's Flags view list the three apart, `to_write` first.
- The status `dormant` (a fallback that cannot fire today): shown in the variables tables and sheets under its own heading, never among the obsolete rows.
- `surface` (`push`), and the Mentor context field of `guidance.mentor`: variables a reader meets outside a page.
- `source.also`: more code homes of the same words. Shown on the variable.
- A page `note`. A field's `all_shown` (the whole set shows to every reader): the dev bar marks it "all shown". `from_code` on a page that was not walked.
- The axes `CHART` × 1 and `PAIR` × 1 for a fact of one chart or one pair, and `TEMPLATED` × 1 for text written once.
- `work/2/FLAGS.md` and `work/2/FOUND_ON_THE_WAY.md` are hand-finished lists for the owner. Phase 3 keeps `FOUND_ON_THE_WAY.md` beside the source as `Reading/Database/datamap/FOUND_ON_THE_WAY.md`. The flags block of REA_03 is generated from the JSON, and the judgement calls of `FLAGS.md` part 6 move into `Reading/Database/datamap/JUDGEMENT_CALLS.md` (hand-written, linked from the block).
- A catalogue with no singleton shows every field (ruling 36).

## 6. Added after the Phase 2 check (rulings 54 to 61)

- More keys every writer and the dev bar must carry: `to_write` on a variable (print `[AXIS] × [Count] (n to write)` where it differs from the count), `flags` and `type` on each entry of a field's `vars` (print the binding's own, never the field's union), the obsolete status `held_empty`, `signal.test` on a page (the tested signal: the dev bar's page finder is built from it alone), `overlay: true` on `app.tabbar`.
- `AXIS_CHANGED` is an axis and variable flag. Fields carry `NEW_AXIS`, `SPECIAL_FAMILY`, `NOT_IN_STATION`, `COUNT_UNPROVEN`.
- A derived number or date has the axis `NONE` and count 0 in the source. Every display prints `no axis` and no count.
- The meaning of each key of `signal.test` is at the top of `work/2/qa/build_signals_fix.py`, and `work/2/qa/preds.js` is a working reader of it inside the page. Phase 5 starts from that file. Three things it must know are in `work/2/SUMMARY.md` (what "on screen" leaves out, blocks packed onto pages, the tab of a domain page).

## 7. The files each builder owns, so the three can work at once

The three phases are built at the same time in the main tree, after the source is in `Reading/Database/datamap/`. Nobody runs a git command that writes. Each builder touches only its own files:

| Builder | Owns |
|---|---|
| Phase 3 | `Elementum_App/tools/build-data-var-map.mjs`, `tools/datamap/load.mjs`, `docs.mjs`, `xlsx.mjs`, `devModule.mjs`, `tools/qa-data-var-map.mjs`, `tools/obsolete/build-field-map-xlsx.mjs` (moved), `package.json` (the `check` script and one new script `datamap`), `Reading/Documents/REA_03_Reading_Generation_Schema.md` and its archive copy, `Reading/Documents/REA_01_Archetype_System.md` (one dated section at the end), `Reading/Database/REA_03_generation_schema.xlsx` and `Reading/Database/_archive/`, `Reading/Database/datamap/_generated.json`, `JUDGEMENT_CALLS.md`, `FOUND_ON_THE_WAY.md`, `Operations/README.md` |
| Phase 4 | `Elementum_App/tools/datamap/stationViews.mjs`, `tools/build-template-twins.mjs` (one call at its end, and the smallest skip rules if needed), `Reading/Database/README.md`, `Reading/Database/datamap/README.md`, the generated axis cards and by-variable files under `Reading/Database/templates/` |
| Phase 5 | everything under `Elementum_App/src/components/dev/` except `dataVarMap.generated.json`, `Elementum_App/src/devtools.js` (the `__schemaPage` hook only), `Elementum_App/tools/qa-schema-sweep.mjs` |

The main tool loads a writer only if its file exists (`stationViews.mjs` may arrive later than the others), so each builder can run the tool as it stands.

The slim copy the dev bar reads, `src/components/dev/dataVarMap.generated.json`, has this shape and no other, compact, one line:

```
{ "hash": "<hash of the four source files>",
  "totals": { "axes": n, "variables": n, "pages": n, "fields": n, "obsolete": n, "obsolete_by_status": {..} },
  "axes": { "<id>": { "display", "name", "kind", "count", "of", "members" (the list, or for more than 30 the rule in words under "rule" and four samples), "status", "flags", "tier" (new_axis_tier), "folder", "basis" } },
  "variables": { "<id>": { "type", "name", "axis", "count", "forms", "alternates", "units", "written", "to_write", "per", "status", "source" (one short string: kind and path and key), "flags", "note" } },
  "pages": [ { "id", "name", "area", "kind", "tiers", "test" (signal.test), "overlay", "from_code", "note",
      "fields": [ { "field", "from", "locked" (locked_for), "singleton", "all_shown", "sel", "note",
          "vars": [ { "var", "axis", "count", "per", "type", "flags", "when" } ] } ],
      "fixed": { "labels": [strings], "icons": n, "images": n, "marks": n } } ] }
```

Until Phase 3's tool writes that file, Phase 5 makes it with a throwaway script from the source, in this exact shape, and deletes the script when the tool's file is in.
