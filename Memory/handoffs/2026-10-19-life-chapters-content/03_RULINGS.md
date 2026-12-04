# Life Chapters content: the owner's rulings

## Round 1 (2026-10-19): samples and questions (waiting)

- **Page:** https://claude.ai/artifact/LLaRf2Zzzc6WvZjydWhyYF (source: `round-1/`; `build.mjs` reads `now.json`, the page model dumped by `dump.mjs`).
- **Samples:** `ComparativeAnalysis/Prompts/out/handoff/2026-10-19-chapters-template/samples.json`, 44 units (the golden Steward rewrite, chart B, chart C). `gate.mjs` there (a copy of the depth gate) passes.
- **Questions:**
  - Q1: decade lines, character × pole × tense plus an early line for a lived decade in the Early Chapter (recommended);
  - Q2: chapters read the era and never repeat a seat's domain claim (recommended), with the golden Steward rewrite;
  - Q3: years, this year and the next five across the decade boundary (recommended);
  - Q4: one bond per year, the strongest;
  - Q5: year stars as a chip on the year card;
  - Q6: the age window, confirm;
  - Q7: the closed Hour Gate note, keep with the decades;
  - Q8: the free hook, confirm;
  - Q9: the current decade sits in the reader's current chapter;
  - Q10: keep helping / weighs, every heavy unit ends on what carries the reader;
  - Q11: W5, swap the seat sheet when Life Chapters goes live;
  - S1–S3: approve the golden rewrite and the B and C samples as calibration.

Round 1 was not answered. The owner's direction of 2026-10-21 replaced it (below).

## Owner direction (2026-10-21): energy first

> "Same as the event signature system I just prompted to: … Plus, I want keep the energy as the subject for each life chapter. Instead of using Bazi characters and others, unravel the advise by saying what energy the life chapter carries, and then dive into each domain's, energy manual's advise after that. Always keep the energy as starting the threads of logic. Consider using this structure and come up with the new reading again"

The consequence, as on Your Almanac (its D1 B): on this surface the no-advice rule is lifted. The rest of the prediction law stands.

## Round 2, energy first (2026-10-21): awaiting the owner

