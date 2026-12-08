# S8 progress ledger (B26, round 4)

- Worktree: scratchpad/wtS8, detached at 1482a04d (round 3 stack head). node_modules linked.
- Step 0: reading the brief list. Nothing written to the repo yet.
- Step 0 done: read the brief, rules, backlog (owner's focus on), PLAN 2, 5, S8, the audit rows, work/25/S6/SUMMARY.md, work/24/R2/SUMMARY.md, the S6 scripts (codeRead, write-station, switch-records).
- Step 1 (read the code): the ten variables and where their words sit.
  LAND_VERB chaptersResolve.js:34 (also almanacResolve.js:32 VERB, lower case) · BOND_KIND engine/almanac/index.js:41 keys and 伏吟 :196 · RARITY index.js:47 and RARITY_EXACT :54 · TIE CompatB1.jsx:94 (said, zh) · YEAR_ANIMAL yearSign.js:19 (also AlmanacViews.jsx:302) · CUE AlmanacViews.jsx:174 (also DepthViews.jsx:218 YEAR_CUE, and 'Quiet' typed in AlmanacYearB2.jsx:53,54,67,70 and AlmanacMonthB1.jsx:51,54) · REACTION_ID yearReactions.js:37 keys, TABLE :39, :64, :70 · GRID heluo.js:40 (also yearReactions.js:94 WORLD) · energy_current ProfileScreen.jsx:64 · HOURS ChartResonanceScreen.jsx:21.
- Design (one key a variable, members as axes.json spells them, S6's card shape):
  event_kinds.json: land_verb{kind}, sign_zh{kind:{<bond name>: <bond name>}} (form = the engine's bond name, Q35)
  lead_kinds.json: rarity{kind:{day,month,year}}, punish also exact{month,year} (RARITY_EXACT)
  pair_relations.json: tie{relation:{said,sign}}
  animals.json: name{Rat..Pig}
  domain_states.json: cue{quiet,open,tested,mixed}
  year_reactions.json: name_zh{id} (13, feeds_heavy has none)
  hexagrams.json: name_zh{1..64}
  polarities.json: energy_current{yang,yin}
  branches.json: hour{branch:{sign,animal,window}}
- Next: scripts/spec.mjs (words from code by syntax tree), write-station.mjs, switch-records.mjs.
- Step 2 (done): scripts/codeRead.mjs (S6's reader), scripts/spec.mjs reads 182 words of the 10 variables from the code by syntax tree: land_verb 6, sign_zh 8, rarity 27 (25 and 2 exact under punish), tie 10, animals 12, cue 4, reactions 13, hexagrams 64, energy_current 2, hours 36. scripts/scan-copies.mjs (out scan-copies.out.txt) lists every exact copy of each word in src: read and sorted by hand into source.also, other variables, engine keys.
- Next: scripts/write-station.mjs (9 new files), scripts/switch-records.mjs, lock base, twins, map steps, content tool.
- Step 3a: write-station.mjs wrote the 9 station files, switch-records.mjs switched the 10 records (uncommitted in wtS8). Next: lockBase --write, map steps, twins, content.
- Step 3 (done, local commit 2b415d32 in wtS8 on 1482a04d): 9 station files written, 10 records switched (source.also: LAND_VERB 2, BOND_KIND 20, RARITY 2, TIE 1, YEAR_ANIMAL 2, CUE 8, REACTION_ID 13, GRID 2, energy_current 1, HOURS 1 = 52 code places), lock base 182 words. Map step 1 wrote 58, twins exit 0, map again wrote 0, --check exit 0. Content file 8,585 units of 272 variables (the stack had 8,403 of 262), --check current, lockBase --check 975 words as moved. Logs in logs/.
- Every slot sorted onto a member. RARITY: 27 pointers, 11 cells with no line. BOND_KIND: forms are the bond names (六冲, 刑, 伏吟 ...), 8 pointers, 4 cells with no line.
- Next: scripts/proof.mjs (unit() against the code by a route of its own), tool modes on a scratch copy, gates, dist compare, SUMMARY.
- Step 4 (done): scripts/proof.mjs PASS on 2b415d32 (scripts/proof.out.txt): 182 of 182 units equal the code. 179 table comparisons (tables imported or evaluated from their source text), and the engine run on 208 invented charts (40,768 readPeriod readings, 3,328 year signs, 64 hexOf): 77,055 bonds, 37,378 rarity phrases (807 led by an exact return), 7,713 reaction names, 5,200 hexagram names, all equal. Units met by the engine: bonds 8 of 8, animals 12 of 12, reactions 13 of 13, hexagrams 64 of 64, rarity 23 of 27 (repeat and void of a month and a year are in the table and never lead). Base 1482a04d: 8,403 units of 262 variables unchanged, origin/main 7,880 of 226 unchanged. Elementum_App = base but the content file and the dev map copy. 52 code places checked on their lines.
- Next: tool modes on a scratch worktree (scripts/tools-proof/), planted break, gates, build and dist compare, SUMMARY.
- Step 5 (first run done, second run going): scripts/tools-proof/prove-tools.sh <commit> on a scratch worktree (wtS8tools), out prove-tools.out.txt. First run on 2b415d32: A every mode of the twin tool, the map tool, the content tool, the sync, lockBase, members leaves the 9 files byte for byte. A2 all 30 runs of the six generators, dm-pools, push-copy and the export check leave the 9 files the same. B three locked md edits refused, twin tool keeps the edits, content unchanged. C a locked word changed, removed, renamed in the JSON: content tool refuses, content unchanged. D lock off BOND_KIND and GRID, md edits synced: only the two words change, old words to __ore, land_verb kept. E clash stops the sync. My script gave --keep md the key name_zh.64, the tool spells it name_zh["64"]: fixed in the script, second run started 22:43 UTC.
- The machine is loaded (load 19 on 4 cores, a QA baseline runs). Next: read the second run, planted break, npm run check, eslint, build mine and main, dist compare, SUMMARY.
- Step 5 (done): second run of prove-tools.sh on 2b415d32, out scripts/tools-proof/prove-tools.out.txt. E now complete: --keep md writes the md word (JSON word to __ore), --keep json keeps the JSON word (md word to __ore), the other 7 files the same. F: map --check exit 0, no recount warning, the two retired sets claimed by obsolete rows. A2 note: build-almanac-content.mjs --adopt rewrites TEMPLATED/tpl_almanac.json from its batch files (S4's file, the same on the base 1482a04d), never one of the 9. Planted break (two units changed by hand in the content file): proof exits 1 with 231 problems (scripts/tools-proof/planted-break.out.txt), file restored.
- Step 6 (started 22:55 UTC): gates on 2b415d32. npm run check running, log logs/npm-check.log.
