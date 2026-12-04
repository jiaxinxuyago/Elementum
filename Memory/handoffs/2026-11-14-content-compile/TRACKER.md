# Content round · the compile tracker

> **Kept by:** the Day Master session (session_01RJRm3y3yvdzEnvZoX5yTx7).
> **Confirmed:** owner C1 A, 2026-11-14.
> **Why:** the owner, relayed by the Domains session on 2026-11-14: "Let each session notify back to Day Master Diagnosis page which coordinated all the content updates, and it will compile all the content and gather them into the current design. Once they are done."
> **How it is filled:** each section's session sends a done note here; the row records what the note said. A row with no note says so.
> **The compile:** when the notes are in, the content is gathered into the design director's layouts (session_01KJDZ1kMntpuhi1pR192vYL owns layout), then `qa-reading-coverage`, `npm run check` and the build, then the owner sees the result. Anything that changes elementum.life for readers goes to the owner first (PM_04 rule 4).

| Section | Session | State | Last note | Commits | Flags | Coverage (draft lines) | Waits on |
|---|---|---|---|---|---|---|---|
| Domains | session_0157BD3MBKbov3jAMoKYj2nT | GATE 1 DONE (its done note, 2026-11-29): every ruling landed; language batch landed (624 lines plus the 19 sample lines and 16 re-read lines); generators rebuilt; checks clean. Session can be closed | 2026-11-29 (note) | f1fe36b, aa0e475, cc52796, 5bda279, 5c96e97, 13572a2, 9f9a6a3, 00c705d, a458b54, 7549880, 9d8de72 | live, no flag | 0%; R16 breaks on 0.4% of pages (Domains' figure) | Nothing. 12 open items for Beta 1 in `ComparativeAnalysis/Handoffs/2026-10-17-domains/05_OPEN_ITEMS.md` |
| Blueprint | Domains | Rules R1, R2 live | 2026-11-14 | 4f9bcc8 | `BLUEPRINT_RULES_LIVE = true` | 0% | none reported |
| Life Chapters | session_01LKbtNcH4nTofFBwRv1HdHf | GATE 1 DONE (its done note, 2026-11-29): rulings landed (engine luck start from the exact instant, ENGINE_VERSION 5), language batch landed (404 units), checks clean. Session can be closed | 2026-11-29 (`GATE1_LIFE_CHAPTERS.md`) | aeeb979, f5d9989, ac5895a, bb6a6c3 | | 0% (coordinator's run) | Nothing. 10 open items for Beta 1 in `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/04_OPEN_ITEMS.md` |
| Stars | session_01MspmFFbcsCTE5ZhyTBhyBN | GATE 1 DONE (its done note, 2026-11-29): content ruled, language batch landed (182 texts), generated file in sync, checks clean. Session can be closed | 2026-11-14 (done note) | 0224920, 4e9e0d4, a95940b, 80a68ee, d8314c6 | live (`DEPTH_LIVE`), no dev-only flag | 0% | Nothing. 6 open items for Beta 1 in PM_02 STAR-1 |
| Your Almanac | session_01CtFpHCUsMdTUYosYF5mHoy | GATE 1 DONE (its done note, 2026-11-29): content ruled, language batch landed (119 units), generated files in sync, checks clean. Session can be closed | 2026-11-29 (note) | see its note, 845dfc6 | `ALMANAC_LIVE = true`; reminders off (`ALMANAC_PUSH`) | 0% (its run, 1,203 charts × 6 dates) | Nothing. 10 open items for Beta 1 in `ComparativeAnalysis/Handoffs/2026-10-19-event-signature/08_OPEN_ITEMS.md` |
| Day Master surfaces | this session | The Elementum Type, the Day Master page and the revelation on the ladder are live. BR1, BC1, FW1, EF1 applied | 2026-11-14 | e48a66df, 627963b4, and the BR1 commit | `TYPE_LIVE = true`, `RS_LIVE = true` | 0% on the ladder rows, the stem lines, how you run and the type (added to the sweep 2026-11-14). Not measured: the merged-journey fallbacks and band paragraphs, which are not flagged as drafts in code | Owner: fate words batch 2 (to be shown) |

## The coordinator's own run

2026-11-14, `node tools/qa-reading-coverage.mjs --n 1200`: 1,203 charts, 0 threw, every section 0 failing lines (Domains, Blueprint, Life Chapters, Stars, Your Almanac, and the Day Master ladder and type rows).

## Notes

- `src/content/positions.js` is the Domains session's (its note, 2026-11-14). Left there: 7 shown lines with "luck" and 8 in `life_chapter`, which no screen shows. If the owner rules DM-FW2 to cover "luck", Domains applies it.

## Remaining reading content (2026-11-29)

Owner 2026-11-29: "let's make sure all the reading content for all sections are written, ruled, and generated for all the archetypes before we proceed to language polishing." The humanized-language pass (H1 A, H2 A) waits on this list.

Found by scanning the station's `field_status`, null candidates and `draft_` fields, REA_16 §2c, and where each field is read on screen. The other sections' rows come from their notes, not from a scan by this session.

| # | Item | Section | State | Count | Shown today |
|---|---|---|---|---|---|
| 1 | `ELEMENT_PAIR.head`, `.story` (the energy sheet's headline and story between the core element and each energy) | Day Master | Done 2026-11-29 (CC1 A) | 5 + 5 drafts; 20 + 20 to write | Yes: the headline falls back to a generic line, the story is hidden |
| 2 | `ELEMENT_PAIR.head_yin`, `.story_yin` (the same for the five Yin stems) | Day Master | Done 2026-11-29 (CC1 A) | 25 + 25 | Yes: the generic headline, no story |
| 3 | `CONDITION.run_line`, `.run_headline`, `.run_short` | Day Master | Done (CC2 A) | 9 | Yes: the album and "How am I running?" |
| 4 | `tpl_now_line`, `tpl_rx_ribbon`, `tpl_codex_tests` | Day Master | Done (CC2 A) | 3 templates | Yes |
| 5 | `tpl_presence_frames` | Day Master | Retired (CC5 A) | 1 template | No screen reads it now |
| 6 | `STEM.who` | Day Master | Retired (CC5 A) | 1 + 9 | No: the ladder replaced it. Retire or write |
| 7 | `CONDITION.balanced.remedy`, `tpl_pattern_conclusion` | Day Master | Retired (CC5 A); the Balanced remedy is empty by design | 2 | Not checked |
| 8 | The stem × band paragraphs (`STEM_BAND.yourNature_desc`) | Day Master | Done (CC3 A), frames varied to pass the voice audit | 29 to rewrite | Yes |
| 9 | The energy pages on the ladder's five rungs | Day Master | Done, live (CC4 A) | 5 functions × the page top | Yes, on the old wording |
| 10 | REA_16 §2c PLANNED rows: `dm_mechanism`, `self_card` presence, the K2 energy-card face and 50 register bodies | Day Master | Retired (CC5 A) | about 60 | No. Decide: write or drop |
| 11 | The legacy archetype texts (`archetypeSource.js` card data, the ten-god card data) | Day Master | Done (CC6 A): the unread 94% retired from the inventory; two Self-Report fields go to the language pass | whole corpus | Partly; which fields are still read is not checked |
| 12 | DOM-P2: 51 "ahead" beats and 7 empty-seat lines; the 7 "luck" rewrites | Domains | Done: DOM-P2 A and DOM-FW2 A landed 2026-11-29 (5c96e97) | 65 | Yes |
| 13 | ALM-AR1: one action rule per energy | Your Almanac | 11 lines drafted, waiting on the owner | 11 | No |
| 14 | Life Chapters M2–M9 and one polish round | Life Chapters | Waiting on the owner; no note from its session | 8 rulings | Yes |
| 15 | Stars section audit | Stars | In progress in its session | | Yes |

## The humanized-language pass (H1 A, H2 A)

Checklist: `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`.

| Section | Shown lines | Pass | Flagged | Locked | Sample to the owner | Batch |
|---|---|---|---|---|---|---|
| Day Master | about 2,900 | about 1,500 | about 600 real candidates | | Ruled HS1 A, HS2 A, HS3 A, YN1 A (2026-11-29) | Landed: 495 lines and the ten "Your nature" paragraphs. ST2–ST4 A done (d657ff4): three features into the station, the fixed Patterns line removed |
| Domains | 803 | 772 | 31 | 0 | Ruled DOM-H1–H6 A, DOM-L1–L19 A | Landed 2026-11-29 (9d8de72) |
| Seat readings | 790 | 89 | 561 | 140 | same ruling | Landed: 555 lines |
| Energy Blueprint | 429 | 284 | 145 | | same ruling | Landed: 69 season readings, 16 re-read lines |
| Life Chapters | 484 | 421 after the frame | 63, plus 368 openings | 0 | Ruled S1 A, S2 A, S3 A (2026-11-29) | Landed 2026-11-29: 404 units (bb6a6c3) |
| Stars | 283 | about 102 | about 181 | 20 | Ruled HS1–HS3 A, HP1 A, T1–T24 A (HS1 is for Stars only) | Landed 2026-11-29: 182 texts (aa1541f). Next: its section audit (R3) |
| Your Almanac | 370 | 236 | 134 | 0 | Ruled ALM-H1 A, ALM-H2 A | Landed 2026-11-29: 119 units (a2ea74f, 4edd30f). Nothing open |

Domains' figures are its own (`humanized-language/domains/COUNTS.md`, commit 8075ac9).

## Readiness check for the design pass (coordinator, 2026-11-29, main at 5904147)

Run by this session, not taken from notes:
- `export-reading-templates --check`: station and code in sync across 250 files.
- Every generated content file in sync with the station: `dmPools`, `depthStars` (283), `depthChaptersEnergy` (484), `almanac` (384), `depth` (447), `domains` (70 seats, 10 gods, 9 pairs). `domains.js` was stale after this session's pairing rewrites and was regenerated; `npm run check` now runs every generator's `--check` and the export check.
- `qa-reading-coverage --n 1200`: 1,203 charts, 0 threw, 0 failing lines in every section.
- Station scan (12 axes, 254 files): no field marked draft, to write, planned or unruled. One empty field, `CONDITION.balanced.remedy`, empty by design.
- Voice audit clean; `npm run check` and the build pass.

Not ready yet:
- **Domains:** DOM-P2 (60 lines) and DOM-FW2 (7 lines) are content rulings still with the owner; its language sample follows them.
- **Language pass in flight:** Stars and Your Almanac batches are being written (owner ruled both samples A); Life Chapters' sample is with the owner; Day Master's ten "Your nature" paragraphs (YN1) are with the owner.
- **Not audited:** text written inside screens and not held in the station (compatibility, the Self-Report, the Elemental Draw, the AI Consultant's canned lines).

## GATE 1 PASSED (coordinator, 2026-11-29 21:20 UTC, main at 9d8de72)

Run by this session after the last done note:
1. No open content ruling for any reading section in PM_04 §3 (the three queued rows are marketing's).
2. Every section's language batch landed: Day Master, Your Almanac, Stars, Life Chapters, Domains with the Blueprint and the seat readings.
3. `export-reading-templates --check`: in sync across 253 files.
4. Every generator in sync (`npm run check`, exit 0).
5. `qa-reading-coverage --n 1200`: 1,203 charts, 0 threw, every line on every section written.
6. Station scan, 257 files: no field marked draft, to write, planned or unruled. One empty field, `CONDITION.balanced.remedy`, by design.
7. Voice audit clean; the build passes.
8. Text outside the station: listed, and the owner ruled ST1–ST4 A; three features moved in, the rest is in the Beta 1 kickoff.

Stage 2, the design pass, starts now on the owner's standing instruction.

## After Gate 1 · Domains' second done note (2026-11-29 22:15 UTC, commit 12f3d1f)

- Its ten remaining items are closed: 70 never-shown `life_chapter` lines and 41 unshown depth units retired to `__ore`; three teasers rewritten; `tools/qa-domains-gate.mjs` in `npm run check`; the content in its own chunk (main 1.08 MB, content 1.23 MB); the language net fixed.
- A sealed re-audit ran: eleven auditors, 472 pages, the seat readings for the first time. Mean B: Domains 3.44 (October 3.23), Blueprint 2.84 (2.68), seat readings 3.33. All 120 season readings match the source text. Findings: 44 MAJOR, 281 MINOR, 219 TWEAK. 248 fixes landed (42def1e, 3ab74e3).
- With the owner: R4-1 to R4-15 (season rules, https://claude.ai/artifact/11eQHMmEXHe6VauefzpAge) and AU-1 to AU-16 (the re-audit's decisions, https://claude.ai/artifact/BkYQfBRiukVBC9yMZMMvym).
- Reader-visible since the design director's last capture: the three teasers, the 248 audit fixes, straight apostrophes in the depth station.

## Design pass rulings (stage 2)

| Code | Ruling | Where ruled | State |
|---|---|---|---|
| PB-A1 | A: the scroll strips take the energy sheet slot | coordinator session | built |
| PB-A2 | A: the Blueprint's locked rows stay locked | coordinator session | to build (P6) |
| DP-ART1 | A: the eight test sets' look approved; paint the remaining 43 | both sessions | in progress |
| DP-OB1 | Superseded. The owner, in the design session: "I don't like the line of Find Your Day Master"; then DP-OB1b C: the welcome line is "Ten signs. Five energies. Which one are you?" | design session | live |
| DP-OB2 | Superseded by the owner's B in the design session: the ten plates show one at a time as a cross-fade, not a grid | design session | live |
| DP-AL1 | A: the wheel straight after the type line, the chips under it | both sessions | to build |
| R4-1 to R4-15 | R4-1 B, R4-7 B, R4-15 B, the rest A | Domains session | live (b3f4f4a) |
| AU-1 to AU-16 | A on each; timing: all sixteen now (owner AU-WHEN A here, and "All sixteen now, keep the naming" in the Domains session). AU-3D A: the Day-seat definitions keep "the seat of your partner" | both sessions | landed (4e39d95): 746 units, 82 new keys |

Note: the owner sometimes answers a packet in the section's own session as well as here. Where the two differ, the later and more specific answer stands, and the session that received it tells the coordinator.

## Re-check after the Domains audit batch (coordinator, 2026-11-30 01:00 UTC, main at 4e39d95)

Export check in sync across 253 files; voice audit clean; `npm run check` exit 0 (it now runs the Domains gate, 1,138 units, and the seat gate, 650 units, per Domains); build passes; `qa-reading-coverage --n 1200`: 1,203 charts, 0 threw, every line written. Gate 1 still holds.

Left by Domains for Beta 1, engine or code that no ruling covers (`ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/FOLLOWUPS.md`, "Code or engine, not text"): two beats of one gate telling two pasts (DB-003); the three-gate punish trios; BB-28's label; BB-23's no-hour bond line; an Hour lived version for readers aged 48 and 49 (DC-018); four strained notes; two routes that serve two paths.

## Gate 2 · the design director's done note (2026-11-30; on branch `claude/design-pass-gate2`, DESIGN_PASS_PLAN.md §7)

- **Live on both sites (to f781ffc):** the welcome carousel and line, the pillar strip, the wheel-first album, 43 paintings in six sections, the shorter Life Chapters, the Almanac's "Use it" box.
- **Parked, not merged:** branch `claude/design-pass-gate2`, behind `DP2_LIVE = false`: the Blueprint painting and plain row lines, the run page painting, the wide function painting, the Draw, Manual and Self-Report start paintings, a taller locked year band. Waits on the owner (DP-REL1).
- **Scores, the director's own reading, bar 80:** onboarding 76, revelation 84, album 81, Day Master page 81, How you run 80, energy pages 83, Domains 80, Life Chapters 81, Stars 78, Blueprint 66 free and 70 Advisor, Almanac 79, Guidance 74, compatibility 73, share card 84, profile and pillar chart 70. Eight of fifteen reach 80. **Gate 2's target is not met on seven.**
- **Not done in this pass (Beta 1):** the energy pages' five-rung card; the void-day explanation (needs one line of words); the Blueprint Advisor pages with route notes at 390×667; Life Chapters' "In Career," chips; the birth chart screen's empty Patterns layer; the small element sign and uneven percentage on the energy cards.

## Pre-Beta accepted (owner, 2026-11-30)

The owner's words: "DP-REL1 A, PB-CLOSE A. However, I'd not approve this type of composition with a circular snippet of the illustration, it should either be a box thumbnail or vertical, take our revelation journey as an example".
- DP-REL1 A: the parked design changes go to dev.elementum.life only.
- PB-CLOSE A: Pre-Beta is accepted as it stands; the seven sections under 80 are Beta 1's first design work.
- A new design rule: no painting as a circular snippet; a box thumbnail or a vertical strip. Sent to the design director, who fixes the "How you run" card and any other round crop before merging, and adds the rule to `Ink_Painting_System.md`.
- A second design rule, same day: "The function page illustration must have imageries related to its day master and the energy. For example, if fire is the order energy of the blade, the image should be illustrated as the blade forged in fire as what we've done for the revelation journey." Sent to the design director (22:29 UTC) to apply with the first correction before the dev merge: the function page uses the stem's own scroll strip, and the five generic function paintings leave the app.
- **NP-1 A** (owner, 2026-11-30): the current design session finishes the two corrections, merges to dev and closes; the next full design pass runs in the new Beta 1 session. "Keep it on the dev link so that I can use dev link version and the current elementum.life version as a comparison": design changes stay dev only, production keeps its current design until the owner releases.
- `BETA_1_KICKOFF.md` is filled in.

## Beta 1 started (2026-11-30, 23:06 UTC)

The owner spoke to the design director directly ("Proceed to the Beta 1 design pass, ask me any questions if you have so before proceed") and ruled: a fresh session; design now, without waiting for the content audit; one test painting per new set before the rest; dev link only, and DP-REL2 A (the round function painting replaced on elementum.life too, commit eac97e25). Recorded by the design director at the end of BETA_1_KICKOFF.md.

- Beta 1 design pass: session_01YXTNNT8DuewSUcaXr48n1b ("Elementum · Beta 1 design pass"). Part 2 of the kickoff only. Wording questions come to the coordinator.
- The design director session (session_01KJDZ1kMntpuhi1pR192vYL) has handed over and is closing. Its store-build reminder moved to the coordinator session.
- Open: Part 1 of the kickoff (the automated content audit) has no session yet. Put to the owner as AUDIT-1.

- **AUDIT-1 A** (owner, 2026-11-30): the coordinator (Day Master session) runs Part 1 of the kickoff, the Beta 1 content audit, in parallel with the design pass. Records: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/`.

## Beta 1 content audit (2026-12-01)

Five sections audited by sealed auditors: Domains, Blueprint and seats 3.68 (sample; was 2.94 on the same pages), Stars 3.54 (first), Day Master 3.30 (first), Life Chapters 3.27 (was 3.11), Your Almanac 3.05 (was 3.38, under a stricter and wider read). 145 TWEAKs landed (`ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/TWEAKS_LANDED.md`). The owner ruled every MAJOR: **"CS-ALL A, DM-ALL A, AD-ALL A"** (`RULINGS.md` in that folder). Not yet audited: Compatibility, the Elemental Draw, the Self-Report (need the humanized sample first).

## Beta 1 content audit, state on 2026-12-04
Stars, Life Chapters and Domains with the Blueprint and seats: rewritten, corrected and given a final pass, all live. Scores and what waits on the owner: `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/STATUS.md`. Day Master and Your Almanac are held while their pages are redesigned.
