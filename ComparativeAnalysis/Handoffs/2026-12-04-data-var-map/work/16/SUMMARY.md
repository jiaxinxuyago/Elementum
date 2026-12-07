# F12 summary (builder 3, work/16)

**Commit:** `ff14ac5` in `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wt16`, on main `71ab0b9`. Local only, not pushed.

## Done
- **Inventory**: `INVENTORY.md`. 14 blocks only on the seven-section page.
- **Door** (DP2 only): the name on the catalogue opens the guided reading, as the seal does (`JourneyStage.jsx` `onFirstReading`). On elementum.life the name is not a door at all (`V5Views.jsx:74`). There the Archetype chip still opens the seven-section page. The seven-section page stays in the code. On the dev link it opens from the dev door `__journeyGo('daymaster')`.
- **Fold** (`RunSequence.jsx`, `FOLD = DP2`): page 2 holds the element line, recognition, manifesto, what a Day Master is and the edge line. Page 3 gains what the core element is. Page 4 holds the as line, You might notice and the contrast. Page 9 holds the type, the step, the circle and its two doors. No word was written and no new style was added (one selector was widened so page 9 lays its ground as page 4 does). No page runs past a 390 x 844 screen on 20 invented charts. Places and reasons: `FOLD.md`.
- **Map**: three page templates (`reading.dm.line`, `.nature`, `.type`), one field on `reading.dm.core`, the next card moved to the last page, the doors and notes of both readings said again, and 57 cited lines moved. The four map steps pass (139 pages, 1074 fields). The sweep tool now knows the new pages.
- **Live proof**: 45 screens a run (Free, Seeker, Advisor). Main against F12 is pixel identical 45 of 45, three times. `live/`
- **Owner's screenshots**: `shots/` (start with `shots/sheets/`, index `shots/INDEX.md`).
- **Gates**: `gates.log`, all pass.

## Not done, for the owner (`FOLD.md`, last section)
1. The nature painting, the edge painting and the plate: no room on any page, and they are art this reading does not have.
2. The taichi marks.
3. Through your five energies: left on the energy pages (DMR1).
4. How you run. The step "Try this:" does not fit on page 6.
5. The reading is now nine pages, not six.

## Weak
- Two control runs of main against main differed on one tier's captures, in anti-aliasing only. All three F12 runs matched the first main run exactly.

## After the check (work/16check/CHECK.md, PASS WITH NOTES)
- **Must fix, done**: rebased onto origin/main `58cf45f`. The new commit is **`fb03b0a`**. Two source hunks were resolved by meaning. variables.json, the EL_HZ proof: `journeyData.js:30` (main) and `RunSequence.jsx:68` (F12). obsolete.json, the DEFLINE row: `journeyData.js:128` (main) and `JourneyStage.jsx:844` (F12). Generated files were taken from main, then the four map steps wrote them again (exit 0, the third wrote 0, `--check` agrees, 139 pages and 1074 fields).
- **Should fix, done**: the EL_HZ proof now says "(line 183)", where HAN prints beside the core energy's name.
- **Note, done**: the claims fallback on page 3, which runs 49 to 78 px past the screen, is now item 6 of the owner's questions in FOLD.md. No chart reaches it today.
- **Gates** (`gates2.log`): eslint 0 errors and 91 warnings, `npm run check` exit 0, both builds exit 0, the live build has no DevBar, data-devbar or dataVarMap, and the worktree is clean.
- **Live compare against the new main** (45 screens: catalogue, Day Master page, seal reading, Free, Seeker and Advisor). In the first F12 run, the 7 Advisor seal captures came out in an alternate render. That render is byte for byte the one a main build made in run main71 (`live/allpairs_58.txt`). The F12 rerun is 45 of 45 pixel identical to main, and texts are identical (`live/compare_main58_fb03b.txt`).
