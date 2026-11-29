# Domains, the Energy Blueprint and the seat readings · Pre-Beta Gate 1 (2026-11-29)

For the coordinator's tracker and the Beta 1 kickoff (`ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md`).

## Gate 1: done

**Content ruled.** Every Domains ruling the owner has made is landed and live (record `03_RULINGS.md`). This session has no open content ruling.
- R1–R17, G1 and MN (the rulings round, 2026-11-14).
- S1 (the Blueprint rules, live).
- DOM-P1, DOM-P2 and DOM-FW2 (no line dates the reader by age or uses "luck").
- DOM-H1–H6 and DOM-L1–L19 (the humanized-language pass, 2026-11-29).

**The humanized-language pass (owner H1 A, H2 A) landed through the station.** The old text is in `__ore.retired_2026-11-29_humanized`, with a `$provenance` row per field. Record: `ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/`.
- **624 lines** were rewritten by twelve sealed writers and passed the batch gate together:
  - 555 seat-reading lines across the 70 seats (turn lines, shadow and health lines, relations, domain readings, teasers);
  - 69 Blueprint season readings.
- **19 sample lines** landed exactly as the owner saw them. L14 is version 2, without "luck".
- **16 H6 lines** were rewritten after a second read of 103 flagged lines in the rest of Domains and the Blueprint. The other 87 pass.
  - "Bond" and "guest" there mean a relationship and a visitor.
  - The Blueprint's labels decode its chart words.
  - One line is not shown anywhere.
- **Two fixes after landing:**
  - one negative-parallel sentence caught by the voice audit;
  - one "Expect …" forecast caught on the final read.

**The language net, before and after.** It is a net, not a verdict:

| Surface | Before | After |
|---|---|---|
| Seat readings | 561 | 67 |
| Domains | 30 | 17 |
| Blueprint | 136 | 71 |

On reading, the lines it still flags pass. The net does not count an imperative as the reader acting, and it does not know the decoding-page rule.

**Checks, all clean on the landed tree:**
- batch gate (`--complete`): 624 units;
- Domains rulings gate over the whole Domains + Blueprint corpus: 1,030 units, nothing outstanding (the R16 residual is gone);
- voice audit: 71 registry rows enforced;
- `export-reading-templates.mjs --check`: 253 files in sync;
- `npm run check`: every generator in sync;
- `npm run build`;
- `qa-reading-coverage.mjs --n 1200`: every line on every section written for 1,203 charts.

**Commits:** 13572a2, 9f9a6a3, 00c705d, a458b54, 7549880, and the landing commit that carries this note.

## Items left open, for the Beta 1 kickoff

1. **The voice-audit bans are not added yet.**
   - Words: fate, fated, destiny, lucky, fortune, and the forecast "Expect …".
   - **Status:** Domains, the Blueprint and the seat readings are clean of them in shown text. The remaining "expect" uses are everyday ("what your family expected").
   - **What adding them needs:**
     - every section clean;
     - the bans scoped to shown fields;
     - the forecast ban must catch "Expect" said to the reader, not "expected".
2. **Hidden `life_chapter` lines.** 62 of the 70 in `src/content/positions.js` still carry "Expect" or "fortune". No screen shows them, because Life Chapters reads its own station. Retire them to `__ore`, or rewrite them if a screen ever shows them.
3. **Absolutes (never, always, nothing, nobody).**
   - The humanized checklist lists them as banned. The voice audit does not enforce them.
   - 271 shown lines still carry them, all ruled in earlier rounds: Domains 93, seat readings 126, Blueprint 52.
   - The batch's new text has none.
   - **Owner decision:** if the ban is law, this needs a batch. If it is the checklist's shorthand, nothing to do.
4. **No sealed re-audit since 2026-10-21** (mean B 3.01). The rulings round, DOM-P1/P2/FW2 and the humanized batch are not re-scored. Brief: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/BRIEF.md`.
5. **A Stars unit still dates the reader.** `STAR yangren · reading.hour.coming` opens "From your late forties". It is Stars' unit, in `TEMPLATED/tpl_depth.json`.
6. **The R4 doubtful cases.** Six season conditions read from the classical sources are open to another reading (`research/qiongtong-conditions.md`, "Doubtful cases"). This is an engine question for the owner.
7. **The two Domains gates are not in `npm run check`.**
   - They live in handoff folders: the rulings gate (`2026-11-14-domains-rulings/gate.mjs`) and the batch gate (`2026-11-29-domains-humanized/gate.mjs`).
   - So a later edit to Domains content is not gated automatically. Only R16 is, through `tools/qa-domains-shape.mjs`.
   - Moving the rulings gate into `tools/` is the fix.
8. **The main bundle is 2.21 MB.** The precache limit was raised to 3 MiB to keep it offline. A code split would bring it back under the default.
9. **Three seats where two unchanged station lines share a five-word run.**
   - `piancai_month_stem` defline and teaser;
   - `pianyin_month_branch` reading and teaser;
   - `bijian_hour_stem` reading and teaser.
   - Both lines reach the seat model (`positionsResolve.js:59`). Check whether they show on one card before rewriting either.
10. **14 depth units no screen reads:** `GOD … · chapter_decade.*` ×7 and `GOD … · year_line.*` ×7 in `TEMPLATED/tpl_depth.json`. Retire them to `__ore` when the file is next regenerated.
11. **The language net misreads some shapes,** the same as the Almanac's item 8.
    - It misses imperatives as the reader acting.
    - It flags "is the" when the reader is the subject.
    - Its system-word list catches plain senses: a board seat, a tree's roots, family bonds.
    - The coordinator's checklist could say so.
12. **The Blueprint's 30 season-need lines** pass test 5 through their labels. They remain the page's most compressed text, so the design pass could judge them on the phone.

## After Beta 1

Nothing here needs this session. Every item above has its record in the repository, so this session can be closed after this note.