- **Page:** https://claude.ai/artifact/1QadK8edjmZsB91oPDZ6Y1 (source: `round-2/`; `energy.mjs` reads every chapter, decade and year through `engine/almanac` (`almanacContext`, `energyMix`, `liftOf`, `groundRelation`, `energyState`), and `build2.mjs` writes the page).
- **The reading:**
  1. the energy (the stem element over the branch ground, its function, grow or release, the lift);
  2. underneath (the Almanac's ground lines);
  3. where it lands (the eight-domain board, then lines for the gate's domain and the two weightiest, saying what the chapter favours);
  4. working with it (the Energy Manual: one line, plus Seek and the decade that brings it, on the current chapter only);
  5. decades as energies (the current one in full, with favours pairs);
  6. years, shared with Your Almanac.
- **Keys:**
  - `ENERGY <fn> · chapter.<gate>.<dir>.<tense>`;
  - `chapter_domain.<Domain>.<dir>`;
  - `chapter_manual.<dir>`;
  - `decade.<dir>.<lived|early|coming>.<a|b>` and `decade.<dir>.now`;
  - `favours.decade.<Domain>.<dir>`;
  - the Almanac's `year.<state>` and `land.year.<kind>.<gate>`.
  - About 326 units in all.
- **Samples:** `ComparativeAnalysis/Prompts/out/handoff/2026-10-19-chapters-template/samples-energy.json`, 50 units. `gate-energy.mjs` there passes.
- **Questions:** L1–L10 (order, characters out, gate-aware energy line, domains chosen, favours voice, lived chapters, the manual, duplicate energies, years shared with the Almanac, the visual pieces); R1–R4 carry round 1's Q3, Q9, Q6–Q8 and Q11; S1–S2 the samples.

## Round 1 rulings (owner 2026-10-21, after the round 2 page): "Q1 A … Q11 A, S1 A, S2 A, S3 A"

These answer the round 1 page. How they carry into the energy-first round 2:
- **Carried as ruled:**
  - Q3 A = R1 A: this year and the next five;
  - Q4 A: the strongest bond only;
  - Q5 A: year stars as a chip;
  - Q6 A, Q7 A, Q8 A = R3 A;
  - Q9 A = R2 A: the current decade sits in the reader's current chapter;
  - Q11 A = R4 A: the seat sheet swaps when Life Chapters goes live.
- **Carried into the energy keys:**
  - Q1 A: the `.early` decade line;
  - Q2 A: a chapter never repeats a seat's domain claim;
  - Q10 A: every heavy unit ends on what carries the reader.
- **S1–S3 A:** the round-1 samples are approved as calibration for the voice. Under the energy-first direction they are source material, not keys.
- **Still open:** round 2's L1–L10 and its S1–S2.

## Round 2 rulings (owner 2026-10-21): "L1 A … L10 A, R1 A … R4 A, S1 A, S2 A"

All rows were ruled as recommended:
- L1: the order energy, underneath, where it lands, working with it, decades, years.
- L2: no character names and no Chinese characters in the reading text.
- L3: gate-aware chapter lines.
- L4: the gate's domain plus the two weightiest.
- L5: statements of what a period favours.
- L6: no advice for lived chapters.
- L7: the manual line plus Seek and the decade that brings it.
- L8: a/b decade variants.
- L9: year lines shared with Your Almanac.
- L10: the Almanac's visual pieces.
- R1–R4: as round 1.
- S1–S2: the round-2 samples approved.

## The build (2026-10-21), dev site only

- **Corpus:**
  - 377 units, written by seven sealed writers against `ComparativeAnalysis/Prompts/out/handoff/2026-10-21-chapters-energy/` (`BRIEF.md`, the worklists, `gate.mjs`, `approved.json` = the ruled samples).
  - Read in full and gated together: openings, tense, the prediction law, no character names, no five-word run within one energy (frames excepted, within a sentence), none shared with THE DOMAINS.
  - Add 14 `.b` year lines, because years come in pairs of one element.
- **Station:** `TEMPLATED/tpl_chapters.json` (adopted with provenance by `tools/build-chapters-content.mjs --adopt`). Its REA_16 §2c row is `station:TEMPLATED.units`.
- **Module:** `src/content/depthChaptersEnergy.js`.
- **Code:**
  - `src/components/reading/chaptersResolve.js` (reached through `resolveChapters` when `CHAPTERS_ENERGY`);
  - `src/components/journey/ChaptersViews.jsx` and `chapters.css` (reached through `ChaptersPage` when the model is the energy one);
  - JourneyStage passes a Stars door for the year star chips (Q5 A), and its seat sheet shows the chapter's energy line (W5, R4 A) under the same switch.
- **Checks:**
  - 480 real charts plus the three review charts resolve without error, with 0 draft units;
  - the export check, the voice audit (69 rows), the fixtures, the blend clashes, the depth and almanac golden checks and the build all pass;
  - an audit surface: `pages.mjs --surface chapters`, 75 pages, with 42 units no sampled chart reaches listed as unreached.
- **Going live:** the owner's call. elementum.life keeps the round-1 page until `CHAPTERS_ENERGY` is set to true.

## Going live (owner 2026-10-21): "Switch it on elementum.life"

`CHAPTERS_ENERGY = true` in `src/components/reading/chaptersResolve.js`. The energy-first page and the seat sheet's energy chapter line (W5) are on elementum.life. Next, retire the round-1 path (`depthChapters.js`, the old body of `resolveChapters`), `DecadePage.jsx` and `LifeChaptersDetail.jsx` (A4).

## Section content audit (2026-10-21): awaiting the owner

- **Brief:** `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/BRIEF.md`, R1.
- **Records:** `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/` (`STATE.md`, `AUDITOR_BRIEF.md`, `pages/`, `audit/`, `findings.json`, `tweaks-applied.json`).
- **Report:** https://claude.ai/artifact/FkWXmmASh6EeMP9N4YR3cc (`REPORT.html`, built by `build-report.py`).
- **Findings:** 141 in all: 17 MAJOR (merged into M1–M9), 76 MINOR and 48 TWEAK.
- **Scores:** mean B 3.13, C 2.39, A1 3.21. No page meets the done line.
- **Done:**
  - 40 TWEAKs applied through the station, with the replaced texts in `__ore`;
  - the year cards follow 立春;
  - the round-1 path is retired.
- **Waiting:** M1–M9 and the MINOR round.
- **M1 (the calculator's luck-pillar start):** about 4% of charts start their decades ten years off. Fixing it is a shared-engine change and needs the owner.

## Section audit rulings (owner 2026-11-14): "M1 A … M9 A, MINOR A"

- **M1:** done by the calculator session on 2026-10-22 (E1, `71cfa96`). Closed on 2026-11-14 with `EXACT_TERMS` on (AM6-ON A, `ENGINE_VERSION` 4). The births left on a solar-term day did not clear: 63 of 3,000 sampled charts (about 2%), all within 23 hours of a 节, still start about ten years off, because the start-age loop compares the birth's date at midnight with the term's date while the month pillar uses the exact instant (`qa/qiyun-near.mjs`). That is engine code, so it is a new owner row, PM_04 LC-M1R.
- **Resolver (`08e57df`):**
  - M3: ground lines by relation and direction;
  - M5: `.late` decades from 55, and Year- and Month-Gate landings for readers from 55;
  - M6: favours skip the chapter's domains;
  - M8: "need" only for the scarcest energy;
  - M9: child lines only for a decade with at least six of its years before 16 (`cb7b7b8`).
- **Polish round (`ea3c04c`):** 464 units (87 new) by six sealed writers under M2–M7, the 76 MINOR proposals and the Almanac's AM1–AM4 (05_TO_LIFE_CHAPTERS). AM3 was also applied as an accuracy fix: release is direction, not quantity. 285 old texts are in `__ore`. Records: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/polish/`.
- **Re-audit (`reaudit/`):**
  - 137 findings.
  - B 3.13 → 3.11. A1 3.21 → 3.41. A2 3.76 → 3.02. A4 4.31 → 3.37.
  - Every ruled check holds. The rewrite traded one tic for another.
  - 49 TWEAKs and a rewritten ground set have landed (`b5cb61a`).
  - Labels are now by age.
- **Report:** https://claude.ai/artifact/C5mHHAkiuw8htbNWvVy3SW. N1–N6 and the 65 MINORs are waiting.

## The Domains dispatch (2026-11-14, the owner's six items)

1. **Re-audit MINORs and TWEAKs:** the TWEAKs were already in. 29 MINORs adopted under PM_04 D2, 30 wait on N1–N6, 5 were already done and 1 (G1-005) asks against the AM3 wording, so it is kept. Ledger: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/reaudit/minors/LEDGER.md`. N1–N6 are PM_04 rows LC-N1 to LC-N6.
2. **M1:** closed; the remainder is LC-M1R (above).
3. **The 20 under-16 keys:** `chapter.year.<dir>.now` and `chapter.month.<dir>.coming` for the five functions, written for a reader under 16 (M9) and gated (`life-chapters/under16/`). 484 units. `qa-reading-coverage`: Life Chapters 0.00% at `--n 600 --from 2010 --to 2026` (23,792 lines) and at `--n 2000` (69,579 lines).
4. **A4:** the `DecadePage.jsx` route is retired. `app-decade` left the route list; the decade tile on Today, the Day page and the Almanac hub always opens Life Chapters (`routeOpen`), an old `#app-decade` link lands on Your reading (`ROUTE_ALIAS`), and the DevBar entry is gone.
5. **The 5 November P0 sweep** (fate, fated, destiny, lucky, fortune, verdict, "expect" as a forecast) over `depthChaptersEnergy.js` and the station: no hits. Every "expect" is other people's expectation or a past fact ("faster than you expected"), not a forecast. `positions.js` was left to Domains.
6. **Records:** PM_02 LC-1, PM_04 §3 (LC-N1 to LC-N6, LC-M1R) and §4 (the MINOR adoption), and the other-pages line no longer lists Life Chapters M2–M9.

## Open rulings put to the owner (2026-11-29, the coordinator's request)

Page: https://claude.ai/artifact/W7bquTC5UEmboefxFd3sdF.

- **The rows put to the owner:** N3, N1, POL (N2, N4 and N6), N5, P1 and M1R. They cover PM_04 LC-N1 to LC-N6, LC-M1R and LC-P1.
- **The 7-day default is not applied.** It would have taken the old option A on the MAJOR rows. The new options instead defer the polish findings to the language pass (H1 A).
- **Note to the coordinator:** `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/FROM_LIFE_CHAPTERS.md`.

## Owner rulings 2026-11-29: "N3 A, N1 A, POL A, N5 A, P1 A, M1R A, F A"

- **N3 A:** 27 grow lines that claimed a lack ("short of", "hungry for", "gone without", "waited for") now use welcome words. Gate --all PASS. Records: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/n3/`; old texts in `__ore`.
- **M1R A:** `calculator.js` counts the luck start from the birth's local solar time to the exact 节 instant when `EXACT_TERMS` is on. `qa/qiyun.mjs`: 3,000 of 3,000 agree with the classical count (was 2,718: 63 about ten years off, 219 a year off). `ENGINE_VERSION` 5, so cached charts recompute. `npm run check` passes, the engine golden is unchanged.
- **P1 A:** the age frames ("Since your late forties") stay.
- **N1 A, POL A (N2, N4, N6), F A:** the rules the language pass writes Life Chapters to:
  - the shared year and landing lines on a "You" spine, never how it ends;
  - "but" only for a real turn;
  - one carry family per function;
  - no possession tails;
  - the energy named first, the sentence rewritten around the reader.
- **N5 A:** every line stays; the shorter view goes to the design director with the compile (note in `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/FROM_LIFE_CHAPTERS.md`).

## The language sample (owner 2026-11-29, relayed by the coordinator): "S1 A, S2 A, S3 A"

- **S1 A:** the batch, on the sample's model. 404 units (the 80 favours chips kept), by six sealed writers, plus 14 fixes at merge. Gate `--all` PASS. Records: `ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/batch/` (BRIEF, REPORTS, out files).
- **S2 A:** the shared year and landing lines were rewritten here. Your Almanac reads them from the same module, so nothing on its side needed rebuilding.
- **S3 A:** the gate checks that the first sentence has the reader in it and names the energy. The old fixed openings are refused.
- **Open items:** `04_OPEN_ITEMS.md`.

