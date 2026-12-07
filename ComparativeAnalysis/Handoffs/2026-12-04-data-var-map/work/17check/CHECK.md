# F18 check: d1babd7c on d5aa8c5f

Checker of the F18 commit (owner Q28, "Add the marks"). I read the diff and the code first and formed my own view, then read work/17. I checked in my own worktrees of d1babd7c and d5aa8c5f in the scratchpad, on ports 5260 to 5263. Both worktrees are removed and every server is stopped. Evidence: `evidence/` in this folder.

## Verdict: PASS WITH NOTES

The marks are the old page's own component, at the old sizes, with the same Yin and Yang choice, in the same places. No word changed, no page runs past 390 x 844, and elementum.life does not change. Nothing must be fixed.

## Must fix

None.

## Should fix

None.

## Notes

1. **The element line mark sits at the middle of a two line heading.** The new line is the page's 22px heading and wraps to two lines on every chart, so the mark, centred by `align-items:center` as on the old page, sits between the two lines (13.4px below the centre of the first line). The old page uses the same rule: its 14px line fits on one line for most stems, and where it wraps (The Blade, The Field) its mark also sits at the middle of the block. Same rule, a different line. `evidence/shots/1972-11-2-22_free_name_1_dmr-pline.png` against `..._old_elline.png`.
2. **Mark size on the element line.** The new page holds the mark at 18px (`flex:none`). The old page shrinks it to 17.7px when its line wraps (The Field). The builder lists this.
3. **A stale bare line number, older than this commit.** The proof of the takes in and spends measure in `variables.json` says "Line 165 and 166 draw each as a brush stroke". The brush strokes were on lines 220 and 221 on main and are on 227 and 228 now. The builder lists it as seen and not touched. It can go with the next map change.
4. **The 丁 edge line holds a lowercase "yin".** `WithTaichi` marks only the capitalised word, so that word has no mark here, exactly as on the old page.
5. On the dev build the seal opens the reading where the reader left it, so after the walk from the name it reopens on page 9. I walked every page from the name door, which mounts the same `RunSequence`.

## Evidence by item

**1. The diff and the marks.** Pass.
- App change: `RunSequence.jsx` (import, `MARKS = DP2`, three guarded expressions) and two rules in `runSequence.css` for `.dmr-elline`, a class drawn only inside the `FOLD = DP2` block. Each mark is behind `MARKS ? ... : <old expression>`. `RunSequence` itself mounts only under DP2. In the live bundle `MARKS` is the same imported DP2 binding as `FOLD`.
- Component: `Taichi` and `WithTaichi` from `Taichi.jsx`, the ones `DayMasterPage` uses (MergedViews.jsx:123, 134, 178). Sizes: 18 with class `dmp-tai` on the element line, 14 (the `WithTaichi` default) in the overview and the edge, as the old page. The gap between mark and word: 12px on the element line (6px gap plus 6px margin, as merged.css), 4px in running text (the shared `.tai-word` rule).
- Old page against new reading on the dev build, 16 invented charts covering all ten stems (8 Yin and 8 Yang charts: The Candle, The Rain, The Jewel, The Vine, The Field and The Blade, The Oak, The Ocean, The Sun, The Mountain). For each line the new mark's class (yin or yang), size, the word after it and its rendered SVG equal the old page's: 48 marks, 0 mismatches. One mark before the element line, one before the Yin or Yang word of the overview, one before the Yin or Yang word of the edge, on both pages. `evidence/marks_compare.txt`, `marks_compare_b.txt`, `stems.txt` (every stem's overview and edge hold one capitalised Yin or Yang).

**2. No word changed.** Pass. Dev builds of main and F18, the guided reading walked from the name door: 252 pages (9 pages, 12 charts as Free and Advisor, 4 more as Free) and the 28 seal screens, 280 in all. innerText of the screen and textContent of the page identical on all 280, page order the same. `evidence/text_fit.txt`, `text_fit_b.txt`.

**3. Fit.** Pass. The same 16 charts: 12 Underfueled, 3 Overfueled, 1 Balanced. No page scrolls, no page ends below the footer. Every page height equals main's. The tallest is page 6 of 9 (dmr-p4) at 569px.

**4. Live site.** Pass.
- Live builds (no VITE_DEVTOOLS) of d5aa8c5f and d1babd7c, 334 files each. With hashes taken out, three files differ: `appCore.css` (the two `.dmr-elline` rules), `appCore.js` (the guarded marks, and minifier names) and `sw.js` (revision hashes). `evidence/live_dist_diff.txt`.
- Served and walked with a mocked session as Free, Seeker and Advisor (the tier cache confirms each), 3 invented charts (a Yang stem, a Yin stem, a Balanced chart): the catalogue, the Day Master page from its chip (7 cards) and the seal reading (7 cards). 135 screens per run. Runs: main twice, F18 twice.
- Text: identical on all 135 screens in every pairing. Pixels: main run 2 against F18 run 2 identical on all 135. The other pairings differ on 7 to 22 screens, and the same screens differ between main and main (7) and between F18 and F18 (15): glyph rendering of the heading font and one seal painting between runs. `evidence/live_compare.txt`, `live_compare2.txt`, `shots/live_noise_run1.png`.

**5. Map and gates.** Pass.
- The four map steps exit 0, the third writes 0, `--check` exits 0 ("917 generated files agree"). The tree is clean after them. The new cites (RunSequence.jsx:169, 177, 181) and the moved ones (73, 97, 103, 129, 132, 161, 165, 190, 194, 199, 203, 227, 246, 266) each point at the line they name.
- eslint 0 errors, 91 warnings. `npm run check` exit 0. Both builds exit 0. The live dist has 0 files with DevBar, data-devbar or dataVarMap.
- Rebase: origin/main is now ad4acad6. d5aa8c5f is its ancestor, `git merge-tree` is clean, and the commits since touch only handoff notes, so the generated files stay true.
- Prose: the commit message, code comments and map notes have no em dash, no semicolon, no italic, no hedge and none of the barred words.
