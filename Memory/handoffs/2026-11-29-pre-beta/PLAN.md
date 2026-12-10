# Pre-Beta · the plan from content to the Beta 1 handoff

> **Kept by:** the Day Master session (session_01RJRm3y3yvdzEnvZoX5yTx7), coordinator of the content round (owner C1 A).
> **Set by the owner, 2026-11-29**, in these words:
> - "After the completion, we can automatically proceed to a design pass and then make content live on the elementum.life and dev.elemntum.life link."
> - "The design pass needs to make sure each sections has a simple, comprehendable and readable user flow, take the product pillar document as the north star benchmark, and our existing design as the start of the iteration. Make sure the app reach to a illustrated, fully curated UI and UX design phase."
> - "This is an intermediate goal for a Pre-Beta build, after having thus build, we then proceed to an automated content audit and design implementation with a full prompt guidance to reach to a fully Beta 1 build. The goal for this round is to make sure all pending items are ready to start the Beta development process from a new cloud session."
> **North star:** `Operations/Business/BIZ_07_Product_Pillars.md` (Identity, Easiest BaZi, Practical, Visual).

## The four stages

| Stage | What | Done when | Who |
|---|---|---|---|
| 1 · Content | Every section's reading content written, ruled and in the station for all archetypes; the humanized-language pass landed | Gate 1 passes | Each section's session; the coordinator checks |
| 2 · Design pass | Each section gets a simple, comprehensible, readable flow; illustrated and fully curated UI and UX, starting from the existing design | Gate 2 passes | The design director (session_01KJDZ1kMntpuhi1pR192vYL), with each section's session for words |
| 3 · Pre-Beta live | The result on dev.elementum.life and elementum.life | Gate 3 passes | Push to main; GitHub Actions deploys |
| 4 · Beta 1 handoff | A new cloud session can start Beta 1 (automated content audit, then design implementation) from one prompt | `BETA_1_KICKOFF.md` is complete and every pending item is listed in it | The coordinator |

The owner authorised stage 2 to start automatically when stage 1 completes, and stage 3 to follow stage 2. The owner still rules: design direction where a section's flow changes in a way a reader would notice (shown as real screens, codes, recommended option first), and anything in PM_04 rule 4 that is money, engine or legal.

## Gate 1 · content complete (run by the coordinator, on main)

1. No open content ruling in PM_04 §3 for any reading section.
2. Each section's humanized-language batch has landed, or its row in the tracker says why not.
3. `node tools/export-reading-templates.mjs --check`: station and code in sync.
4. Every generator in sync (`npm run check` runs them all since 5904147).
5. `node tools/qa-reading-coverage.mjs --n 1200`: 0 failing lines in every section.
6. The station scan finds no field marked draft, to write, planned or unruled.
7. `node tools/voice-audit.mjs` clean; `npm run check` and `npm run build` pass.
8. The text that lives inside screens (compatibility, the Self-Report, the Elemental Draw, the Consultant's canned lines) is listed, and the owner has ruled what moves to the station (ST1).

State on 2026-11-29: items 3 to 7 pass. Items 1, 2 and 8 are open. Detail: `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md`.

## Gate 2 · design pass complete

For each section (the reveal and onboarding, Your reading and the Day Master page, the energy pages, Domains and the Blueprint, Life Chapters, Stars, Your Almanac, compatibility, the share card):
1. A reader can say what the screen is for and what to do next, at 390×844 and 390×667, without knowing BaZi (pillar 2).
2. The flow is at most the steps it needs; each screen has one main action.
3. Every place a painting, sign or illustration belongs has one, or a named slot with its prompt (pillar 4). No screen more than 40% bare.
4. The standing design laws hold: the wheel, the five element signs, the stem signs and the background arts are not redesigned; no italic; every ink dot carries its element sign; the taichi symbol wherever Yin or Yang is named.
5. The words are the station's, unchanged. A line that does not fit a layout goes back to its section's session.
6. Each section scores against the four pillars on the rubric in `ComparativeAnalysis/Evaluations/revelation-2026-11-05/EVAL.md`, with the score recorded. Target: 80 of 100, the owner's bar of 2026-11-05.
7. The owner has seen real screens for each section.

## Gate 3 · Pre-Beta live

1. Gates 1 and 2 pass on main.
2. The dev deploy and the production deploy both finished (GitHub Actions), and a production-style build shows no draft tags, no art-to-come markers and no page errors for the golden chart, chart B and the Balanced chart.
3. The journey sweep and the route sweep pass.

## Stage 4 · what the Beta 1 session needs

See `BETA_1_KICKOFF.md` in this folder. It is filled in as the stages close, and it is the only thing the owner pastes into the new session.
