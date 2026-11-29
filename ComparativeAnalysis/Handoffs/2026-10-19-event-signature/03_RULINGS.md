# The event signature system (the Today tab): rulings

Session: "Elementum event signature system (Today tab)", session_01CtFpHCUsMdTUYosYF5mHoy.

## Round 1, design (2026-10-19): ruled 2026-10-20

Review page: https://claude.ai/artifact/Rtixt7at5a6gTSre7ZhEhs

What it proposes, all computed by the in-depth engine on the golden chart from 2026-10-19:
- **Signatures:** the day, month and year character (ten-god, helping or weighing by `decadePole`); gate bonds of the passing branch (`branchBonds({extra})`); the echo (a day hitting the gate the month already hits); star days (`arrivingStars`, `voidOf`); the pillar return 伏吟 and the pillar turned 反吟 (six days a year each); the season (`seasonOf`); markers (a solar month opens, 立春, the birthday, a decade turns, a gate opens).
- **Selection:** a score per kind, the live gate ×1.3 and the Day Gate ×1.2, +15 for an echo, half score if the signature led in the last six days, the character leads under 30.
- **Push:** every marker and pillar day plus up to two strong days (score ≥ 65) a week, about 96 a year on the golden chart. Model A: the phone computes the next 35 days and posts `{date, code}`; no birth data on the server.
- **Units:** about 175 (about 130 if headlines stay engine labels). The Year page writes none: it reads `resolveChapters(...).years` and the Stars year stars.
- **Finding:** `getSolarTermDate` in `engine/calculator.js` runs a day early (sometimes two) in many years: 立春 on 3 Feb in 1995, 2020, 2023, 2024, 2027, 2028 (real 4 Feb), on 4 Feb in 2025 (real 3 Feb); 立秋 2027 on 6 Aug (real 8 Aug).

Questions: N1 name, T1 tiers, D1 Do/Avoid, D2 Best Hours, H1 headlines, S1 gate weight, S2 freshness, V1 character variants, P1 push model, P2 cadence, P3 push time, M1 month edges, F1 solar terms. Option A is the recommendation each time.

Rulings (owner, 2026-10-20): "N1 A, T1 A, D1 B, D2 A, H1 A, S1 A, S2 A, V1 A, P1 A, P2 A, P3 A, M1 A, F1 A".
- N1 A: "Your Almanac" on screen; "event signature" stays the engine word.
- T1 A: free = hub tiles, each Day's energy and lead, marker pushes; Seeker = full Day and Month, every reminder, the week strip; Advisor = the Year page and the 35-day look-ahead.
- D1 B: Do / Avoid kept, rewritten as plain statements of what the period favours (round 2 moves them inside each domain).
- D2 A: Best Hours retired.
- H1 A: written headlines. S1 A: live gate x1.3, Day Gate x1.2. S2 A: half score after six days. V1 A: two variants per day line.
- P1 A: codes computed on the phone, no birth data on the server. P2 A: markers and pillar days plus up to two strong days a week. P3 A: on the morning, at the reader's chosen hour.
- M1 A: solar months. F1 A: a minute-exact solar-term table for the almanac now; moving the calculator onto it is a separate ruling with an audit of which charts change.

The owner's direction with the rulings (verbatim): "Plus, I want keep the energy as the subject for each daily page. Instead of using Bazi characters and others, unravel the advise by saying what energy the day, month and year it carries, and then dive into each domain's advise after that. Always keep the energy as starting the threads of logic. Consider using this structure and come up with the new reading again"

Consequence: on this surface the domain law's no-advice rule is lifted (D1 B and the direction); the rest of the law stands.

## Round 2, energy first (2026-10-20): awaiting the owner

Same review page, version 2. Every page reads: the energy (stem element, branch as the ground underneath) -> how it meets the chart (element x role state) -> where it lands (the lead signature told as energy, gate named) -> all eight domains (the energy's three ruling domains and the landing's domain first and in full, what the period favours; the rest one line) -> the week, marked days, the months. Ten-god names, star names and Chinese characters leave the reading text. About 445 units.

Questions: E1 the day's two energies, E2 names and characters, E3 how many domains, E4 Year-page domains (Domains section's By-year lines or ours), E5 star days, E6 energy line per horizon, E7 the order of a domain line.


## Round 3, the visual language (2026-10-20): awaiting the owner

The owner's direction (verbatim): "Flesh out the design using more visual language and iconographies we had before, use five energy icons more than texts. In addition, think of any data and content we can visualize, and use metrics, bars, signs, domain icons to show things in a visual form than stacking texts for readings. Changing to visual language helps you to think what content vars and metrics we show to decode the reading instead of solely relying on texts. Use visual language as a key to unlock the perspectives and angles of the readings"

Same review page, version 3 (data-driven mockups; a picker opens any day from 8 Oct to 18 Nov). It uses the app's sprite (`src/components/journey/journeyDefs.js`: element marks, the function icons Body / Mind / Expression / Action / Order, the eight domain icons, the grow / release arrows) and adds eight signs: clash, punish, harm, bind, join, repeat, star day, Void day.

