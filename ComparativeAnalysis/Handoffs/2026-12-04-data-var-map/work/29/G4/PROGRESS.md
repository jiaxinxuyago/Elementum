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
