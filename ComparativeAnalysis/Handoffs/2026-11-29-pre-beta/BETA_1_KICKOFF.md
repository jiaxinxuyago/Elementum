# Beta 1 · kickoff prompt for a new cloud session

> **Status: READY to use once the "Pre-Beta state" section below says the design correction has landed** (owner PB-CLOSE A, 2026-11-30: Pre-Beta is accepted as it stands).
> **How to use:** start a new cloud session on `jiaxinxuyago/elementum` (branch `main`) and paste everything below the line.

---

You are starting the Beta 1 build of Elementum, a BaZi app (app in `Elementum_App`, live at elementum.life, dev at dev.elementum.life). The Pre-Beta build is on main. Your job has two parts, in order: an automated content audit of every reading section, then the design implementation that audit and the design pass call for.

## Read first
1. `Operations/Business/BIZ_07_Product_Pillars.md`: the four pillars (Identity, Easiest BaZi, Practical, Visual). Every proposal says which pillar it serves.
2. `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/PLAN.md`: how Pre-Beta was reached and its gates.
3. `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md`: each section's state and the last readiness check.
4. `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`: the language standard (The Pattern and 16Personalities as the benchmark).
5. `Reading/Documents/REA_16*.md` §2c: the content register and the voice laws.
6. `Operations/Project_Management/PM_02_Pending_Tasks.md` and `PM_04_Ruling_Queue.md`: what is open and how the owner rules.

## How the owner works
- Design first: phone-friendly claude.ai artifact pages with real app screens.
- Rulings as codes with multiple choice, the recommended option first. The owner answers in codes ("R1 A").
- Test first, then batch: show a sample before changing many lines or screens.

## Standing laws
- Never edit `Elementum_App/tools/backup-customer-data.mjs`. Never run `export-reading-templates.mjs --harvest`.
- Never run wrangler or deploy by hand. GitHub Actions deploys on push to main. `npm run check` must pass.
- `git pull --rebase --autostash origin main` before every push; retry a rejected push.
- Content goes station first (`Reading/Database/templates/by_axis/json/`), then the code, then `node tools/build-template-twins.mjs`, `node tools/export-reading-templates.mjs --check`, `node tools/voice-audit.mjs`, `npm run check`, `npm run build`. Replaced text goes to `__ore` with a `$provenance` row; it is never deleted.
- Voice: no em dash, no semicolon, no italic, no hedges, no "you can", no fate or courtroom words (fate, destiny, lucky, fortune, verdict).
- Design: do not redesign the dominance wheel, the five element signs, the stem signs or the background arts. Every ink dot carries its element sign. The taichi symbol appears wherever Yin or Yang is named. No screen more than 40% bare.
- Anything that changes elementum.life for readers in a way they would notice, and anything about money, the engine or legal, is the owner's to rule.

## Part 1 · the automated content audit
Pre-Beta's content was written by writer agents under scripted checks and sample-first rulings from the owner. Nobody has read all of it line by line, and only Domains has been audited since the humanized-language pass. Part 1 is that audit, for every section, run by sealed auditors: independent subagents that read assembled pages and never edit.

**Method** (the established one: `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/BRIEF.md`; page builder `ComparativeAnalysis/Prompts/audit/pages.mjs`; the most recent run is `…/section-audit-2026-10-21/domains/reaudit-2026-11-29/`):
1. Build assembled pages per section for a spread of charts (all ten Day Masters, the three conditions, both genders, hour known and unknown, readers from 18 to 80).
2. Sealed auditors, about 30 pages each, plus one cross-reader for consistency across pages. Each finding is MAJOR, MINOR or TWEAK with the station key, the quote and a proposed fix.
3. TWEAK and MINOR fixes are adopted by the session when its gates pass and listed in PM_04 §4. MAJOR findings, and anything touching the engine, money or legal, go to the owner as rulings: one phone page, codes, recommended option first.
4. Score each section (mean B of 5) and compare with its last score.

**Scope, in this order** (least audited first):
| Section | Last sealed audit | Add to the audit |
|---|---|---|
| Day Master: the revelation, the Day Master page, How am I running?, the energy sheet and pages, the type | none on the current text | the 495 humanized lines, the 30 band paragraphs, the 50 pair cells, the ladder rows |
| Stars | never (R3 not run) | each derivation against the classical tables (`Handoffs/2026-10-17-domains/research/shensha-rules.md`); Stars needs a surface in `pages.mjs` |
| Life Chapters | before the humanized batch | the 404 rewritten units; the `.b` variant for repeated lines |
| Your Almanac | 2026-11-14 (B 3.38) | round two, the action lines, the humanized batch |
| Compatibility, the Elemental Draw, the Self-Report | never | these three also need the humanized-language pass first (sample to the owner), then voice-registry rows |
| Domains, the Blueprint, the seat readings | 2026-11-29 (3.44, 2.84, 3.33), before its AU batch | re-score after the AU batch; the seven engine follow-ups |

