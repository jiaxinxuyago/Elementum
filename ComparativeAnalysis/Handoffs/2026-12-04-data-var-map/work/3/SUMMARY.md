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
| `--md-limit <KB>` on the main tool | Another size limit for generated Markdown, to test the size test |

To change the map: edit the four JSON files, run `npm run datamap`, then `npm run check`.

## What each file is

Tools, under `Elementum_App/tools/`:

| File | What it is |
|---|---|
| `build-data-var-map.mjs` | The one generator. Loads the map, asks each writer for its outputs, writes them or checks them. Writes `Reading/Database/datamap/_generated.json`. Loads `datamap/stationViews.mjs` only if the file is there. With `--check` it skips an output marked `station: true` and prints how many. It fails, and writes nothing, when a generated Markdown file is over 450 KB |
| `datamap/load.mjs` | `loadMap()`: reads the four files, proves they agree with each other, gives the lookups and the totals. Also `shownAs()` and `displayRow()`, the one display form, and `MapError`. The rules are those of `work/2/validate.py` that need the four files only |
| `datamap/docs.mjs` | The six blocks of REA_03 and the one block of REA_01, between `<!-- GENERATED:datamap:<name> START -->` and `END`, and the companion REA_03A, written whole. `PAGE_COMPANIONS` says which areas go into which companion file. It refuses to write REA_03 unless the 50 rows of §4b are there and no generated block adds one |
| `datamap/xlsx.mjs` | The workbook. Its hash is taken over the source hash and every cell, and sits in the hidden sheet `_meta` |
| `datamap/devModule.mjs` | The slim copy the dev bar reads, in the shape of section 7 of the plan and no other |
| `qa-data-var-map.mjs` | The counts against the code |
| `obsolete/build-field-map-xlsx.mjs` | The older workbook tool, moved, with a first-line note. Not run |

Outputs:

| File | Size | What it is |
|---|---|---|
| `Reading/Documents/REA_03_Reading_Generation_Schema.md` | 388 KB (397,359 bytes), 2,439 lines | Rebuilt. Start: contents, how to read, the two definitions. Part A, generated: M1 flags, M2 totals, M3 axes, M4 variables, M5 the index of the 135 pages with a link to each table, M6 obsolete. Part B, hand-written: §2, §4b, §7, §10, where the older sections went, Appendix A, metadata |
| `Reading/Documents/REA_03A_Data_Variable_Map_Pages.md` | 273 KB (279,448 bytes), 3,367 lines | The generated companion: every page and every field, one table a page, grouped by area, singletons first on catalogue and art pages. A short head says what it is and links back to REA_03. Each page has an anchor (`#reading-catalogue`) that the index of REA_03 links to |
| `Reading/Documents/_ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04.md` | 57 KB | REA_03 as it stood, byte for byte |
| `Reading/Documents/REA_01_Archetype_System.md` | +43 lines | One dated section at the end, with a generated block: the axes the map adds in three tiers, the axes REA_01 names that the code holds differently, the axes the map retires |
| `Reading/Database/REA_03_generation_schema.xlsx` | 498 KB | Sheets: Flags 2,066 rows (new axes in three tiers first), Pages 1,600 (the display form is the first column), Variables 358, Axes 133, Axis members 986 (every member of every class, the sixty signs among them), By axis 133, Obsolete 265 (with the station files that hold each retired set), Keys 25, Totals 171, and the hidden `_meta`. Arial 10, frozen header, filters, widths |
| `Reading/Database/_archive/REA_03_generation_schema_2026-12-04.xlsx` | 20 KB | The older workbook, byte for byte |
| `Reading/Database/datamap/_generated.json` | 3 KB | The record of the run: the hash of the source, the hash of each file, the hash the workbook carries, the files of each writer (REA_03A among them), and four notes: what NEW_AXIS means and when an axis stops being new, the size limit, station text, quoted reasons. No date, so the same source gives the same file |
| `Reading/Database/datamap/JUDGEMENT_CALLS.md` | 13 KB | Hand-written: the 49 judgement calls of `work/2/FLAGS.md` part 6, word for word, under a new head |
| `Reading/Database/datamap/FOUND_ON_THE_WAY.md` | 11 KB | A copy of `work/2/FOUND_ON_THE_WAY.md` |
| `Elementum_App/src/components/dev/dataVarMap.generated.json` | 840 KB, one line (121 KB gzipped) | The dev bar's slim copy. The same as Phase 5's throwaway file in every key and value but the hash |
| `Operations/README.md` | 4 lines | The REA_03 row (with the tool, the test and the datamap folder), a row for the companion REA_03A, a row for the archive copy, the `Reading/Database/` line |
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

