# B35 report: the harness's chart reader repaired (Q48). Builder's report, saved by the director.

Commit 91e2d941 on `q48` (on ecbd581c, F19). Proofs in scratchpad/B35/proof/.

## Cause
1. `chart.mjs:19` imported `poolDoors` and `buildCarryModel` from journeyData.js, which exports neither. Lines 72 to 74 called them.
2. `resolveDayMasterReading` is now `(stem, chart, band = null)` (readingResolve.js:133) and returns only `{ nature }`: the gift and shadow trios retired (owner 2026-10-17). It takes no doors.
3. Once the reader ran, `handoff.mjs --chart` stopped on `band.self_card.face`: the station retired `self_card` to `__ore.retired_2026-10-17_band_card`, and lib.J strips `__ore`.
4. Both removals are older than the clone's history (2026-11-29).

## What replaced each function
- `poolDoors` and the old selection: `journeyData.buildMergedModel(m, chart).faces` (journeyData.js:1046 to 1061), one face of the stem's door-tagged pool per energy, shadows through a friction, gifts through the rest. Drawn by RunSequence.jsx ("How am I running?"), Grow rows `g.seek`, Release rows `g.ease`. The door is the row's `fnKey`.
- `buildCarryModel`: `journeyData.buildDiagnosisModel(m)` (journeyData.js:887). Its `lead` is the old carry lead word for word. `ease.sentence` and `seek.sentence` exist nowhere in the app now: the reader returns null for both.

## Diff (2 files, +26 -9)
- `ComparativeAnalysis/Prompts/chart.mjs`: imports `buildMergedModel` and `buildDiagnosisModel` (and `J`, `STEMS` from ./lib.mjs, no cycle). `resolveDayMasterReading(stem, chart, m.band)` as both screens call it. `doors`: the merged model's faces on the rows the page draws, `{ door: fnKey, volume, el, isCore, excess }`, the same shape as before. `selected.gifts` and `.shadows`: `{ phrase, door, face }`, the face being the station's own key on the pool item with that phrase. `carryCard`: `{ lead: buildDiagnosisModel(m).lead, ease: null, seek: null }`. Every other output key unchanged.
- `ComparativeAnalysis/Prompts/handoff.mjs`: the two P4 self_card fields and `cards/STEM_BAND.self_card.md` are written only where the station still holds self_card (no stem now).
- Every app import in Prompts/*.mjs and audit/*.mjs checked against current exports (scratchpad/B35/check-imports.mjs): nothing else broken in the chart path.

## Proofs (the golden chart and 1995-04-29 never run)
1. `node chart.mjs ding-weak xin-earth`, sheet and `--json`: rc 0.
2. `node chart.mjs --birth 1988-03-14T09 --location Shanghai --gender female`, sheet and `--json`: rc 0.
3. In a scratch copy of the tree (filed runs never written): `assemble.mjs --reach ding-weak` 55 rows and `xin-earth` 52 rows, each equal to the filed manifest's live rows (filed 70 and 67 less 15 retired each). `--plan`, `--chart` (two fields), `--run` of the two filed manifests (55 and 52 prompts, retired rows skipped), `handoff.mjs --chart ding-weak --pass blind` and `--chart xin-earth --pass benchmarked`: all rc 0.
4. The app's own screen path (Vite SSR loader, RunSequence.jsx and ReadingDayMasterCard.jsx rendered with react-dom/server, the drawn chips, Grow and Release rows and `.dx-lead` read back) against the reader, on six invented births (1988-03-14T09 Shanghai f, 1979-11-02T22 Beijing m, 2003-07-21T05 Guangzhou f, 1966-01-08T14 Chengdu m, 1991-09-30T03 Shanghai m, 2010-12-25T20 Shanghai f): chips, gifts, shadows, doors, carry lead and nature all equal.
5. `selftest` on the live-row manifests and on 2026-09-21-comparison.json runs to the end (its PASS and FAIL are the gate's verdicts on current station originals).

## Gates (91e2d941)
eslint 0 errors, `npm run check` rc 0, `npm run build` rc 0 with dist 25ec03ae (unchanged), tree clean.

## Not done, for the director
- No live screen draws these values today: RunSequence mounts under DP2 only, and ReadingDayMasterScreen is a fallback MERGE_V1 redirects.
- `selftest.mjs` on the FILED ding-weak-all.json stops at `D13.k2overview.水_七杀.meta.json`: it does not skip retired rows the way `--run` does since B31.
- `lib.mjs` FIELDS still lists `STEM_BAND.yourNature_desc+self_card`, so band prompts ask for a retired field (selftest marks D06/X06 self_card EMPTY).
- `ComparativeAnalysis/Prompts/audit/pages.mjs` imports five content files B26 G6 deleted (domains.js, depth.js, depthChaptersEnergy.js, almanac.js, depthStars.js).
- Old text: the `ding-weak` label says "one Order door" (the chart shows three shadow doors now), `describeChart` prints ledger rows as word/undefined (since October), handoff's facts line says "the other nine pool items" as a fixed count.
