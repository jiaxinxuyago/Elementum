# F12 check: ff14ac5 on 71ab0b9

Checker of builder 3's commit. I read the code first and formed my own view, then read work/16. I checked in my own worktrees (ff14ac5 and 71ab0b9) on ports 5240 to 5244. Both are removed and every server is stopped. Evidence: `evidence/` in this folder.

## Verdict: PASS WITH NOTES, one must fix

The app change does what Q13 asks, it holds on the dev link, and the live site does not change. The one must fix is the landing: the commit does not rebase clean on current origin/main (58cf45f).

## Must fix

1. **Rebase conflicts on origin/main 58cf45f.** `git merge-tree --write-tree origin/main ff14ac5` reports conflicts in two source files, one hunk each, plus the generated files.
   - `Reading/Database/datamap/variables.json`, the proof of the EL_HZ variable. Main has `journeyData.js:30` (right, EL_HZ is on line 30 in every revision). F12 has `journeyData.js:29` (the old wrong number) and `RunSequence.jsx:68` (right). Take 30 and 68.
   - `Reading/Database/datamap/obsolete.json`, the DEFLINE row. Main has `journeyData.js:128` (right). F12 has `JourneyStage.jsx:844` (right after F12). Take 128 and 844.
   - Then run the four map steps to write again `dataVarMap.generated.json`, `_generated.json`, `REA_03_generation_schema.xlsx`, the template READMEs and the documents. Do not hand merge those.

## Should fix

1. **One bare line number was not moved.** The same EL_HZ proof says HAN prints beside the core energy's name "(line 144)". At ff14ac5 line 144 of RunSequence.jsx is `const bpLink`. The print is now line 183. The builder's tool moved `File:N` citations only. I searched every `(line N)` in the map source that names JourneyStage.jsx or RunSequence.jsx: this is the only one that moved.

## Notes

1. **The claims fallback overflows page 3.** When the stem's baseline nature equals the band's nature, page 3 shows the claims, the recognition and the behaviour. I forced that branch in my own worktree (runNature set to the baseline, then reverted) on 5 charts. No line is read twice: the recognition leaves page 2 and "You might notice" leaves page 4, as `claimsOnCore` says. But page 3 then runs 49 to 78 px past the screen (`evidence/fit.txt`, devfb rows), with the new element heading line on it. Today no chart reaches this branch: all ten stems have a nature for all three bands (420 missing keys, none of them concentrated, balanced or open). If a band ever loses its nature, the page runs over.
2. The seven-section page shows the as line only when there are lines to notice. The fold shows it always. Every stem has the lines, so the words on screen are the same.
3. The edge line loses its taichi marks, and the paintings and the plate are not folded. The builder lists both for the owner (FOLD.md).
4. The fold code ships in the live bundle, gated at run time. In the live build `DP2` is the constant `!1`, and `RunSequence` is mounted only under DP2. The `daymaster` case sits in `devGo`, which is null without dev tools, and `__journeyGo` is undefined on the live build.
5. `__setTier` and `__seedBirth` do not exist on the live build, so the live build can only show a signed-out Free reader. I compared Seeker and Advisor on the dev build in its before view (DP2 off), which runs the same live code paths with the dev hooks on.

## Evidence by item

**1. Live site unchanged.** Pass.
- Live builds (no VITE_DEVTOOLS) of 71ab0b9 and ff14ac5: 332 files each. With the hashes taken out, three files differ: `appCore.js` (the fold, gated), `appCore.css` (one selector, below) and `sw.js` (its revision hash). `evidence/dist_diff.txt`.
- Served both and walked 4 invented charts (one Balanced), 3 runs each: the catalogue, the Day Master page from its live door (the Archetype chip, read as one page so all seven sections are in the text), the seal reading (as one page), and app-day, app-year, app-guidance, app-pillars, app-profile, app-compat. 72 screens: text identical on all 72. Pixels: 2 screens differ, by anti-aliasing and a plate still fading in. The same kinds of difference show base against base (6 screens). `evidence/live_compare.txt`.
- Dev build, before view, Free, Seeker and Advisor, the same 72 screens: text identical on all 72. Pixels differ on 5 screens by at most 3 levels in a channel (anti-aliasing). The tiers took effect (the year page text differs between Free and Advisor).
- Diff read: every behaviour change sits behind `DP2` (the `onFirstReading` door, the RunSequence props, which are passed only inside the `V5_LIVE && DP2` branch) or `FOLD = DP2`, or in `devGo`. A path where the live site could differ: none found. Flipping `DP2_LIVE` releases it, as intended.

