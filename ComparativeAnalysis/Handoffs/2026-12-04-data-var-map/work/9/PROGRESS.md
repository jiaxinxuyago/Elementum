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
- 00:25 Templates built and wired in. New: tools/datamap/templates.mjs (the builder), recount.mjs exports claimsOf and linesOfVariable, stationViews.mjs writes 359 templates + index sections 7 to 10 + template tables on cards + 00_NO_AXIS/README.md, build-data-var-map.mjs has `relaxed` and `explain`, twin tool skips *.template.json. First full sequence passed: map tool exit 0, twin tool exit 0, map tool wrote 0, --check 914 agree.
  Numbers now: 359 templates, 10,982 slots: 8,737 pointed at, 756 worked out, 725 to write, 764 unreachable. 4 templates list by station key. 11 code variables differ from the map's written (explained in index section 9).
  NEXT: teach the other walkers (voice-audit, qa-domains-gate, qa-seat-gate, build-domains-content, export-reading-templates check), qa-data-var-map member proof, writer-value test, docs (README x2), builds, npm run check, SUMMARY.
- 00:55 Walkers taught to skip *.template.json: build-template-twins (step 1), recount.mjs, stationViews.mjs, voice-audit.mjs (2 places), qa-domains-gate.mjs (2), qa-seat-gate.mjs, build-domains-content.mjs (2), qa-schema-static.mjs. All ran green with the templates on disk. Voice audit output identical to the baseline (scratchpad/t9/voice_before.log vs voice_after.log).
- 00:58 qa-data-var-map.mjs now proves the member lists (22 by enumeration, STRUCTURE_STATE by parts). Scratch test: a changed member fails with exit 1.
- 01:05 Writer value proof: work/9/proof_writer_value.sh, log work/9/proof_writer_value.log. All eleven steps as expected. The worktree was not touched by it.
  NEXT: documents (Reading/Database/README.md, datamap/README.md), after-builds and byte compare, the full gate sequence, QUESTIONS.md, SUMMARY.md.
- 01:35 Documents updated: Reading/Database/README.md (templates section, 00_ names, skip rule), Reading/Database/datamap/README.md (templates, members tool, settled items).
- 01:40 After-builds done (scratchpad/t9/dist_after_prod, dist_after_dev). FINDING: the built JS is not byte for byte the same. The DevBar chunk names the dev map's JSON asset by its content hash, in production too (the asset itself is pruned), so a changed map renames the DevBar chunk and every chunk above it. scratchpad/t9/cmp_builds_norm.mjs proves: production 335 files, 310 identical, 25 differ only by hashed names of other built files, 0 differ in content. Devtools build: the map copy differs, sw.js differs by the names and one minifier letter, 25 by names only. Control build with the old dev copy still to run at the end.
  NEXT: eslint, full gate sequence, npm run check, _recount.json refresh, control build, QUESTIONS.md, SUMMARY.md.
- 02:10 Gates 1 to 4 pass: the ordered sequence (wrote 0, --check 914 agree), the twin tool twice (second run changes nothing: same hashes of every file under templates/), export --check, npm run check exit 0 (it wrote nothing). Logs: work/9/gates.log, work/9/npm_check.log. A template that is not valid JSON now stops the tool with a clear message and is never written over (tested). _recount.json refreshed with --write (no warning). QUESTIONS.md written.
  NEXT: slow engine test again (proves the four engine lists), README old-name sentence, control build with the old dev copy, SUMMARY.md, final message.
- 02:50 Slow engine test rerun with the lists in the source: 8 of 8, exit 0 (it now compares each of the four engine lists member for member). Old-name grep: only the handoff's own plan, backlog and phase log are left (history). Control build: with the dev copy of HEAD put back, all 335 production files are byte for byte the baseline. Dev copy restored, --check agrees.
- 02:55 Found two more living tools that list station folders, outside Elementum_App/tools: ComparativeAnalysis/Prompts/lib.mjs (7 listings) and ComparativeAnalysis/Prompts/audit/pages.mjs (1). Both taught to skip *.template.json. zoneCorpus gives 2338 words before and after. Found on the way: node chart.mjs golden fails at HEAD too (poolDoors is not a function), not caused by this work. Dated one-off scripts under Handoffs/, Evaluations/ and Prompts/out/handoff/ also list station folders and were NOT edited (history). They stop with an error on a template.
  NEXT: final sequence once more, SUMMARY.md, final message.
