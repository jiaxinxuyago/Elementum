# Life Chapters re-score · consolidated report and corrective batch (2026-12-04)

Four sealed auditors re-scored 120 pages rebuilt after the 2026-12-03 batch (`audit/group-G1.md` to `group-G4.md`). Data: `findings.json` (155 rows, with `byUnit`), `scores.json`, `batch.json` (223 rows), `batch-new-keys.json` (48 new keys, each with its resolver change), `tools/` (sources, build, gates, `last-run.txt`, `measures.json`).

**A defect in the reports:** `group-G3.md`'s score table is a copy of G4's, so G3's per-page scores are missing; its findings and stated means are its own. Per-criterion means are over the 90 pages G1, G2 and G4 scored.

## Scores
| | pages | A1 | A2 | A3 | A4 | A5 | B | C | D |
|---|---|---|---|---|---|---|---|---|---|
| First audit | 111 | 3.40 | 3.59 | 3.35 | 3.98 | 3.58 | 3.27 | 2.69 | 3.28 |
| Re-score, 90 scored pages | 90 | 4.03 | 3.94 | 3.48 | 4.47 | 3.66 | 3.46 | 2.80 | 3.51 |
| Re-score, 120 pages (G3 stated) | 120 | 4.01 | | | | | 3.48 | 2.78 | |
| Under 16: first / re-score | 15 / 19 | 2.20 / 3.32 | | | | | 2.60 / 3.16 | 2.60 / 2.68 | |
| 16 and over: first / re-score | 96 / 101 | 3.59 / 4.16 | | | | | 3.38 / 3.54 | 2.71 / 2.82 | |

Group B: 3.58, 3.55, 3.55, 3.23. Filed: 20 MAJOR, 102 MINOR, 33 TWEAK. Not a pass (B 3.5 with no MAJOR open).

## The corrective batch
| Rule | Rows | What |
|---|---|---|
| 1 Year block | 82 | 51 of 66 landings and 31 of 38 year lines rebuilt; the largest sentence build falls from 85% to 24% of landings |
| 2 Landings that forecast | 11 | |
| 3 Coming decades | 38 | "in that decade" no longer mid-clause |
| 4a Child year lines | 38 new keys | `year.<state>.early`, `.b.early` |
| 4b Domain and manual lines under 16 | 0 | the resolver hides them (LC-B1 option A) |
| 4c Child coming Home line | 10 new keys | |
| 5 Late-life Career | 0 | the resolver: no Career in a current Late Chapter or decade from 65 |
| 6 Formula | 25 | "the energy of" 8.2 → 6.2 a page; "your chart" 10.6 → 8.1 |
| 7 Carry crossing | 7 | |
| 8 No element after "on" | 7 | |
| 9, 10 | 94 | |

Gates with the batch as an overlay: section gate PASS (554 units; 602 with the new keys), Almanac gate PASS (66 landings), law check clean. Per-page check: 110 of 120 clean; the 10 left all repeat "pace" from owner sample lines.

Resolver and gate changes the batch needs, with line numbers: the agent's hand-back of 2026-12-04, kept in `tools/last-run.txt` and summarised in `batch-new-keys.json` notes: child year lines at `chaptersResolve.js` line 172 and in `almanacResolve.js`; hide WHERE IT LANDS and WORKING WITH IT on an under-16 current chapter (lines 108, 147); the child coming Home line (line 145); Career out from 65 (lines 110, 141); the LC-4 gate rule without the draw/lean exception; the `.early` exemption extended to child year and Home lines.

## Needs a ruling or the engine (not fixed)
- (a) One act per function repeats 4 to 10 times a page. Recommended: two or three acts per function, placed by station (loosens LC-B11 A).
- (b) The child landing chosen by the reader's age in that year (`chaptersResolve.js` line 179). Recommended: the reader's age today. In the engine batch of 2026-12-04.
- (c) A ground key needed three times falls back to its first version (6 pages). Recommended: `.c` lines for four keys.
- (d) A chapter and its current decade share a ground line and `.b` goes to the third use. Recommended: count in page order.
- (e) Balanced pages read an element as grow in a chapter and even in a year. To the ENG-R review.
- (f) Directions against the chart's condition on two charts. To the ENG-R review.
- (g) A no-hour reader in her Late Chapter gets no section for it. Recommended: a layout note and the manual line from the current decade.
Left for the owner: two exact tweaks on owner sample lines (`order · year.heavy`, `expression · chapter_domain.Career.release`); "pace" three times on 10 pages.
