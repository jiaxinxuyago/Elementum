# Beta 1 · kickoff prompt for a new cloud session

> **Status: DRAFT, filled in as the Pre-Beta stages close.** Do not start Beta 1 from this until the "Pre-Beta state" section says all three gates passed.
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
[TO FILL at the end of Pre-Beta: the audit's scope per section, the tools to run (`qa-reading-coverage`, the voice audit, each section's own audit), the scoring rubric, and what a pass is.]

## Part 2 · the design implementation
[TO FILL at the end of the design pass: the design director's final brief per section, the art slots still to paint with their prompts, and the build order.]

## Pre-Beta state
[TO FILL: the commit Pre-Beta was cut at, the three gates' results, each section's pillar score.]

## Pending items carried into Beta 1
[TO FILL: every open item from PM_02 and PM_04 and the tracker, one line each, with its owner and where its detail lives.]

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

