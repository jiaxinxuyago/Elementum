# Phase 5 ledger: the dev bar's Schema tab

One line a step. Times are UTC of the container.

- 01 Read the brief, the plan (sections 4 to 7), the rulings, QA S1, preds.js, walk.mjs, the dev bar as it is. Port 5199.
- 02 Baseline build started into the scratchpad (p5/dist-before) for the bundle comparison.
- 03 Throwaway slim copy written, then replaced by Phase 3's tool (hash e62bee08). Throwaway script deleted. schemaPage.js, SchemaTab.jsx written, DevBar.jsx rewired, devVariables.js moved to dev/obsolete (its one importer was DevBar.jsx). Hook in devtools.js. The slim copy is fetched as a file (?url), not imported: the service worker precaches every js chunk, a json file stays out.
- 04 Dev server on 5199. tools/qa-schema-sweep.mjs written. First run ref:advisor: 127 pass, 0 fail, 3 missed (pages of other tiers or a no-hour chart), 320 stops, 330 s. Added short runs (no birth hour twice, the meetings chart) and the check that a sheet names the page under it.
- 05 Full sweep run 1: PASS, 131 pass, 0 fail, 0 missed, 3 not walked, 1 bar, 1637 stops, 11 runs, 570 s (work/5/sweep-run1.log). Then: a second block is shown only for the fields it adds (the templates of one reader overlap), the outline fades by a script animation (the app's reduced motion rules cut a CSS fade short). Full sweep run 2 started.
