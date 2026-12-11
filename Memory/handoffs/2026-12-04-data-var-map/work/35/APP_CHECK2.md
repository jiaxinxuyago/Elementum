# Q49 app batch: the second check, of a8c0db87 (work/35/APP_CHECK2.md)

Saved by the director, 11 December 2026. Checker's verdict: **pass with mends.** Nothing drawn changes while every unit is present. F1, F2 and F4 done, F3 partly.

- Reran drafthits N=3000 base and branch, with and without ELM_DOM7: e6a58e98 and 707edce0 on both sides, 0 throws, 0 drafts, 0 misses, 0 bad strings. SANITY=all on the branch: 561,869 missing units counted (main 559,660), 0 throws.
- Coverage tools from copies without the real birth: pass normally, exit 1 with every unit missing, and name the keys in a partial test.
- Live capture compare reproduced (23,907 screens, 9 timing). The four rewalks text-identical.
- eslint 0 errors, the three --check tools ok.
- `misses` is read by no view, not in the Mentor payload, not stored, not sent to any worker.

## Findings
1. **F3 incomplete (low, documentation):** about a dozen prose citations in `datamap/pages.json` right on main are wrong on the branch (Stars notes into depthResolve.js, `pair` in chaptersResolve.js, DepthViews 282 and 481). The recount checks a line only when a code name follows it. Sent back as a docs-only mend.
2. **Leftovers when units are missing (low, cannot happen today, recorded, not mended):** an empty `lc-years` div when every year line is missing (ChaptersViews.jsx:186); the Seeker lock names next year if this year's line is missing (ChaptersViews 126, 215, 187, 278); the By year tab button stays over an empty body if every year line is missing (DepthViews 275, 300, 283, 331); the old month view's "N loud days" counts days with no headline (AlmanacViews 490).
3. **Info:** the coverage tools over-count a little when units are missing, because `misses` is filled before the page merges rows. They still fail correctly.
4. **Info:** the proof script checks copies of the view conditions, not the views. The resolver drops are covered by the model hash instead.

The checker's files are in the scratchpad folder S/Q49D.
