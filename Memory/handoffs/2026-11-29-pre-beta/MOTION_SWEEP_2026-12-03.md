# MO2 · motion sweep ledger

Owner 2026-12-03: "Do a sweep pass on all the motion, transition, fades and animations of the app, make sure all the interactions and transitions are as smooth as possible from the web app, no glitches and blinks are allowed."

Detector: `detect.mjs [normal|reduce] [filter] [--sheet name]`, server on 5182. One line an interaction. Flags: BLINK (A,B,A frames), REV (the screen moves back toward where it was), FLASH (a frame far emptier than both ends), LATE (a change after 120 ms of stillness), SHIFT (layout shift), SNAP (scroll moves after paint), IMG (picture not decoded when shown), TAB (tab bar moved), LONG (task over 100 ms), SEAM (a loop's jump), RM-* (motion under reduced motion).

## Log
- Run 1, normal motion, 105 interactions: 64 flagged. Classes: (A) every route and tab change cuts the old page in one frame, shows bare paper, then fades the new page in (ink 0.04 to 0.07 of the ends for 100 to 150 ms). (B) Almanac and compatibility page turns drop to 0.17 to 0.47 ink for 33 to 50 ms. (C) journey reader turns were not measured: the helper pressed a hidden reader's button. (D) long tasks 100 to 160 ms on several entries, to be re-read on a production build. (E) late pops: today > guidance 700 ms, guidance > reading 4 pictures late, Day Master turn 2 one picture late. (F) Mentor screen shifts layout twice (0.022).
- Fix 1 · page turns. `V5Reader.jsx` + new `shared/viewTurn.js`. The reader swapped the page then replayed it from opacity 0, so the old page cut and the paper sat bare 33 to 67 ms. Now the turn runs inside a view transition: the old page melts as the new one slides in. Before: dip 0.11 to 0.27. After: no flag.
- Fix 2 · screen and tab changes. `App.jsx` setScreen + `motion.css`. The old screen cut in one frame and the new faded from nothing (ink 0.04 for 100 to 150 ms). Now the change runs inside a view transition and the arriving screen keeps only its 6 px settle (`el-screen-settle`). The hash is set in the same step.
- Fix 3 · the year's contents jump. `AlmanacDayB1.jsx` jump(): the stand-in that pressed the reader's buttons page by page raced the reader's own turn. Removed, the reader's `lf-goto` does it.
- Fix 4 · the reading stage's first screen faded twice (its own arrival animation inside the route's). `JourneyStage.jsx` finishes that animation before first paint.
- Fix 5 · an overtaken transition's promises rejected unhandled (a page error). Silenced in `viewTurn.js`.
- Open after these: late pictures on the reading catalogue (flaky big step at 33 ms on a tab change into Your reading), decade pictures late 269 ms, Day Master page 2 picture late, the Guidance hub's change at 683 ms, the Mentor's layout shift, tile to reading inside the Almanac and compatibility (cut then build), long tasks to re-read on a production build.
- Fix 6 · the bright wash. The browser's default cross-fade adds two half-clear layers. Measured on tab changes into Your reading and Guidance: a darker frame at 16 ms, an over-bright one at 33 ms (step 0.155, reversal 0.05), and a one-frame blink at the end on compat > profile. `motion.css` now keeps the new page whole underneath and fades the old page's picture off the top. After: step 0.014 to 0.017, no reversal, no blink.
- Fix 7 · tile to reading and back. Almanac day, month, year (`open`, `turnPage`), compatibility (`open` in CompatB1.jsx) and the reading stage (`goScreen` in JourneyStage.jsx) change inside a view transition. Before: a cut then a page built from bare paper (ink 0.38 to 0.50 for 33 to 50 ms, step 0.075 to 0.105), and "back" was an instant cut. After: steps 0.012 to 0.039, no flag.
- Fix 8 · late pictures. `viewTurn.js` picturesReady(): the old page is held (240 ms at most) until the pictures the reader is about to see are decoded, for page turns, tile opens and screen changes. Before: 4 pictures one frame late on the way into Your reading, 1 picture 152 ms late on Day Master page 2.
- Not defects, by reading the code: the Guidance hub's change at 470 to 700 ms is its once-a-session nudge (`GuidanceHub.jsx`, the reel slides 64 px and back to show that it slides, off under reduced motion). The Mentor's layout shift (0.022) is its greeting streaming in word by word. The revelation passes through white by design (`mo-whiteout`).
- Detector corrected: pictures on a stage screen that is waiting out of sight, or below the fold, no longer count as late (the decade tile's flag was this).
- Fix 9 · the sheet's button into an energy's page (`goElement` in JourneyStage.jsx) set the screen itself and cut in one frame (step 0.117). It now melts like every other screen change.
- Run on a production build with the design switch on (`VITE_DEVTOOLS=1 vite build`, preview on 5187), normal motion, 105 interactions: 0 blinks, 0 flashes, 0 reversals, 0 snaps, 0 late pictures, 0 loop seams. Left: the revelation's first task 278 ms, the Guidance hub's mount 112 ms (delay before the change starts, nothing blinks), the hub's nudge and the Mentor's stream (designed), Blueprint has no page to turn for Seeker.
- Fix 10 · every reading that opens. Found under reduced motion, where nothing hides it: the reader counted its pages one frame after first paint, so every section showed stacked for a frame and then snapped to page one (layout shift 0.042 to 0.077 on energy pages, function pages, a domain, Life Chapters, the year's three readings, both compatibility readings). `V5Reader.jsx` now counts before first paint. After: 0.000 on all ten.
- Detector corrected: under reduced motion an animation that the global rule ends in 0.001 ms can be caught "running" in one sample. It now needs three frames to count.
- Fix 11 · taps during a melt. While a view transition runs, a tap lands on the document and was lost (measured: `elementFromPoint` returns HTML for the whole transition, and the journey sweep's first-run step failed on it). `viewTurn.js` now ends the melt at once and hands the tap to the control under the finger when it is one that stays put (the reader's turn buttons and tap zone, a tab, a back row). Tested on the build: three taps 90 ms apart turn three pages, two tabs 80 ms apart land on the second, a stray tap is let go. `tools/qa-journey-sweep.mjs` waits out a melt before it reads the birth wheel.

## Final state (2026-12-03)

| Interaction class | Count | Before | After |
|---|---|---|---|
| Screen and tab changes (tabs, hub tiles, routes, Codex, first run steps) | 24 | old page cut in one frame, bare paper (ink 0.04 to 0.07) for 100 to 150 ms | step 0.017 at most, no flag |
| Page turns, every reader | 45 | bare page (ink 0.11 to 0.27) for 33 to 67 ms | no flag |
| Tile to reading and back (Almanac, compatibility, energy tiles) | 16 | cut, then built from bare paper (ink 0.38 to 0.50, step 0.075 to 0.105). Back was an instant cut | step 0.012 to 0.039 |
| Sheet button into an energy page | 1 | cut, step 0.117 | melts |
| The year's contents jump | 1 | flash 0.227 and a reversal | clean |
| A reading opening (seen under reduced motion and on browsers with no view transitions) | 10 | layout shift 0.042 to 0.077 | 0.000 |
| Pictures arriving after their page | 3 | 4 pictures one frame late into Your reading, 1 picture 152 ms late on Day Master page 2 | 0 |
| Bright wash in the browser's default cross-fade | found while fixing | step 0.155, reversal 0.05, one blink | gone |
| Loops (the relation marks, the wheel's WM1 loop) | 2 | no seam | no seam |

Flagged: 64 of 105 on the first run. 7 of 105 on the production build after, none of them a blink, a flash, a reversal, a snap or a late picture.

Gates after the last edit: eslint 0 errors, engine regression matches golden, build, `npm run check` exit 0, journey sweep 17 of 17, route sweep clean. With the design switch off the old pages render and the old motion is unchanged (the cut and fade still measure as before), so elementum.life is untouched.

## Still open

1. Browsers with no view transitions (Safari before 18, Firefox before 144) keep the earlier cut and fade. Nothing else changes for them. Fix 10 does reach them.
2. Delay, not a blink: the revelation's first task is 278 ms on the production build and the Guidance hub takes 112 ms to mount. The old screen holds still for that long after the tap.
3. In the stage's readers (energy, function, Day Master, a domain, Life Chapters, Stars) the Next button sits under the text, so it moves when two pages differ in height (layout shift 0.006 to 0.013 a turn). The Almanac and compatibility pin it. Pinning it in the stage touches the page-fitting code and was left alone.
4. Designed, left as they are: the Guidance hub's once-a-session nudge at 0.7 s, the Mentor's greeting streaming in (layout shift 0.022), the revelation passing through white.
5. Not measured: the Blueprint's page turns (Seeker has no second page), the compatibility add-a-person steps (being rebuilt).
6. Dead rule left in `almanacDayB1.css`: `.alp-jump` (the class is no longer set).

## Files changed (no git run)

New `src/components/shared/viewTurn.js`. Edited `src/App.jsx`, `src/styles/motion.css`, `src/components/journey/V5Reader.jsx`, `src/components/journey/JourneyStage.jsx`, `src/components/dashboard/almanac/AlmanacDayB1.jsx`, `AlmanacMonthB1.jsx`, `AlmanacYearB2.jsx`, `src/components/dashboard/tabs/CompatB1.jsx`, `tools/qa-journey-sweep.mjs`.
