# F12 progress ledger (builder 3, folder 16)

- Worktree wt16 at origin/main 2407d89. node_modules linked.
- INVENTORY.md written (14 blocks only on the seven-section page).
- Read both pages: DayMasterPage (MergedViews.jsx:107-200, JourneyStage.jsx:985-1001) and RunSequence (RunSequence.jsx:90-241, JourneyStage.jsx:1013-1021), and the map pages reading.daymaster.* and reading.dm.*.
- Found: on elementum.life the name is not a door at all (V5Views.jsx:74 draws the button under DP2 only). There the Archetype chip of TypeChips opens the seven-section page through the same onFirstReading. Under DP2 the chips are not drawn, so onFirstReading is the name alone.
- Door: JourneyStage.jsx onFirstReading now goes to 'run' under DP2, 'daymaster' otherwise. Dev door `__journeyGo('daymaster')` added (IS_DEV_TOOLS only) so the seven-section page stays reachable on the dev link for the comparison.
- Room: measured every page at 390 x 844 on 20 invented charts (scripts/fit.mjs). A page fits up to about 578 px. With the paintings folded, the line page ran 31 to 87 px past the screen, the nature page up to 42, page 4 with "Try this:" up to 52. So no painting is folded and the condition card is not folded. Final layout: no page runs past the screen on any of the 20 charts (fit_dev.log).
- Fold under FOLD = DP2 in RunSequence.jsx: page dmr-pline after page 1, the element heading on page 2, page dmr-pnature after page 2, page dmr-ptype at the end. The reading is 9 pages on every chart tried.
- Map: scripts/update_source.py then scripts/fix_doors.py. Three page templates (reading.dm.line, .nature, .type), one field on reading.dm.core, the next card moved from reading.dm.energies to reading.dm.type, doors and notes said again, variables list the pages. Four map steps pass (139 pages, 1074 fields).
- Sweep tool (tools/qa-schema-sweep.mjs): the three new classes told, and the seven-section page reached by its dev door. scripts/schema_check.mjs: the Schema tab names the right page on all 75 stops (schema_check.log).
- eslint 0 errors, 91 warnings (baseline).
- Builds without dev tools: no DevBar, data-devbar or dataVarMap. Live captures (scripts/live.mjs through run_live.sh): 45 screens a run (catalogue, every card of the Day Master page, every card from the seal, as Free, Seeker and Advisor), 390 x 844 at scale 2, clock 5 Dec 2026 10:00. Main against F12: 45 of 45 pixel identical, texts identical, three times (wt16, wt16b, ff14).
- Control runs of main against main: main2 and main71 each differed from main on one tier's captures, in text anti-aliasing only (texts identical). Every render a branch run made was also made by a main run (live/allpairs_summary.txt).
- Main moved twice while I worked (c15d6df, 71ab0b9), both times only notes under ComparativeAnalysis. Rebased: the commit is ff14ac5 on 71ab0b9. The main build at 71ab0b9 is byte identical to the one at 2407d89, the F12 build after the rebase byte identical to the one proved. Live captures rerun on both rebased builds (main71, ff14).
- Map citations: 57 cited lines of RunSequence.jsx and JourneyStage.jsx carried to where they now stand (scripts/shift_lines.py).
- Dev build shots (scripts/run_dev.sh): 81 screenshots and 8 sheets in shots/, index in shots/INDEX.md. Name door and seal door give pixel identical pages (27 of 27, doors_same.log). Schema check on the final dev build: 0 wrong (schema_check_devbuild.log).
- Gates after the rebase (gates.log): eslint 0 errors 91 warnings, four map steps 0, npm run check 0, builds 0, worktree clean. Frozen as ff14ac5, not pushed.
