# Work 9: ledger (B10 rename to 00_, B16 skeleton, Part C leftovers)

Worktree: scratchpad/wtG (main at 2c761e3). Notes and one-off scripts: this folder. Scratch output: scratchpad/t9/.

## Done
- (22:3x UTC) Read B16_STRUCTURE_SKELETON.md, BACKLOG.md, datamap README, work/7/SUMMARY.md.

## In hand
- Baseline builds before any change (production and VITE_DEVTOOLS=1) into scratchpad/t9/dist_before_prod and dist_before_dev.

## Next
- Read the tools (build-data-var-map.mjs, datamap/*.mjs, build-template-twins.mjs, qa tools).
- Part A rename. Part C source fixes. Part B members, folders, templates, index. Gates. SUMMARY.md.

## Decisions taken
- none yet

## Log
- 22:40 Baseline builds done before any change: scratchpad/t9/dist_before_prod, dist_before_dev (both exit 0).
- 22:50 Part A: git mv done for 00_AXES.md (json, md), 00_NEW_AXES (json, md), 00_INDEX.md, 22 x 00_ORE_FILES.md. Tools and documents NOT yet edited (next).
- 22:50 Added --dump <file> to tools/qa-data-var-map-engine.mjs and ran the full engine run: scratchpad/t9/engine_cells.json holds the cells reached (for the member lists of STRUCTURE_STATE, FAMILY_PERIOD_POLE, YEAR_REACTION_FAMILY_STRENGTH, PERIOD_LEAD).

## Decisions taken (design, B16)
- Template file name: <slug of the variable id>.template.json (the id with " · " as "." and other odd characters as "_"), the same slug as the by-variable record. Reason: ids hold " · " and spaces.
- Folder of an axis, one rule: station_folder, else held_in (new key, POSITION only: its data sits in the files of the folder POSITION), else 00_NEW_AXES/<tier>/<AXIS>. Forms, the alternate and NONE: no folder, a line in the index.
- The 12 derived facts keyed by no axis (NONE) get their pointer templates in by_axis/json/00_NO_AXIS/ (not an axis folder). Question for the director in QUESTIONS.md.
- Slot states: pointer (content lives elsewhere, file and key), empty (value ""), unreachable (no line is due). A writer fills value of an empty slot. The tool keeps it.
- Templates are compared exactly by --check after the writer values on disk are merged in. A filled slot never fails.
- Tools that walk a station folder skip *.template.json.
- 23:15 Member lists: new tool Elementum_App/tools/datamap/members.mjs (enumerators for 22 axes, STRUCTURE_STATE from the engine dump). Ran `node tools/datamap/members.mjs --write --engine scratchpad/t9/engine_cells.json`: 23 lists written into axes.json, each equal to its count. Loader passes. axes.json before: scratchpad/t9/axes_before.json. Diff is insertions only (1331 lines).
  NEXT: Part C source fixes, held_in on POSITION, tools/datamap/templates.mjs, stationViews integration (rename constants + templates + index), teach walkers to skip *.template.json, qa-data-var-map member proof, docs.
- 23:35 Part C + held_in: work/9/source_edits.mjs run on wtG (idempotent, a second run changes nothing). 7 obsolete rows added (retired_2026-12-04_beta1_rescore in GOD, POSITION, TEMPLATED, TG_PATTERN. retired_2026-12-04_beta1_final in GOD, POSITION, TEMPLATED), counted from the station, totals equal the commits (359, 429). Two stale citations corrected (STEM.pinyin_display, icon.inline:b0d306). ALTERNATE is now a, b, c (count 3), proof in qa-data-var-map.mjs updated. POSITION has held_in: "POSITION". Loader passes. Before copies: scratchpad/t9/{axes,obsolete,variables}_before.json.
  NEXT: rename constants in tools and documents (Part A), then templates.
