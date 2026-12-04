# Phase 4 ledger (the database folders)

One line a step. Newest last.

- 01 Read the brief, the plan (03), the source shape (02 section 1), the rulings, the Phase 2 summary and flags, REA_05 sections 1 to 3, both station tools, the templates folder.
- 02 Readers of the generated views: grep of the repo found no app code and no tool in Elementum_App/tools that reads by_variable/ or by_axis/md/. Only one-off audit scripts under ComparativeAnalysis read by_variable/json, and they read the key `axes` only.
- 03 Tools that list station folders (voice-audit, build-domains-content, qa-domains-gate, qa-seat-gate, the twin tool) all filter on `.json`. A folder that holds only README.md is skipped by each.
- 04 Baseline: the twin tool run before any change gave no diff against HEAD (git status clean under Reading/Database). 05 Wrote tools/datamap/stationViews.mjs and added one call at the end of build-template-twins.mjs. First run: 110 cards and the index, 401 by-variable files.
- 06 Layout built: `_AXES.md` index, a card in each of the 13 station folders, 96 new-axis cards under `_NEW_AXES/{1_TO_WRITE,2_TO_HOME,3_PART_ONLY}/<AXIS>/`, the five compounds of ruling 55 and REMEDY as cards inside the coarser folder's README. By-variable: 310 record files (json + md), a map block in each of the 91 pivots (json key `map`, md block between marks), `_INDEX.md`.
- 07 Twin tool run twice: the second run changes nothing. `build-data-var-map.mjs --check --only station`: 1025 files agree.
- 08 `npm run check` (first try): every step passes until the last, `export-reading-templates.mjs --check`, which prints 100 OWED (ELEMENT_GOD structural_interaction and dm_element, 50 files each). Cause found: that tool parses the table of REA_03 section 4b (lines 104 to 110 of the tool), and Phase 3 is rewriting REA_03 at this moment. Proof it is not the cards: a read-only scratch copy of the tool pointed at the archive copy of REA_03 prints "every code-mapped field in sync across 253 files". For the director and Phase 3.
- 09 One past script lists a station folder with no `.json` filter: ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/domains/scan.mjs line 34 (POSITION). It would stop on README.md if run again. No tool of `npm run check` and no tool in Elementum_App/tools does this.
- 10 Wrote Reading/Database/README.md and Reading/Database/datamap/README.md (hand-written). The stale-looking list is in the first, section 'Looks stale'.
- 11 Tested on a scratch copy: a tier change and a new station folder move the card and take the old one away. Pivots missing on disk: outputs() still gives the other 843 files.
- 12 Final proofs: twin tool twice (same status, same hash of 1,543 files). `build-data-var-map.mjs --check` (all writers) 1030 files agree. eslint 0 errors. `npm run check` 21 of 22 steps pass. The last, `export-reading-templates.mjs --check`, fails on the REA_03 section 4b table (step 08). No station JSON changed. No pivot lost a key or a line.
- 13 Wrote work/4/SUMMARY.md. Done.
