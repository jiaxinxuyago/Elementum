# G6 progress

RESUME: head see git log. Cleanup mechanical items in progress. Done: B30, members_beside_axis trace, 1 units, loader headers, sizes guard, proof tool header. Next: map free text items (variables.json notes, axes cites, pages.json fixed labels), then the word items.

- 9 Dec: worktree made at b3de6e95. Scratch folder scratchpad/G6.

## Plan (9 Dec)
- Importers of the seven modules: none in src (JourneyStage.jsx:45 names domains.js in a comment only), none in workers (almanacCopy.js names almanac.js in its header). Tools: build-push-copy, qa-data-var-map, datamap/members.mjs, qa-depth-golden, qa-year-coverage, qa-domains-coverage, qa-domains-shape, qa-reading-coverage, qa-measures-spread, export-reading-templates, the generators.
- Step 5 (no word only in a module): scratchpad/G6/scripts/words-kept.mjs, log G6/logs/words-kept.out.txt: every string of the seven modules stands in the station. PASS.
- Commit T1: tools off the modules. build-push-copy reads the content file (sha1 of almanacCopy.js 7edf06b0 before and after). Word tools read the loader. Key tools (qa-data-var-map, members.mjs) read the station's unit tables (the same tables the modules were, proven deep-equal before deletion).
- Commit T2: generators by the plan's table, export-reading-templates to tools/obsolete, package.json check.
- Commit T3: the seven modules deleted, the map's hand kept cites (axes.json count_source, obsolete.json) moved, the four map steps.
- Then the cleanup list, one commit an item.
- Not touched: vite.config.js (its chunk rule names the deleted modules: harmless, listed), the loader, qa-words-same.mjs unless the cleanup list names it.
- T1 4f6d11eb: tools off the modules. almanacCopy.js sha1 7edf06b0 before and after. Station tables deep equal to the modules (G6/logs/tables-equal.out.txt). Tool outputs against the baseline (G6/base-tools vs G6/t1-tools): same, but the printed source names of qa-data-var-map and the time line of qa-reading-coverage.
- T2 8bf75b44: two generators deleted, four and export-reading-templates to tools/obsolete, year tool gates by voice only, npm run check updated. Sandbox: kept adopt paths write the same station (G6/sandbox).
- T3 553bc144: seven modules deleted, axes.json 17 count_source and obsolete.json 2 fields moved by hand, map step 1 wrote 35, step 3 wrote 0, check agrees, no recount warning, content file unchanged, md and lock checks 0.
- npm run check on 553bc144: exit 0, tree clean (G6/logs/t3-npmcheck.log).
- T4 65f221b2: codeCopies.mjs skipped the deleted modules (found by a sync run in scratchpad/G6/wtTest: an md edit of STEM.gifts named dmPools.js as a copy).
- Cleanup B30 5b12ffbf: sync no longer blames the owner when the base has no row, capital letter.
- Cleanup commits: 291fcbd1 (template fault plain line), c311e400 (1 unit), 8dba8104 (loader headers), 37dc0ccf (sizes guard content chunk, selftest 47), then the proof tool header.
- Cite sweep ca1bb192 (free text line cites, 39 fields). Next: map free text items (K2_FUNCTIONS notes, joined notes, BOND_KIND why, axes count_source lines GRID:40 etc, pages.json fixed labels).
