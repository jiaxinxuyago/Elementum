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
