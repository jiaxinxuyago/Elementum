# Phase 3: the generator, REA_03 and the workbook

Date 2026-12-04. Built by the Phase 3 builder. The four source files in `Reading/Database/datamap/` were read and never changed. No git command that writes was run.

## How to run it

From `Elementum_App/`:

| Command | What it does |
|---|---|
| `npm run datamap` or `node tools/build-data-var-map.mjs` | Validates the source and writes every output. A file that already agrees is left alone |
| `node tools/build-data-var-map.mjs --check` | Writes nothing. Exit 1 when a generated file differs from what the source gives. Part of `npm run check` |
| `node tools/qa-data-var-map.mjs` | Takes each axis count again from the code. Exit 1 on a difference. Part of `npm run check`. `--all` lists every proof |
| `node tools/datamap/load.mjs` | The validator alone, with the totals |
| `--source <dir>` on any of the three | Reads a scratch copy of the four files. For tests |
| `--only docs,xlsx,dev,station` on the main tool | Runs some writers only |

To change the map: edit the four JSON files, run `npm run datamap`, then `npm run check`.

## What each file is

Tools, under `Elementum_App/tools/`:

| File | What it is |
|---|---|
| `build-data-var-map.mjs` | The one generator. Loads the map, asks each writer for its outputs, writes them or checks them. Writes `Reading/Database/datamap/_generated.json`. Loads `datamap/stationViews.mjs` only if the file is there. With `--check` it skips an output marked `station: true` and prints how many |
| `datamap/load.mjs` | `loadMap()`: reads the four files, proves they agree with each other, gives the lookups and the totals. Also `shownAs()` and `displayRow()`, the one display form, and `MapError`. The rules are those of `work/2/validate.py` that need the four files only |
| `datamap/docs.mjs` | The six blocks of REA_03 and the one block of REA_01, between `<!-- GENERATED:datamap:<name> START -->` and `END`. It refuses to write REA_03 unless the 50 rows of §4b are there and no generated block adds one |
| `datamap/xlsx.mjs` | The workbook. Its hash is taken over the source hash and every cell, and sits in the hidden sheet `_meta` |
| `datamap/devModule.mjs` | The slim copy the dev bar reads, in the shape of section 7 of the plan and no other |
| `qa-data-var-map.mjs` | The counts against the code |
| `obsolete/build-field-map-xlsx.mjs` | The older workbook tool, moved, with a first-line note. Not run |

Outputs:

| File | Size | What it is |
|---|---|---|
| `Reading/Documents/REA_03_Reading_Generation_Schema.md` | 628 KB, 5,361 lines | Rebuilt. Start: contents, how to read, the two definitions. Part A, generated: M1 flags, M2 totals, M3 axes, M4 variables, M5 pages, M6 obsolete. Part B, hand-written: §2, §4b, §7, §10, where the older sections went, Appendix A, metadata |
| `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md` | 57 KB | REA_03 as it stood, byte for byte |
| `Reading/Documents/REA_01_Archetype_System.md` | +43 lines | One dated section at the end, with a generated block: the axes the map adds in three tiers, the axes REA_01 names that the code holds differently, the axes the map retires |
| `Reading/Database/REA_03_generation_schema.xlsx` | 494 KB | Sheets: Flags 2,066 rows (new axes in three tiers first), Pages 1,600 (the display form is the first column), Variables 358, Axes 133, Axis members 927, By axis 122, Obsolete 265, Keys 25, Totals 162, and the hidden `_meta`. Arial 10, frozen header, filters, widths |
| `Reading/Database/_archive/REA_03_generation_schema_2026-12-04.xlsx` | 20 KB | The older workbook, byte for byte |
| `Reading/Database/datamap/_generated.json` | 1.6 KB | The record of the run: the hash of the source, the hash of each file, the hash the workbook carries, the files of each writer. No date, so the same source gives the same file |
| `Reading/Database/datamap/JUDGEMENT_CALLS.md` | 13 KB | Hand-written: the 49 judgement calls of `work/2/FLAGS.md` part 6, word for word, under a new head |
| `Reading/Database/datamap/FOUND_ON_THE_WAY.md` | 11 KB | A copy of `work/2/FOUND_ON_THE_WAY.md` |
| `Elementum_App/src/components/dev/dataVarMap.generated.json` | 840 KB, one line (121 KB gzipped) | The dev bar's slim copy. The same as Phase 5's throwaway file in every key and value but the hash |
| `Operations/README.md` | 3 lines | The REA_03 row (with the tool, the test and the datamap folder), a row for the archive copy, the `Reading/Database/` line |
| `Elementum_App/package.json` | 2 lines | The script `datamap`, and two steps at the end of `check` |

## What `qa-data-var-map` proves

118 of the 133 axis counts equal the code, 109 of the 122 live ones.

| How | Axes | What it reads |
|---|---|---|
| list | 59 | An exported list or table of the engine or the content, counted |
| keys | 22 | The keys of a content table (`DEPTH_UNITS`, `YEAR_UNITS`, `STAR_UNITS`, `ALMANAC_UNITS`), for the part that names the class |
| run | 8 | An exported function run over all its inputs (`volumeOf`, `traitLevel`, `bandOf`, `groundRelation`, `decadePole`, `gateTense`, and `dayMetrics` and `compatMetrics` on reference charts) |
| text | 14 | A list that is not exported, or sits in a `.jsx` file, read from the source file |
| files | 3 | The pictures on disk under `public/concept-arts/` |
| product | 12 | A compound whose count is the plain product of parts that are each proven |