- 03:05 SUMMARY.md written. Final state of wtG: the ordered sequence passes (wrote 0, --check 914 agree), npm run check exit 0, the dev copy is the new one. Nothing committed. The renames are staged by git mv, everything else is unstaged.

## State at hand-over
- DONE: Part A, Part B points 1 to 7, Part C, all six gates, the proofs, SUMMARY.md, QUESTIONS.md.
- NOT DONE: see "What is not done, or is weak" at the head of SUMMARY.md.
- To pick up: nothing is in hand. To repeat the gates, from wtG/Elementum_App: node tools/build-data-var-map.mjs, node tools/build-template-twins.mjs, node tools/build-data-var-map.mjs (wrote 0), node tools/build-data-var-map.mjs --check, npm run check.

## Round 2 (the director's rulings on the questions, about 03:15 UTC)
- Q1, Q3, Q4: A stands. Q5, Q6: the owner's, nothing to do.
- Q2: CHANGE. A template whose station pointers are behind the station is a warning (exit 0), in the voice and place of the recount. --check still fails on a missing template, a missing slot, a slot the map does not hold, broken JSON, a hand-changed pointer to code, engine, icon, picture, and the header.
- Small: what_this_is true for a template with nothing to write. A README section on scripts that list a station folder. Do not edit the dated scripts.
- PLAN: templates.mjs gets a "frozen" build (the structure the map gives for the station keys the file on disk points at). --check compares the file with that, exactly. A file that passes and is not what the station gives today is "behind": a warning. The index and the cards are counted from the same frozen build in --check. The recount prints the warning too.
  IN HAND: templates.mjs frozen build.
- 03:50 Round 2 built. templates.mjs: a frozen build (the structure the map asks of a file for the station keys the file points at), `behind` on each entry, `templatesBehind`, `slots_listed` in the header, `what_this_is` says in its first sentence whether anything waits for a writer. stationViews.outputs(map, { check }) counts cards and index from the frozen build in --check. build-data-var-map.mjs passes { check } and prints the warning. recount.mjs report() prints the warning with the recount. qa-data-var-map.mjs hands it the list. READMEs: three lines for a content session at the head of datamap/README.md, a section on scripts that list a station folder, the rule rewritten in both READMEs.
- 04:05 First run of work/9/proof_station_behind.sh passed every step (key added: --check and npm run check exit 0 with the warning naming the template. Tools clear it. Key removed: the same. Slot deleted, pointer slot deleted, code pointer changed, header changed, unknown slot, missing template, broken JSON: --check exit 1 on each). Rerunning it with the final wording of the cure.
  NEXT: final ordered sequence and npm run check in wtG, SUMMARY.md update, final message.
- 04:45 Round 2 done. Both proofs rerun with the final tools (proof_station_behind.log, proof_writer_value.log). Final gates in wtG: ordered sequence (wrote 0, --check 914 agree, no warning), twin tool twice (second run changes nothing), export --check, npm run check exit 0 and it wrote nothing (gates_round2.log, npm_check_round2.log). No station JSON changed. Under src only the generated dev copy, the same bytes as at the builds. SUMMARY.md and QUESTIONS.md updated.

## State at hand-over (round 2)
- DONE: everything of round 1, and the rulings of round 2.
- NOT DONE: see the head of SUMMARY.md. Q5 and Q6 wait for the owner.
- Nothing is in hand. Nothing is committed. The renames are staged by git mv, the rest is unstaged.

