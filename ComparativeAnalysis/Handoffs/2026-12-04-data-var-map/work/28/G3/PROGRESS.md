# G3 PROGRESS (B26 batch G3: R10, R11, E1, J3, the Almanac whole)

Worktree: scratchpad/wtG3 from 29903c08 (detached). node_modules linked. Ports 5350 to 5369.
Notes folder: work/28/G3/.

## Log
- Start: worktree made, reading the brief's list.
- Read: rules, RESUME, BACKLOG (owner's focus on), PLAN 1 to 5, R10, R11, E1, J3, 8, 10, 11, DESIGN 19, SUMMARY 20, 23 PROGRESS tail, qa-words-same header, the J lists.
- scripts/keytable.mjs: the map's own address of every station unit (key -> variable, sign, member, form, alternate), out in scratchpad/G3/keytable.json. Rerun: `node scripts/keytable.mjs <scratchpad>/wtG3 <scratchpad>/G3/keytable.json`.

## Design (decided before the first edit)
- R11 yearResolve.js: one helper turns the year key into the map's address (variable, member, form, sign) and reads unit(). Keys, `missing` and `key:` of the sections stay as they are.
- R10 almanacResolve.js: one helper per unit family turns the station key into the address. `key` stays in the model.
- Q35 for the names the engine uses as keys (element, function, domain, animal, reaction, bond, hexagram): the engine keeps them. Where an Almanac file prints one, the word is read from the content file by that key (a small module almanacWords.js). The engine place then moves from source.also to engine_keys in the map record.
- Engine tables of pure display words (RARITY, RARITY_EXACT, GATE_LIFE, the hexagram names) are built from the loader in the engine file. calculator.js is in the first paint, so it never imports the loader.
- No long script yet.
- Base for the proof: scratchpad/wtG3base (29903c08, pinned, never edited). Base dists copied from L0's builds of the same app source (scratchpad/L0b/dist_l0_live and dist_l0_dev, proved byte for byte main's by L0) into scratchpad/G3/dist_base_live and dist_base_dev.
- LONG SCRIPT 1 and 2 (started 03:16 UTC): the base captures A_live (port 5350) and A_dev (port 5351): the four Almanac routes (app-today, app-day, app-month, app-year), all 27 cases, three tiers, par 2.
  RESUME after a restart: `setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh A_live dist_base_live 5350 all 2 > /dev/null 2>&1 &` and `setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh A_dev dist_base_dev 5351 all 2 > /dev/null 2>&1 &`.
  ENDED when scratchpad/G3/cap/A_live.log and A_dev.log end with "<name> exit 0".
- Code switched (not yet committed): almanacWords.js (new), yearResolve.js, almanacResolve.js, engine/almanac index.js, yearSign.js, heluo.js, yearReactions.js, the four screens and AlmanacHubB1.jsx. Goldens pass (heluo, almanac, year coverage, engine regression, depth).
- scripts/values.mjs written: `node scripts/values.mjs <scratchpad>/wtG3base <scratchpad>/wtG3` (about 10 minutes on the loaded machine, rerun at will).
- The director's message (G1's find): L0's manualChunks rule breaks once a module of the content chunk imports the loader. vite.config.js copied whole from wtG1 (its only difference from 29903c08 is the codeSplitting block). Judge the bundle by the start-up load and the chunk sizes, not the guard's green line.
- 03:45 UTC: the container restarted. On disk all was kept. Lost: the two base captures (33 and 31 of 81 jobs kept) and a run of npm run check. 03:50 UTC: both captures started again with their resume lines.
- Done before the restart: the map records of the 24 variables edited by scripts/map-edit.py (run once, a second run changes nothing), the four map steps (second run wrote 0, --check exit 0), the content tool (--check current, 8,710 units of 282 variables, unchanged). scripts/values.mjs: 0 differences but 13 keys of Life Chapters' b variants, mended in chapterWords, to run again.
- vite.config.js copied from wtG1 (sha1 49a9b2ac). First build of the batch (scratchpad/G3/dist_b1_live): start-up load 802.86 KB raw against 802.71 KB on the base, the content file in its own chunk reading-content (1,427 KB raw, 404 KB gzip), loaded with the app core, never by the entry.
- Next: commit the core switch, npm run check, build live and dev, captures B, compare, planted break, then the J list words if time allows.
- 03:55 UTC: the director's rule after the restart (out of memory, about 150 browsers): every capture through scratchpad/capture-slot.sh, --par 2, one after another. Both captures stopped (no browser left), scripts/run_cap.sh rewritten: it takes a list of captures and runs them in turn through the slot.
  The core switch is committed in wtG3: 95171242 (part 1).
  LONG SCRIPT (base captures), RESUME: `setsid nohup bash /home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/28/G3/scripts/run_cap.sh A_live:dist_base_live:5350 A_dev:dist_base_dev:5351 > /dev/null 2>&1 &`. ENDED when scratchpad/G3/cap/A_dev.log ends with "A_dev exit 0".
- One build or check of mine at a time: the chain build live, build dev, values.mjs, npm run check runs as one background command (logs scratchpad/G3/build_b1_*.log, work/28/G3/scripts/values.out.txt, scratchpad/G3/check1.log). RESUME: run the step whose log does not end with "exit 0".
