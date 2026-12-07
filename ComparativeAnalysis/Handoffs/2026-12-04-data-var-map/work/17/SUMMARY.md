# F18 summary (folder 17)

**Commit:** `d1babd7c` in `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/wt17`, on origin/main `d5aa8c5f`. Local only, not pushed.

## Done
- The seven-section page draws its marks with one component, `Taichi.jsx` (an inline SVG, no file). The light half is marked for a Yang stem, the dark half for a Yin stem. The guided reading now uses the same component, on the dev link only (`MARKS = DP2`, RunSequence.jsx):
  - page 1, the overview: a size 14 mark before the word Yin or Yang (`WithTaichi`), as on the old card The sign.
  - page 2, the element line: one size 18 mark before the whole line, centred beside it, as on the old head card. The old page puts no second mark beside the word inside this line, so neither does this one.
  - page 2, the edge line: a size 14 mark before the word Yin or Yang, as on the old card.
- No word changed: 180 pages on 20 invented charts read the same as main. Every page height is unchanged, so none runs past 390 x 844 (`fit_f18.log`).
- Live: 45 of 45 screens pixel and text identical to main, with a main against main control run that is also identical (`live/compare.log`).
- Map: three icon fields, the variable's pages, the notes, cited lines. Four map steps pass.
- Screens: `shots/sheet_1_overview.png`, `sheet_2_element_line.png`, `sheet_3_edge_line.png` (`shots/INDEX.md`).
- Gates: `gates.log`, `gates2.log` after the rebase.

## Weak
- The old page shows its element-line mark at 17.7px (its flex row shrinks it slightly). Here it is held at 18px. Without that, the larger line shrank it to 12px.
- Seen in passing, not touched: a proof in variables.json (the shares as two sums) says "Line 165 and 166" for the brush strokes. On main those lines are a comment, so that line number was already stale.