**2. Dev build, DP2 on.** Pass.
- The name (`.v5-iddoor`) and the seal both open screen `run`, reader `run`, "1 of 9", the same nine pages, from a fresh start (2 charts each). The new last page's two doors work: "Who completes your chart?" opens compatibility, "Replay your first reading" opens the replay.
- 22 invented charts, all ten stems, Free with Advisor or Seeker: 788 folded lines (element line, recognition, manifesto, the footnote, the edge, the element heading, the as line, the notice lines, the contrast, the type eyebrow, the mode, the need, the step, the circle, the type line, the two doors) are each found word for word in the seven-section page's own render for the same chart, read through the dev door `__journeyGo('daymaster')`. 0 not found. A sample of 16 traced to `content/ladder.js`, `content/reading/readingContent.js` and `content/mergedReading.js` (`evidence/sample.txt`). The type eyebrow and the type line are built from the chart and match the seven-section page.
- Doubles: no line twice on a page or on two pages next to each other, on all 44 walks. Also none in the forced claims fallback (note 1).
- No italic on the new pages (computed font style, 3 charts).

**3. Fit at 390 x 844.** Pass. 22 charts: Underfueled, Overfueled and Balanced (Balanced chart 1995-05-13 16h, its type page shows the type line). No page scrolls on any walk. The tallest are page 6 at 569 px and page 3 at 566 px. `evidence/fit.txt`.

**4. The CSS change.** Pass. Built CSS differs by one rule on live and on dev: `.jny .dmr-p4{...}` became `.jny .dmr-p4,.jny .dmr-ptype{...}`. The class `dmr-ptype` appears only on the new page in RunSequence.jsx. Page 4 keeps the same rule.

**5. Map source.** Pass, with should fix 1. The four map steps exit 0, the third writes 0, the check agrees (139 pages, 1074 fields). The tree is clean after them. 46 moved `File:N` citations pair up in the diff, and each points at the same line of code after the move as before. Over all citations into the four changed files, the set of cited lines is the same before and after, plus 3 new citations for the new pages (the back row, as the older pages cite it). The short schema sweep (`b:free` on the dev build): the 15 Day Master pages pass, among them reading.dm.line, .nature and .type.

**6. Gates.** eslint 0 errors, 91 warnings. `npm run check` exit 0. `npm run build` exit 0. The live build has no DevBar, data-devbar or dataVarMap (0 files). Rebase: fails, must fix 1.

**7. Prose.** Pass. The added code comments, map notes and the commit message have no em dash, no semicolon, no italic and no hedge. The UI words on the new pages are labels the seven-section page already shows. FOLD.md and SUMMARY.md are clean. One small thing: PROGRESS.md writes `__journeyGo` outside backticks, which Markdown can read as bold.

## Re-check after the rebase: fb03b0a on origin/main 58cf45f

**Verdict: PASS.** The must fix and the should fix are done, and nothing else changed. Evidence: `evidence/recheck/`.

1. **Range diff.** `git range-diff 71ab0b9..ff14ac5 58cf45f..fb03b0a`: the app code diff (journey components and the sweep tool) is byte for byte the same in both commits. The range diff touches only the map source, the generated files and the documents. No conflict marks are left. The EL_HZ proof reads `journeyData.js:30`, `RunSequence.jsx:68` and "(line 183)". The DEFLINE row reads `journeyData.js:128` and `JourneyStage.jsx:844`. All four point at the right line. The four map steps exit 0, the third writes 0, `--check` exits 0, and the tree is clean after them, so the generated files are what the tools write.
2. **The Advisor seal screens.** Live builds of 58cf45f and fb03b0a, Advisor through a mocked session, the clock on 5 December 2026, two invented charts, 7 cards each, captured three times on each build. Texts are identical in every run. fb03b0a runs 1 and 3 match main pixel for pixel. Run 2 of fb03b0a differs on the 7 cards of one chart, at low weight over the whole card (`crop.png` shows no visible change). It differs the same way from runs 1 and 3 of fb03b0a itself, which is the same build. Main against main matched 3 of 3. This is noise from a render run, not a change. The app code is identical to ff14ac5, and the seal on the live site does not reach the fold.
3. **Gates.** eslint 0 errors (91 warnings), `npm run check` exit 0, `npm run build` exit 0, and the live dist has no DevBar, data-devbar or dataVarMap (0 files).
