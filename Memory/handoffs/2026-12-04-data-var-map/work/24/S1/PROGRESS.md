# S1 progress ledger

- Worktree: scratchpad/wtS1, detached at origin/main fbedeb41.
- Step 1: reading brief, rules, plan, audit, design.
- Step 1 done. Read: rules, backlog focus, plan sections 2, 5, S1, audit rows, B28 design, B29 summary, templates README.
- Decisions so far:
  - Keys per the audit: FAMILY rel_head_fallback, day_relation, function_label, relation_mark, fn_word, family_noun. ELEMENT han, name, best_hours. GOD gloss, persona_reading. STEM element_intro.
  - Inner shapes follow the code: day_relation {label, narrative, doThis[3], avoid[3]} (tone stays in code: the map counts 8 forms, tone is a tag), best_hours [{time, line} x3], persona_reading {ledeTail, r[2], pull, x}, element_intro {punch, expand}.
  - narrative is rendered with the tokens {dm} and {today}, as tools/voice-audit.mjs does.
  - RelationMark: the said expression and the core caption are read from EnergyJourney.jsx and evaluated, with {El} for the element name. The sixth case (neither side the core) is not a FAMILY member and stays out, as the map counts 5.
  - Map record: source becomes station, the code table goes under source.also (precedent STEM.archetype_name). NOT_IN_STATION kept with a new note: no code reads the station words yet (pages.json bindings carry the flag and are not mine to edit).
- Step 2: writer script scripts/write-station.mjs.
- Step 2 done: scripts/write-station.mjs wrote 75 keys in 30 station files (5 FAMILY, 5 ELEMENT, 10 GOD, 10 STEM), each with a $provenance row. element_intro equals __ore.elementIntro on all 10 stems.
- Step 3 done: scripts/update-map.mjs switched 12 records (source station, code copies under also, NOT_IN_STATION note rewritten). load.mjs PASS.
- Step 4: twin tool, four map steps, content tool.
- Step 4 done: twins, four map steps (map wrote 7, twins, map wrote 0, --check exit 0, log map-steps.log), recount: all 12 agree, 0 unclaimed, 0 stale citations. Content tool: 7,795 units of 206 variables (main 7,610 of 194), --check current (content.log).
- Step 5 done: scripts/proof-s1.mjs PASS (proof-s1.out.txt): 185 of 185 units equal the code words, 194 of 194 main variables unchanged, out_of_reach equal, 8 of 8 fill-ins.
- Step 6: gates (eslint, npm run check, build, dist compare with main).
- Step 6 done: gates pass (gates.log). Live dist byte for byte main's (diff -r empty).
- Step 7: frozen as local commit f849ca68 in wtS1 on fbedeb41. Not pushed. origin/main had not moved at freeze (L0 not landed).
- To rebase after L0 lands: git rebase origin/main in wtS1, keep main's side of every generated file, then in Elementum_App: node tools/build-template-twins.mjs, the four map steps, node tools/build-reading-content.mjs and --check, node <notes>/scripts/proof-s1.mjs <wt> <main reading-content.json>, then the dist compare (all but the reading-content chunk and files naming its hash).

## Round 2: the copy-check gap (coordinator, 8 December)
- Task: codeCopies.mjs finds code copies from variables.json source.also too (audit file kept as a second source), exact-place rule kept. Prove with an md edit of an S1 word: npm run check fails naming the copy. Second local commit.
- Plan: copiesOf merges audit app list and source.also (deduped by file and table). judgeCopy descends the steps of the word below the variable's key (field, list item). Ids of a member file take the axis member and its aliases (FAMILY: self, own, Body ...). A list of plain literals (ELEMENTS) takes the literal itself as the entry. Regression harness: old and new judge on every word of every variable with copies.
- Round 2 done. codeCopies.mjs: copies from source.also and the audit, word steps followed, axis member ids, template literals skipped. Regression copies-regress.out.txt: 0 lost, 0 false differs. Proof copy-proof.out.txt: md edit, sync, npm run check exit 1 naming chaptersResolve.js FN_WORD and dailyGuidance.js RELATIONS. Control with B30's module: exit 0 (the gap). Test edit reverted with git reset.
- Gates: map-steps-2.log, npm-check-2.log (exit 0, eslint 0 errors 91 warnings), live dist diff -r empty against main.
- Rebased on origin/main 76fda922 (notes only). Commits 11f5c7fb (S1), 28fd4763 (round 2). Not pushed.