## Round 3 (2026-12-05, the buddy check: work/9check/CHECK.md, FAIL on M1 and M2, six should-fix)
wtG now holds round 1 and 2 as one local commit 1ddca01 (made by the director, not pushed). Round 3 is uncommitted work on top of it.
To mend: M1 validate-template.mjs skip and a search by behaviour. M2 the tool never erases what a person typed (hold the file, say where, exit non-zero). S1 no reader words in a template (tpl_hour_chip). S2 picture pointers name the real file. S3 code cells with no line are not pointers. S4 a line gone from the station is said so in the template. S5 a station pointer must have the tool's shape. S6 a parked value is printed and warned about.
PLAN: a seal in each template (a hash of all but the values) tells the tool's own text from a hand change. A hand change that the tool would erase holds the file. See the decisions below as they are taken.
- (round 3) Built so far, all uncommitted on top of 1ddca01:
  - M1: validate-template.mjs line 47 skips *.template.json. A search by behaviour of every listing call in Elementum_App/tools, ComparativeAnalysis/Prompts, workers and supabase is done (table goes into SUMMARY.md).
  - M2, S5, S6: templates.mjs has a seal (sha256 of all but the values), readDisk, a hold on any file with words the tool would not write, parked values printed line by line, a stray template with words never removed. stationViews.mjs, build-data-var-map.mjs, recount.mjs and qa-data-var-map.mjs carry the hold, the parked lines and the warnings. One-time flag --adopt-unsealed was run once to seal the 359 templates.
  - S1: source.key of tpl_hour_chip · pattern is now "line 116" and of tpl_relation_row · pattern "line 125" (work/9/source_edits_round3.mjs). No template holds the reader line.
  - S2: picture pointers name the real file (13 families, every file exists).
  - S3: members.mjs NO_LINE, 30 cells in 7 variables, written to variables.json as cells_with_no_line, proved by qa-data-var-map.mjs. Numbers now: 10,982 slots, 8,707 pointed at, 756 worked out, 725 to write, 794 unreachable. Section 9 lists 6 variables.
  - S4: a line the map counts and the station does not hold gives an empty slot with that reason, and the header says so.
  - READMEs updated. eslint on tools: 0 errors.
  - Word scan with the checker's words2.mjs on the new templates: 44 station hits and 4 code hits, each four common words in a row or a name the map held before. No whole reader line.
  NEXT: proof_hand_changes.sh again, proof_station_behind.sh again, the checker's scripts as regression, the gates, SUMMARY.md round 3, final message.
- (round 3) proof_hand_changes.sh rerun: all cases as meant. Two more mends found by reading its log: a station pointer with words typed into it is now named by its own place (slot, at.copy) and not by every count that moves, and a held file is counted as the run would count it, so the check never names the index for a reason the run would not cure.
- (round 3, addition from the owner, Q5 ruled A) per_next_sign "戊申" added to the 12 variables (work/9/source_edits_round3b.mjs). load.mjs checks it (one of the sixty signs, not one written) and has dueOfSign (the units of one sign). templates.mjs adds the empty slots of the due sign, the same cells the last written sign has: 184 slots. docs.mjs, xlsx.mjs and the index carry the number. New numbers: 11,166 slots, 8,707 pointed at, 756 worked out, 909 to write (725 and 184), 794 unreachable. Proof: work/9/proof_sign_due.sh and its log.
  NEXT: the gates (ordered sequence, twin tool twice, export --check, npm run check), the four proof scripts once more, SUMMARY.md round 3, final message.

## Round 3, finished by a second builder (2026-12-05, from about 02:20 UTC)
The first builder stopped on a usage limit while `npm run check` ran. Its draft of the round 3 section is `_round3_section.md` (two places left open: NPM_RESULT, PROOF_RESULT).
- 02:25 Looked first. `git status --porcelain` of wtG: 431 lines (359 templates, the tools, the generated files). eslint on the changed tools: exit 0, no warning. `node --check` on every changed tool and on validate-template.mjs: all parse. Nothing found half-written.
- 02:31 Ordered sequence, the twin tool twice, export --check: all exit 0, the map tool "wrote 0", --check 914 agree with no warning, the second twin run changed nothing (hash of every file under templates the same three times), the worktree the same before and after. Log `gates_round3b.log` (script in the scratchpad, `gates_r3b.sh`).
- 02:34 `npm run check`: exit 0 in 143 s, 0 errors, 90 eslint warnings, the worktree the same before and after (status and diff hashed). Log `npm_check_round3b.log`.
  NEXT: the four proofs, the checker's scripts, the sign due, the build, REA_03, SUMMARY.
