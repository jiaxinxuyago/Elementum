# Your Almanac · items left open at Pre-Beta Gate 1 (2026-11-29)

These are for the Beta 1 kickoff (`ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md`). The Almanac has no open content ruling. ALM-AR1 A, ALM-YR2 A, ALM-P4 C, ALM-H1 A and ALM-H2 A are all landed and live (`03_RULINGS.md`). After Beta 1 starts, nothing needs this session. Each item below is written down where it says.

1. **Reminders are off (ALM-P4 C).**
   - To turn them on, the owner:
     - applies `Elementum_App/supabase/migrations/0004_push_schedule.sql`;
     - sets `ALMANAC_PUSH` to "1" in `workers/push/wrangler.jsonc`;
     - deploys the push worker (`npx wrangler deploy --config workers/push/wrangler.jsonc`).
   - Then a session sets `ALMANAC_PUSH = true` in `src/liveFlags.js`.
   - Full steps: `P4_STEPS.md`.
   - Two things to decide at that point:
     - **(a)** Should the push permission ask move to after the reader has seen a reading? This was P4 option B, with the design director.
     - **(b)** Should the reminder body use the "Use it" action line, as ALM-AR1 A foresaw? Today it is "Read your day."; this needs a change in `tools/build-push-copy.mjs` and the worker.
2. **The generic daily push line is not on voice.**
   - Where: `workers/push/index.js` `STEM_META`, 10 lines sent to push subscribers when no Almanac schedule applies.
   - Problem: the lines predate the voice laws. They use em dashes and fragments ("Wood runs today — growth wants a direction.") and were not in the humanized pass.
   - Fix: they need rewriting, and a push-worker deploy by the owner to take effect.
   - Owner of the fix: whoever owns `workers/push` in Beta 1.
3. **Audits not run after round one.**
   - Last sealed re-audit: 2026-11-14, after polish round one (mean B 3.38; `section-audit-2026-10-21/almanac/reaudit/`).
   - Not re-scored since: polish round two (AP1–AP5), the action lines and the humanized batch.
4. **The Almanac's own year energy lines are dead.**
   - Life Chapters' `ENERGY_CHAPTER_UNITS` (`content/depthChaptersEnergy.js`) supplies all 38 `ENERGY <fn> · year.*` keys on the Year page, so the Almanac's own 19 never show. They were not humanized.
   - Choices: retire them to `__ore`, or keep them as the fallback.
5. **Void days show no favours rows.**
   - On a Void day the engine caps every domain at level 1 (`engine/almanac/index.js` `readPeriod`), so no favours pair shows. This is by design, but the page doesn't say why. The design director could add a one-line note.
6. **YR-2 option B was not taken.**
   - Only an exact pillar repeat (伏吟) leads as a punish. Self-punishing branches (辰午酉亥) that repeat by branch alone still score as a quiet "repeat". That is an engine question if it comes back.
7. **Exact solar terms (AM6-ON) changed some readers' charts.**
   - Estimate: about 18% have a different luck start age, 3.5% a different month pillar and 0.3% a different year pillar (`tools/qa-exact-terms-impact.mjs`).
   - The actual readers affected were not listed, because customer data cannot be read from a session.
8. **The checklist net misreads two shapes.**
   - The humanized net in `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/almanac/sort.mjs` flags:
     - "you" after a time phrase ("Week by week you…");
     - imperatives (the "Use it" lines).
   - 43 of 384 lines are flagged, and on reading none is a real fail.
   - The coordinator's checklist could note this for other sections.
9. **Small wording left as is.**
   - The Month page ribbon still says "{n} loud days" and "Signs mark the loud days" (`AlmanacViews.jsx`). It is descriptive, not a forecast.
   - `content/dailyGuidance.js` (the legacy daily guidance) feeds only the AI consultant's context (`consultantPayload.js`). It is not shown on the Almanac pages and was not humanized.
10. **The "Use it" line has minimal styling.**
    - `.al-use` in `almanac.css` is a plain divider and a bold line. The design director owns its final look.
