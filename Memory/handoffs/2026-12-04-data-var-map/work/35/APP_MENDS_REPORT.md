# Q49 app batch, ruling 2 mends: builder's report (work/35/APP_MENDS_REPORT.md)

Saved by the director, 11 December 2026, from the builder's final message (condensed, figures unchanged).

Branch `q49-app`, two commits on origin/main 8c995aee: 622018eb (ruling 2, rebased from fd9ae406) and a8c0db87 (mends F1 to F4 of APP_CHECK.md). Not pushed. Tree clean.

## Two things the builder reported first
- **The real birth 1995-04-29 was computed in the first round.** The brief (APP.md) told the builder to run `npm run check`, and these of its parts compute it: qa-engine-regression, qa-pillar-crosscheck, qa-depth-golden, qa-almanac-golden, qa-birth-instant, qa-heluo, qa-selection-fixtures, qa-domains-coverage, qa-year-coverage, export-reading-templates --check, qa-data-var-map. They print or write nothing of the birth beyond their pass lines. In the mends round only the 19 parts that never compute it were run (list in S/Q49A/gates/safe.txt). The fault is in the director's brief, which named `npm run check` whole.
- origin/main also carried the tools batch (e2da1b2c, ae9f5614, fc1a2445, b4ad4f11). The rebase conflicted only in generated map files: main's copy taken, map steps run again.

## The mends
- **F1:** each resolver keeps `misses: [keys]` (depthResolve.js:66-72 `missed`/`said`/`kept`, chaptersResolve.js:46-51, almanacResolve.js `MISS`). No view reads it. `qa-domains-coverage.mjs` counts `B.misses`, `qa-reading-coverage.mjs` counts every `misses`. SANITY=all: drafthits N=300 main 63,106 / branch 63,329, N=3000 559,660 / 561,869, qa-domains-coverage (copy without the real birth, n 100) 3,913 / 3,929, qa-reading-coverage Stars gaps 2,327 / 2,393, other sections equal. 0 throws.
- **F2:** DepthViews labels "In plain view." / "Inside." only with rows, the structure, seen and pairings plain cards only with a body, By year shows nothing (no "No year left…") when years exist but every line is missing. Stars: a guest, arriving guest or year row with no reading is dropped by the resolver. Chapters: `out.manual` through `said()`, a year with no line is dropped. Almanac: `ahead` and `marked` no longer filtered in the resolver (loud-days count stays the count of days), rows with no headline filtered in the views, "Days to plan around" drawn only when some row has a headline, "Next loud day" takes the first day with a headline, AlmanacMonthB1 skips rows with no headline. Not changed on purpose: the decade rows' head line (drawn on main without a reading for most decades).
- **Item 3:** 'your own strength' removed. `fill` leaves a line out when a slot has no word.
- **F3:** map proof sentences cite today's lines, GLOSS and STAR_GLOSS notes say no code reads them since Q49, `code.positions.GATES` notes the four life_draft forms are read by no code. Recount 0 stale, 0 moved.
- **F4:** drafthits.mjs saves its hash and counts. Results in S/Q49A/proof/.

## Proof: page models, main against branch (`misses` stripped)
| N | ELM_DOM7 | Charts | Models | main | branch |
|---|---|---|---|---|---|
| 3000 | no | 3,027 | 57,756 | e6a58e98 | e6a58e98 |
| 3000 | 1 | 3,027 | 57,756 | 707edce0 | 707edce0 |
| 30000 | no | 30,022 | 570,661 | 7a9ebe43 | 7a9ebe43 |
| 30000 | 1 | 30,022 | 570,661 | 73c0c9c4 | 73c0c9c4 |

Every run: 0 throws, 0 drafts, 0 misses, 0 bad strings, `guards_hit` 0 for every new view guard. SANITY=all: 0 throws, 0 bad strings.

## Capture compare (full, capture logic 6, 27 cases, 3 tiers)
- Live, B31/live against W1/gate/Q49BL: 23,907 in both, 23,898 the same, 9 differ, 2 only in B, all known timing types. Rewalk both sides against origin/main 8c995aee (Q49BR{A,B}{1,2,3}a): 46 of 46 the same. **Pass.**
- Dev, B31/dev against Q49BD: 30,475 in both, all the same. One screenshot over 1% (c13 seeker app-draw Domains Family 15.95%), rewalk with shots 120 of 120 the same, largest pixel difference 0.09%. **Pass.**

## Gates
eslint 0 errors (90 warnings, as main). Map steps: wrote 13, twins ok, wrote 0, --check ok. build-reading-content --check and sync-md-to-station --check ok. The 19 parts of npm run check that never compute the real birth exit 0. qa-domains-coverage and qa-reading-coverage from copies without the real birth: PASS, 0 gaps. Both builds pass.

## Dist sha1s
| Build | a8c0db87 | origin/main 8c995aee |
|---|---|---|
| live | ae910d49a5a3c9e9baafc7a786c2df74ccf45d47 | 25ec03ae |
| dev | 4f8e72652e0b14a8846a10f775c2dea1c58ceaa4 | 29fca272 |

## Not done
Rulings 1 and 4 wait on the owner. The dev "before" view row "pair to write" (AlmanacViews.jsx:215) stays.