Every primitive is proven but the four with no list by definition (`TEMPLATED`, `CHART`, `PAIR`, `NONE`) and `DOMAIN_MEASURE`. Not proven, 15: five counts the engine reaches under the product, known only from the Phase 2 engine runs (`FAMILY·ENERGY_STATE` 17, `FAMILY·PERIOD·POLE` 13, `STRUCTURE_STATE` 87, `YEAR_REACTION·FAMILY·STRENGTH` 42, `PERIOD_LEAD` 37). `DOMAIN_MEASURE` 3 and its band compound 9 (a function body in a `.jsx` file). `TIME_SPAN` 5. `PART`, `TEMPLATED`, `CHART`, `PAIR`, `NONE`. The obsolete `ROLE_STATE` and `PRESENCE`. The test prints each with its reason.

## Proof

- `node tools/build-data-var-map.mjs`, then `--check`: exit 0. 552 files compared, 478 that repeat station text skipped.
- `node tools/qa-data-var-map.mjs`: exit 0.
- `npx eslint .`: 0 errors (86 warnings, none in a file of this phase).
- `npm run check`: exit 0. It holds `export-reading-templates.mjs --check` (253 files in sync), the map's `--check` and the count test.
- `npm run build`: exit 0.
- A scratch copy of the source with `GOD` set to 11 on the axis alone: the validator refuses it (31 failures). With `DAY_SIGN` set to 9 on the axis, its variable and its bindings (a source that holds every rule): `--check` exits 1 and names REA_03, REA_01, the workbook hash, the dev copy and eight station files, and the count test exits 1 with "the code gives 8". The four real files have the same hashes before and after, and `git status` shows no change to them.
- Flag counts in M1 equal `work/2/FLAGS.md`: 56 special families with the same fields and pages each, the same rows to home, 88 variables not in the station with 1,067 units, the same largest rows with no door. The totals table equals `work/2/SUMMARY.md`.

## The director's two points, both done

1. **§4b restored.** `export-reading-templates.mjs` parses the 50 rows of REA_03 §4b. The section is back in Part B word for word from the archive (heading, the "Why 50 is exact" paragraph, the table), under a notice that a tool parses it. `docs.mjs` now refuses to write REA_03 when the 50 rows are not all there or when a generated block holds a row of that shape. Other readers of `Reading/Documents` among the tools: `build-template-twins.mjs` and `voice-audit.mjs` read REA_16 only, which this phase did not touch. No script of `package.json` reads another document.
2. **Station text.** `--check` skips an output marked `station: true` and prints how many. A normal run writes it.

## What I decided

- **Section names.** The generated blocks are M1 to M6, each heading with the older number it replaces ("was §9"). The kept sections keep their numbers (§2, §4b, §7, §10), so older citations still resolve, and a table in Part B says where each older section went.
- **Order.** Flags, totals, axes and variables come first (the first 1,700 lines). The long pages block and the obsolete block follow. The law is last, reached from the contents table.
- **Corrections to the kept law.** Each is in place and dated "Corrected 2026-12-04": the presence frame and the palace frames (§2.1), the count of templated globals (§2.3), the authoring bill (§2.5), the implementation chain (§2.6), the sequencing ruling and `blocks[]` (§7), rules 1, 7, 10 and 11 (§10), the pattern grain (Appendix A). Added: one entry at the end of §7 for the rulings of the map, and rule 13 (JSON is the source). Nothing else is reworded. Em dashes stay in sentences that were not edited.
- **Narrow tables.** A page table has four columns, and a fifth (When) only where a field picks between variables. Field notes, selectors and the interface labels are not in the document: they are in the workbook and the source. The axis catalogue is three tables (catalogue, basis and proof, members), not one of ten columns. A variable's other code homes are one table of their own.
- **One row a binding.** A field with several variables has one row for each, so every row is the whole display form. Marks are the binding's own flags, never the field's union.
- **The home of a special family.** A binding counts under its axis, and under its year sign only where its axis is a plain class. This is the rule that gives the counts of `FLAGS.md`.
- **REA_01's section is generated.** A block between marks, so its counts follow the source.
- **The slim copy keeps every key on every row** (null, false or empty where there is nothing), as Phase 5's throwaway did, so the dev bar never tests for a key. `source` is one string, with the other homes in brackets.
- **Rules left out of `load.mjs`.** The ones that read the builders' decisions file, the census trace or the disk: two variables on one source, a and b keys from the station, the place an obsolete row names, NEW_AXIS from the folders and REA_01 (Phase 4's cards and the REA_01 section change both).
- **`_generated.json` lists counts by folder for the station writer**, not 1,025 paths, and no hash of a station file.

## For the director

- **REA_03 is 628 KB.** github.com renders Markdown only under 512 KB and shows a larger file as plain text. The pages block is 290 KB of it. An editor preview, the workbook and the dev bar read it whole. If the owner reads on github.com, the pages block can move to a companion file: `docs.mjs` takes a list of files and block names, so it is one line and a new file with the two marks. I did not do it, because a new document is outside the files of this phase. The tool prints the size on each run.
- **`work/3/SOURCE_FAULTS.md`:** 59 `why` strings of `retired_ore` rows in `obsolete.json` quote the station's retirement notes with semicolons, dashes and one banned word. They print in M6 and in the Obsolete sheet as the source has them.
- **`work/2/validate.py` will now fail** its NEW_AXIS rule if anyone runs it again: REA_01's new section names the new axes by id, and Phase 4 gives them folders. `load.mjs` is the standing validator.
- **`Reading/Documents/REA_05_Generation_Architecture.md` line 64** still names `build-field-map-xlsx.mjs`. REA_05 is not a file of this phase.
