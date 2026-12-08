# S2 progress ledger (tpl_depth and tpl_chapters keys)

- Worktree: scratchpad/wtS2, detached from origin/main.
- Step 1: worktree made, node_modules linked. Reading the brief and the audit next.
- Step 2 (read done): brief, rules, BACKLOG focus, PLAN 1-5 and S2, AUDIT rows, DESIGN 19, SUMMARY 20, templates README.
- Finding: build-depth-content and build-chapters-content copy the whole candidates.units into depth.js and depthChaptersEnergy.js. A new key inside units changes an app module and the dist. So the S2 words go in keys of their own beside units (template shape, as tpl_type · circle), not in units as the audit's suggested key says.
- Risk to report: build-chapters-content --polish / --fix rewrite candidates as { units, __ore } and would drop keys beside units. Not my file to change.
- Shape chosen: whole sentences where the combinations are few, fragments where the code joins clauses with a middle dot (missing_label, rescue_label). Forms grow for stars_claim 1->4, rescue_label 1->2, chapters claim 1->4, decade_label 1->2, year_head 2->3.
- Step 3: baseline live build of main (worktree before any change) in scratchpad/S2/dist_main, exit 0.
- Step 4: scripts/s2code.mjs reads the ten variables' words out of the code by evaluating the code's own expressions (tokens bound to the names). 33 units: stars_claim 4, rescue_label 2, missing_label 7, share 4, when 7 (tpl_depth), claim 4, decade_label 2, year_head 3, years_lock 1, brings 3 (tpl_chapters). Tokens: {god} {start_year} {end_year} {Count} {chapter} {el} {decade_el} {an} {An} {start_age} {end_age} {year} {fn} {last_year}.
- Correction: 37 units in all (24 in tpl_depth, 13 in tpl_chapters).
- Step 5: scripts/write-station.mjs wrote the keys beside units in both station files (with a $provenance row each) and switched the 10 records in variables.json (source station, also = the code place the app reads until R8, R9 or J2, forms and units by the station, NOT_IN_STATION off). Second run changes nothing. Only these 10 records differ from main.
- Step 6: map step 1 exit 0, twin tool exit 0 (md rows of the 37 keys show in tpl_depth.md and tpl_chapters.md), map step 3 wrote 0, --check exit 0. The map tool rewrites the dev-only src/components/dev/dataVarMap.generated.json (generated).
- Step 7: build-reading-content wrote 7,647 units of 204 variables (main 7,610 of 194), --check exit 0.
- Step 8: scripts/proof.mjs -> scripts/proof.out.txt: 37 of 37 new units used, 815 comparisons of the station unit (filled with real values) against the app code's own expression, 0 differences. Main's 194 variables unchanged, out_of_reach the same. Planted break (two words changed in the content file, then restored): 17 differences found, exit 1 (scripts/planted-break.out.txt).
- Next: gates (eslint, npm run check, build, dist compare), then commit.
- Step 9 (director's note): source.also now lists every code place that holds the words, as the audit cites it (work/18/audit.json "app", path relative to src as the map writes paths), read by write-station.mjs from the audit. years_lock also gets EnergyChaptersPage lock (ChaptersViews.jsx:187, same words, found by a search of src). The batch note moved to notes. The provenance rows list the same places. Map steps, content tool, proof rerun: all pass, 0 differences (scratchpad/S2/map-steps.log, scripts/proof.out.txt).
- Step 10: gates pass (eslint 0 errors 91 warnings, npm run check exit 0, build exit 0, live dist byte for byte main's, logs/). Committed 357334f3, rebased on origin/main 148eb38e (notes only), checks still current. SUMMARY.md written. Done.