- `node tools/build-data-var-map.mjs`, then `--check`: exit 0. 553 files compared, 478 that repeat station text skipped.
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
- **Order.** Flags, totals, axes and variables come first (the first 1,700 lines of REA_03). The index of the pages and the obsolete block follow. The law is last, reached from the contents table. The tables of the pages are the companion REA_03A.
- **Corrections to the kept law.** Each is in place and dated "Corrected 2026-12-04": the presence frame and the palace frames (§2.1), the count of templated globals (§2.3), the authoring bill (§2.5), the implementation chain (§2.6), the sequencing ruling and `blocks[]` (§7), rules 1, 7, 10 and 11 (§10), the pattern grain (Appendix A). Added: one entry at the end of §7 for the rulings of the map, and rule 13 (JSON is the source). Nothing else is reworded. Em dashes stay in sentences that were not edited.
- **Narrow tables.** A page table has four columns, and a fifth (When) only where a field picks between variables. Field notes, selectors and the interface labels are not in the document: they are in the workbook and the source. The axis catalogue is three tables (catalogue, basis and proof, members), not one of ten columns. A variable's other code homes are one table of their own.
- **One row a binding.** A field with several variables has one row for each, so every row is the whole display form. Marks are the binding's own flags, never the field's union.
- **The home of a special family.** A binding counts under its axis, and under its year sign only where its axis is a plain class. This is the rule that gives the counts of `FLAGS.md`.
- **REA_01's section is generated.** A block between marks, so its counts follow the source.
- **The slim copy keeps every key on every row** (null, false or empty where there is nothing), as Phase 5's throwaway did, so the dev bar never tests for a key. `source` is one string, with the other homes in brackets.
- **Rules left out of `load.mjs`.** The ones that read the builders' decisions file, the census trace or the disk: two variables on one source, a and b keys from the station, the place an obsolete row names, NEW_AXIS from the folders and REA_01 (Phase 4's cards and the REA_01 section change both).
- **`_generated.json` lists counts by folder for the station writer**, not 1,025 paths, and no hash of a station file.

## The director's four calls on the first report, all applied

1. **REA_03 is split.** The pages block moved to the generated companion `REA_03A_Data_Variable_Map_Pages.md` (272 KB). REA_03 is 376 KB and keeps the law, flags, totals, axes, variables, obsolete, and an index of the 135 pages (area, id, name, kind, tiers, fields, bindings) where each id links to its table in the companion. The pages block alone is under 450 KB, so it is one companion. REA_03 is under 450 KB with the obsolete block in it, so the obsolete block stayed. The name follows the registry's form with the number of REA_03 and a letter: the registry row says it is a part of REA_03 and not a new accession. The companion is in `--check`, in `_generated.json` and in `Operations/README.md`. The size test: the tool exits 1 and writes nothing when a generated Markdown file is over 450 KB (450 × 1,024 bytes). Shown with `--check --md-limit 300`: exit 1, names REA_03 at 376 KB.
2. **Mentions of the retired tool and file, one line each.** `Reading/Documents/REA_05_Generation_Architecture.md` line 64: the row of the tools table now names `build-data-var-map.mjs` and says what it replaced. `Operations/Project_Management/PM_03_Day_Log.md` line 49: after `devVariables.js:86`, a clause that the file was retired on 2026-12-04 to `src/components/dev/obsolete/`. `Operations/README.md` line 37 names the old tool only as retired (written by this phase). No mention in `Design/Documents`. The archive copy of REA_03 is untouched.
3. **The 59 quoted notes stay.** The obsolete block opens with "Reasons are quoted from the station as written". `SOURCE_FAULTS.md` records the ruling.
4. **NEW_AXIS.** `load.mjs` holds no rule that tests the flag against the station's folders or REA_01, and its head says why. The head of the flags block (M1) says what NEW_AXIS means (new as of the map of 2026-12-04) and when an axis stops being new (its home is created and the flag is taken off in `axes.json` by hand). `_generated.json` carries the same note. `work/2/validate.py` is left alone and fails that one rule, as expected.

Gates run again after the split: see the last lines of `PROGRESS.md`.

## After the buddy check (work/3/QA.md and work/4/QA.md), every item in one line

The source changed on purpose before this pass (`JIAZI` members, `WORLD_YEAR` aliases, `file_names` on 100 retired rows). All outputs are generated again from it.