The measures, each a content variable the engine fills:
- the period's two energies (stem, and branch as the ground), their mix (stem half, branch half by hidden-stem weight), each energy's function and whether the reader grows or releases it;
- lift, -1 to +1: the mix weighed by the reader's grow (+) and release (-) energies, shown as a five-step Weighs / Lifts meter;
- the chart today: the five natal percentages with the period's arrival hatched on top;
- where it lands: a gate map with a sign on each bond;
- loudness (the ruled selection score, 1 to 5 bars) and rarity (the lead's cycle);
- domain weight, 0 to 3, lift or test: the energy's three ruling domains +2, the landing's gate +1 to +3 (Year and Hour Gates to Family, Month to Career, Day to Love), star days +1;
- favours pairs ("Keeping a promise over starting a new one");
- season need slots; ribbons for the week, the month's days and the year's months.

About 410 units, much shorter: a day page carries about 90 words instead of about 260.

Questions: G1 lift meter, G2 gate map, G3 domain board, G4 favours pairs, G5 chart today, G6 loudness and rarity, G7 the Hour Gate's domain, G8 the new signs, G9 ribbons; round 2's E1 to E7 still open.

Rulings (owner, 2026-10-21): "G1 A, G2 A, G3 A, G4 A, G5 A, G6 A, G7 A, G8 A, G9 A, E1 A, E2 A, E3 A, E4 A, E5 A, E6 A, E7 A" (rounds 2 and 3, all as recommended).

## The build (2026-10-21), dev site only

- `src/engine/almanac/`: `solarTerms.js` (generated by `tools/build-solar-terms.mjs`, 1900–2100, within 7 minutes of published instants; F1 A, the calculator untouched) and `index.js` (periods, energies and functions, grow/release from the reader's roles, mix, lift, landings via `branchBonds({extra})`, star days via `arrivingStars`, pillar days, markers, the ruled selection; freshness reads the raw top of each of the six days before, so a day's lead never depends on where a list starts; loudness, rarity, domain weights, `pushSchedule`).
- `src/components/dashboard/almanac/`: `almanacResolve.js`, `AlmanacViews.jsx`, `almanac.css`. `DayPage`, `MonthPage`, `YearPage` and `TodayScreen` switch on `ALMANAC_V1 = IS_DEV_TOOLS`; elementum.life keeps the old pages.
- Units: `src/content/almanac.js`, generated by `tools/build-almanac-content.mjs` from the gated folder `ComparativeAnalysis/Prompts/out/handoff/2026-10-21-almanac-template/` (`template.json`, `gate.mjs`). Energy lines and headline energy halves are keyed by the energy's function with `{el}` filled, so a text holds for every chart in that state (57 energy lines, not 90).
- Checks: `tools/qa-almanac-golden.mjs`; 400 random charts resolve without error; the build, the export check, the voice audit and the fixtures pass.
- Verified 2026-10-21: dev.elementum.life shows the Almanac with the templates; elementum.life is unchanged.

## Round 4, the templates (2026-10-21): awaiting the owner

Same review page, version 4: 58 golden-chart templates across the 13 unit kinds (K1–K13), the dev build's pages, the batch plan (378 units, 320 to write), and P4 (personal reminders need a Supabase migration and a push-worker deploy, neither of which runs on push to main) and L1 (going live).

Rulings (owner, 2026-10-21): "K1 A … K13 A, P4 A, L1 A". The 58 templates are approved as the voice of the batch. P4 A: write the migration, the worker change and the client now, switched off, with the owner's exact steps. L1 A: the Almanac stays on the dev site until the batch lands; asked about the Day Master session's port that had just made it live, the owner chose "Back to dev now" (ALMANAC_LIVE = false).

## The batch (2026-10-21), landed on the dev site

- Five sealed writers (worklists 1–5 in the handoff folder, BRIEF.md, gate.mjs) wrote 320 units: 68 energy lines, 67 headline halves and push bodies, 53 landing, echo, marker and star-day lines, 54 day favours pairs, 78 month and landing favours pairs. Every file passes the gate. The main session read all of them and edited 14 (assumed people such as "the boss", "parents", "a sibling" and "children" removed; "flips" → "turns over"; plainer pushes); each edit is marked in its out file.
- Station first: `node tools/build-almanac-content.mjs --adopt` adopted the 378 units, with provenance per key, into `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json`; the default mode transcribes them into `src/content/almanac.js` and the push worker's copy. `export-reading-templates.mjs` now code-maps `tpl_almanac` (no harvest; `_ORDER.json` extended by hand).
- Coverage: across 400 charts and random dates, no Almanac key renders a draft. The only drafts left on these pages are other sessions' units the Year page reads: Life Chapters' `year_bond.*` lines and the Domains section's `year_domain.*` lines.
- P4 A: migration `0004_push_schedule.sql`, the worker's `/schedule` and cron (switch `ALMANAC_PUSH`), `syncPushSchedule` in the app (switch `ALMANAC_PUSH` in liveFlags.js), all off. The owner's steps: `P4_STEPS.md`. Push codes are now `<element>.<function>.<grow|release|even>:<lead>` so the worker composes the headline from its copy table.

## Live (2026-10-21)

The owner: "Make it live". `ALMANAC_LIVE = true` in `Elementum_App/src/liveFlags.js`; reminders stay off (`ALMANAC_PUSH`, P4_STEPS.md).
- The Year page now reads Life Chapters' shared year lines (owner L9 A, their note `04_FROM_LIFE_CHAPTERS.md`): the year's energy line and landing come from `content/depthChaptersEnergy.js`, ours stand in where a state is not theirs; the separate "What it brings" card retired (it repeated the year).
- On elementum.life a line not yet written is never shown (the Year page's By-year domain lines are the Domains section's and still drafts); the dev site still shows them tagged.
- With no chart yet, the Today pages fall back to the old pages.
- Checked before the push: the production build in local preview with the golden chart (free tier), no draft text, no dev hooks, no errors; the station check, voice audit, fixtures, both golden checks, 400 charts with no error and no unwritten Almanac key.

## Section audit rulings (2026-11-14): AM1 A, AM2 A, AM3 A, AM4 A, AM5 A, AM6 A, AN1 A

- AM1–AM4 (landings and energy name what the reader meets and what it costs, never how it ends; "short of", never a rank; the direction, never the amount; no ", and you", no "you feel"): 188 units rewritten by sealed writers, gated (`section-audit-2026-10-21/almanac/polish/`), landed in the station with the old text in `__ore.retired_2026-11-14_polish`.
- AM5: 27 units that can never show moved to `__ore["retired_2026-11-14_never_shown (AM5 A)"]`; the 17 rare ones stay.
- AM6: the calculator reads the exact 节 table and the January rule behind `EXACT_TERMS = false` in `src/engine/calculator.js`; impact (`tools/qa-exact-terms-impact.mjs`, 20,000 charts): any change 17.97%, year 0.26%, month 3.52%, luck 17.97%, band 2.13%, roles 3.40%. **Waiting on the owner's sign-off to switch on.**
- AN1: sealed re-audit of all 119 pages (`reaudit/`): mean B 2.81 → 3.38; pages at B 4: 6 → 47; MAJOR 16 → 6. Same pages that scored under 4: 2.90 → 3.32, 24 up, 0 down. New items for a ruling: AP1–AP5 (side-by-side artifact https://claude.ai/artifact/MtrhGUmVrZMs96xpJYqa3b).
- AM2/AM3 told to Life Chapters: `05_TO_LIFE_CHAPTERS.md`.

## Polish round two (2026-11-14): AP1 A, AP2 A, AP3 A, AP4 A, AP5 A, AM6-ON A

- AP1 the energy line ends on a full verb and never says ask (only the landing may, once); AP2 no gerund cost opener, no shape more than three times; AP3 no "already"; AP4 grow/need/even energy lines and bind/frame landings meet AM1; AP5 yin months read `ENERGY <fn> · month.<state>.b` (resolver, falls back to the base when unwritten). Sealed writers, gate `polish2/gate.mjs`; 141 units rewritten (old text in `__ore.retired_2026-11-14_polish_two`), 19 added. Also: "Earth crowds you" → "{el} makes you dig in"; quiet line true when a weak bond exists (YR-1); decade marker and reminder no longer claim a birthday start or say "gate"; ground lines drop "reach". Sweep: 600 random Day and Month pages, no unwritten line, no page with two "ask", no ", and you".
- AM6-ON: `EXACT_TERMS = true`, `ENGINE_VERSION = 4` (cached charts recompute). Golden cases 1983-01-01 and 2003-11-06 re-pinned to the classical month.
- Still open: YR-2 (an exact pillar repeat as a punish; an engine rule, not ruled). Void days dim every domain by design, so they show no favours rows.

## Open rulings closed (2026-11-29): ALM-AR1 A, ALM-YR2 A, ALM-P4 C

- AR1 A: the 11 action rules, adopted as drafted, are in the station as `TEMPLATED tpl_almanac · rule.<fn>.<grow|release>` and `rule.even` (`{fn}` filled). The resolver adds `rule`. The energy card on the Day, Month and Year pages shows a "Use it" line under the ground line (`AlmanacViews.jsx`, `.al-use` in `almanac.css`; the design director may restyle it). The reminder body keeps "Read your day." while the reminders are off.
- YR2 A: in `src/engine/almanac/index.js` `readPeriod`, a month or year that repeats a natal pillar exactly (伏吟) leads as a punish at that gate and replaces a plain repeat there. A sample of 600 charts × random dates shows it leading 28 of 600 Month pages and 28 of 600 Year pages. The three `favours_land.frame.*` units retired as never-shown (AM5) became reachable, so they were restored from `__ore`.
- P4 C: reminders stay off.
- Checks: `npm run check`, build, voice audit, export check, and `qa-reading-coverage` (Almanac 0 failing lines over 1,203 charts × 6 dates).
