# The full QA sweep and code review of 2026-12-04

Asked by the owner on 2026-12-04: a full QA sweep for bugs of every severity, then a full code review against a professional standard, with fixers sent for the bugs. The purpose: keep the project clean while QA holds, and nothing should affect the app.

Run by the housekeeping session (session_01YXTNNQz6xY3gk9hcikgD9t) at head 9a06878. Five agents did the reading and testing. Their scratch scripts did not go into the repository. This file is the record. What waits is in `PM_02` CR-1 and `PM_04` §3.

## 1 · Result in one table

| | Critical | High | Medium | Low |
|---|---|---|---|---|
| Found | 1 | 9 | 36 | 21 |
| Fixed on 2026-12-04 | 1 (in code, needs a worker deploy) | 2 | 8 | 2 |
| Already queued and ruled before this review | | 1 | | |
| Queued for the owner (`PM_04` §3) | | 4 | 9 | |
| Backlogged, no ruling needed (`PM_02` CR-1) | | 2 | 19 | 19 |

Counts are by finding as the reviewers numbered them. After the fixes: `npm run check` passes, the build passes, the route sweep shows every flag at zero on 87 cells, the journey sweep passes 17 of 17, and the reading coverage sweep passes.

## 2 · QA

Guidance followed: `.claude/agents/qa-sweep.md` (the sweep playbook), `PM_01` §1 and §2 (the daily QA stack), `DEV_03` C7, `DEV_04`.

| Check | Result |
|---|---|
| `npm run check` (lint and 22 engine and content checks) | pass |
| `npm run build` | pass |
| Route sweep, 29 routes at 3 phone sizes | pass, every flag at zero, no console message of any level |
| Journey sweep, 17 steps | 17 of 17 |
| Reading coverage, 1,203 charts | 0 failing lines in every section |
| Domains sentence shape (R16) | pass, 4 of 1,800 pages |
| Data variable map against the code | pass, 118 of 133 counts proven |
| Engine fuzz by the correctness reviewer, 162,240 charts | 0 throws, 0 malformed charts |
| Edge birth data in the built app (newborn, 1900, hour unknown, windows, no location) across 16 routes | no crash, no "undefined" or "NaN" on screen |

What the sweeps do not see, the reviewers found by driving the built app with odd states (no chart, blocked files, a mocked purchase return). Those are in §3.

Cosmetic items seen in the screenshots: the onboarding Back button wraps at 360 and 375 wide on step 7 (fixed), the "THEM" caption is cut on the friends page at 360 and the year card's "WEIGHS" label is cramped at 360 (both on the unreleased design, left for the design pass session), the reveal footnote is hard to read over the painting on small phones, the profile shows "Location not confirmed" beside a confirmed city under the test preset (not traced).

The sweeps needed a shim in the cloud container: the repository's Playwright 1.60.0 asks for Chromium build 1223 and the container has 1243.

## 3 · Code review

### The criteria

`Operations/Development/DEV_03_Code_Review_Standards.md` is the binding standard and was applied whole, to the code as it stands and not to a diff: §2 correctness (C1 to C7), §3 security and the money path (S1 to S7), §4 architecture (A1 to A10), §5 performance (P1 to P8), §6 consistency (K1 to K5). Every finding follows §7: a location, the criterion, a concrete failure, and whether it was reproduced.

As the architect I added four tests that the standard implies and does not state:

1. Does the code match the architecture the documents describe? Where they differ, which one is wrong?
2. Is each guard that the standard calls "lint-backed" in fact enforced, or does a green check hide a gap?
3. Do the golden tests cover the inputs real readers give (real longitudes, device time zones, the first hour of the day)?
4. Can a hostile caller spend money, write data or unlock paid content? Each worker endpoint was read as an attacker would.

### Verdict

The core is sound. The engine is deterministic at 120°E, cycle-free and well tested. The content pipeline is generated and gated. No secret is in the repository. Entitlements have no client write path and the webhook checks its signature first. The app does not crash on any route with any edge birth data.

The weak points are four. The engine's handling of the birth instant (time zone and midnight). The server side of the money path (the webhook's customer link, the Consultant's spend caps, an open push endpoint). States a normal test never reaches (no chart, a failed file, the purchase return in the same tab). And structure that has drifted from its documents (boundaries, dead release switches, a first load twice its budget).

### Correctness (C)