Should fix:
- **S1, applied.** `--check` reads every cell of the workbook back (`xlsx.mjs` `verify`, 0.4 s) when the hash agrees. Shown: `Axes!E4` set to 99 in a copy in memory, the hash still agrees and `verify` names `Axes!R4C5`.
- **S2, applied.** Three rules in `load.mjs`: the product less the cells cut, a lock under its tier (the same tier is let through when the field has a note), no extra flag on a binding unless the field's `flag_note` names it. The source passes. A scratch copy that breaks each fails with one line each. The head of `load.mjs` lists every rule left out.
- **S3, applied.** An axis with no proof and no reason fails the count test. Shown with `QA_FAKE` × 7 in a scratch copy: exit 1.
- **S4, applied.** V is "vocabulary constants owned by REA_02, never a generation target", with a sentence on how V sits among the `text.vocab` variables without being the same thing.
- **S5, applied.** R6 and R7 are in §7 Still open as items 5 and 6, in their old words, each with a dated line on where the map holds it. R7's old words keep their dash and the word the house rules ban, because they are quoted as they stood. The §11 row says R5 alone rests with its variable. The §5 row names `tpl_carry_row`, `tpl_pool_bridge` and `tpl_pool_note` and the retired set that holds them, and M6 and the Obsolete sheet print `file_names`. A new row says where the renamed and never-written names of the older tables went. No row was added to the source.
- **S6, applied.** "by area, then in the order of the source". "draws them together or picks between them". The sentences on partial variables are computed (`every` keyed by the calendar alone) and fall back to plain words when not. The members sentence states the rule of thirty.
- **S7, applied.** A class of more than thirty prints its rule and four samples in the slim copy and in M3 (`JIAZI`: the rule and 甲子, 乙丑, 丙寅, 癸亥). The full list is in the source and in the sheet Axis members. For Phase 5: `members` of `JIAZI` is four samples again and `rule` is set, and no axis of the slim copy holds more than thirty members. Twenty classes given by a rule have no sample in the source, so their `members` is empty: only the source can name samples.
- **S8, applied.** A partial variable keyed by the calendar alone prints "20 written (2 years). 10 due each year" in M1, M2 and the workbook. The units table has Units = Written + Missing on every row and a column Never written for the 480 cells of the metrics (the all row: 8,115, 7,787, 328, 480). A field its own tier also meets locked has its note printed under the table (`codex.hub`, `codex.entry`).

From work/4/QA.md:
- **B1, applied.** `_generated.json` counts no output marked `station: true` (547 station-view files counted, 500 left out).
- **S8, applied.** A normal run calls the Phase 4 writer's `pruneStrayCards` and says what it took away. `--check` fails on a card `strayCards` finds.

Notes:
1. Kept: every block carries the source hash, so any change of the source makes the outputs stale.
2. Applied: a writer that cannot make its files prints one plain line and exits 1, with no stack trace.
3. Applied: By axis has 133 rows.
4. Applied in part: "Complete today (nothing waits to be written or drawn)" replaces "whole". The other differences are the JSON's own words.
5. Applied: the signs of a year in progress and the sign written in the lived form are named apart.
6. Applied for `ELEMENT` (the engine's list, with the contract file's compared) and `FUNCTION_MEASURE_BAND` (bands and sides counted from the code). The +1 of `STAR` and of `LANDING` and the word keep of `DIRECTION` stay typed: each is the definition of the class by ruling.
7. No change: none of the 15 can be proven in a second.
8. For the director and Phase 5: the slim copy is a static file of `dist` (840 KB), outside the precache.
9. Applied: the sentence on the consolidation of 2026-07-28 and the id REA_14 is back in the head, REA_04 is back among the companions, "categorize" is back.
10. Applied: M6 opens with "Nothing in this list is authored further until the owner rules on it".
11. Applied: the examples of "How to read" are rows of REA_03A as written.
12. Applied: the contents table links to an anchor above each section.
13. No change: a matter of the source (25 units a sign, 21 and 13 to write).
14. Applied: the sentence on no singleton is left out where the page note already says it.
15. Applied in part: the due line joins every distinct value. The lived split still reads `lived.` in the id, since the source has no key for it.
16. Not a file of this phase (`Reading/Database/README.md` is Phase 4's).

From check 9: part 4 of M1 says a field in two families is counted under each. A singleton heading gives fields and rows ("18 fields, 24 rows"). The members of `JIAZI` no longer print a proof note alone. The members of `FUNCTION_MEASURE·BAND` are a matter of the source.

Sizes now: REA_03 388 KB, REA_03A 273 KB (limit 450 KB each), the workbook 498 KB, the slim copy 840 KB.
