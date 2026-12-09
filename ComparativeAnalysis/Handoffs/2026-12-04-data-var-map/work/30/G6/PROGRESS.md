# G6 progress

RESUME: done. The check's mends committed, head e1bce9aa, gates and proofs pass, SUMMARY updated. Waiting for the director.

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
- Map free text, one commit each: e0ef5de3 (count source lines GRID, YEAR_ANIMAL, RARITY), e37f07ca (25 fixed labels that are variables), 3c03580d (BOND_KIND why :330), add99625 (K2_FUNCTIONS FAMILY_FN), 02042042 (joined notes in the past).
- 2a8032c1 GATE_ZH retired to gates.json __ore (script work/30/G6/scripts/retire-gate-zh.mjs). 0534c94d three level aria labels read code.MetricBars.stand_words (proof 312 cases 0 differ). Found: GATE_OF (chartDepth.js:25) is read by no file, but ChaptersViews.jsx:148, 227 and domainsResolve.js:144 type gate names in sentences not in source.also: switching GATE_OF alone would wrongly take the GATES lock off. Listed for the director.
- POOL_DOORS check committed. ElementalDraw and Codex element switch tried and reverted: DayPage.jsx:62, :122 (and other screens) print engine element keys as words, never listed in source.also, so the ELEMENTS lock must stay. Listed for the director.
- Gates on 25c627f9 all pass (logs/gates.txt). Proofs: render 8,019 live and dev 0 differ, proof 7 exit 0, proof 8 as M2 (two export keys on purpose, 0 of 1,439,840 leaves with them aside), proof 5 planted breaks named. Dists kept at scratchpad/G6/dist_g6_live and dist_g6_dev. Base tree scratchpad/G6/wtBase kept for the checker.
- Rebased onto 25538569 (head e3241b1e): 9 stops in generated files only, rewritten by tools. Gates, render, proof 7, proof 8 pass again. Live dist tree f73965aa (unchanged), dev 95aec217. Dist diff in SUMMARY.
- Check mends: S1 05227f04, S2 fa5213fc, S3 072a4c2f, dc14c335, e1bce9aa. Gates, renders, proof 7, proof 8 pass on e1bce9aa. Live dist 80b25f19, dev 9d6b67a2.
