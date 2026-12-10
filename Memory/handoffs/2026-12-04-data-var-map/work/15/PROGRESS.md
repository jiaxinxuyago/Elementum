# Builder 15: B19 and B12, the ledger

Worktree: scratchpad/wt15, detached at origin/main 2407d89 (7 December).

## B19
- The engine test is `Elementum_App/tools/qa-data-var-map-engine.mjs` (npm run datamap:engine).
- All six engine axes now list their members in axes.json (STRUCTURE_STATE 87, FAMILY_ENERGY_STATE 17, FAMILY_PERIOD_POLE 13, YEAR_REACTION_FAMILY_STRENGTH 42, PERIOD_LEAD 37, TIME_SPAN 5).
- The test compared cells only when an axis held a list as long as its count (line 223). With no list it fell back to the count without a word. Strays and unmet cells were cut at six.
- Full run before any change (`evidence/engine-before.log`): exit 0, 8 of 8. The dump against the lists (`evidence/dump-vs-map.txt`): on all six axes no stray cell and no unmet member.
- Changed: an axis the test proves must list its members, or it fails. Each axis compared cell by cell, every stray and every unmet member named. DOMAIN_MEASURE names a differing measure. DOMAIN_MEASURE_BAND compared cell by cell (measure by band).
- Full run after (`evidence/engine-after.log`): exit 0, "on 8 of 8 axes the cells the engine reaches equal the members the map lists, cell for cell". No disagreement.
- Break tests. Map side, a scratch copy of the source with PERIOD_LEAD mark.gate renamed mark.door, TIME_SPAN's list taken out and one DOMAIN_MEASURE_BAND member changed: quick exit 1 with 4 differences, full exit 1 with 5 (each cell named). Engine side, a copy of src with `mark: 'gate'` made `mark: 'door'` (src/engine/almanac/index.js:166, the case of 7check S3): full exit 1, stray mark.decade and unmet mark.gate.
- Map steps 1 to 4 exit 0 (wrote 0). eslint 0 errors, 91 warnings. npm run check exit 0. npm run build exit 0, no dev bar in dist, no file under src changed.
- Commit 720fc09 (local).

## B12
- REA_05 is `Reading/Documents/REA_05_Generation_Architecture.md`. No GENERATED marks, and no tool writes it (grep of tools and the prompt harness). So the document is edited by hand.
- Section 1: item 4 (the map, its generated pages, the cards, the templates), a line in item 2, a sentence in the sync law. Section 2: the anatomy of a template and a card. Section 3: the two tool rows and the four map steps. Sections 4, 5 and the metadata untouched.
- Every cited path checked on the tree.
- Map steps 1 to 4 exit 0 (wrote 0). eslint 0 errors, 91 warnings. npm run check exit 0. npm run build exit 0.
- Commit c989c34 (local). Main still 2407d89 at the end, no rebase needed.
