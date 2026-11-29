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
3. **Absolutes (never, always, nothing, nobody): closed.** The owner ruled on 2026-11-29: "Absolutes are checklist shorthand, not law." The 271 earlier lines stay, and no batch is needed. The coordinator is asked to correct CHECKLIST.md §4.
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

## Status after the owner's "Do the ten remaining items now" (2026-11-29, later the same day)

| # | Item | Now |
|---|---|---|
| 1 | Voice-audit bans | Still open, as before: added once every section is clean. |
| 2 | Hidden `life_chapter` lines | **Done.** All 70 retired to `__ore.retired_2026-11-29_unshown` (no screen shows them: the chapter energy line replaced them, W5); station field null; `positions.js` entries removed; REA_16 row RETIRED (70afc17). |
| 3 | Absolutes | **Closed by the owner:** shorthand, not law. The coordinator corrected the checklist (986d8d2). |
| 4 | Re-audit | **Done.** Eleven sealed auditors on 472 pages; mean B Domains 3.44 (3.23), Blueprint 2.84 (2.68), seat readings 3.33 (first audit); 44 MAJOR, 281 MINOR, 219 TWEAK. 248 TWEAK changes landed through the station (42def1e, 3ab74e3). Sixteen rulings for the owner: AU-1 to AU-16, https://claude.ai/artifact/BkYQfBRiukVBC9yMZMMvym. Record: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/`. |
| 5 | The Stars line | **Closed, no change:** STAR-HS1 A rules ages into Stars' sentences. |
| 6 | R4 doubtful cases | **With the owner:** fifteen cases (not six), R4-1 to R4-15, https://claude.ai/artifact/11eQHMmEXHe6VauefzpAge. The re-audit adds one (BC-029: 戊寅 庚 half coded), which belongs with R4-15. |
| 7 | Domains gates in `npm run check` | **Done.** `tools/qa-domains-gate.mjs` runs the rulings gate (`tools/domains-gate/`) over 1,030 units (5dadbc1). |
| 8 | Bundle | **Done.** The content ships in its own chunk: main 1.08 MB, content 1.23 MB; route sweep clean (5dadbc1). |
| 9 | Three overlapping seats | **Done.** The three teasers rewritten (5dadbc1). |
| 10 | Unshown depth units | **Done.** 41 retired: GOD year_line ×7, GOD chapter_decade ×7, POSITION chapter ×9, and the 18 STAR units `depthStars.js` overrides (70afc17). |
| 11 | The language net | **Done.** It counts imperatives, reads "is the" with the reader, passes plain senses; 4 of 2,008 lines flagged, each passing on reading (d99cf86). |
| 12 | Season-need lines | **With the design pass** (P6), and now also AU-6. |

**Reader-visible changes since the Gate 1 note**, for the design director's recapture: the three teasers (item 9); the 248 audit fixes (seat readings, domain beats, Blueprint state notes, season readings, rescue and bond lines, the no-hour label "gates", the Social note "your social life"); the depth station's apostrophes. No layout changed.

## The sixteen AU rulings (owner AU-1 to AU-16 A, 2026-11-29): where they stand

The owner's two answers on timing differ (all sixteen now in this session; AU-PLAN A in the coordinator session: AU-1, AU-3, AU-4, AU-10 now, the other twelve for Beta 1). Until the owner settles it, the coordinator's interim rule holds: land what both answers agree on.

| Ruling | State | Where |
|---|---|---|
| AU-1 band | **Live** (0f66bfd) | `pairings.js` ruleStrength |
| AU-3, AU-4 | **Live on every surface** (8e1355a): 198 units, 150 seat fields, 34 Domains units, 14 new bond versions; enforced in npm run check (`qa-domains-gate.mjs --au=3,4`, `qa-seat-gate.mjs --au34`) | station `__ore.retired_2026-11-29_au` |
| AU-10 gap row | **Live** (1344914) | `depthResolve.js` |
| AU-5, AU-8, AU-11, AU-14, AU-16, AU-7 engine | **Live** before the timing question arose (1344914, 419682b, 304c90a); the coordinator was told, and any the owner names can be reverted | |
| AU-2, AU-6, AU-7 notes, AU-9, AU-12, AU-13 versions, the rest of AU-5 | **Drafted and gated, not landed.** One command lands them: `python3 ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/land.py`, then add `--au` to the Domains gate and drop `--au34` from the seat gate in npm run check | drafts `out-*.json`, worklists `w-*.json`, brief `BRIEF.md`, open questions `FOLLOWUPS.md`, all in that folder |
| AU-15 | Kept as is (the ruling) | |

With every draft laid over the station, the Domains gate (all AU rules) shows 2 problems, both AU-9 (one "first home" too many across Year Family beats; one "than you went in" in a TG_PATTERN line), and the seat gate passes all 650 units. `FOLLOWUPS.md` lists what the writers found outside their lists, the engine-only findings and the lines worth a second look.

## After Beta 1

Nothing here needs this session. Every item above has its record in the repository, so this session can be closed after this note.
