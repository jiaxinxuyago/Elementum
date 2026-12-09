# B32 ledger (builder, 9 December 2026)

Worktree: scratchpad/wt27, from origin/main 8f806eee.

- [x] Read the rules, RESUME, BACKLOG (Q31 to Q41), templates README, work/22 and work/19 summaries.
- [x] Worktree made, node_modules linked.
- [ ] Step 1: list the rows marked to write, writable or not.
- [x] Step 1 count (script scratchpad/b32_list.mjs, to be copied to work/27/scripts): map 537, templates 537, station rows 537 in 63 files. Writable 209 (18 tpl_year families). Not writable 328 in 11 planned variables:
  ELEMENT_GOD.edge_latent 50 (50 files), MEASURES.function_line 75 (5 FUNCTION_METRICS files), MEASURES.day_line 30, day_ask 5, pair_line 21, pair_ask 7, domain_line 9, domain_ask 3 (6 files in 00_NEW_AXES/1_TO_WRITE), tpl_almanac GOD month_line 60, ENERGY day_portrait 34, ENERGY month_portrait 34 (tpl_almanac.json). 313 not due.
- Reading the tools now: stationMd.mjs (toWritePlace), recount.mjs (claimsOf: a planned variable with "to be written" in source.key has no place), templates.mjs slotsOf.
- [x] DESIGN.md written (keys: edge_latent, function_line.<bar>.<band>[.<side>], ask.<m>, line["<member>"][.a|.b], month_line["<god>"].<Domain>.<side>, day_portrait/month_portrait.<fn>.<state>[0|1]; empty = null; row gains key; planned may count written; content tool question left for a ruling).
- [ ] Build: tools first (recount claimsOf, load rule, stationMd toWritePlace/twinOf, templates names, stationViews sentence), check map writes 0 with tools alone, then scripts/make-keys.mjs, then records.
- [x] Tools changed in wt27 (uncommitted): recount.mjs claimsOf (a key beside units), load.mjs (planned may count written), templates.mjs (cell names kept: keptNames), stationMd.mjs (keyedPlace, twinOf prints a keyed row at its key). With the tools alone the map tool wrote 0 and the twin tool changed nothing.
- [x] scripts/make-keys.mjs run: 62 station files, 328 null keys, 328 rows name their key. Second run changes 0.
- [x] scripts/set-records.mjs run: 11 records name their key. Map steps: wrote 59, twins (4 record pages became 2 pivots: edge_latent, function_line), wrote 0, --check exit 0.
- [x] After: map 537, templates 537, rows 537, writable 537, read-only 0. Content --check current (8710 units of 282 variables). md --check passes (284 twins, 8147 editable words). Recount: no warning.
- [ ] Next: look at twins, stationViews sentence, README text, commit 1, then scratch proofs (step 4), tools modes (step 5), gates (step 6).
- [x] stationViews.mjs: a planned record with lines written says the count. templates/README.md item 2 updated for B32.
- [x] Commit 1 in wt27: 873a71f9 (on 8f806eee). Map steps wrote 0, --check 0, content --check current and the content file byte for byte main's, md --check passes.
- [ ] Step 4 on a scratch worktree (scratchpad/wt27s, from 873a71f9): three single fills, then all 328.
- [x] Step 4, P1a/b/c on scratch wt27s: each fill lands at its key, row leaves, 537 to 536 to 535 to 534 on map, templates, rows, names agree, provenance written_by "the owner, in the md twin", status stays planned. FINDING: the content file takes the planned variable's word (8710 to 8713 units, 282 to 285 variables). The tools do otherwise than the brief's right behaviour: report for a ruling, content tool not changed. Logs: logs/proof-step4.log, p1a/b/c-sync.log.
- [x] codeCopies.mjs: a planned variable has no copy in code (the sync said almanac.js holds a copy of a portrait line: false, the key is beside units). Uncommitted in wt27.
- [ ] P2 (cannot be filled cases), P3 (all 325 left at once), the patch for the content tool kept in patches/ (not applied).
- [x] Commit 2 in wt27: beb01648 (codeCopies: a planned variable has no copy in code).
- [x] P2 (logs/proof-p2.log): N1 a row added by hand for a not-due cell refused, N2 a row marked not_due and N3 unreachable read-only and refused, N4 a key taken out of the JSON: row read-only with the reason, N5 a written word cannot be emptied. Station and content file byte for byte as before in each.
- [x] P3 (logs/proof-p3.log, p3-sync.log): the other 325 rows filled in one sync: 325 of 325 read by the map at their key on the member and cell of their row, 209/209/209 left (the year rows), names agree, every check green, 8 generator checks exit 0, no app file changed but the content file and the dev map. The content file took all 328 (9038 units of 293 variables).
- [x] patches/content-leaves-planned-out.patch (NOT applied in wt27): tried on the scratch copy with 328 rows filled, the content file is byte for byte origin/main's (logs/proof-patch.log). Waits for a ruling.
- Scratch commits in wt27s (never pushed): 67f14188 (three fills), 2beb91bf (all 328 filled).
- [ ] Step 5: scripts/prove-generators.sh on beb01648 (empty keys) and on 2beb91bf (filled keys), out in logs/.
- [x] Main moved to 0052803c (notes only, my own work/27 notes among them). Rebased: commits a0be0b8c and e519debd. Same tree for Elementum_App and Reading as 873a71f9 and beb01648.
- [x] Step 5: logs/prove-generators-empty.out.txt (on beb01648): 42 tool modes, 2817 leaves of the B32 keys, rows and provenance, 0 differences in each. build-almanac-content --adopt rewrites tpl_almanac.json and keeps every B32 key.
- [x] Gates on e519debd (logs/gates.log): map wrote 0, twins, map wrote 0, --check 0, content current (8710 units of 282 variables), md check passes, lock check 1100 words, no recount warning, 537/537/537, eslint 0 errors 91 warnings, npm run check exit 0, build exit 0, live dist byte for byte main's (0052803c): 334 files, dist-diff.txt empty, no DevBar, data-devbar, dataVarMap.
- [x] logs/prove-generators-filled.out.txt (on scratch commit 2beb91bf, all 328 written): 42 modes, 3070 leaves, 0 differences.
- [x] Commit 3 in wt27: 910d46f3 (datamap README: a planned variable may count written lines). Map steps wrote 0, --check 0, content, md, lock checks pass, `npm run check` exit 0 on 910d46f3 (logs/npm-check-final.log).
- [x] SUMMARY.md written. Frozen: wt27 at 910d46f3, three local commits on origin/main 0052803c, nothing uncommitted, not pushed.
- OPEN, for a ruling: a planned variable's words enter the content file (the content tool takes every pointer whatever the status). Patch ready, not applied: patches/content-leaves-planned-out.patch.
- Left in place: scratch worktree wt27s at 2beb91bf (all 328 rows filled, with the patch applied uncommitted). Proof only, never push.

