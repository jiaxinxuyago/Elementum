# Builder 15: B19 and B12, the summary

Worktree `scratchpad/wt15` on origin/main 2407d89. Two local commits, not pushed:

| Item | Commit | Files |
|---|---|---|
| B19 | `720fc09` | `Elementum_App/tools/qa-data-var-map-engine.mjs`, the comment of `Elementum_App/tools/datamap/members.mjs`, one row of `Reading/Database/datamap/README.md` |
| B12 | `c989c34` | `Reading/Documents/REA_05_Generation_Architecture.md`, sections 1 to 3 |

## B19: the engine test compares the cells

The test is `Elementum_App/tools/qa-data-var-map-engine.mjs` (`npm run datamap:engine`). Since B16 all six engine axes list their members. The test compared cells only when a list was as long as the count, fell back to the count without a word otherwise, and cut each list of cells at six.

Now:
- An axis the test proves must list its members. No list, or a list of another length than the count, fails with its own line.
- Each axis is compared cell by cell. A cell the engine reaches that the map does not list fails (in the quick run too). A listed member the engine never reaches fails in the full run. Every such cell is printed on its own line.
- `DOMAIN_MEASURE` names a measure that differs. `DOMAIN_MEASURE_BAND` is compared cell by cell: each member `<measure>=<name>_<band>` against the measures `domMeasure` returns by the members of `LEVEL_BAND`.
- The closing hint asks which side is wrong first, and says not to change the map to hide an engine fault.

**Disagreements between the engine and the map: none.** The full run on main reaches 87 of 87, 17 of 17, 13 of 13, 42 of 42, 37 of 37 and 5 of 5 members, with no cell outside the lists (`evidence/engine-after.log`, `evidence/dump-vs-map.txt`). The test cannot see F16: the shares of the five elements are no axis it proves. F16 is untouched.

Proof the test catches a difference:
- Map side (`evidence/brk-map-full.log`): a member renamed, a list taken out, a band member changed. Exit 1, five differences, each cell named.
- Engine side (`evidence/brk-eng-full.log`): in a copy of `src`, `mark: 'gate'` made `mark: 'door'`, the case of 7check S3 that passed before B16. Exit 1: stray `mark.decade`, unmet `mark.gate`.

Weak: the `STRUCTURE_STATE` list was made from the dump of this same run (B16), so for that axis the test guards against change, not against an error present on the day the list was made.

## B12: REA_05 names the map, the cards and the tool

No tool writes REA_05 (no GENERATED marks, no writer in `Elementum_App/tools` or the prompt harness), so the document was edited by hand. Changed only in sections 1 to 3:
- Section 1, item 4: `Reading/Database/datamap/` and its four files, its generated pages (REA_03's blocks, `REA_03A_Data_Variable_Map_Pages.md`, REA_01's two blocks, the workbook, the dev bar's copy), the axis cards (station folders, `00_NAMED/` linked from REA_01's table, `00_NEW_AXES/`, `00_AXES.md`, `by_variable/00_INDEX.md`), the per-variable `*.template.json` files. Item 2 says the twin tool writes the map's files as its last step. The sync law points to the map steps.
- Section 2: a cut-short template example and its four slot states, and a line on cards.
- Section 3: the rows of the twin tool and of `build-data-var-map.mjs`, then the four steps in order.

Every cited path exists. The old text keeps its em dashes. The new lines have none.

## Gates (each commit)

Map steps 1 to 4 exit 0, wrote 0. eslint 0 errors, 91 warnings. `npm run check` exit 0. `npm run build` exit 0, no dev bar in `dist`. No file under `src` changed. Logs in `evidence/`.