| Code | Sev | Finding | Where | State |
|---|---|---|---|---|
| C-H1 | High | Wrong Day Master when the solar time correction crosses midnight. Reproduced: 1995-04-30 00:00 Beijing gives 壬辰, should be 辛卯 | `engine/calculator.js:598-603` | `PM_04` ENG6 |
| C-H2 | High | The poll after a Stripe return in the same tab never reads entitlements (it keeps the first render's function, where the user is null). A buyer stays locked until a reload | `App.jsx:349-375` | Fixed |
| C-H3 | High | Known: day pillar by device zone, birth clock read as UTC+8, the Western year in January on the live site | `calculator.js:598,620` | `PM_04` ENG3, ENG4, ENG1-LIVE (ruled A, not built) |
| C-M1 | Medium | One lazy file that fails during the idle prefetch reloads the page forever (176 loads in 20 seconds) | `main.jsx:20-23` | Fixed |
| C-M2 | Medium | Back from step 5 then Continue replaces "no idea" or a time window with 09:00 | `App.jsx:516` | Fixed |
| C-M3 | Medium | A time window is scored from a midpoint that sits on a 时辰 boundary, so the city picks the hour pillar | `store/chartContext.jsx:309-321` | `PM_04` ENG7 |
| C-M4 | Medium | With no chart, the reading routes and the reveal are blank, and the friend flow discards its input | `JourneyStage.jsx:445`, `App.jsx:590-602`, `CompatFriendFlow.jsx:52` | Fixed |
| C-M5 | Medium | Signing in from the purchase sheet opens checkout before reading entitlements. A founder is offered the pass again | `UpgradeModal.jsx:139-155,388,448` | Fixed |
| C-M6 | Medium | The error card's button needs two taps. Opening the loading route with no birth data stores a broken chart that crashes the reading | `ErrorBoundary.jsx:29-32`, `LoadingScreen.jsx:77-89` | Fixed |
| C-M7 | Medium | A returning reader with a chart and no account has no way back in from Welcome | `App.jsx:391-403` | `PM_04` APP-ANON |
| C-M8 | Medium | The day wheel offers 31 days in every month. 30 February is accepted and read as 2 March | `OnboardingSteps.jsx:128-131` | Fixed |
| C-L1 | Low | Codex always goes back to Guidance, chart resonance always to Profile | `App.jsx:654,729` | CR-1 m |
| C-L2 | Low | The reminder time drops the minutes, is 30 minutes late in half-hour zones and shifts with summer time | `infra/push.js:33-36` | CR-1 m |
| C-L3 | Low | `calculateBaziChart` reads the clock and two module switches, so it is not pure as C4 asks | `calculator.js:558-563,680,690` | with ENG3 |

### Security and the money path (S)

| Code | Sev | Finding | Where | State |
|---|---|---|---|---|
| S-1 | Critical | A one-time purchase blanked the subscriber's Stripe customer link, so a later cancellation never landed and the paid tier never ended | `workers/stripe-webhook/index.js:146,166` | Fixed in code. `PM_04` PAY-1 for the deploy |
| S-2 | High | The Consultant's daily cap and monthly budget do not hold against parallel or aborted requests, and fail open | `workers/llm/index.js:95-167,241-247` | `PM_04` LLM-1 |
| S-3 | High | The push subscribe endpoint is an open, unvalidated write and can be used to post to any address | `workers/push/index.js:192-240` | `PM_04` PUSH-1 |
| S-4 | High | Subscription events have no ordering guard | `stripe-webhook/index.js:180-199` | `PM_04` PAY-2 |
| S-5 | High | `window.__edgePreview`, a dev preview hook, was read in the product build | `journey/journeyData.js:814` | Fixed |
| S-6 | Medium | No currency check where products are routed by amount | `stripe-webhook/index.js:156` | `PM_04` PAY-2 |
| S-7 | Medium | Delayed payment methods are never granted | `stripe-webhook/index.js:139-176` | `PM_04` PAY-2 |
| S-8 | Medium | A Founding grant always writes tier Seeker and can lower an early founder | `stripe-webhook/index.js:80` | `PM_04` PAY-2 |
| S-9 | Medium | The client trusts its stored tier when the entitlement read fails, so an offline free user can show paid pages (the Consultant stays gated by the server) | `store/chartContext.jsx:133-192` | CR-1, with APP-ANON |
| S-10 | Medium | dev.elementum.life is public and unlocks every paid page | `deploy-dev.yml`, `DevBar.jsx:293` | `PM_04` DEV-ACCESS |
| S-11 | Medium | The analytics endpoint is gated only by the Origin header and lists the dev site | `workers/analytics/index.js:14-38` | CR-1 f |
| S-12 | Medium | Public addresses declared outside `site.config.json` (analytics, Sentry, a second copy of the push address, four tools) | `infra/analytics.js:16`, `infra/monitoring.js:13`, `public/push-sw.js:11` | CR-1 f |
| S-13 | Medium | `ALMANAC_PUSH` is read by the push worker and missing from its config, so a deploy would clear it | `workers/push/index.js:36` | CR-1 m |
| S-14 | Medium | The billing portal link ends in the same id as the Founding payment link. Not yet wired to a button | `infra/links.js:20,23` | CR-1 m |
| S-15 | Low | The push worker folder holds a third file and its banner is out of date | `workers/push/` | CR-1 m |
| S-16 | Low | The report key is not compared in constant time. The webhook logs a buyer's email. Two screens build the checkout address by hand | several | CR-1 m |

Found to hold, with the line that enforces each: no client write to entitlements (RLS select-own only), signature before any write, the price tables on both sides agree, no secret in 6,909 tracked files, the report endpoint fails closed, CORS is an allow list, no birth data leaves the device beyond the owner-approved Consultant context, the dev gate folds to false in the product build.

### Architecture (A)

| Code | Sev | Finding | State |
|---|---|---|---|
| A-H1 | High | The engine imports content (`compatibility.js:14`, `dayMetrics.js:52`, `functionMetrics.js:17-18`). The step thresholds that set engine levels live in a content file, outside the engine guard | CR-1 b |
| A-H2 | High | The boundary lint rule lists 19 files by name. 76 imports go past a barrel unseen | CR-1 a |
| A-M1 | Medium | `JourneyStage.jsx` is one function of 1,789 lines with 23 states | CR-1 e |
| A-M2 | Medium | Lookup tables redeclared: stem pinyin 4 times, stem to element 4, cycle maps 9, element hanzi 5 | CR-1 f |
| A-M3 | Medium | The palette has three homes. 358 raw colors copy a token | CR-1 f |
| A-M4 | Medium | Endpoints live in four places | CR-1 f |
| A-M5 | Medium | The contract chunk has no runtime reader | CR-1 g |
| A-M6 | Medium | Three orphan share files | Fixed, files deleted |
| A-M7 | Medium | Superseded almanac pages and nine release flags that are always true | CR-1 d |
| A-M8 | Medium | Three hand-run tools no longer work | CR-1 i |
| A-M9 | Medium | Iteration tags in file names (V5, B1, B2, obsolete). Deliberate until the new design releases | CR-1 d |
| A-M10 | Medium | Stale comments that contradict the code, in seven files | Fixed |
| A-M11 | Medium | 228 exports with no outside importer | CR-1 h |
| A-L1 to L4 | Low | 38 files without a banner, six bare catch blocks in the merge tool, size budgets, small leftovers | CR-1 |

Checked and clean: no import cycle, the contract imports nothing, no price declared twice in code, no pair of components 70% alike except the share overlay, no `require`, no `var`, no TypeScript, all `.ps1` files carry the BOM.

The architect's assessment. The five-chunk model in DEV_02 is no longer what the code is. The real shape is engine, content, a resolver layer that lives unnamed inside `components/`, UI, infra, and a flags module everything depends on. Releases are done by keeping two or three generations of a screen side by side, which is where the name tags, the dead arms and most of `JourneyStage`'s weight come from. Three changes pay back most, in this order: make the boundary rule true and enforced (a, b, c), retire finished switches (d), then split `JourneyStage` (e). The first two change no behavior.

## 4 · Fixed on 2026-12-04

Each fix was reproduced before and shown gone after, in a browser against a production build or the dev server.

| Code | What changed | Files |
|---|---|---|
| S-1 | The customer link is written only by a subscription checkout and only when Stripe sends one. Needs the owner's worker deploy (`PM_04` PAY-1) | `workers/stripe-webhook/index.js` |
| C-H2 | The purchase return poll calls the current entitlement reader through a ref. A mocked return now shows the ceremony after the webhook lands | `src/App.jsx` |
| C-M1 | One reload guard for a failed lazy file, shared with the watchdog. A file that fails during the idle prefetch reloads nothing. 171 page loads in 20 seconds became 1 | `src/App.jsx`, `src/main.jsx` |
| C-M2 | Back from step 5 returns to the hour step the reader came through. "I have no idea" is kept until the wheel or a tile is touched | `src/App.jsx`, `onboarding/OnboardingSteps.jsx` |
| C-M4 | A reader with no chart who opens a reading route or the reveal is sent to Welcome. The friend flow does not start without a chart | `src/App.jsx`, `dashboard/CompatFriendFlow.jsx` |
| C-M5 | Signing in from the purchase sheet reads the account before checkout and does not open Stripe for an owner. A founder is not offered the Founding pass again. One new label: "You are a Founding member" | `dashboard/UpgradeModal.jsx` |
| C-M6 | The error card recovers on the first tap. The loading route with no birth date computes and stores nothing | `components/ErrorBoundary.jsx`, `components/LoadingScreen.jsx`, `src/App.jsx` |
| C-M8 | The day wheel follows the month and year, leap years included, and a day that no longer exists falls back to the last real day. Onboarding and the friend flow | `onboarding/OnboardingShell.jsx`, `OnboardingSteps.jsx`, `dashboard/CompatFriendSteps.jsx` |
| S-5 | The `__edgePreview` hook is behind the dev tools flag and is gone from the product build | `journey/journeyData.js` |
| A-M6 | The three orphan share files are deleted | `components/share/` |
| A-M10 | Stale comments corrected in seven files | `engine/index.js`, `content/index.js`, `infra/index.js`, `infra/links.js`, `infra/README.md`, `journey/mergeFlag.js`, `devtools.js` |
| P-9 | The service worker caches `/art/` images | `vite.config.js` |
| QA | The onboarding Back button stays on one line at 360 and 375 wide | `onboarding/OnboardingShell.jsx` |

Left over from the fixes, added to `PM_02` CR-1: the friend flow of the unreleased design (`CompatFriendB1.jsx:150`) still offers 31 days. `Reading/Database/datamap/variables.json` and `obsolete.json`, `BIZ_07` line 154 and the Library pages still name the deleted share files. A device that stored a broken chart under the old build still needs onboarding again. The reload guard is one reload a minute, as the watchdog already was.

## 5 · Performance and consistency (P)

Measured on the build of head 9a06878, before gzip:

| | Now | Baseline 2026-07-07 |
|---|---|---|
| Main chunk | 1,750.6 KB | 864 KB (flag at 1 MB) |
| All script | 3,646 KB | 1,281 KB |
| Script on first load | 3,088 KB | |
| Stylesheet | 887.7 KB, 527 KB of it embedded paintings | |
| Images that ship | 308 files, 61 MB | |

| Code | Sev | Finding | State |
|---|---|---|---|
| P-1 | Medium | `content/year.js` (381 KB) and about 85 KB of unreleased design code sit in the main chunk and no reader can reach them | `PM_04` PERF-1 |
| P-2 | Medium | 12 paintings embedded in `journey.css` as base64, in the render-blocking stylesheet | `PM_04` PERF-1 |
| P-3 | Medium | Sentry imported whole, 419 KB | CR-1 k |
| P-4 | Medium | The content chunk is preloaded, so the split defers nothing | `PM_04` PERF-1 |
| P-5 | Medium | The Consultant worker reads every user's usage rows for the month on each message | with LLM-1 |
| P-6 | Medium | The schema and the content disagree: three live fields undeclared, three retired fields listed, 17 word caps exceeded | CR-1 g |
| P-7 | Medium | 344 colors that match no token (three seal reds, three inks), 148 off-scale radii | CR-1 l |
| P-8 | Medium | 36 images, 6.2 MB, ship and are read by nothing: 11 backgrounds, 15 portraits `t_*_{3,4,5}_p.png`, 5 `fan_geng_*`, 3 `guide_*`, 2 `atmospheric-*` | CR-1 j |
| P-9 | Low | The service worker's cache pattern missed `/art/`, so 13 images were never cached offline | Fixed |
| P-10 to P-17 | Low | Supabase client larger than used, a tool with a missing dependency, framer-motion for two files, resolvers not memoized in `JourneyStage` (0.7 ms a render), effects without dependency lists in `V5Reader`, small layout-property transitions, a prefetched screen no route reaches, duplicate inline icons | CR-1 |

## 6 · The owner's rulings of 2026-12-04 and what was built

The owner ruled all nine queued items A and asked for them to be built in order. State at the end of the day:

| Ruling | Built | Live on elementum.life | Waits on |
|---|---|---|---|
| ENG6 with ENG3 and ENG4, the birth instant | Yes, `DEV_01` §2.9 | No, behind `ENG6_LIVE` | The owner: read `BIRTH_INSTANT_IMPACT.md`, then ENG6-LIVE in `PM_04` |
| ENG7, a window is three pillars | Yes | No, behind `ENG7_LIVE` | Released with ENG6-LIVE |
| PAY-1 and PAY-2, the Stripe webhook | Yes, migration 0006 | No | The owner's migration and deploy, `OWNER_STEPS.md` §1 |
| LLM-1, the Consultant's caps | Yes, migration 0007 | No | The owner's migration and deploy, `OWNER_STEPS.md` §2 |
| PUSH-1, the push endpoint | Yes | No | The owner's deploy, `OWNER_STEPS.md` §3 |
| DEV-ACCESS | Steps written | | The owner, `OWNER_STEPS.md` §4 |
| APP-ANON, Welcome for a returning reader | Yes | Yes | The wording is the owner's to change |
| PERF-1, the first load | Yes, three steps | Yes | Nothing |

Three worker tests and one engine test joined `npm run check`: `qa-stripe-webhook.mjs`, `qa-llm-worker.mjs`, `qa-push-worker.mjs`, `qa-birth-instant.mjs`.

## 7 · The second sweep, after the builds (2026-12-04, evening)

Asked by the owner: no errors or glitches while the app runs, and a full accuracy check of the engine.

### Engine accuracy

Run against a derivation that shares no code with `src/engine/`: the day from Julian day numbers anchored on the golden day, the hour from solar minutes, the year and month from the sun's longitude worked out by a separate formula (Meeus, chapter 25), the stem ten gods from element and polarity.

| Check | Result |
|---|---|
| Four pillars and stem ten gods, the new reading, 149,893 births at 15 places and zones | 0 mismatches |
| Four pillars and stem ten gods, the older reading that elementum.life runs, 149,892 births on the 120°E meridian | 0 mismatches |
| The table of 节 (2,412 instants, 1900 to 2100) against the separate solar formula | largest difference 3.8 minutes |
| Days every almanac agrees on: 1949-10-01 甲子, 2000-01-01 戊午, the golden 1995-04-29 庚寅 | all three right |
| 120,000 random charts over every longitude and offset, both readings | none malformed, element shares sum to 1 |
| `npm run check` (lint and 26 engine, content and worker checks) | pass |
| `qa-pillar-crosscheck`, `qa-engine-regression` (goldens, nothing re-blessed), `qa-birth-instant` | pass |

Births within 30 minutes of a 节 were left out of the pillar comparison (about 1 in 1,400), because two tables can differ there by minutes.

One finding, queued as ENG8 in `PM_04`: the engine's 节 instants sit 3 to 8 minutes before the official almanac on the four instants checked. That is inside the 15 minutes the table documents. It matters only for a birth within those minutes of a 节.

What is known and waits on the owner: on elementum.life the older reading still has the three faults of ENG3, ENG4 and ENG6 for births away from 120°E or near midnight. The new reading fixes them and is on the dev link (ENG6-LIVE).

Not done: the comparison with the three reference sites in `DEV_04` §2. This session cannot open them.

### The app in a browser

The route sweep (87 cells, every flag at zero), the journey sweep (17 of 17) and the reading coverage sweep pass. On a production build with a normal connection, a first visit through all seven steps, a returning reader, cold opens onto the five tabs, the day wheel and the unknown hour all pass with no console error and no failed request.

A second pass drove the production build on a slow connection (1.5 Mbps, 150 ms) and read every screenshot. It found eleven things. Seven are fixed here:

| Finding | Cause | Fix |
|---|---|---|
| Loading held a plain white frame for about 18 s on a slow connection | PERF-1 step 3 waited for the app core after the white bloom | Loading waits before the bloom, so the ceremony keeps turning. White is now about half a second |
| A cold open onto an app page reloaded itself once on a slow connection (33 s to content) | The 10 s stuck-chunk watchdog fired while the larger chunk was still arriving | The watchdog is 30 s. Content now shows in 6 s on the same connection |
| The reveal and the wheel painted before their paintings | 5 MB of background paintings were asked for at first paint and held the chunks and the small plates back | The paintings are warmed after the app core, the journey's small files first |
| A visitor with no chart saw empty tab pages, and a line meant for developers on the day page | The guard covered only the reading routes | Every app route sends a chartless visitor to Welcome |
| The tab bar lost its frosted blur in the product build (not from today) | The build kept only the prefixed form when the plain one came first | The prefixed form is written first. Both survive the build |
| "METAL · YOUR CORE ENERGY" printed over "THE BLADE" on the first reading card at 360 by 740 | The compact layout began at 720 tall, the collision at about 780 | The compact layout begins at 780 |
| "All read" flashed for 400 ms on Your reading | The minutes are measured after a delay | Nothing is shown until they are measured |

Left for the design pass session, in `PM_02` CR-1: on step 4a the Continue button sits a few pixels below the fold on short screens (the page scrolls). "Swipe up" and the reveal's footnote sit on the painting. The step eyebrow is overlapped by the step painting on the dev build. Two labels are cramped at 360 wide on the unreleased design.

Not tested: the service worker (install, update, offline), real Safari, signed-in paths, a real purchase, push notifications.
