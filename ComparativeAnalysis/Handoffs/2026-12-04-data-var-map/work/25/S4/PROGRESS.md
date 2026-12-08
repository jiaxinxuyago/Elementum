# S4 progress ledger

- Worktree: scratchpad/wtS4 from origin/main 3937b929. node_modules linked.
- Read: BRIEF_S (with round 2 lessons), RULES, BACKLOG focus, PLAN 21 sections 1, 2, 5, S4; S3 SUMMARY; R2 SUMMARY.
- Read all of the brief's list. Records read. Code places found for the 9 code.* variables (lock_whole_year included).
- Plan: tpl_almanac new keys beside units: condition_head, landing_clause, also_touched, land_head, season_month, void_line, ahead, lock_whole_year. tpl_compat: measures_head (8 forms: the You/They words in the station, not in code).
- The 5 (B) records: source code -> station, the code places in source.also. The lock rule (shownFromCode) needs `code.` ids: to lock these 5, the rule takes a record field (decided: switched_from_code) -> load.mjs + README item 11.
- Tools that write my stations: build-almanac-content --adopt rebuilds the whole file (drops __ore, __to_write, new keys, later units). Must mend (keep keys it does not own, replaced words to __ore), as S2 did for chapters.
- Done (uncommitted in wtS4): scripts/spec.mjs + write-station.mjs wrote 25 units (tpl_almanac 17, tpl_compat 8). switch-records.py switched 14 records (NOT_IN_STATION off, source.also checked on the line). load.mjs shownFromCode also takes `switched_from_code` (+ a map check of the field), stationMd comment, docs.mjs line, README item 11.
- Next: lockBase --write for the 14, the twin tool, the four map steps, the content tool; look at the POSITION addresses in the content file.