- 02:37 The four proofs rerun one after the other with nothing else running (logs in the scratchpad, r3b/, copied here at the end). The first builder's `proof_hand_changes.log` was spoiled: it ran while the twin tool rewrote by_variable in wtG (246 "cannot stat" lines at its head) and its last line, "git status the same", is missing. Rerun clean: every case as meant.
- 02:40 MENDED (M2, a gap): a template that lies where the map places none and holds a value was left untouched, but the run and the twin tool ended with exit 0 and printed no words, while --check failed. Now the run and the twin tool print it in the held block with its first words and the cure, and end with exit 1. `--check` prints the first words too. Files: tools/build-data-var-map.mjs, tools/datamap/stationViews.mjs (strayTemplates carries `words`, `strayLine`, pruneStrayCards takes `{ say }`, writeStationViews holds and fails). datamap/README.md has one line for it. proof_hand_changes.sh case 11 now runs the twin tool too. Backups of the two files before the mend: scratchpad r3b/*.before.mjs.
- 02:45 The checker's scripts rerun on wtG (`checker_scripts_round3b.log`): ptr 7,610 of 7,610, ptr4 0 missing files, 0 picture patterns, count 359 / 11,166 / 8,707 / 756 / 909 / 794 / filled 0, derive equal but TG_PAIRING_DOMAIN (the script reads `targets`, the station key is `target_domains`: made again by hand, 18 equal 18) and YEAR_REACTION_FAMILY_STRENGTH (44 written, 42 reachable, as the checker found). words2: 44 station and 4 code hits, all four common words or a name the map held.
- 02:50 M1 by behaviour: a preload that records every read of a `*.template.json` file, run under the whole of `npm run check`, the twin tool, voice-audit, validate-template (the checker's command), lib.mjs zoneCorpus (2338 words) and audit/pages.mjs. Only datamap/templates.mjs, stationViews.mjs and build-data-var-map.mjs read a template. The validator's output is byte for byte the output at 2c761e3 (both exit 1 on the page's own FAIL line).
- 03:05 The sign due (Q5): 12 templates hold 184 slots of 戊申 (25, 3, 17, 17, 17, 13 for a sign in progress and the same for the lived form). The 725 to write fall on 18 variables, each equal to units less written (`to_write_by_variable_round3b.txt`). REA_03 line 8 names 戊申 and 184, the table of the 12 has the two new columns. 00_AXES.md: section 7 ends 11,166 / 8,707 / 756 / 909 / 794, section 9 "909 in all, Equal", section 10 "Filled: 0 of 909". Workbook: Variables has the two columns (12 rows, 184), Totals has "of the sign due next" (150 reading, 34 template, 184 all) and the 12 rows name 戊申. A slot of the due sign deleted fails --check and the tool puts it back (`proof_sign_due.round3b.log` step 2).
- 03:10 Production build into scratchpad/g3-dist: exit 0, 335 files, no template, no map file, no JSON at all. Against the baseline: 310 the same, 25 differ by hashed names only, 0 in content (Q6, as before). REA_03: 410,973 bytes, §4b 50 rows, byte for byte the parent's (sha256 fc9d088a6452c27e both).
- 03:15 After the mend: the ordered sequence again (`gates_round3b.log`: wrote 0, 914 agree, no warning, the second twin run changed nothing, export --check exit 0) and `npm run check` exit 0 in 150 s, 0 errors, the worktree the same before and after (`npm_check_round3b.log`). All four proofs rerun after the mend, each exit 0 and each ends with the worktree as it was: `proof_*.round3b.log`.
  NEXT: SUMMARY.md round 3, final message.
- 03:25 SUMMARY.md has the section "Round 3": not done first, one line per finding with its proof, the gates, the numbers, then the first builder's details. The scratch drafts `_round3_head.md` and `_round3_final.md` were removed, the first builder's `_round3_section.md` is kept.

## State at hand-over (round 3, second builder)
- DONE: M1, M2 (with the mend of the held stray), S1 to S6, Q5. Every gate and every proof run again after the mend, all green.
- NOT DONE: see "Not done, or weak" at the head of "Round 3" in SUMMARY.md. Q7 waits for the owner.
- wtG: 431 changed paths on top of 1ddca01, nothing committed, nothing in hand.
- 03:45 Q7 ruled A. `source_edits_round3c.mjs` sets per_next_sign of the six lived variables to 丙午 (run twice: 6 changed, then 0). The loader accepts it unchanged: its rule reads the variable's own per_signs_written. The sentence on the signs due in REA_03 line 8 and 00_AXES.md section 9 joined the signs as "戊申, 丙午": it now says each sign with its units (load.mjs signsDueWords, used by docs.mjs and stationViews.mjs; backups in scratchpad r3b/*.before_q7). Ordered sequence, twin tool twice, export --check: `gates_round3c.log`. npm run check exit 0, writes nothing: `npm_check_round3c.log`. proof_sign_due: `proof_sign_due.round3c.log`. 184 units, 909 to write, 92 slots `lived.<x>.丙午.<...>`, 0 lived slots of 戊申. BACKLOG.md not touched.

## Round 4 (2026-12-05, the re-check `work/9check/RECHECK.md`: FAIL on MF1, MF2, MF3, should-fix SF1)
Worktree wtG on `eef34d6` (clean at the start), round 4 uncommitted on top. The checker's scripts were still in the scratchpad (`rk/`): `mut.mjs` taken as it is, 14 cases added (`work/9/round4/mut.mjs`, made by `round4/mkmut.py`), the runner `round4/case.sh` resets a scratch copy from wtG by copying (no git).
- 03:20 Built in `tools/datamap/templates.mjs`:
  - MF2 (a): the seal is a hash of the parsed file with sorted keys (key order, spacing, escapes do not count). The layout test is gone. A byte-order mark is stripped. The only layout fault left is a key written twice in one place (found by a small scanner): held, named by place with the words of the first copy, and the true cause.
  - MF2 (b): WHAT_TO_DO no longer says a line can be deleted whole. Cures: move the words into a value, or into the station file, or remove the words yourself. An empty string a person leaves is no finding.
  - MF1: `values_with_no_slot` rows are kept as on disk, every field, every row, in order. A new row is added unless an equal row is there. No row is taken out. The list is in the seal.
  - MF3: `seal_parts` (8 hex a part: each header leaf and each slot less its value) lets `readStray` name each changed place of a template whose variable the map no longer holds. `strayTemplates` lists every place with its first words and a cure: the template with the same slots (renamed), or the station or an archive file (dropped). A stray that is a held file of a placed variable is said once.
  - SF1: `--adopt-unsealed` removed from the map tool and the templates. A file with no seal is read by meaning. A true seal of round 3 is still accepted once (it is a true hash, not a way around it), so the 359 templates were taken up and written with the new seal in the first run ("wrote 359").
- 03:35 READMEs (station and datamap) say the new rules.
- 03:50 Fixes found by the cases: seal_parts was compared as a header line (memberwords), a moved template with words was named twice and listed as "run the tool" in --check (movedwords).
- 04:00 Every case (44) with the final code: no phrase lost in any (`round4_cases.log`, logs in `round4/m2/`). The cures followed by a person lose nothing (`proof_round4_cures.sh`, log `.round4.log`). The four earlier proofs rerun (`proof_*.round4.log`). Ordered sequence, twin tool twice, export --check (`gates_round4.log`), npm run check exit 0 and wrote nothing (`npm_check_round4.log`).
- 04:10 SUMMARY.md has the section "Round 4". Nothing committed. wtG: 364 changed paths on top of eef34d6 (359 templates, 3 tools, 2 READMEs).

## Round 5 (2026-12-05, the second re-check `work/9check/RECHECK2.md`: FAIL on MF4, should-fix SF2, SF3)
Worktree wtG on `aadade3` (clean at the start), round 5 uncommitted on top: `tools/datamap/templates.mjs`, `tools/datamap/stationViews.mjs`, `Reading/Database/datamap/README.md`. No template changed.
- 04:15 MF4: `strayTemplates` takes a stray file away only when `readStray` finds nothing in it: no slot value, no row, no changed part. The comparison with the placed file is gone. A moved template that holds a value is now left in its old place and named, with the cure. SF2: one wording, "or, if you no longer need them, remove them yourself", and every "remove it yourself" now follows a step that keeps the words ("Then this file holds no words you need: remove it yourself."). SF3: `FORMER_TEXT` holds the round 3 `seal_note`, which is read as the tool's own. Also: a stray copy under another name points at the placed template of the same variable (it said "the map no longer holds the variable").
- 04:20 Case runner `round5/case5.sh` (the checker's case4.sh, reset by copying from wtG) with `round5/mut.mjs` (the checker's 48-case script plus 6 of mine and 4 stray cases). 56 cases, no word lost (`round5_cases.log`, logs in `round5/m5/`).
- 04:40 Proofs rerun (`proof_*.round5.log`), ordered sequence (`gates_round5.log`), npm run check exit 0 and wrote nothing (`npm_check_round5.log`).
