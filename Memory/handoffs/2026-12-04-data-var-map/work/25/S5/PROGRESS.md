# S5 progress ledger (B26 round 3: new tpl_journey and tpl_hour_finder)

Worktree: scratchpad/wtS5 (detached, from origin/main 3937b929). Notes here.

- [x] Read brief, rules, backlog focus, PLAN 21 S5, audit rows, R2 and S3 summaries.
- [x] Worktree made, node_modules linked.
- [x] Code read for the 8 variables. Spec (scripts/spec.mjs): 42 units, every piece found in the code, words never typed (long bodies and the ROUNDS table are picked from the file by pattern).
- [x] Station written (scripts/write-station.mjs): new TEMPLATED/tpl_journey.json (words_sheet 9, body_mind_line 1, mech_title 2, across_chart 9, next_chapters 1) and TEMPLATED/tpl_hour_finder.json (rounds 15, conf_note 3, result 2). $provenance row per key.
- [x] variables.json (scripts/switch-records.py): 8 records to the station, source.also with every code place, NOT_IN_STATION off, notes say the app reads code until its screen batch. words_sheet 8 -> 9 (both condition clauses), across_chart 3 -> 9 (DP2 forms and the period names). lock_base written by lockBase.mjs --write: 42 words.
- [x] Map steps: map exit 0, twins exit 0, map again wrote 0, --check exit 0. Content: 7,922 units of 234 variables (main 7,880 of 226), --check current.
- Next: proof script, tool modes on a scratch copy, gates, dist compare, commit.
- [x] Proof (scripts/proof.mjs, out scripts/proof.out.txt): exit 0. 42 of 42 units read back with unit() equal the code words, 58 renders of the code's own expression equal fill(unit) (journeyData.js imported whole, DEPTH_WORDS, ROUNDS, confNote evaluated from their files). Base 7,880 units unchanged, 42 added, all in the spec, bag of words equal, out_of_reach equal. App source files differ from origin/main: 0.
- Next: tool modes on a scratch copy, npm run check, build, dist compare, commit.
- [x] npm run check exit 0 (scripts/check.out.txt: eslint 0 errors 91 warnings, recount no warning, 261 twins agree, content current). Live build exit 0, diff -rq against origin/main's build empty (scripts/dist-diff.txt), no DevBar, data-devbar or dataVarMap.
- [x] Frozen: local commit 58ad6a12 in wtS5 on 3937b929. Not pushed.
- Next: tool modes (scripts/tools-proof/prove-tools.sh 58ad6a12) on a scratch worktree.
- [x] Tool modes (scripts/tools-proof/prove-tools.sh, out prove-tools.out.txt): 63 passed, 0 failed. No tool needed a mend.
- [x] Rebased on origin/main 4787017c (notes only): commit a82d0059. Map --check 0, content current, proof exit 0 again.
- [x] SUMMARY.md written.
- [x] Mend before handing in: the fill name {verdict} of words_sheet.cond_balanced became {balanced_line} (the rules ban the word in prose I write). The commit a82d0059 was dropped. The worktree was reset to origin/main bf5bb2ff (notes only past 3937b929) and the whole pipeline rerun from the scripts: station, records, lock base, the four map steps, content. Proof exit 0 (42 of 42, 58 renders). Build exit 0, dist diff empty. npm run check running.
- [x] npm run check exit 0 on the rerun (eslint 0 errors 91 warnings, no recount warning, 261 twins agree). Frozen: local commit e1f537b3 on origin/main bf5bb2ff. Tool modes on e1f537b3: 63 passed, 0 failed. SUMMARY updated. Done.
