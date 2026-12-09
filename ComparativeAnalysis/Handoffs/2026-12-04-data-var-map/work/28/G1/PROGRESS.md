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
