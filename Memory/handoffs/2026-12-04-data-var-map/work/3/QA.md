PASS

# Phase 3 buddy check: the generator, REA_03, REA_03A, the workbook, the slim copy, the count test

Date 2026-12-04, 12:20 to 12:45 UTC. The checker did not build any of it and changed nothing but this file and `work/3/qa/`. Every experiment that writes ran on a copy of the repo under the scratchpad (`qa3/repo`). No git command that writes was run.

Blockers: 0. Should fix: 8. Notes: 16. One thing to do before the commit, which is not a fault of the build (next section).

What the PASS covers. Every output of Phase 3 was read back with the checker's own parsers and compared with the four source files as Phase 3 built from them (source hash `e62bee083608`): every row agrees, no row is lost or doubled, every total recomputes. The hand-written law is kept. `--check` failed in every staleness case the task lists and passed on a station text edit alone. The 23 earlier steps of `npm run check` are untouched and in order.

## Do this before the commit (the source moved under the outputs at 12:33)

At 12:33 UTC another session changed `Reading/Database/datamap/axes.json` (+91 lines: `JIAZI` now carries its sixty members beside its rule, and `WORLD_YEAR` carries `aliases` from each year to its sign. This is the correction Phase 4's check asked for, its S4). The station outputs were written again. The six outputs of Phase 3 were not. So at 12:43 the real tree stands like this:

```
node tools/build-data-var-map.mjs --check
✗ data variable map · 133 axes, 358 variables, 135 pages, 1042 fields, 265 obsolete rows · hash dc15edbd2af9
  6 generated files out of step with the source:
    REA_03, REA_01, REA_03A, the workbook (hash), dataVarMap.generated.json, _generated.json
```

`npm run check` exits 1 at step 24 for that reason alone (steps 1 to 23 pass, `export-reading-templates --check`: 253 files in sync). The gate is doing its job. The correction: run `npm run datamap` in `Elementum_App/` once the source is final, then `npm run check`.

Proof that the tool is right for the new source: the new `axes.json` was copied into the temp copy, the tool run there (wrote 20, then `--check` exit 0, `npm run check` exit 0, `npm run build` exit 0), and every parser of this check run again on the temp copy: 0 differences (`qa/run_temp_regenerated.txt`). The run on the real tree as it stands is `qa/run_real_tree.txt`: its only differences are the `JIAZI` members, the `WORLD_YEAR` aliases and the two hashes.

## Blockers

None.

## Should fix

**S1. A cell edited by hand in the workbook passes `--check`.** The tool reads only the hash in the hidden sheet. Evidence (temp copy, `qa/staleness.out.txt` case 7b): `Axes!E4`, the count of `STEM`, set to 99 with the hidden sheet left alone, then `--check` prints "553 generated files agree with the source", exit 0. The plan asked for a hash compare and the builder did what the plan says, so this is not a fault against the brief. It is the one hole in the gate, and the workbook is the file a person is most likely to open, sort and save. Correction, tried in `qa/xlsx_cells_proto.mjs` (87,522 cells in 0.6 s, 0 differences on the real workbook, 1 on the edited one): in `xlsx.mjs` give the output a `verify(bytes)` that loads the workbook and compares `ws.getRow(i + 2).getCell(j + 1).value ?? ''` with `sheets(map)[k].rows[i][j] ?? ''` for every sheet, plus the row count. In `build-data-var-map.mjs`, under `CHECK`, when the hash agrees and `o.verify` exists, call it and push "a cell differs from the source: <sheet>!R<r>C<c>" on a difference.

**S2. `load.mjs` holds three rules less than `work/2/validate.py` that need only the four files.** Tried on the source in `qa/check_rules_left_out.py`:
- The arithmetic of a compound. `validate.py` proves product less the cells cut equals the count. `load.mjs` asks only that `unreachable` is not empty. 17 of the 19 compounds under their product name "N cut" and all 17 hold. Correction: `if (a.count < prod && cut && prod - Number(cut[1]) !== a.count) fail('compound count is not the product less the cells cut', ...)`.
- A lock under its tier. `validate.py` fails a `locked_for` tier at or above `from`. `load.mjs` has no such rule. Two fields break it on purpose (`codex.hub` and `codex.entry` · Entry explanation, ruling 54). Correction: fail when `RANK[t] >= RANK[f.from]` unless `t === f.from` and the field has a note.
- Binding flags. `validate.py` asks for exactly the flags of the variable less `AXIS_CHANGED`. `load.mjs` lets a binding carry more. Two bindings do today (`compat.door` · `tpl_type · circle` carries `NOT_IN_STATION`). Correction: fail on an extra flag unless the field's `flag_note` names it.

The other rules it leaves out need the decisions file, `remap.json`, the census, the signals file or the disk: the to_write gap rule (2 variables would trip it without the skip list), the remap aliases, a and b keys, two variables on one source (3 pairs), `lives_in` on disk, the signal test against `signals_fix.json`, `all_shown` of the decisions, the page order of the census, the trace, and the NEW_AXIS rule. The builder's summary names four of these and not the rest.

**S3. A new axis with no proof passes the count test in silence.** Evidence (temp copy): an axis `QA_FAKE` × 7 added to `axes.json` gives "118 of 134 axis counts equal the code ... 16 cannot be proven", exit 0. So the list of 15 can grow and nobody is asked. Correction in `qa-data-var-map.mjs`: when an axis has no entry in `PROOFS`, no entry in `NO_PROOF`, and is not a plain product of proven parts, push it to `wrong` with "no proof and no reason named: add one to PROOFS or NO_PROOF".

**S4. One sentence of the definitions changed meaning.** Old: "**V** = vocabulary constants (REA_02 — never a generation target)". New: "**V** = vocabulary constants owned by REA_02 (`text.vocab`)". The words "never a generation target" are gone, and V is set equal to the type `text.vocab`. In the map `text.vocab` holds 84 variables and 1,518 units: 45 from the station, 36 code tables (39 flagged `NOT_IN_STATION`), and three that are partial and due each year (`tpl_year · worldname`, `· lived.worldname`, `· title.animal`). `STEM.archetype_name` is `text.vocab` and stood among the authored identity variables in the old §3. A planner who reads "V, owned by REA_02" will leave them out. Correction: "**V** = vocabulary constants owned by REA_02, never a generation target. In the map they sit among the `text.vocab` variables, which also hold authored names and labels: read the status and the units of each, not the type."

**S5. "Where the older sections went" says two things that are not so.**
- §11: "R5 to R7 concern variables that the new design does not draw". R6 is the budget of the glossary body, which `reading.wordsheet` draws (field "Body: the condition word", `CONDITION.defline` with `CONDITION.appr_tail`, joined by `condGlossaryBody`, `journeyData.js`:267). R7 is `elementIntro`, a live variable of the map (`code.archetypeSource.STEM_CARD_DATA.elementIntro`, Mentor context). Only R5 (`GOD.face_teaser`, `old_design_only`) fits the sentence. Correction: carry R6 and R7 into §7 "Still open" with their old words, and say R5 alone rests with its variable.
- §5: "The retired patterns are in M6". Three are in neither M4 nor M6: `tpl_carry_row`, `tpl_pool_bridge`, `tpl_pool_note`. Each is a file of the station folder `TEMPLATED`, retired 2026-10-17 and held under `__ore.retired_2026-10-17_diagnosis`, and none has a row in `obsolete.json` (the other 31 files of the folder each have a variable, a key or an obsolete row). The old §5 listed all three. This is a gap of the source, found here. Correction: three `retired_ore` rows in `obsolete.json`, then run the tool.

The trace of every old variable name is `qa/check_old_vars.py`: 81 names in the first column of the old tables of §3, §4, §5, §6 and §8. 27 are variables of the map by name, 33 are obsolete rows by name, 4 are named inside an obsolete row. 17 cannot be found by name: `stem_painting` (now `image.stem_medallion` and `image.stem_seal`), `self_card` (now `ore.STEM_BAND.retired_2026-10-17_band_card.in_candidates`), `liunianSignatures` (inside the `TG_CARD_DATA` row), `stemVariants.js` (a file name), seven names the old §4 held as PLANNED and that were never station keys (`k2_face`, `k2_persona_punchline`, `k2_chips`, `k2_ruling_domain`, `k2_R`, `k2_X`, `k2_gate_teaser`), `palace_frames` and `mean_line` (both retired before the station kept ore), `echo_of` (authoring metadata), and the three templates above. One line in the table that says where renamed and never-written names went would close this.

**S6. Generated prose that states what the tool does not compute.** Each is a string in `docs.mjs`.
- Lines 526 and 549: "in the order a reader meets it". Within an area the pages are in id order: `codex.entry` before `codex.hub`, `almanac.day.cond.behind` before `almanac.day.cond.open`, `guidance.blueprint.*` before `guidance.hub`, `compat.add.current` before `compat.door`. Correction: "by area, then in the order of the source".
- Line 551: "A field with more than one row picks between its variables, and the last column says when." 354 fields have more than one row, and 259 of them have a row with no When: a composite field draws all its rows at once (the ink dot is a picture and an icon, the type line is a pattern and four slots). Correction: "A field with more than one row draws them together or picks between them. Where it picks, the last column says when."
- Lines 147, 161 and 333: "The 7 partial variables are keyed by the calendar alone", "all keyed by the calendar alone", "One is due a year". True today (checked). Typed, not computed. A partial variable on a chart class would be printed under a false sentence and `--check` would pass. Correction: compute `partial.every((v) => !v.per && YEAR_AXES.includes(v.axis))` and print the sentence only then.
- Line 413: "A class of more than thirty members is given by its rule and a sample." Twenty of the 29 axes given by a rule have no sample in the source, and after today's source change `JIAZI` prints all sixty.

**S7. The slim copy and the rule of thirty.** Section 7 of the plan: "members (the list, or for more than 30 the rule in words under rule and four samples)". `devModule.mjs` takes the list whenever the source has one. That was right while no axis had both. With today's source `JIAZI` has sixty members and a rule, and the regenerated slim copy carries the sixty and drops the rule. Correction in `slim()`: `if (a.members && a.members.length <= 30) row.members = a.members; else { row.rule = a.members_rule || ''; row.members = a.members_sample || (a.members ? [...a.members.slice(0, 3), a.members[a.members.length - 1]] : []) }`. Tell Phase 5 either way. The same choice stands for `membersLine` in `docs.mjs`.

**S8. Three places where the owner reads a number the wrong way** (see check 9 for the quotes).
- M1 part 1, the table of what waits: the Units column says "75 of 75 to write" on a planned row and "10 of 90 written" on a partial row. The second reads as 80 missing. The truth is ten a year. Correction for a partial variable keyed by the calendar alone: print "20 written (2 years). 10 due each year" (forms × alternates).
- M2, the units table, row **all**: Units 8,595, Written 7,787, Missing 328. The difference is 808, not 328, because the 480 units of `metric` are never written. Correction: leave `metric` and `derived` out of the Units sum of the all row, or add the column "Never written".
- REA_03A, `codex.hub` and `codex.entry`: "Free, locked for Free". The reason is in the field's note, and the document prints no field notes. Correction: print the note of a field whose `from` is in its `locked_for`.

## Notes

1. Every block carries the source hash, so any change of a source file, even a blank line at its end, makes all six outputs stale (case 9f). Strict, and right for a source of truth. It also means a rename of one field marks REA_01 as stale.
2. When REA_03 is missing or a row of §4b is gone the tool ends with a stack trace, exit 1 (cases 3e and 8). The message is plain. A caught error would read better.
3. The sheet "By axis" has 122 rows, not 133: the 11 obsolete axes with no variable are left out. The plan says one row an axis.
4. The flags block against `work/2/FLAGS.md` (`qa/check_flags_vs_phase2.py`): the same 11, 76 and 14 axes, the same 60 rows of part 4, the same 88 rows not in the station, the same 26 to_write rows, the same 56 families with the same fields on the same pages. 27 differences, all words: "is whole" for "are whole", "One is due a year" for "One sign is due a year", the source kind `engine` where FLAGS.md wrote `code` (the JSON says `engine`), the group heading "A plain or compound class with a special part" for "Other", and "Left out: Love" where FLAGS.md has "one part of life" (the JSON says Love).
5. M1, `JIAZI`: "Signs written today: 丙午, 丁未, 乙巳". FLAGS.md said which is the lived one. The block does not.
6. Proofs with a typed part in `qa-data-var-map.mjs`: `FUNCTION_MEASURE_BAND` (trait bars × 6 and style bars × 3 are typed, where 3 and 2 are proven as `LEVEL_BAND` and `DIRECTION`), `STAR` (+1 for the Void, tied to `voidOf` being exported), `LANDING` (+1 for none), `DIRECTION` (the word keep). `ELEMENT` is read from the contract file, which ruling 13 calls legacy, and the engine's own `ELEMENTS` is imported two lines below. None gives a wrong pass today.
7. The 15 axes with no proof: none can be proven in a second. The five reach counts cannot come from the content keys, because the tables hold more cells than the engine reaches: `ALMANAC_UNITS` has 19 function and state pairs against 17, `YEAR_UNITS` has 44 reaction triples against 42 and 15 season pairs against 13, `DEPTH_UNITS` has 116 structure states against 87. `DOMAIN_MEASURE` (and its band compound) and `TIME_SPAN` sit in function bodies. An exported constant in app code would let the test read them, which is not for tonight. `PART`, `TEMPLATED`, `CHART`, `PAIR`, `NONE` are by definition. `ROLE_STATE` and `PRESENCE` are obsolete with no constant.
8. The build: the slim copy is not in the entry chunk and in no JavaScript chunk. It is its own file, `dist/assets/dataVarMap.generated-<hash>.json`, 840.72 kB (gzip 123 kB), fetched by URL from the `DevBar` chunk (`schemaPage.js`:26, `?url`). It is not in the service worker's precache. It is a public static file of the production `dist`: for the director to weigh with Phase 5.
9. The head of REA_03: the sentence on the consolidation of 2026-07-28 and the transition id REA_14 is gone from the document (the registry keeps REA_14 at `Operations/README.md`:58, and the version row of the metadata keeps the consolidation). The metadata's list of companions lost REA_04. "help categorize variables" became "help sort variables", a rewording the map does not force.
10. The old §8 rule "nothing here is authored further until ruled" has no twin in M6. M6 says each row with no door is a question for the owner.
11. The hand-written "How to read": three of the five examples are not rows of REA_03A as written. The variable, axis and count are right and the field names are not: "Section title" (the rows say "Star heading" and "Contents: section titles under each part"), "How the year feels" ("How the year feels: paragraph"), "Reader progress" ("Reader progress (page k of n, minutes)").
12. The contents table of REA_03 has no links, in a file of 2,406 lines. M1 starts at line 71.
13. `tpl_year · animal` and `· lived.animal` have 25 units a sign and 21 and 13 to write. "Need of one year" (210) counts 25 for each. A matter of the source.
14. A page with no singleton whose source note already says so prints the sentence twice (`almanac.day`).
15. `per[0].per_due_next` is printed for all twelve yearly variables, and the split between a sign in progress and its lived form is the substring `lived.` in the id. Both hold today.
16. `Reading/Database/README.md`:59 (Phase 4's file) still says REA_05 names the old workbook tool. REA_05 line 64 is corrected.

## The nine checks

**1. Source against document, the checker's own parser** (`qa/common.py`, `check_pages.py`, `check_axes_vars.py`, `check_totals_flags.py`). Rows on both sides, differences:

| What | Source | Document | Differences |
|---|---|---|---|
| Axes: catalogue row (kind, status, name, count, parts, folder, variables, bindings, flags with tier) | 133 | 133 | 0 |
| Axes: basis and proof rows, members rows (list or rule and sample, names, other keys, alias sets) | 133, 133 | 133, 133 | 0 |
| Ids that are not axes | 7 | 7 | 0 |
| Variables: type, name, axis × count with to_write and per, forms, alternates, units, written, status, source, flags, outcomes of a metric | 358 | 358 (349 in the type tables, 9 dormant), each once | 0 |
| Keys, fixed families, other homes, met outside a page | 14, 11, 20, 10 | the same | 0 |
| Pages of REA_03A: id, anchor, name, kind, tiers, field count, component, from_code, overlay, note, fixed counts | 135 | 135, in source order | 0 |
| Bindings: the display line, the binding's own type and flags, from, locked, singleton, all shown, when | 1,600 over 1,042 fields | 1,600 rows | 0 |
| Page index of REA_03 M5, each link to an anchor that exists | 135 | 135 | 0 |
| Obsolete rows: id, what, type, axis × count, units, lives in, why, retired, replaced by, for the owner, flags | 265 | 265, each once, in 8 status groups | 0 |
| Totals block: every number of every table and sentence, recomputed | | | 0 |
| Flags block: head, part 1 table (18 rows), 11 to write sections with every missing line, 76 to home rows, 14 parts, 60 rows of part 4, part 5 (10 changed axes, 78 no door, 88 not in station, 2 unproven, 26 to_write), part 7 (56 families, 217 fields) | | | 0 |

All 101 new axes are in the block, each in its own tier, to write first. The parsers were proven on planted faults (a count, a lost row, a status, a total, a workbook cell, a singleton): each was caught.

**2. The workbook** (`qa/check_xlsx.py`, openpyxl). Sheets in order: Flags 2,066 rows, Pages 1,600, Variables 358, Axes 133, Axis members 927, By axis 122, Obsolete 265, Keys 25, Totals 162, and the hidden `_meta`. Cell by cell against the JSON: Pages 38,400 cells, Variables 10,382, Axes 2,261, Obsolete 3,710, Axis members 6,489, Keys 175, By axis 2,318, Totals 162 recomputed, Flags every row by flag and tier: 0 differences. Every sheet: frozen at A2, a filter over the whole range, a width on every column, Arial 10 on every cell sampled (60 rows and the last of each sheet). The first column of Pages is the display form. No formula, no error value, no cell cut at 32,000 characters. The hidden hash equals `binary` in `_generated.json`, and the source hash in `_meta` equals the hash of the four files Phase 3 built from.

**3. The slim copy** (`qa/check_slim.py`). One line, compact. Top keys `hash, totals, axes, variables, pages` and no other. Every axis (11 keys, `rule` only where there is no list), variable (14 keys), page (11 keys), field (8 keys), binding (7 keys) and `fixed` (4 keys) has exactly the keys of section 7, in every row. 133 axes, 358 variables, 135 pages, 1,042 fields, 1,600 bindings, each equal to the source. Size 840,363 bytes (821 KiB), 117 KB gzipped. Twenty axes given by a rule have no sample in the source, so `members` is empty there, where section 7 says four samples.

**4. The hand-written law.**
- The archive copy is byte for byte the REA_03 of HEAD (sha1 `053d11ba…` on both). The archived workbook is byte for byte the workbook of HEAD (`3f7102d3…`).
- §4b: heading, the paragraph "Why 50 is exact" and the table are the old text with no difference (52 table lines, 0 cells differ). `node tools/export-reading-templates.mjs --check`: 253 files in sync, exit 0. A row removed from §4b in the temp copy makes the tool refuse to build.
- §2: the old text whole. Added: one notice at the top and five paragraphs marked "Corrected 2026-12-04" (presence frame, palace frames, authoring bill, implementation chain, and one table row of 2.3: "~41" became "34 files in the folder `TEMPLATED`", with the dash of that row made a colon). Each claim was checked: `VOLUME` × 5 and its members, `PRESENCE` × 4 obsolete and held empty, `GOD·POSITION` × 70, 34 files in the folder, no `PALACE_FRAMES` left in `src`.
- §7: no line of the old log is changed or dropped. Added: a correction under the sequencing ruling, a correction under open point 4 (`ore.STEM.blocks.in_candidates` is a row of M6, 689 units), and one new entry of five rulings. The owner's words on JSON are quoted as the plan of the design pass has them (DESIGN_PASS_PLAN.md:1390). Open point 3 still stands as open.
- §10: rules 2 to 6, 8, 9 and 12 untouched. Rule 1: the last sentence now sends a new variable to the source of the map. Rule 7: old words kept, a correction added. Rule 10: "slot" became "field", "declared here first" became "declared in the source of the map first". Rule 11: the three consumers named (journey UI, Self-Report composer, Consultant payload) became "every page of the app, the push lines and the Mentor's context", with the Self-Report named as parked. Rule 13 is new. No rule is lost. Each change is one the map forces.
- The two definitions: "Reading Data Variable" became "Data Variable" and now names four kinds of data. "or none (backlog)" became "or none (a planned variable whose slot is not built, a dormant fallback)", which follows ruling 11. The field class line: see S4.
- Appendix A: the old text whole, one correction added (the pattern grain, `庚_concentrated` on `STEM·BAND` × 30: the key exists in `STEM_VARIANTS`).
- Metadata: rewritten for version 2.0 (note 9).
- "Where the older sections went": §1 to M3, §3 and §4 to M4 and M6, §4b kept, §6 to M4, §8 to M6, §9 to REA_03A are true. §5 and §11: see S5.

**5. The tool.** Read whole: the main tool, `load.mjs`, `docs.mjs`, `xlsx.mjs`, `devModule.mjs`. In the real tree, on the source of 12:24: two runs, each "wrote 0, unchanged 1031", then `--check` "553 generated files agree with the source", 478 station files not compared, exit 0. `git status` listed the same files before and after, and the sha1 of every file under `Reading/Database`, `Reading/Documents`, `Elementum_App/tools` and `src/components/dev` was unchanged. In the temp copy (`qa/staleness.py`, output in `qa/staleness.out.txt`):

| Case | Exit | What it printed |
|---|---|---|
| A count changed on the axis alone | 1 | The loader: 6 checks failed in 2 kinds (members differ from count, count differs from axis count) |
| A count changed on the axis, its variables and its bindings | 1 | 13 files out of step: REA_03, REA_01, REA_03A, the workbook hash, the slim copy, 2 axis indexes, 2 axis cards, the variable index, 2 files of `icon.sign`, `_generated.json` |
| A field renamed in `pages.json` | 1 | 8 files out of step |
| REA_03: a count edited in the axes block. A number in the totals block. A row deleted from the obsolete block | 1, 1, 1 | REA_03 differs from what the source gives |
| REA_03: a word edited outside the marks | 0 | Agrees. Right: that part is hand-written |
| REA_01: a count edited in its block | 1 | REA_01 differs |
| REA_03A: one row edited | 1 | REA_03A differs |
| The slim copy: one count edited | 1 | The slim copy differs |
| An axis card edited. The card of a new axis deleted | 1, 1 | The card differs. The card is missing |
| The workbook: the hidden hash set to zeros. The workbook replaced by the archived one | 1, 1 | The hash it carries is not the hash of the source |
| The workbook: one cell edited, hash left alone | 0 | Agrees. See S1 |
| Deleted: REA_03A, the slim copy, the workbook, `_generated.json` | 1 each | Missing |
| Deleted: REA_03 | 1 | Error: REA_03 is missing |
| `_generated.json` edited | 1 | Differs |
| A field whose var does not exist | 1 | The loader: a field whose var is not in variables.json, a variable lists a page that does not draw it |
| A source file that is not JSON. A source file missing | 1, 1 | The loader says which |
| The units of an obsolete row. The name of a variable. A blank line at the end of `axes.json` | 1 each | 6 to 9 files out of step |
| A writer module removed | 1 | `_generated.json` differs |
| A station text edit alone (`STEM/geng.json` manifesto, one unit of `tpl_year.json`) | 0, 0 | Agrees, 478 files that repeat station text not compared |

**6. `qa-data-var-map.mjs`.** Read whole. Every proof takes its number at run time from an import of the engine or the content, from a literal cut out of a source file, from a function run over its inputs, or from the files on disk. No count of an axis is typed into the test (the typed parts are in note 6). In the temp copy (`qa/engine_drop.py`, output in `qa/engine_drop.out.txt`), one member dropped from a list of each kind: `K2_FUNCTIONS` without Body gives "FAMILY × 5: the code gives 4", `ROLE_ORDER` without ally gives "ROLE × 5: the code gives 4", `STAR_DAY` without hongluan gives 7, `TIERS` without advisor gives 2, one scroll strip removed gives "STEM·ELEMENT × 50: the code gives 49". Exit 1 each time, exit 0 after each was put back. The 15 it cannot prove: note 7. A new axis with no proof: S3.

**7. The gates.**
- `npx eslint .`: 0 errors, 86 warnings, none in a file of Phase 3 (eslint on the seven files alone: clean).
- `package.json` against HEAD: the 23 steps of `check` are an unchanged prefix in the same order. Two steps are added at the end: `node tools/build-data-var-map.mjs --check` and `node tools/qa-data-var-map.mjs`. One new script, `datamap`. No dependency changed. The retired tool is the old file with one first line added.
- `npm run check`: exit 0 in the temp copy with the outputs in step. In the real tree at 12:35 exit 1 at step 24, for the source change of 12:33 alone.
- `npm run build` (temp copy, same Phase 5 files as the real tree): exit 0. The slim copy: note 8.

**8. Documents and registry.** REA_03 is 384,669 bytes (375.7 KiB) and REA_03A 278,601 bytes (272.1 KiB), both under 450 KiB. 275 links in the two files resolve, and each of the 135 index rows lands on the anchor of its own page. `Operations/README.md`: four lines changed (the REA_03 row with the tool, the test and the folder, a row for REA_03A, a row for the archive copy, the line on `Reading/Database/`), and they are true. REA_01: the text above the addendum is the text of HEAD byte for byte. The addendum is dated, 43 lines, 102 hand-written words and one generated block whose lists equal `axes.json` (11, 76, 14, 7 changed, 11 retired: `qa/check_rea01.py`, 0 differences). REA_05: one row of the tools table. PM_03: one clause after `devVariables.js:86`. Nothing else in either. `FOUND_ON_THE_WAY.md` is byte for byte `work/2/FOUND_ON_THE_WAY.md`. `JUDGEMENT_CALLS.md` holds the 49 entries of FLAGS.md part 6 word for word under a new head. House rules (`qa/check_house.py`): 0 hits in the comments and strings of the six tools, in the 93 new or edited hand-written lines of REA_03 (two lines keep an old dash or semicolon in the sentence that was not edited), in the addendum, in the README rows, in the heads. The only dashes, semicolons and the one banned word in the generated blocks are the quoted reasons of obsolete rows, which the director ruled as data.

**9. Read as the owner.** What must be created and what must be written is plain once M1 is reached: the head sentence gives 101 new axes in three tiers and 217 special fields, and the table of 18 variables that wait is at lines 97 to 116 with the sum 328 at line 118. M1 itself starts at line 71, after the contents, the reading guide and the definitions (note 12). Quotes that are unclear, wrong or misleading:
- "| `tpl_year · world` | ... | `WORLD_YEAR × 9` | 20 of 90 written |" and "| `image.year_sign` | ... | `JIAZI × 60` | 1 of 60 written |": reads as 70 parts and 59 paintings missing. Ten parts and one painting are due a year (S8).
- "| **all** | 358 | 331 | 7 | 11 | 9 | 8,595 | 7,787 | 328 |": Units less Written is not Missing (S8).
- "This index lists every page in the order a reader meets it." Not so within an area (S6).
- "A field with more than one row picks between its variables, and the last column says when." Not so for a composite field (S6).
- "| Entry explanation - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free, locked for Free |": no reason on the page (S8).
- "**V** = vocabulary constants owned by REA_02 (`text.vocab`)" (S4).
- "Written today: 0 of its 1 variable are whole." Grammar. And "whole" is said of a metric and of an icon ("4 of its 5 variables are whole: `metric.day_measure.level`, `icon.dm-measure` ..."), where nothing is written.
- "- Members: no list constant in code. The count is lcm(10, 12) = 60. VARY_CARDINALITY.annualPillar = 60. ..." under `JIAZI`: a proof note printed as the members. The source change of 12:33 replaces it with the sixty signs.
- "- Members: FUNCTION_MEASURE × LEVEL_BAND × DIRECTION, less the cells cut" under the largest class to write (75): the owner cannot see the 75 cells. A matter of the source.
- Part 4: "217 fields draw a variable whose home is not a plain archetype family" above a table whose Fields column sums to 255. A field can sit in two families, and the text does not say so.
- **Singletons: the reader's own persistent data (1).** above a table of five rows on `codex.hub`: the heading counts fields and the table lists bindings.

## What was sampled, and what was read whole

Read whole: the five tool files, the count test, both source diffs of `package.json`, the diff of every hand-written section, the flags and totals blocks, the addendum of REA_01. Compared in full by script: every axis, variable, page, field, binding and obsolete row in REA_03, REA_03A, the workbook and the slim copy. Read as the owner: M1 parts 1 and 2, M2, and in REA_03A the pages `reading.catalogue`, `codex.hub`, `almanac.day`. Not judged: `stationViews.mjs`, the twin tool, the files under `templates/`, everything under `src/components/dev/` but the slim copy, `qa-schema-sweep.mjs`. The content of the four source files was not checked again, except where a check of the outputs led into it (S5, notes 13).

## Scripts (`work/3/qa/`)

| File | What it does |
|---|---|
| `common.py` | The readers: JSON, table parser, the display rule written again from the plan. `QA_ROOT` points it at a copy of the repo |
| `check_pages.py` | REA_03A and the page index against `pages.json`, and every link |
| `check_axes_vars.py` | The axes, variables and obsolete blocks, row by row |
| `check_totals_flags.py` | The totals and flags blocks, every number recomputed |
| `check_flags_vs_phase2.py` | The flags block against `work/2/FLAGS.md` |
| `check_xlsx.py` | The workbook, every sheet |
| `check_slim.py` | The slim copy against section 7 and the source |
| `check_rea01.py` | The addendum of REA_01 |
| `check_old_vars.py` | Every variable name of the old tables, traced into the map |
| `check_rules_left_out.py` | The rules of `validate.py` that `load.mjs` does not hold, tried on the source |
| `check_house.py` | The prose rules in what Phase 3 wrote |
| `staleness.py`, `staleness.out.txt` | The staleness cases, temp copy only (it refuses any other path) |
| `engine_drop.py`, `engine_drop.out.txt` | The count test with a member dropped from an engine list, temp copy only |
| `xlsx_cells_proto.mjs` | The cell compare proposed in S1. Reads only |
| `run_all.sh`, `run_real_tree.txt`, `run_temp_regenerated.txt` | Every reader in one run, on the real tree as it stands and on the temp copy regenerated for the new source |