**Tools that must pass before and after every batch:** `npm run check` (lint, engine regressions, every content generator's `--check`, the export check, the Domains gate, the seat gate), `node tools/voice-audit.mjs`, `node tools/qa-reading-coverage.mjs --n 1200` (0 failing lines on every section), `npm run build`. The language standard is `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`.

**A pass is:** no MAJOR finding open, every section's mean B at 3.5 or above (propose the bar to the owner if this one is wrong), and the tools above clean.

## Part 2 · the design implementation
The design director's pass ended on 2026-11-30 with eight of fifteen sections at the owner's bar of 80, by the director's own scoring. Its plan, inventory, scores, decisions and Beta 1 inheritance are in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` (read §7 first). The content that sits under every screen, and what changed, is in `CONTENT_HANDOFF_TO_DESIGN.md` in the same folder.

**The owner's design rules, all in force:**
- Do not redesign the dominance wheel, the five element signs, the stem signs or the background arts. No italic. Every ink dot carries its element sign. The taichi symbol appears wherever Yin or Yang is named. No screen more than 40% bare. Only ink lands on the paper.
- **Paintings are never shown as a circular snippet** (owner 2026-11-30: "I'd not approve this type of composition with a circular snippet of the illustration, it should either be a box thumbnail or vertical, take our revelation journey as an example"). A painting is a box thumbnail or a vertical strip, as on the revelation's energy cards. Signs (ink dots, plates, the seal, the wheel) stay round.
- **A painting on an energy or function page shows the reader's Day Master meeting that energy** (owner 2026-11-30: "The function page illustration must have imageries related to its day master and the energy. For example, if fire is the order energy of the blade, the image should be illustrated as the blade forged in fire as what we've done for the revelation journey."). Use the fifty approved scroll strips, one per stem and element (`stripArt(stem, el)`). A generic painting for a function (a pavilion for Order) is not approved.
- **Design pass work goes to the dev link only** (owner 2026-11-30, NP-1 A: "keep it on the dev link so that I can use dev link version and the current elementum.life version as a comparison"). Every design change sits behind a dev-only switch (`DP2_LIVE` or its successor, on only when `IS_DEV_TOOLS`). elementum.life keeps its current design until the owner says to release. The next full design pass runs in the new Beta 1 session, starting with the seven sections under 80.
- Words are the station's. A line that does not fit a layout is changed through the station, not in the screen.
- Show the owner real screens, on the golden chart, chart B and the Balanced chart, at 390×844 and 390×667, before a flow change goes live. Test one painting, then batch.

**Where the design stands:** part of the pass is live on both sites; the second half is on dev.elementum.life only, behind `DP2_LIVE = false` in `src/liveFlags.js` (owner DP-REL1 A). Putting it on elementum.life is the owner's ruling.

**Build order for what is left** (the seven sections under 80, lowest first where it matters most to a new reader):
1. Onboarding (76): illustrate the seven birth steps; keep seven.
2. The Blueprint (66 free, 70 paid): structure diagrams; break up the long paid pages; check the route notes at 390×667.
3. Compatibility (73): the result rebuilt in the journey's card language; six paintings missing (five controlling pairs, one same-element).
4. Your Almanac (79): month and day paintings; the void-day explanation (needs one line of words).
5. Stars (78): the card layout; a painting per guest only if the owner wants one.
6. Guidance (74): the Consultant and the Codex.
7. Profile and the birth chart (70): not yet redesigned; the "Patterns" layer is empty.
8. Left from the content handoff: the five-rung card on the energy pages; the small element sign and uneven percentage on the energy cards; Life Chapters' "In Career," chips.
9. An outside audit against the rubric in `ComparativeAnalysis/Evaluations/revelation-2026-11-05/EVAL.md`, to replace the director's own scores.

**Painting pipeline:** `Elementum_App/tools/build-ink-art.mjs`; masters in `Design/Assets`; prompts in `Design/Library/Design_Pass_2026-10/Ink_Painting_Prompts.json`; the system in `Ink_Painting_System.md`. Unpainted slots and their prompt families are listed in DESIGN_PASS_PLAN.md §7.

## Pre-Beta state
**Accepted by the owner on 2026-11-30 (PB-CLOSE A).**
- **Gate 1, content: PASSED** (coordinator's own check, re-run after the last batch on main at 4e39d95): no open content ruling; every section's language batch landed; station and code in sync across 253 files; every generated file current; coverage on 1,203 charts with every line written; station scan clean; voice audit, `npm run check` and the build pass. Record: `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md`.
- **Gate 2, design: NOT MET, accepted as is.** Eight of fifteen sections reach 80 (the director's own scores): revelation 84, share card 84, energy pages 83, album 81, Day Master page 81, Life Chapters 81, How you run 80, Domains 80. Under 80: Almanac 79, Stars 78, onboarding 76, Guidance 74, compatibility 73, profile and birth chart 70, Blueprint 66 free and 70 paid.
- **Gate 3, live:** the content and the first half of the design pass are on both sites. The second half is on dev only. **Pending at the time of writing:** the design director is removing circular painting crops and merging its branch to dev (owner 2026-11-30). Check `TRACKER.md` for the note that this landed before starting.
- **Sessions:** the Domains, Life Chapters, Stars and Your Almanac sessions are archived. The Day Master session (coordinator) and the design director session hold the remaining context; their records are in the repo.

## Pending items carried into Beta 1
One list per section follows. Also read `Operations/Project_Management/PM_02_Pending_Tasks.md` and the queued rows of `PM_04_Ruling_Queue.md` (marketing's M1, M2 and M3 are still open and are outside the reading sections).

### Your Almanac (the Today tab) · detail in `ComparativeAnalysis/Handoffs/2026-10-19-event-signature/08_OPEN_ITEMS.md`
1. Reminders are off (owner ALM-P4 C). Turning them on needs the owner's migration 0004, the worker variable and a wrangler deploy, then the app flag (`P4_STEPS.md`), plus two choices: where the permission ask goes, and whether the reminder body uses the "Use it" line.
2. The generic daily push line (`workers/push/index.js` `STEM_META`, 10 lines) predates the voice laws: rewrite, then a worker deploy by the owner.
3. No sealed re-audit since 2026-11-14 (B 3.38); round two, the action lines and the humanized batch are not re-scored.
4. The Almanac's 19 year energy lines never show (Life Chapters supplies them): retire or keep as the fallback.
5. Void days show no favours rows, by design, unexplained on the page (design).
6. YR-2 option B not taken: self-punish branches that repeat by branch alone stay quiet (engine question if it returns).
7. AM6-ON changed some readers' charts (estimated 18% luck start, 3.5% month pillar); the readers affected were not listed.
8. The humanized checklist's patterns misread "you" after a time phrase, and imperatives (43 of 384 flagged, none a real fail).
9. The Month ribbon's "loud days" wording and the legacy `dailyGuidance.js` (AI consultant context only) were left as is.
10. The "Use it" line has minimal styling (design).

### Stars · detail in `Operations/Project_Management/PM_02_Pending_Tasks.md` (STAR-1)
1. The Stars section audit (R3) is not run: sealed auditors on assembled pages, and each derivation against the classical tables (`section-audit-2026-10-21/BRIEF.md`; tables in `Handoffs/2026-10-17-domains/research/shensha-rules.md`). Stars has no surface in `Prompts/audit/pages.mjs` yet.
2. Engine question, not ruled: year stars take the year pillar from the calendar year (`depthResolve.js` `resolveStars`), while the year turns at 立春 (about 4 February).
3. School variants kept as alternates and not shown: the yin-stem Ram Warrior, 庚's Noble Helper on 寅午, the season-based 天喜, the year-stem bases (`engine/depth/stars.js`; owner I1, W7, W8, W13).
4. The round-8 STAR units sit unused in `TEMPLATED/tpl_depth.json` and `src/content/depth.js` (superseded): retire them when that file is next regenerated.
5. `tools/build-depth-samples.mjs` serves no section and can be deleted.
6. `STAR * · reading.hour.lived` exists for readers past 120 (births from 1900); rare by design.

### Text outside the station · detail in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/SCREEN_TEXT_INVENTORY.md`
1. The Self-Report, the Elemental Draw and the compatibility result are station-backed since 2026-11-29 (`tpl_self_report`, `tpl_elemental_draw`, `tpl_compat`) with their old wording. None is ruled; all three need the humanized-language pass (sample to the owner first) and a voice-registry row each.
2. About 160 sentence pieces are still built inside the resolvers (`depthResolve.js` 70, `chaptersResolve.js` 16, `almanacResolve.js` 18, `domainsResolve.js` 8, `journeyData.js` 16, and single lines in several views). Move them into the station.
3. 46 of those are fallback drafts shown only when a station unit is missing (coverage says never today). Decide: remove, or fail the build when one is reached.
4. 20 are code copies of wording the station already holds, with nothing keeping the two in sync.
5. The birth chart screen's "Patterns" layer is empty (the fixed filler line was removed, owner ST3 A). A real per-chart line needs the combination-pattern detection.
6. 45 explainer strings (the Codex, onboarding hints) and about 185 interface strings live in the screens by design; 20 explainer and about 90 resolver reading strings still carry dashes.

### Life Chapters · detail in `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/04_OPEN_ITEMS.md`
1. The shorter page (owner N5 A): a view change for the design pass.
2. No sealed audit has run since the humanized batch.
3. A ground or landing line repeated on one page needs a `.b` variant (resolver and 56 lines).
4. M6 extension: favours also skip a coming chapter's domains.
5. The domain chips "In Career," and "In Love," read as places; a design ruling if changed.
6. Decade labels are accurate to about a year against the exact handover (交运).
7. `ENGINE_VERSION` 5 moved about 9% of readers' decades on every section (2% by ten years, 7% by one).
8. The Almanac's own 19 year energy lines never show: retire or keep as the fallback (same as the Almanac's item 4).
9. Batch judgement calls: two Action carries, the Year-Gate `.late` family wording, one trimmed sample line.
10. `PLATE_BG.decade` is an unused asset.

### Domains, the Energy Blueprint and the seat readings · detail in `ComparativeAnalysis/Handoffs/2026-10-17-domains/05_OPEN_ITEMS.md`
1. The voice-audit bans (fate, fated, destiny, lucky, fortune, forecast "Expect …") are not added yet. Add them once every section is clean, scoped to shown fields; catch "Expect" said to the reader, not "expected".
2. 62 of the 70 hidden `life_chapter` lines in `positions.js` still carry "Expect" or "fortune". No screen shows them: retire, or rewrite if ever shown.
3. Absolutes (never, always, nothing, nobody): RULED by the owner 2026-11-29, "checklist shorthand, not law". No batch for the 271 earlier lines and no audit ban.
4. No sealed Domains re-audit since 2026-10-21 (mean B 3.01).
5. Six season conditions open to another classical reading (`research/qiongtong-conditions.md`): an engine question.
6. The Domains rulings gate and the batch gate live in handoff folders, not in `npm run check`; only R16 is gated (`tools/qa-domains-shape.mjs`). Move the rulings gate into `tools/`.
7. The main bundle is 2.21 MB (precache limit raised to 3 MiB); a code split would fix it.
8. Three seats where two station lines share a five-word run (`piancai_month_stem`, `pianyin_month_branch`, `bijian_hour_stem`): check whether they show on one card.
9. 14 depth units no screen reads (GOD `chapter_decade` ×7, `year_line` ×7 in `tpl_depth`): retire to `__ore`.
10. The humanized checklist's patterns misread imperatives, "is the" with the reader as subject, and plain senses of system words.
11. The Blueprint's 30 season-need lines are the page's most compressed text: judge them on the phone in the design pass.

### Day Master, the type and the energy pages · detail in `ComparativeAnalysis/Handoffs/2026-10-17-day-master-diagnosis/04_RULINGS.md` and PM_02 DM-2
1. `ELEMENT_GOD.k2_overview` ×50 is read by no screen and was left in the old register: retire or rewrite.
2. `ELEMENT_PAIR.mechanism.base` (the long third-person relation text) was left as written on the owner's 2026-09-02 ruling.
3. About 94% of `src/content/archetypeSource.js` is read by no screen (retired from the unruled inventory, file kept); the old Energy Manual screen still opens from a typed `#/app-manual` address and shows some of it.
4. The Self-Report's element introduction and archetype label (`identity.elementIntro`, `identity.archetypeLabel`) are shown, unruled and not humanized.
5. The voice audit's pending-tier count (592 findings) still includes retired fields: narrow its surface list.
6. The 30 "How am I running?" paragraphs were reworded after the owner's ruling to pass the swap-gram and length laws; the owner was told and has not asked for changes.
7. The language batch (495 lines) was written by helper agents and spot-read, not read line by line: include it in the Beta 1 content audit.
8. Marketing's three queued rows in PM_04 (M1, M2, M3) are outside the reading sections and still open.

Note (2026-11-29 21:21 UTC): the Domains session is working through its other ten open items now, on the owner's word ("Do the ten remain[ing] items now"). Its second done note will say which of the items above are closed; one, the six season conditions (an engine question), comes to the owner as a ruling.

### Domains re-audit (2026-11-29) · detail in `ComparativeAnalysis/Handoffs/2026-10-17-domains/05_OPEN_ITEMS.md` and `ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-au/FOLLOWUPS.md`
The sixteen AU rulings and R4-1 to R4-15 all landed before Pre-Beta (owner, 2026-11-30). What remains is engine or code that no ruling covers:
1. Two beats of one gate telling two pasts (DB-003).
2. The three-gate punish trios.
3. BB-28's label; BB-23's no-hour bond line.
4. An Hour lived version for readers aged 48 and 49 (DC-018).
5. Four strained notes; two routes that serve two paths.
Scores at the re-audit, before these batches: Domains 3.44, Blueprint 2.84, seat readings 3.33 (mean B of 5). Not re-scored since.



## Dev versus live at Pre-Beta close (2026-11-30, main d7a10414)

Both painting corrections are on dev. `DP2_LIVE = false`, so elementum.life is unchanged; release is that one switch, on the owner's word only.

Visible on dev.elementum.life and not on elementum.life:
1. Your reading, the run chip, "How you run", first card: a vertical painting strip beside the paragraph.
2. (No longer a difference.) The function page shows the Day Master's scroll strip on both sites since eac97e25 (owner DP-REL2 A, given to the design director); the round generic painting is retired and no round painting is live.
3. Energy Blueprint: a painting heads the page; each locked row has a plain line under its title.
4. Guidance, Elemental Draw start state: a painting under the button.
5. Guidance, Energy Manual start state: a painting under the button.
6. Guidance, Self-Report start state: a painting at the foot.
7. Almanac, Year, locked view: a taller painting.

Open for the Beta 1 design pass, from the design director's closing note:
- The energy page cover still uses the ten element heroes (by element and polarity, not by stem). Under the owner's rule it should show the Day Master meeting the energy; a tall strip in that wide band needs a layout.
- The Pre-Beta scores are the design director's own reading, not an outside audit.
- SectionArt shapes: band, band low, band tall, band wide, tile, leaf (now a box), strip. Never add a radial mask.
- Painted and unplaced: guide_consultant, guide_codex, and the five fn_* masters (not for function pages).
- Captures: Chromium is at /opt/pw-browsers/chromium; pass executablePath, and start the dev server in the same shell command as the script.
- The weekly store-build reminder lives in the Day Master session (coordinator); if that session closes, the Beta 1 session takes it over (PM_02 STORE-3).

## Owner rulings for the Beta 1 design pass (given to the design director, 2026-11-30)

The owner said "Proceed to the Beta 1 design pass" and answered four questions. These override anything above that differs.

1. **Where it runs: a fresh session.** The design director's session hands over and closes.
2. **Order: design now.** The design pass starts at once, on layout and paintings only, without waiting for Part 1 (the content audit). Screens whose words the audit later changes are re-captured at the end. Do not edit reading words; a line that does not fit goes to the coordinator.
3. **New paintings: one test per set first.** The seven unfinished sections need about 15 to 20 new paintings (birth steps, Almanac month, compatibility control and same-element pairs, an energy page cover per Day Master). Paint one test for each new set, show the owner, and paint the rest of a set only after the owner approves its look. Each painting spends paid Figma AI credits.
4. **Release: dev link only, and the one round painting fixed now.** All Beta 1 design work sits behind the dev-only switch; ask the owner before anything reaches elementum.life. The round generic function painting on elementum.life was replaced on both sites with the Day Master strip the same day (DP-REL2 A), so the function page is now the same on both links and no round painting is live.

## The dev bar's "before" view (owner 2026-11-30)

The owner asked for a switch in the dev bar that shows the app as it was before the design pass, to compare on the dev link. It is built: dev bar, "Design pass", "New design" or "Before the pass". It stores `elm.dev.design` and reloads.

- The switches live in one file, `Elementum_App/src/designPass.js`: `DP1` (the first half, live on both sites), `DP2` (the second half and all Beta 1 work, dev only), `DESIGN_BEFORE`. The classes `dp1`, `dp2` and `dp-before` are set on `<html>` for CSS.
- **Every new design change must read `DP2` (or a CSS rule under `.dp2`)**, so "before" keeps meaning "before the whole pass" and elementum.life stays unchanged. `SectionArt` already returns nothing in the before view.
- It compares layout and paintings only. The reading words are today's. Two things are approximate: the function page shows no painting (the old build showed an empty slot marker), and the Blade's repainted edge painting cannot switch back.
- Production never reads the stored choice.

