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
- Voice: no em dash, no semicolon, no italic, no absolutes (never, always, nothing, nobody), no hedges, no "you can", no fate or courtroom words (fate, destiny, lucky, fortune, verdict).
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
