# G4 (E2, J4) ledger

Builder of G4, 9 December 2026. Worktree `scratchpad/wtG4` from 6416a8e6. Scratch `scratchpad/G4/`. Ports 5420 to 5439.

## Log
- Read the brief, the rules, the plan, the wave 1 summaries and checks. Worktree made, node_modules linked.
- RESUME: nothing long running. Next: read the map records of my variables and the source files, then write the plan here.

## Second builder (9 December, 16:30 UTC on)
- Worktree wtG4 found clean at 6416a8e6, no commits. Read again: COMMON, BRIEF, BRIEF_G, RULES, RESUME, BACKLOG end, PLAN 1-5/E2/J4/8/10/11, DESIGN 19, 20 SUMMARY, 23 SUMMARY, the J lists, W1 SUMMARY, W1check CHECK and CHECK2, datamap README (dev_only), G3 SUMMARY and its jwords/jrecords scripts.
- Base worktree for value proofs: scratchpad/wtG4base at 6416a8e6 (node_modules linked). Never edited.
- First builder's dumps: scratchpad/G4/records.txt, units.txt.

## Plan

Rule for each word: where it is read (live loader, early slice, dev door) follows who prints it on main's live build and which chunk the reader rides in.

| Small batch | File | Variables | Part, door |
|---|---|---|---|
| E2a | engine/depth/stars.js | code.stars.STARS (en, zh of 19 stars, the two typed Empty Seat copies) | live, loader. STARS and DAY_PILLAR_STARS built at load from the loader, ids, kinds, rules stay (Q35). Exports deep-equal |
| E2a | engine/depth/chartDepth.js | code.chartDepth.STRUCTURE_NAME | live, loader. Exported table built from the loader by its eleven keys |
| E2b | engine/compatMetrics.js | code.compatMetrics.facts, .labels, .TIE_WORD (word) and the J word NUM / nSeats | live part, read through the EARLY SLICE: App.jsx imports the engine barrel, so compatMetrics is in the start-up load. EAGER gains the three variables (tools/build-reading-content.mjs, its list only). NUM and nSeats: new forms of code.compatMetrics.facts (lasting, number.1..4, seats.1..4) by script |
| E2c | engine/dayMetrics.js | code.dayMetrics.STAGE_EN, .facts, .labels (dev only), TIE_WORD verb (live) | dev door, read inside dayMetrics() only (no top level call), its only reader is AlmanacDayB1 (DP2) and node tools |
| J4a | ChartResonanceScreen.jsx | HOURS, ROUNDS, confNote, result_templates, and the J words (eyebrow, title, intro paragraph, Begin, n of N, result eyebrow, The {animal} Hour) | live, loader. J words: new keys in tpl_hour_finder.json, a new variable for the intro and count, new forms of result_templates. pages.json: profile.hour.intro fixed labels become a field |
| J4a | ReadingPillarChartCard.jsx | tpl_hour_chip · pattern | live, loader, the link part split off at the last sentence |
| J4b | CodexScreen.jsx | code.CodexScreen.ENTRIES, .ref, J words Yin / Yang | live, loader. Entry key to member: a key table (engine_keys) |
| J4c | ProfileScreen.jsx, OnboardingSteps.jsx, CompatFriendSteps.jsx, CompatFriendB1.jsx | code.ProfileScreen.energy_current | live. OnboardingSteps is a first paint file: early slice, EAGER gains the variable. The other three: loader |
| J4d | MetricBars.jsx | code.MetricBars.stand_words and J words (aria step and level, HOW YOUR {FN} MEASURES, the or) | live (main's live dist holds the DP2 branch and MeasureDeep), loader |
| J4d | CompatB1.jsx | code.CompatB1.WHERE, .TIE, .measuresHead (dev only), stand_words trait, tpl_type · circle cta, CODEX_NOTE door label and note (J word) | dev door, read inside functions only (CompatB1 is dropped from the live build) |

Not touched: GATE_OF in chartDepth.js (code.positions.GATES, not my variable, its lock stays for ten other places), FUNCTION_METRICS persona in dayMetrics (content/metrics.js, not mine), fixed page labels not on a J list, vite.config.js, the loader files, qa-words-same.mjs.
Value proofs: exports deep-equal against wtG4base, engine outputs over many invented charts, JSX by renderToStaticMarkup (vite ssrLoadModule) against wtG4base with fixed props.
Text nodes: a filled line is printed as the same pieces as main's JSX (fillParts kept for empty values) so static markup is byte for byte.

## Log
- 16:45 E2 switched in the tree (not committed yet): stars.js, chartDepth.js (loader), compatMetrics.js (early slice, EAGER += compat facts, labels, TIE_WORD, energy_current), dayMetrics.js (dev door, inside the function). J word NUM / nSeats into pair_measures.json facts.lasting.number and seats (g4words.mjs E2b). Records by g4records.py E2a E2b E2c: 7 locks off (STARS, STRUCTURE_NAME, compat facts, labels, TIE_WORD, day STAGE_EN, facts, labels). Value proof e2values.mjs: 400 charts, 303,762 leaves, 0 differ, byte for byte the base, 0 miss lines with the loud doors. Map steps green.
- RESUME: npm run check on E2 running in background, log scratchpad/G4/check-e2.log. Then commit E2, then J4a (ChartResonanceScreen, hour chip).
- 16:58 E2 committed 1c7ba67c. npm run check exit 0 (log scratchpad/G4/check-e2.log, the goldens inside it pass). TIE count test reads TIE_KINDS (compatMetrics.js:79), qa-data-var-map.mjs one line, axes.json count_source. The recount's 2 warnings are the base's (almanacWords.js CUE and CODEX_ENTRY cites, G3's), not mine.
- Next: J4a (scripts j4a-code.py ready, g4words.mjs J4a group ready), then the JSX static render harness (jsxproof.mjs).
- 17:15 J4a committed 87973315 (hour finder, hour chip, new variable code.ChartResonanceScreen.intro, two result forms, pages.json fields). JSX proof harness scripts/jsxproof.mjs (vite SSR, renderToString keeps the text node separators): 313 renders, live and dev, 0 differ from the base.
- Next: J4b Codex.
- 17:30 J4b committed b8cb875e (Codex, Yin and Yang into codex.json ref.polarity), J4c committed (energy current, onboarding on the early slice). JSX proof 313 of 313 live and dev after each.
- Next: J4d (MetricBars with its J words, CompatB1 on the dev door, CODEX door label and note on the pair page).
- 17:50 J4d committed 7824a72f (MetricBars and its J words in levels.json stand.frame, CompatB1 on the dev door, CODEX door on the pair page). JSX proof 313 of 313 live and dev. Planted words (a live unit, a dev unit, the early slice) turn 94 renders red in each design: the harness sees a word. Content files restored by git checkout.
- All switches done (6 commits: 1c7ba67c E2, 87973315 J4a, b8cb875e J4b, 35fd390e J4c, 7824a72f J4d).
- Next: gates (eslint, npm run check, build live and dev with sizes, keep dists in scratchpad/G4), proofs 4, 7, 8, miss lines, sizes. RESUME: rerun scripts/gates.sh if stopped.
- (the times above are rough, the clock from here) 17:13 UTC: gates on 7824a72f: map steps write 0, eslint 0 errors 91 warnings, npm run check exit 0 after one tool fix (12b8b3c9, qa-schema-static reads a station frame with fill-ins: the hour finder's [123] of 3 signal), builds live and dev exit 0 with strict sizes, 0 DevBar markers. Dists scratchpad/G4/dist_g4_live (335 files, sha1 04cbebb3b2abd74f6309f7cd8fefdd844a365cde), dist_g4_dev (340 files, sha1 afdbd4726d6bba2ce70386545e53e936391c13f2). Proof 7 exit 0 with one entry added in scripts/live-words-explained-g4.json ("{first} or {second}", MetricBars.jsx:66 join).
- RESUME: proof 8 running: bash work/28/W1/scripts/proof3-on.sh scratchpad/wtG4 work/29/G4/proof8 scratchpad/G4/proof3 (rerun the same command if stopped).
- Proof 8 done (proof8/), own withheld runs done, sizes, misses 0. SUMMARY.md written. Reported to the director. RESUME: wait for the director's word that the slots are open, then walk the routes in SUMMARY.md through capture-slot.sh.
- Rebased onto origin/main 75c51161 (wave 1 landed as 13384e5e, the diff of 6416a8e6 to main outside the notes is empty). New head a93590a3. RESUME: rebuild both builds into scratchpad/G4/rebuild_* and cmp with dist_g4_*. Then the walks: scratchpad/G4/walk.sh (live then dev, through capture-slot.sh), rerun the same command if stopped, finished jobs are read back.
- 17:30 UTC: rebuilt after the rebase, both builds byte for byte dist_g4_live and dist_g4_dev (diff -r empty). Walks started: setsid nohup bash scratchpad/G4/walk.sh (B_live then B_dev, ports 5421, 5422, same flags as the gate: --cases c08 --par 2). RESUME: run the same line again if stopped. Ended when scratchpad/G4/walk/walk.done exists.
- planted break queued: setsid nohup bash scratchpad/G4/plant.sh (waits for walk.done). Ended when scratchpad/G4/walk/plant.done exists.
- 18:09 UTC: B_live walked (1632 screens, check sound). Compare against W1/gate/B_live: 1631 same, 1 differs (c08|seeker|app-pillars, Read your four pillars as your Life Chapters: A read a 'Tap to go on' screen, B the chapter page), 0 only in one run. Out: scratchpad/G4/walk/cmp_live.txt. B_dev walking.
- 19:00 UTC: B_dev walked, check sound, compare against W1/gate/B_dev: 2616 of 2616 the same. Rewalk of the live difference queued: setsid nohup bash scratchpad/G4/rewalk.sh (after plant.done), ended when walk/rewalk.done exists.
- 19:06 UTC: planted break named (cmp_plant.txt). Rewalk of the live difference: 3 of 3 the same, both read the hint. SUMMARY.md has the screens. wtG4plant removed. Reported.
