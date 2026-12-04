# Phase 5 ledger: the dev bar's Schema tab

One line a step. Times are UTC of the container.

- 01 Read the brief, the plan (sections 4 to 7), the rulings, QA S1, preds.js, walk.mjs, the dev bar as it is. Port 5199.
- 02 Baseline build started into the scratchpad (p5/dist-before) for the bundle comparison.
- 03 Throwaway slim copy written, then replaced by Phase 3's tool (hash e62bee08). Throwaway script deleted. schemaPage.js, SchemaTab.jsx written, DevBar.jsx rewired, devVariables.js moved to dev/obsolete (its one importer was DevBar.jsx). Hook in devtools.js. The slim copy is fetched as a file (?url), not imported: the service worker precaches every js chunk, a json file stays out.
- 04 Dev server on 5199. tools/qa-schema-sweep.mjs written. First run ref:advisor: 127 pass, 0 fail, 3 missed (pages of other tiers or a no-hour chart), 320 stops, 330 s. Added short runs (no birth hour twice, the meetings chart) and the check that a sheet names the page under it.
- 05 Full sweep run 1: PASS, 131 pass, 0 fail, 0 missed, 3 not walked, 1 bar, 1637 stops, 11 runs, 570 s (work/5/sweep-run1.log). Then: a second block is shown only for the fields it adds (the templates of one reader overlap), the outline fades by a script animation (the app's reduced motion rules cut a CSS fade short). Full sweep run 2 started.
- 06 Full sweep run 2: PASS, 131 pass, 0 fail, 0 missed, 84 second blocks, 2 thin (work/5/sweep-run2.log). Day measures added to the short runs (why.2 then shows on three charts). Journey sweep 17 of 17 and route sweep clean on 5199. eslint . 0 errors. npm run build ok: entry 1,750,585 to 1,750,566 bytes, DevBar chunk 26.57 to 51.07 kB, precache 4485.39 to 4509.30 KiB, the slim copy is a json asset outside the precache. Final sweep (run 3) started.
- 07 Run 3 was cut by a page reload at 12:33 (a git command rewrote DevBar.jsx and devtools.js under the dev server, contents unchanged). The sweep now loads and seeds again when a page loses its hooks. Final sweep (run 4): PASS, 131 pass, 0 fail, 0 missed, 3 not walked, 1 bar, 1 thin, 84 second blocks, 1653 stops, 569 s (work/5/sweep-final.log). Six screenshots read. Dev server stopped. SUMMARY.md written. Done.
- 08 Buddy check FAIL (3 blockers, 9 should-fix, 16 notes). Round 2 started: the unfixed finder, tab and sweep saved in the scratchpad (p5/before). Dev server on 5199 again.
