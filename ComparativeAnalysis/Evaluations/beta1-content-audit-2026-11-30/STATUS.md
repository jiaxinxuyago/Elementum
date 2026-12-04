# Beta 1 content audit · where it stands (2026-12-04)

The coordinator's one-page state. Detail: `RULINGS.md`, `TWEAKS_LANDED.md`, each section's `REPORT.md` and `rescore*/` folders.

## Scores (mean B of 5; the pass line is 3.5 with no MAJOR open)
| Section | First audit | After the rewrite | After the corrective pass | Final pass |
|---|---|---|---|---|
| Domains pages (sample) | 3.73 | 3.57 | 3.93 | landed, not re-scored |
| Seat readings (sample) | 3.70 | 3.73 | 3.93 | landed, not re-scored |
| Blueprint (sample) | 3.60 | 3.40 | 3.23 | landed, not re-scored |
| Stars | 3.54 | 3.73 | 3.73 (two groups) | landed, not re-scored |
| Life Chapters | 3.27 | 3.48 | 3.43 (two groups) | landed, not re-scored |
| Day Master | 3.30 | held | | |
| Your Almanac | 3.05 | held | | |
The re-scores from 2026-12-04 ran on a different model from the first audit and the first re-score (a usage limit), so small differences across that line are not evidence.

## Landed
145 TWEAKs (2026-12-01). Rewrite batches: Stars 227, Life Chapters 313 + 70 new keys, Domains 551 + 39 new keys (2026-12-03). Corrective batches: Stars 169, Life Chapters 223 + 48, Domains 359 + 9 (2026-12-04). Final passes: Stars 113, Life Chapters 77 + 5, Domains 429 + 2 (2026-12-04). Code: the engine batch of 2026-12-01 (ten items) and engine batch 2 of 2026-12-04 (`engine-batch-2/NOTES.md`). Every section gate was tightened to hold what the rulings established.

## On the dev site only, behind `DOM7_LIVE = false` (`Elementum_App/src/liveFlags.js`)
Four Domains composer fixes (two seats in one gate; a pairing not printed again when the state names it; the season bridge; the remedy for an idle 建禄 or 月劫). Release is the owner's word.

## Waiting on the owner
- **STARS-C** (C1 to C7): guests that contradict when they share a slot; a guest as a decade row and a year row; "This decade" under a two-decade label and the fixed decade openers; the title "a helper is on the way"; page length and year rows; order on a card; the page note that explains the system. `stars/rescore/REPORT.md` section 4.
- **LCC-1 to LCC-3:** one act per function repeating down a page; a ground line needed a third time (now written: `.c`); small fixes on sample lines. `life-chapters/rescore/REPORT.md`.
- **DOMC-1 to DOMC-3:** the four Hour deflines and naming sentences that break later rulings; the AU-11 shared sentence on Health; the "add your birth hour" prompts and "No seat" label inside the reading. `domains/rescore/batch-held.json`.
- **ENG-Q1 to ENG-Q3:** the remedy for an idle 月刃; 伤官见官 on the self structures (to the ENG-R review); the no-hour wording of `bond.none_hard` (stored as `bond.none_hard.nohour`, not read yet).
- **DOM7 LIVE:** release the four dev-only composer fixes.
- The trailer question: commits by workers on another model carry that model's co-author line.

## Held, not started
- **Day Master and Your Almanac batches:** their pages are being redesigned by the Beta 1 design session (`DESIGN_PASS_PLAN.md`, 2026-12-03); samples exist (`day-master/samples.json`, `almanac/samples.json`).
- **Content packages the owner ruled on 2026-12-03:** CBR-3 (50 latent edge leads), CBR-1 function part (a line per level of each function measure), CBR-2 (60 fuller month lines), UX7 (a Free portrait for a day and a month).
- Compatibility, the Elemental Draw and the Self-Report: not audited (the Self-Report may be retired, GD14 A).
- ENG-R: the classical review of unusual charts.

## Known gaps
- `domain_note.ahead.Love` is in the station and no chart reaches it (the Day seat counts as a later seat under 48).
- An under-16 reader's current chapter still shows the "Where it lands" heading and board with no lines under them (a screen change, for the design session).
- Paths in older briefs point to `ComparativeAnalysis/Handoffs/…`; several folders moved to `Memory/handoffs/…` on 2026-12-04.
- Nothing from 2026-12-03 or 2026-12-04 was opened in a browser; checks were resolver calls, gates and the build.
