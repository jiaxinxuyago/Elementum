# S4 progress ledger

- Worktree: scratchpad/wtS4 from origin/main 3937b929. node_modules linked.
- Read: BRIEF_S (with round 2 lessons), RULES, BACKLOG focus, PLAN 21 sections 1, 2, 5, S4; S3 SUMMARY; R2 SUMMARY.
- Read all of the brief's list. Records read. Code places found for the 9 code.* variables (lock_whole_year included).
- Plan: tpl_almanac new keys beside units: condition_head, landing_clause, also_touched, land_head, season_month, void_line, ahead, lock_whole_year. tpl_compat: measures_head (8 forms: the You/They words in the station, not in code).
- The 5 (B) records: source code -> station, the code places in source.also. The lock rule (shownFromCode) needs `code.` ids: to lock these 5, the rule takes a record field (decided: switched_from_code) -> load.mjs + README item 11.
- Tools that write my stations: build-almanac-content --adopt rebuilds the whole file (drops __ore, __to_write, new keys, later units). Must mend (keep keys it does not own, replaced words to __ore), as S2 did for chapters.
- Done (uncommitted in wtS4): scripts/spec.mjs + write-station.mjs wrote 25 units (tpl_almanac 17, tpl_compat 8). switch-records.py switched 14 records (NOT_IN_STATION off, source.also checked on the line). load.mjs shownFromCode also takes `switched_from_code` (+ a map check of the field), stationMd comment, docs.mjs line, README item 11.
- Next: lockBase --write for the 14, the twin tool, the four map steps, the content tool; look at the POSITION addresses in the content file.
- POSITION.slot_zh: the station holds the name in each of the 70 seat files. Changing its axis broke a page binding (pages.json), so it stays POSITION x 7 with forms 10 (GOD): 70 units, recount agrees (no warning). Address: unit('POSITION.slot_zh', '<seat>', '<god pinyin>').
- lockBase --write: 237 words of 14 variables. Four map steps pass (third writes 0). Content: 8117 units of 240 variables (main 7880 of 226, +237). md: my words read-only in tpl_almanac, tpl_compat, tpl_hour_chip, tpl_relation_row and the 70 POSITION twins.
- Commit 1 (wtS4): the station words, the records, the lock rule. Next: proof.mjs, tools proof (almanac --adopt mend), gates, dist.
- Commit 2: build-almanac-content --adopt mend. proof.mjs exit 0 (25 of 25, 26 renders, 210 of 210 POSITION, chip equal, 21 of 21 relation places, main unchanged, +237). Next: prove-tools.sh on a scratch worktree.
- prove-tools.sh: every mode passes (out in scripts/tools-proof/prove-tools.out.txt). main's --adopt lost 769 strings and all 8 keys; the mended one 0. Next: gates.
- Gates running: npm run check (wtS4), main build (wtS4m at origin/main 4787017c, notes only past 3937b929).
- Gates pass on 525bebe1 (rebased on origin/main 4787017c, notes only): npm run check 0 (91 warnings), build 0, dist byte for byte main's, map/content/lock/sync checks pass, proof exit 0. Scratch worktrees wtS4p and wtS4m removed. SUMMARY.md written. Done.
