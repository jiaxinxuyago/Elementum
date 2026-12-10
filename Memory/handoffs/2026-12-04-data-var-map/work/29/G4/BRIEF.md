# G4: E2 and J4

Read `work/29/COMMON.md` first. Worktree `scratchpad/wtG4`, scratch `scratchpad/G4/`, notes `work/29/G4/`, ports 5420 to 5439.

Your small batches, defined in `work/21/PLAN.md` (read their sections whole, and sections 10 and 11):
- E2: engine tables of metrics and depth. Variables `code.dayMetrics.STAGE_EN`, `code.dayMetrics.facts`, `code.dayMetrics.labels`, `code.compatMetrics.facts`, `code.compatMetrics.labels`, `code.compatMetrics.TIE_WORD`, `code.chartDepth.STRUCTURE_NAME`, `code.stars.STARS`. Files `src/engine/dayMetrics.js`, `src/engine/compatMetrics.js`, `src/engine/depth/chartDepth.js`, `src/engine/depth/stars.js`. Owner ruling Q35: every key, id and comparison stays in the engine, only the printed words come from the loader.
- J4: Compatibility, Codex, profile, hour finder, chart card (JSX), and by section 10 also `OnboardingSteps.jsx`, `CompatFriendSteps.jsx` and `CompatFriendB1.jsx` (the two words of `energy_current`). The variable and file lists are in the plan's J4 section.

Wave 1 already marked several of your variables `dev_only` (`code.dayMetrics.facts`, `.STAGE_EN`, `.labels`, `code.CompatB1.TIE`, `.WHERE`, `.measuresHead` among them): on main only the dev (DP2) build prints them, and their readers go through `src/content/readingContentDev.js`. Check the map before you plan.

The engine is imported by node tools, the Mentor payload and the push worker's copy. Proof 4 applies in full: the engine goldens (`qa-engine-regression`, `qa-depth-golden`, `qa-almanac-golden`, `qa-heluo`), `npm run datamap:engine -- --quick`, `workers/push/almanacCopy.js` byte for byte, the Mentor payload. If an engine function can be called before the content file is in memory (start-up, a worker, a tool), say how it gets its words.