## After the ruling (apply the patch, fourth commit)
- Ruling received: a planned variable's words stay in the station and out of the content file until its status is live. Patch applied in wt27 (uncommitted). To do: the sync's message, README line, proof of the flip on scratch, content file byte for byte main's, rebase, gates, SUMMARY.
- [x] Fourth commit: the patch, the sync's message, comments, README line, stationViews sentence. Rebased onto 705df19e: e34b7bf3, 5ad9e5db, 758cb5f3, f3ed3566 (head).
- [x] logs/proof-p5-planned-out.log (scripts/p5-planned-out.sh, flip.mjs): A to G pass. Planned words out, live flip brings 84 units in at the right address, flip back gives main's file to the byte.
- [x] Gates on f3ed3566 (logs/gates.log): all pass, live dist byte for byte main's (705df19e).
- [x] logs/prove-generators-head.out.txt on f3ed3566: 42 of 42 modes, 0 differences. Frozen at f3ed3566, nothing uncommitted, not pushed.

## After the check (PASS WITH NOTES, three should fix, work/27check/CHECK.md): one more commit
- Rebased onto 9822f395 (notes only).
- To do: (1) a key named by a to-write row that holds a word: md check fails and names it, the sync finishes the act (row off, count, provenance "by hand in the station JSON"). (2) content tool: a rebuild never drops a unit the file on disk holds unless --drop <variable id>. (3) READMEs: what going live takes.
- [x] Fifth commit (the three mends). Proof logs/proof-p6-check-mends.log (scripts/p6-check-mends.sh, jset.mjs): 1a, 1b, 2a to 2e, 3a, 3b all as wanted.
- [x] Full gates on 50523837 (logs/gates.log): all pass, live dist byte for byte main's (745170cb build).
- [x] Main moved again (notes only): rebased, head ce04acd2 on 745170cb, same tree under Elementum_App and Reading. Map steps and content, md, lock checks again on ce04acd2 (logs/gates-rebased-head.log).
- [x] logs/prove-generators-head.out.txt on ce04acd2: 42 of 42 modes, 0 differences. Frozen at ce04acd2 on 745170cb, nothing uncommitted, not pushed.
