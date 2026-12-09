# G1 ledger (R1, R2, R3, R4, R5 of work/21/PLAN.md): the reading content modules

Builder of G1, 9 December 2026. Worktree `scratchpad/wtG1` from 29903c08 (L0 part 3). Ports 5310 to 5329. Scratch: `scratchpad/G1/`.
Files owned: src/content/{pairs,metrics,tgNames,tgPatterns,stemVariants,compatContent,mergedReading,ladder,k2,dailyGuidance,archetypeSource}.js,
src/content/reading/{readingContent,facesContent}.js, components/onboarding/WelcomeScreen.jsx, components/dashboard/UpgradeModal.jsx.

## Log
- 03:06 UTC: worktree made, node_modules linked. Reading done: RULES, RESUME, BACKLOG from the owner's focus, PLAN 1 to 5, R1 to R5, 8, 10, 11, DESIGN, 20/SUMMARY, 23/PROGRESS tail, the tool header, the J lists.
- 03:50 UTC: tools written in work/28/G1/scripts: dump-exports.mjs (every export of the 15 modules as JSON, functions called on fixed inputs), compare-exports.mjs. Baseline: scratchpad/G1/exports.main.json (taken from wtG1 at 29903c08 before any change, 72 exports).
  Rerun: `node scripts/dump-exports.mjs <wt> scratchpad/G1/exports.g1.json && node scripts/compare-exports.mjs scratchpad/G1/exports.main.json scratchpad/G1/exports.g1.json`.
- Design: a module keeps its export names and key order, holds no word of a map variable, reads `unit()` and throws at load on a missing unit (so npm run check goes red). Tables the map retired (obsolete.json) stay typed.
- FOUND: src/content/compatContent.js is in the first paint (engine/compatibility.js imports it, eslint EAGER_FILES names it). It cannot import the loader. It reads readingContentEager.js, and `tpl_compat · pairs` and `tpl_compat · teaser` join the list EAGER of tools/build-reading-content.mjs (one line of a shared tool, 50 units, the slice goes from 1.4 KB to 7.9 KB, about the size of the typed copy it replaces).
- 03:55 UTC: R1 written (pairs, metrics, tgNames, tgPatterns, stemVariants, compatContent): 72 of 72 exports deep-equal to main. Not committed yet.
- 04:25 UTC: R2 (mergedReading), R3 (ladder), R4 (k2, readingContent, facesContent, dailyGuidance), R5 part (archetypeSource) written. Exports: 72 of 72 deep-equal to main.
- The tone tag (J list of work/24/R2/SUMMARY.md, in my file dailyGuidance.js): scripts/write-tone.mjs wrote FAMILY/*.json candidates.day_relation.tone from the code as it stood at 29903c08 (scratchpad/G1/dailyGuidance.main.mjs), 5 words. scripts/update-map.mjs: source.also places of my files out of 8 records, lock bases out of 4 (RELATIONS 40, PERSONA_READING 50, elementIntro 20, ELEMENT_HOURS 30 = 140 words), K2_FUNCTIONS keeps its lock (engine/almanac/index.js:37 is G3's), RELATIONS 9 forms 45 units. Both scripts are idempotent.
- Map steps after it: step 1 wrote 37, twins, step 3 wrote 0, --check exit 0. Content file 8,715 units of 282 variables (8,710 + 5 tones). lockBase --check: 960 words.
- NOT DONE YET: WelcomeScreen.jsx, UpgradeModal.jsx (R5), the resolver proof, the screen proof, gates, commits.
- CLOCK: the times above this line were guessed and are wrong. By `date -u` the work began at 03:05 and this line is written at 03:32 UTC.
- 03:20 UTC: R5 done (archetypeSource, WelcomeScreen, UpgradeModal read the early slice). Exports 72 of 72, byte for byte (cmp).
- 03:24 UTC: FOUND, must fix: the first live build put reading-content.json, the loader and the core into the `content` chunk (2,343 KB) and the whole chunk into the start-up load (802.71 KB became 3,147.79 KB). Cause: vite.config.js manualChunks is one group under rolldown, and a group takes what its modules import. The size guard stayed green (no chunk was named reading-content).
  Fix in vite.config.js: output.codeSplitting.groups with priorities: readingCore (readingContentCore.js, 30), reading-content (the JSON and the loader, 20), content (the same ten modules, 10).
  Proof: main's source (scratchpad/wtG1base at 29903c08) built with the new rule is byte for byte L0b/dist_main_live (334 files, 0 differ). The director was told by message (G2's positions.js meets the same fault).
- 03:30 UTC: dists built: scratchpad/G1/dist_g1_live and dist_g1_dev (logs build_g1_*.log). Sizes live: start-up 806.23 KB raw, 242.33 gzip (main 802.71, 240.08). content 914.63 KB, 253.72 gzip (main 1,260.01, 356.07). reading-content 1,427.21 KB, 404.39 gzip (new). Dev start-up 806.83 KB (main 803.38). Live markers DevBar, data-devbar, dataVarMap: 0 files.
- 03:32 UTC: THE WALK OF MY BUILD started, detached: scratchpad/G1/run_capture.sh c08 3 (copy in scripts/): live port 5310, dev port 5311, out scratchpad/G1/proof/{g1_live,g1_dev}, logs beside them.
  RESUME after a restart: `setsid nohup bash <scratchpad>/G1/run_capture.sh c08 3 > /dev/null 2>&1 &`. Ended when each log ends with "<name> exit 0".
  Compared against L0's own captures of main (scratchpad/L0b/proof/main_live, main_dev) with its second capture as control (l0_live, l0_dev: the L0 dist is byte for byte main's), same tool, same machine. Those are read, never written. If the code changes, the dists are rebuilt and the walk starts again from nothing (delete scratchpad/G1/proof).
