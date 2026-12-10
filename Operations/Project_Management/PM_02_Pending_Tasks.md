# PM_02 · Pending Tasks — the project task board

**Purpose:** the single place where deferred, trigger-gated, and owner-pending work is tracked so any agent (session preflights, the doc-auditor, future PM routines) can answer "what's open?" without archaeology. Status changes are edited in place; completed tasks move to the log at the bottom. Detailed runbooks stay in their home docs — entries here carry the trigger, the first step, and the pointer.

**Convention:** `[AREA]-[N]` IDs, append-only. Areas: `STORE` (app-store onboarding) · `STRAT` (launch strategy) · `INFRA` · `OWNER` (owner-review items) · `HK` (housekeeping/maintenance).

---

## STORE — Apple / Google Play onboarding (Phase B)

### STORE-1 · Apple Developer Program — Organization enrollment ⏳ READY, Phase-B-gated
- **State (2026-07-09):** all prerequisites DONE. **D-U-N-S secured: 14-193-9711** (record: `Operations/Legal_Admin/Lantern_Digital_DUNS_Record_2026-07-09.pdf` (on the laptop; not in git)); entity paperwork complete (NY LLC DOS 7668771, EIN 39-3447554).
- **Trigger:** owner schedules Phase B (native bundle). Do NOT enroll early — the $99/yr membership clock starts at purchase.
- **Steps at trigger:** ① Apple ID on the Lantern Digital email + 2FA (verify done) → ② developer.apple.com/programs/enroll → Organization → legal name `Lantern Digital LLC` + D-U-N-S 14-193-9711 + elementum.life; enroller = Jiaxin Xu (sole member, has binding authority); expect possible phone verification → ③ pay $99 → ④ add ~$8.25/mo amortized line to `BIZ_01` §1/§2.
- **Known risk:** D&B's structured record shows "Corporation"/"Start Year 2026" (both wrong, documented in the Legal_Admin PDF) — if Apple's form objects to entity type, correct via D&B support first.
- **Runbook:** `INF_01` §4.2a ADDENDUM.

### STORE-2 · Google Play Console — Organization account ⏳ READY, Phase-B-gated
- Same D-U-N-S (14-193-9711), same trigger, same identity (Lantern Digital LLC). $25 one-time. Org account skips the personal-account 20-testers×14-days production gate. Evaluate the TWA (PWA-wrap) path for an Android-first ship. Runbook: `INF_01` §4.2a (Google counterpart).

### STORE-3 · Phase-B platform bundle (after STORE-1/2) · SEQUENCED AFTER THE DESIGN POLISH (owner 2026-10-22)
Owner 2026-10-22: "Backlog this item after the design polish is fully done, and remind me when we get there." Ready and waiting on branch `capacitor-shell` (config, the native adapter, the scripts, the Mac steps in `ComparativeAnalysis/Handoffs/2026-10-22-capacitor-shell/STEPS.md` on that branch, the file is not on `main`). The design polish counts as done when: every DES_15 row is shipped (all are, as of 2026-10-22), the three art sets have landed (GO-2 pair paintings, GO-4 function vignettes, GO-5 persona seals) plus the yin-stem plates (DES_15 N3), and the owner's iPhone check on dev.elementum.life has passed (the list in the STEPS file §3). The design session holds a check-in to raise it then.
- Capacitor wrap → IAP + Play Billing with a dual-grantor store webhook (grants the same `entitlements` rows as the Stripe webhook) → APNs/FCM push migration (Web Push does NOT carry over — `INF_01` §4.4 decision 3) → Sign in with Apple (mandatory once Google sign-in ships in-store, guideline 4.8) → TestFlight → review (budget one rejection cycle; astrology-category scrutiny).

## STRAT — launch strategy

### STRAT-1 · The launch plan ⏸ PAUSED 2026-10-23 BY THE OWNER (backlog below)
Record: `Operations/Business/BIZ_05_Launch_Strategy.md`; report with the rulings: https://claude.ai/artifact/WU74C1XQ1bD6QBUHCoFrSB. The stage is a feature-rich private alpha with no market evidence. The proposal: freeze new sections, ship the freeze list F1 to F10 (about two weeks), then 30 to 50 strangers through the reveal, with the gates in BIZ_05 §5.4 deciding the public launch. Key finding: Paddle bans horoscope products, so the merchant-of-record route is Stripe Managed Payments (S7). Once ruled, INFRA-2, INFRA-3, INFRA-5 and HK-10 are scheduled from the plan. Strategy session: session_019UR4wQXx6NmFH7gv99Zf7U.
- **2026-10-22, round 2:** the owner handed this session the open items (measurement, the safety net, billing, engine accuracy, the ruling bottleneck). New rulings E1–E3 (engine, with chart counts), G1 (the deploy gate, patch ready, all checks green), D1–D3 (one ruling day, delegation, a 7-day default); S3 now recommends the July first-party analytics. Owner steps in `Operations/Infrastructure/INF_02_Launch_Runbook.md` §1. Code waits on the rulings and the owner's go.
- **Ruled 2026-10-22:** S1 B (the section rulings close first, then the freeze), every other S row A, S3 = the July first-party analytics, E1 A, E2 A, E3 A (= S13 A), D1–D3 A. Progress table: `BIZ_05` §8.1.

- **Backlog at the pause (2026-10-23), resume in this order:**
  1. ✅ `elementum-llm` redeployed by the owner 2026-12-04 with the LLM-1 fix, so the L1 A settings are live (every Advisor, 10 messages a day, $150 a month). Still to do: set the Anthropic console limit to at least $150 (HK-3).
  2. One real test purchase with the 100%-off coupon on a monthly link: checkout → webhook → unlock → portal.
  3. The test sign-up: confirmation email from `hello@mail.elementum.life`; check Supabase Auth → URL Configuration (Site URL `https://elementum.life`).
  4. Part C: duplicate the $9 Founding link with a 300 limit, swap the URL in `src/infra/links.js`, deactivate the old link (`INF_02` §1.8).
  5. The upgrade sheet offers the four subscription links (design director; note in `Memory/handoffs/2026-10-22-engine-accuracy/NOTICE.md`).
  6. Optional: Gmail "Send mail as" support@ (`INF_02` §1.1); the analyst routine's Cloudflare read token (`INF_02` §1.9 step 3); Sentry for the Workers (§1.10 step 3).
  7. Soon: Stripe Managed Payments application, the CPA hour, Google brand verification (`INF_02` §1.5–1.7).
  8. Before the first public post: Supabase Pro, the backup revival (HK-10), a delete-account button.
  9. The freeze waits on the section rulings (S1 B); then F1–F10 and the stranger test (S2).

## INFRA — trigger-gated

| ID | Task | Trigger | Pointer |
|---|---|---|---|
| INFRA-1 | Phase 1 consultant rollout — RULED L1 A 2026-10-23: `OWNER_IDS=""`, `DAILY_CAP` 10, `MONTHLY_BUDGET_USD` 150 committed; waits on the owner's redeploy of elementum-llm and the Anthropic console limit (HK-3) | Now | `BIZ_05` §9, `INF_01` §4.3 |
| INFRA-2 | Supabase Pro (~$25/mo) | Before beta marketing | ownership-map memory |
| INFRA-3 | Workers Paid ($5/mo): not needed for analytics (free plan covers it, 2026-10-23); support@ is free through Email Routing + Resend | Low-thousands of daily visitors | `INF_02` §1.1, §1.2 |
| INFRA-4 | Open-model arm (Workers AI) in elementum-llm — NOT yet implemented | LLM spend nears $50/mo or 20% of revenue | `INF_01` §4.3 cost gates |
| INFRA-5 | Subscriptions + tax/merchant-of-record — RULED S6 A, S7 A (2026-10-22); code in `main` | The owner's Stripe steps | `INF_02` §1.5, §1.6, §1.8 |

## YEAR — the year reading, one year at a time (REA_20, owner 2026-12-02)

| ID | Task | Trigger | Pointer |
|---|---|---|---|
| YEAR-1 | Write the Earth Monkey year (戊申, 4 Feb 2028 to 3 Feb 2029): its Free tier (about 100 units, as the Fire Horse batch) and its world reading (损, ten parts, from what is published about 2028), then add its date to `tools/qa-year-coverage.mjs`. Until then `resolveYear` returns null for it | **May 2027.** It must be in the station before 1 July 2027, when it opens as the year after (owner, "Agreed on all five", 2026-12-02) | `REA_20` §8, §9; `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/01_RESEARCH_AND_RULINGS.md` §0f; the briefs in that folder's `batch/` |
| YEAR-2 | Write the Fire Horse year as a year already lived (its Free tier and world reading in the past tense, units under `lived.`), as the Wood Snake batch | **January 2027.** It becomes the year before on 4 February 2027 | the same; `batch/BRIEF_lived_wood-snake.md` |
| YEAR-3 | The Year page: layout, the switch between the three years, the tier gates, behind `DP2` | The design director's session | `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/02_FOR_THE_DESIGN_DIRECTOR.md` |

## BAND — the band-tier content campaign (scoped 2026-08-05 · construct ratified, REA_16 §6 / REA_03 §3)

Principle (law): *what you are* = band-invariant · *how it's running* = band-varying. All blocks author under REA_16 v2.0 (four-layer prompt), land station-first, and gate on both audits + the swap test + an open-band read-through (every line must be true for the underfueled reader). Owner rules each corpus per the variable-review law.

### BAND-B · Gifts & Shadows tagged pools — ✅ COMPLETE (owner-locked 2026-08-13)
100 items live (5+5 × 10 stems), station `{phrase, dim, desc, bands}` → code `{phrase, desc, bands}` → `selectPoolByBand` ×3 → P4 panel + d12 detail; ore ×3 retired all stems; registry rows locked; both audits green; band selection browser-verified (庚/癸 concentrated). Ruling record: REA_16 §6 2026-08-13.

### BAND-A · yourNature ×30 — ✅ COMPLETE (owner-locked 2026-08-13; R4 core closed)
×30 band variants live end-to-end: station `STEM_BAND/*.json` `yourNature_desc` → `stemVariants.js` band keys (庚 ×15 compounds retired) → `resolveDayMasterReading.nature` band-resolves on P4 (baseline = fallback); registry rows locked (31 enforced); both audits green; 庚 concentrated verified in browser + all three bands in node. **R4 riders RULED same day (owner):** J4 sub-screen DELETED (dead code + `buildDmCards`; `tpl_dm_prescription` template kept station-side, unsurfaced) · `inscription` home = `dm_claims` claim 1 (locked corpus surfaces when the dm_claims block ships).

### BAND-C · self_card ×30 — ✅ COMPLETE (owner-locked 2026-08-14) · **BAND CAMPAIGN CLOSED (B+A+C all shipped)**
Slot RULED = the self energy card: renders ONLY on the core element's screen (`buildElementScreen` `isCore` → `STEM_VARIANTS[stem_band].selfCard`), between the core-state card and "What it means". ×30 authored fresh (face = the state named in the element arena · presence = being that state, open band dignified), station `STEM_BAND/*.json` `self_card` → `stemVariants.js` `selfCard` → journey element screen; registry row locked (32 enforced); audits green; verified in browser (庚 concentrated Metal shows the card, wood does not).

## K2 — the ELEMENT_GOD depth campaign (construct ruled 2026-08-19; REA_16 §6)

Cell = `k2_overview` (40–70w) + `k2_functional` ×1 (the god's family function per `GOD_FN` — Mind/Expression/Order/Action/Body; re-ruled 2026-09-01, ≤22w) + `k2_domain_readings` (per `GOD.domains`, 18–55w, Seeker-gated). Grain ELEMENT_GOD ×50; K2 register (god cost × element arena); station-first; gates = both audits + humanize + owner review per the variable law.

### K2-A · Template cell — ✅ 土_偏印 authored + locked (the corpus template)
### K2-B · Batch ×49 — ✅ COMPLETE (2026-08-19): all 50 cells station-authored → `k2.js` K2_CELLS regenerated from station; persona-led throughout (TG_PERSONA canonical: 伤官 Virtuoso · 正官 Magistrate · 正印 Sage now named in-body); registry rows locked at 40–70w / ≤22w / 18–55w; both audits green (5 voice tells caught + fixed pre-lock); interim `mean_line` RETIRED; verified on the exemplar's five element pages incl. Seeker gating
### K2-C · The POSITION axis — ✅ COMPLETE: corpus LOCKED ×70 + gates re-ruled LITERAL (Year/Month/Day/Hour Gate) + engine surfacing live (`resolvePositions`; FULL readings = energy-card seats accordion, P5 = index only)
### K2-D · Two-tier homes — ✅ RE-RULED + COMPLETE (owner "merge and retire", 2026-08-19): the journey element sub-screen IS the one full home; the app-energy faces page RETIRED (ReadingFacesScreen + ReadingEnergyCard deleted, route/DevBar/dev-hooks swept, "Full reading" CTA removed — the depth gradient no longer inverts into stale v2.1 content). Its polarity split folded in: 1–2 engine faces per element render as a face switcher in "How it moves in you", each face reading its own depth cell (verified: exemplar Metal = Twin 67% / Rival 33%, whole stack switches; Seeker gating per face). PERSONA_READING module KEPT (consultant payload source). qa-journey-sweep rewritten to the dot-card journey (16/16)

## DOM — the Domain reading, a new pricing tier (owner 2026-10-17)

### EVT-1 · The event signature system (the Today tab) ✅ LIVE ON elementum.life 2026-10-21; POLISHED 2026-11-14; AR1 A AND YR2 A LANDED 2026-11-29; REMINDERS OFF (P4 C)
**Status 2026-10-21:** round 1 ruled (N1–F1, all A except D1 B); the owner asked for an energy-first reading, rounds 2 and 3 ruled (all A); built on the dev site 2026-10-21 (engine, pages, 58 golden templates); round 4 (templates K1–K13, P4 reminders, L1 going live) on https://claude.ai/artifact/Rtixt7at5a6gTSre7ZhEhs. Record: `Memory/handoffs/2026-10-19-event-signature/03_RULINGS.md`. Owner session: session_01CtFpHCUsMdTUYosYF5mHoy (owns `TodayScreen`, `DayPage`, `MonthPage`, `YearPage`, `engine/temporal.js`, `content/dailyGuidance.js`, `infra/push.js`, `workers/push`).
- **Done 2026-10-21:** templates ruled (K1–K13 A); the batch of 320 units written by sealed writers, gated, read and landed through the station (`TEMPLATED/tpl_almanac.json`); every Almanac key covered. Reminders built and switched off (P4 A). Back on the dev site only (L1 A, confirmed).
- **Live 2026-10-21** (owner: "Make it live"): `ALMANAC_LIVE = true`, verified on elementum.life. The Year page reads Life Chapters' shared year lines (L9 A).
- **Section audit and polish, 2026-11-14** (record `03_RULINGS.md`; side by side https://claude.ai/artifact/MtrhGUmVrZMs96xpJYqa3b):
  - Round one (AM1–AM5 A): 188 units rewritten and 27 never-shown units retired to the station `__ore`.
  - AN1 A: the sealed re-audit moved mean B from 2.81 to 3.38, pages at B 4 from 6 to 47, and MAJOR findings from 16 to 6.
  - Round two (AP1–AP5 A): 141 units rewritten and 19 yin-month variants added.
  - Pillar 3 P0 (5 November row #2): "a lucky chance" became "Steady saving|chasing a windfall"; "Loud days ahead" became "Days to plan around"; "not luck" is gone from the yuede star. The Almanac content and push copy are clean of fate, destiny, lucky, fortune, verdict and expect.
  - Coverage: the Domains session's `qa-reading-coverage.mjs` finds 0% drafts. The Year page's `year_domain.*` lines are all written.
- **F1 closed (AM6-ON A, 2026-11-14):** the calculator reads the exact 节 instants and the January rule (`EXACT_TERMS = true`, `ENGINE_VERSION = 4`).
- **Ruled 2026-11-29:**
  - ALM-AR1 A: the "Use it" action line is live.
  - ALM-YR2 A: an exact pillar repeat leads as a punish.
  - ALM-P4 C: reminders stay off.
  - Record in `03_RULINGS.md`.
- **Next:** the humanized-language pass (H1 A, H2 A). Steps 1–2 are done (`ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/almanac/`); the sample goes to the owner next.

### DOM-1 · The "who runs it" layer → the Domain reading 🔄 IN PROGRESS (owner rulings round 1, 2026-10-17: Q1–Q15 A; record `ComparativeAnalysis/Handoffs/2026-10-17-domains/03_RULINGS.md`; golden template awaiting the owner's read)
**Status 2026-10-21 (R2 A "write first, then audit"; rulings Y1, Y2, S1 and T1 all A, recorded in `03_RULINGS.md`):** the sections are live on both sites through `DEPTH_LIVE` in `src/liveFlags.js`. Step 1 is done:
- **Content:**
  - The round-2 domain revisions landed; the 466 retired lines are kept in station `__ore`.
  - 362 in-depth units sit in the station `TEMPLATED/tpl_depth.json`, built into `src/content/depth.js` by `tools/build-depth-content.mjs` (`--adopt <handoff dir>` gates and merges). They cover the Blueprint, the thirty By-year lines and the slot templates.
  - Handoff: `ComparativeAnalysis/Prompts/out/handoff/2026-10-21-domains-blueprint/`.
- **Engine:** S1 builds the 子平真诠 Twin and Rival rule (月劫格, store months) into `chartDepth.structureOf`, with three new cases in `qa-depth-golden`.
- **Coverage:** on 3,003 charts, `tools/qa-domains-coverage.mjs` reports 0% placeholder lines on every Domains and Blueprint surface.
- **Section audit (step 2, 2026-10-21):** report https://claude.ai/artifact/NzAHZwFbSjWRdRoQeRLigR; records in `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/`.
  - 339 pages, nine sealed auditors: 295 findings (56 MAJOR, 109 MINOR, 130 TWEAK). Mean B 3.01 (Domains 3.23, Blueprint 2.68).
  - Fixed and live: 94 units through the station (gated, old text kept in `__ore`) and 12 code and label fixes. Among the code fixes are the round-1 gap and decade rules restored in the new page builder, and the year turning at 立春.
  - **Rulings round (owner R1–R17, G1, MN all A, 2026-11-14; recorded in `03_RULINGS.md`):** done.
    - Engine: R3 bonds, R4 season conditions, R5, R7/R8 keys, R9, R13 and R17 are live. R1, the STATE rules (`chartDepth.stateV2`), and R2, the pairing conditions (`engine/depth/pairings.js`), were built behind `BLUEPRINT_RULES_LIVE` for the owner's sample, and are now live (S1 below).
    - Content: fourteen sealed writers, handoff `ComparativeAnalysis/Prompts/out/handoff/2026-11-14-domains-rulings/`. 717 units rewritten and 168 new, with the old text in `__ore.retired_2026-11-14_rulings_round`.
    - Checks: R16 now breaks on 0.4% of pages, down from 88.9% (`tools/qa-domains-shape.mjs`). Coverage holds at 0% placeholders on the live and dev rules.
    - Side by side: https://claude.ai/artifact/Nz5b8qS7rUs5EmR62Kqw45 (source `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/compare/`).
  - **S1 A (owner, 2026-11-14):** R1 and R2 are live on both sites (`BLUEPRINT_RULES_LIVE = true`).
  - **Coverage (2026-11-14):** `tools/qa-reading-coverage.mjs` renders every section for births from 1900 to today; Domains and the Blueprint are at 0% (every structure state and rescue line written).
  - **Open, this session:**
    - DOM-P1 A, DOM-P2 A and DOM-FW2 A are done (2026-11-14 and 2026-11-29): no Domains, Blueprint or seat-reading line dates the reader by age or uses "luck". Domains has no open content ruling;
    - the humanized-language pass (H1 A, H2 A): done 2026-11-29. The owner ruled the sample DOM-H1–H6 A and DOM-L1–L19 A. 624 seat-reading and season lines (twelve sealed writers, gated), 16 H6 lines and the 19 sample lines landed through the station, with the old text in `__ore.retired_2026-11-29_humanized`. Record: `ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/`. Gate 1 note and open items: `ComparativeAnalysis/Handoffs/2026-10-17-domains/05_OPEN_ITEMS.md`;
    - the voice-audit bans (fate, fated, destiny, lucky, fortune, forecast "expect"), added once every section is clean.
  - **Done 2026-11-14:** the 5 November P0 in `src/content/positions.js`, 22 rendered sentences (forecast "Expect …", "fortune"), through the station (aa0e475).
  - **Dispatched 2026-11-14 (owner):** each content session got its own pending list (Life Chapters, Your Almanac, Stars, Day Master). Done notes go to the Day Master session (session_01RJRm3y3yvdzEnvZoX5yTx7), which coordinates the content round and compiles every section into the current design once they are done.
(The design is ruled: domain first, a chart-wide hub, three steps, a domain-only prediction law, WHO RUNS IT retired to ore, the domain sheet and its price retired (S1 closed), D2 fixed in full when it lands.)
The owner's framing (2026-10-17): "Who runs it layer is a major Domain reading task, which is related to ten-god positioning and a new reading section to a new pricing tier, we will move on to that in a new session after five energy function readings in free tier are sorted out." Starting point: the WHO RUNS IT accordion on the element page (persona, defline, "Runs your …" line, three god-flavoured domain chips from `GOD_DOMAINS`, and 150 `K2_CELLS[*].domain_readings` behind the Seeker tier) predates the canonical ruling domains of 2026-10-15 (`GOD_RULING_DOMAINS`, used by THE EDGE) and the v0.7 voice. Open rulings: re-key the readings to the canonical domains, retire them for the seat readings, or rebuild the layer as the new tier's Domain reading with ten-god positioning. Gate: the final content audit of the function pages closed (`ComparativeAnalysis/Evaluations/final-audit-2026-10-17/`). Pointers: `Reading/Database/Prompts/backlog/2026-10-15_god-ruling-domains.md`, `Elementum_App/src/content/k2.js` (GOD_DOMAINS, domain_readings), `JourneyStage.jsx` (the WHO RUNS IT block).

### STAR-1 · Stars (神煞) reading content ✅ LANDED 2026-11-14, LIVE ON elementum.life; THE SECTION AUDIT IS NEXT (session_01MspmFFbcsCTE5ZhyTBhyBN)
- **Ruled:** round 9 v5, every row A (owner 2026-11-14, 08:26 UTC; PM_04 STAR-* ruled A; record `Memory/handoffs/2026-10-19-stars-content/03_RULINGS.md`).
- **Landed:** L1 (hide unwritten lines live, then off once the batch landed), S5 (Virtues on the day stem; 586 of 4,488 sampled charts move; golden check updated), the two-word guest names and page rules (G0, C0, S3, S4, S6), and the full corpus: 283 units in `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json` (5 sealed writers, `ComparativeAnalysis/Prompts/out/handoff/2026-11-14-stars-batch/gate.mjs --all` PASS; 50 earlier texts in `__ore`), generated into `src/content/depthStars.js` by `tools/build-stars-content.mjs`.
- **Coverage:** `qa-reading-coverage` Stars 0 of 30,025 lines (0.00%); `--from 2010 --to 2026` 0 of 29,705 (0.00%).
- **Humanized pass (owner H1 A, H2 A; HS1–HS3, HP1, T1–T24 A, 2026-11-29):** landed. 182 texts rewritten (24 approved, 158 by sealed writers), 101 kept; old wording in `__ore`; coverage 0.00%.
- **Gate 1 (Pre-Beta, 2026-11-29): passed for Stars.** No open ruling in PM_04; coverage 0.00%; `npm run check`, the voice audit and the build pass.
- **Left open for Beta 1** (one line each, detail where named):
  1. The Stars section audit (R3) is not run: sealed auditors on assembled pages, and each star's derivation against the classical tables (`ComparativeAnalysis/Evaluations/section-audit-2026-10-21/BRIEF.md`; tables in `ComparativeAnalysis/Handoffs/2026-10-17-domains/research/shensha-rules.md`). Stars has no surface in `ComparativeAnalysis/Prompts/audit/pages.mjs` yet.
  2. Year stars use the calendar year for the year pillar (`depthResolve.js` resolveStars, `(y - 4) % 10`); the 流年 turns at 立春 (about 4 February), so a January birthday-year label can show the previous year's stars. Engine question, not ruled.
  3. School variants kept as alternates, not shown: the yin-stem Ram Warrior, 庚's Noble Helper on 寅午, the season-based 天喜, the year-stem bases (`engine/depth/stars.js` alt maps; owner I1, W7, W8, W13).
  4. The round-8 STAR units still sit unused in the shared `TEMPLATED/tpl_depth.json` and `src/content/depth.js` (superseded by `tpl_stars.json`, copies in its `__ore`); retire them when that file's owner next regenerates it.
  5. `tools/build-depth-samples.mjs` now serves no section (SETS empty); it can be deleted.
  6. `STAR * · reading.hour.lived` is written for readers past 120 (birth dates from 1900); rare by design, audited with the rest.

### LC-1 · Life Chapters, energy first ✅ LIVE ON elementum.life (2026-10-21, owner: "Switch it on elementum.life")
Session "Elementum Life Chapters reading content" (session_01LKbtNcH4nTofFBwRv1HdHf). Record: `Memory/handoffs/2026-10-19-life-chapters-content/03_RULINGS.md` (round 1 Q1–Q11 A, round 2 L1–L10 A, R1–R4 A, S1–S2 A).
- **The reading:** every chapter, decade and year opens on the energy it carries, in Your Almanac's words and measures. It reads the energy, underneath, where it lands (the domain board and three domain lines), working with it (the current chapter), the decades, then the years (this year and the next five).
- **Content:** 484 units, gated, in the station (`TEMPLATED/tpl_chapters.json`). `tools/build-chapters-content.mjs` builds them into `src/content/depthChaptersEnergy.js`. Handoff: `ComparativeAnalysis/Prompts/out/handoff/2026-10-21-chapters-energy/`. The 20 keys for readers under 16 (Early now, Rising coming) were written on 2026-11-14: `qa-reading-coverage` reads Life Chapters at 0.00% at `--n 600 --from 2010 --to 2026` and at `--n 2000`.
- **Code:** `src/components/reading/chaptersResolve.js` and `src/components/journey/ChaptersViews.jsx` with `chapters.css`. The switch is `CHAPTERS_ENERGY = true`, on both sites since 2026-10-21. The seat sheet's chapter line (W5) swapped with it. The old `DecadePage.jsx` route is retired (A4, 2026-11-14): the decade tile opens Life Chapters and an old `#app-decade` link lands on Your reading.
- **Audit:** `node ComparativeAnalysis/Prompts/audit/pages.mjs --surface chapters --out <dir>`.
- **Section audit (2026-10-21):** report https://claude.ai/artifact/FkWXmmASh6EeMP9N4YR3cc. The owner ruled M1–M9 A and MINOR A on 2026-11-14. The polish round landed (`ea3c04c`), then a sealed re-audit (report https://claude.ai/artifact/C5mHHAkiuw8htbNWvVy3SW): every ruled check holds, mean B 3.11. Its TWEAKs are in, and 29 of its 65 MINORs were adopted under PM_04 D2 (ledger `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/life-chapters/reaudit/minors/LEDGER.md`). The section is not frozen.
- **Ruled 2026-11-29 (all A):** N3 applied (27 grow lines, welcome words); M1R applied in the calculator (the luck start counts from the birth instant, ENGINE_VERSION 5); P1 keeps the age frames; N1, N2, N4, N6 and F are rules for the language pass; N5 keeps every line and hands the view to the design director.
- **The language pass (H1 A): landed 2026-11-29.** The owner ruled the sample S1 A, S2 A and S3 A. 404 lines were rewritten by six sealed writers on the sample's model, and the 80 favours chips were kept. The gate now checks the energy and the reader in the first sentence instead of fixed openings. Records: `ComparativeAnalysis/Evaluations/humanized-2026-11-29/life-chapters/`.
- **Your Almanac's Year page** reads the shared year and landing lines from `depthChaptersEnergy.js` (L9 A, done).
- **Open items for Beta 1:** `Memory/handoffs/2026-10-19-life-chapters-content/04_OPEN_ITEMS.md`. Nothing waits on the owner.

## DM — the Day Master diagnosis and the merged "Your reading" (owner 2026-10-17 →)

### DM-2 · The merged reading ✅ LIVE ON elementum.life (2026-10-21), POLISH NEXT
**2026-10-21 · everything ported live:** the depth sections, Your Almanac and the merge are on elementum.life (`src/liveFlags.js`). The Life Chapters and Stars samples are piped in (`tools/build-depth-samples.mjs`). Draft tags show on the dev site only.
The catalogue and the Day Master page are one page, "Your reading" (option 1, 2026-10-18). It is live behind `MERGE_V1 = true` (built on dev 2026-10-20, live 2026-10-21) and contains:
- the first reading's eight cards after the Naming, then the dissolve into the wheel;
- beats 1–3: the hero with Birth chart and the condition pill, the wheel with arrows by default, the dial, Start here, and what your chart asks for;
- one energy sheet for every energy tap; its domain chips open the domain reading;
- "How am I running?" as a full page: the stem × band paragraph, the condition reading (ruled Q1–Q10), the Codex tests and the Blueprint door;
- the depth beats as built.

The Day Master routes land on Your reading. Record: `Memory/handoffs/2026-10-17-day-master-diagnosis/04_RULINGS.md`.

**2026-11-14 · the Elementum Type is live** (owner R1 A, R2 A, R3 A; `TYPE_LIVE = true`): the album's type line and chips, the Day Master page on the explanation ladder (`src/content/ladder.js`), the type share card. The revelation on the ladder went live the same day on `RS_LIVE` (design session).

Open:
- **Day Master content is complete for all ten stems** (owner CC1–CC6 A, 2026-11-29): the energy sheet pairs, the run lines and templates, the 30 band paragraphs, the energy pages on the five rungs;
- **the humanized-language pass** (owner H1 A, H2 A): all reading content in every section, benchmarked on The Pattern and 16Personalities; starts once the other sections' open rulings land;
- the content round's compile (C1 A): `Memory/handoffs/2026-11-14-content-compile/TRACKER.md`;
- polish each page.

## GO-LIVE — dev-only on purpose; each goes live on elementum.life the day it is done (owner 2026-10-21: "backlog these items and build them into official link until they are completed")

### GO-1 · Almanac reminders ⏳ WAITS ON THE OWNER'S P4 STEPS
`ALMANAC_PUSH = false` in `src/liveFlags.js`. The code is built (`infra/push.js`, `workers/push`). The Supabase migration and the push keys in `Memory/handoffs/2026-10-19-event-signature/P4_STEPS.md` need to be run by the owner. When they are done: set `ALMANAC_PUSH = true`, push, and check on elementum.life. Owner session: session_01CtFpHCUsMdTUYosYF5mHoy.

### GO-2 · Energy-sheet illustrations ⏳ ART NOT MADE
The energy sheet keeps an illustration slot (`art={IS_DEV_TOOLS}` in `JourneyStage.jsx`). Only the dev site shows the placeholder. It needs 25 pair illustrations (5 cores × 5 energies) in the house ink-wash style. **Proposed and ruled (DES_15 N1 A, 2026-10-21):** the commission brief with size, style and all 25 subjects is `Design/Library/Design_Pass_2026-10/N1_Pair_Illustrations_Brief.md`. Since V5 (2026-10-21) the slot is live and shows the existing element plate (`art={V5_LIVE ? elementArt(...) : IS_DEV_TOOLS}` in `JourneyStage.jsx`). When the 25 paintings land, drop them in at `public/concept-arts/pairs/pair_{core}_{el}.png`: the energy page's relation box already renders that path and falls back to the plate (the energy journey, 2026-10-22); the sheet still shows the plate. When the art is in: drop the `IS_DEV_TOOLS` gate, push, and check on elementum.life.

Owner 2026-10-27 (A1 A, A3 A): the commission is 55 images, the 25 pair paintings plus the 30 Day Master page images (D1 16:9, D2 4:5, D3 1:1 per stem, at `public/concept-arts/stems/dm/{py}-d{1,2,3}.png`). One brief: `Design/Library/Design_Pass_2026-10/N1_Pair_Illustrations_Brief.md` (Part A the 25, Part B the 30; the 30 subjects stay draft until the owner rules them by code D-{stem}-{n}). The Day Master page shows the files with no code change.

### GO-4 · The five function vignettes ⏳ ART NOT MADE
Ruled DES_15 EJ8 A (2026-10-22). The function page keeps an 84 px slot beside the definition; it renders `public/concept-arts/functions/{fn}.png` when the file exists and nothing until then. Brief: `Design/Library/Design_Pass_2026-10/P2_Function_Vignettes_Brief.md` (5 subjects, 480 × 480). When the art is in: drop the five files in, push, check on elementum.life.

### GO-5 · The ten persona seals ⏳ ART NOT MADE
Ruled DES_15 EJ8 A (2026-10-22). The seat row on the energy page's domains page keeps a 36 px round slot; it renders `public/concept-arts/personas/{god 汉字}.png` when the file exists and nothing until then. Brief: `Design/Library/Design_Pass_2026-10/P3_Persona_Seals_Brief.md` (10 subjects, 240 × 240). Offered to the Domains session for the seat panels. When the art is in: drop the ten files in, push, check on elementum.life.

### GO-3 · Test tooling — stays dev-only by design
The DevBar, the seeding hooks and the draft tags. These are not backlog; they are listed here so nobody ports them.

## EP — the element-page restructure (owner feedback + rulings ×4, 2026-08-19; REA_03 ELEMENT_PAIR row)

Owner's diagnosis: the yin/yang face split introduced complexity at arrival. New ladder: **1 Mechanism** (law + verdict + bridge consolidated — the 生/克 reaction, visual-first) → **2 Function** (seat noun as system function, REA_02 §5f map, no god split) → **3 Ruling Domains** (the gods' home + seats + Seeker readings; THE most important section). Content first, UI after.

### EP-A · ELEMENT_PAIR template cell — ✅ 金_水 approved + locked (owner 2026-08-19); §5f seat→function map LOCKED with it
### EP-B · Batch ×24 — ✅ COMPLETE (2026-08-19): all 25 pairs station-authored to the template (20 relation pairs w/ exact §5d equations + image lines; 5 core self-pairs = reinforcement mechanism w/ core-catalyst/core-excess turns); guards held budgets, seat nouns, image lines, shadow nouns, §5f primary/dip keys; registry rows locked ceiling-only (single-range cell law), audits green
### EP-C · Section 3 restructure — ✅ COMPLETE (2026-08-19): Ruling Domains = the gods' home — per present face a sub-block (persona head + share % + domain chips + ITS OWN seats accordion + Seeker domain readings); god overviews/functionals off-page (kept in k2.js as ore); one gate line per card on free
### EP-D · UI pass — ✅ COMPLETE (2026-08-19): the new ladder LIVE — section 1 mechanism (capsule equation graphic reusing the dot card's wd-* DNA via the wp-dotcard scope token: capsules + 生/克 link + eq caption; core = capsule + 主 + seal; base + role-resolved turn w/ colored label) · section 2 functions (five chips w/ §5f primary lit + body + dip rows) · section 3 domains; `pairs.js` station-regenerated + seeder ELEMENT_PAIR section + _ORDER patched (226 files in sync); face switcher retired from arrival; qa-journey-sweep re-anchored to .el-mecheq (16/16); verified all five exemplar pages free+Seeker at mobile, tail clears the bar

### EP-J · Curation v6 — ✅ COMPLETE (owner ×3, 2026-08-19): domains card leads with the NAMED POSITIONS (term + 汉字 + "rules {domains}" second line); every card = ONE quoted teaser line (mech: turn opening; fn: body opening; dom: lead seat's defline + "And {n} more seats besides"); SEAT_TEASE + dips line retired; tpl_section_teasers → one-line patterns. Sweep 16/16
### EP-I · Curation v5 — ✅ COMPLETE (owner ×2, 2026-08-19): domain rows tag their source gate ("CAREER · from the Month Gate", serial-comma multi-gate); DOMAIN_DEF ×8 retired same-day (wording kept in REA_02 §5e for the Codex). Sweep 16/16
### EP-H · Curation v4 — ✅ COMPLETE (owner ×2, 2026-08-19): function shows the primary ONLY (spectrum retired); domains = written rows per canonical domain (DOMAIN_DEF ×8 new vocabulary: positions.js + tpl_domain_deflines station + REA_02 §5e) on teaser + detail top, closing seat-count hook. Sweep 16/16
### EP-G · Curation v3, de-clutter — ✅ COMPLETE (owner feedback 2026-08-19): function pills → fixed spectrum line (primary underlined, not tabs); domains teaser = PLAIN canonical domains only (chips + one sentence, zero god vocabulary); domains detail re-ordered canonical chips → seats (Position first) → WHO RUNS IT (gods as the supplementary layer after positions); elCanon derived from the seats' declared domains. Sweep 16/16
### EP-F · Curation v2, teaser sentences — ✅ COMPLETE (owner rulings ×2, 2026-08-19): each card ends on 1–2 derived teaser sentences replacing the verdict stamp (mech: seat-consequence clause + the pair turn's opening quoted; fn: body first sentence + dips line; dom: counted gods lead above the intros); tpl_section_teasers (TEMPLATED) = the clause home (station + seeder + SEAT_TEASE in journeyData); ×15 verified on the exemplar, sweep 16/16
### EP-E · Curation pass — ✅ COMPLETE (owner rulings ×4, 2026-08-19): element page = TEASER INDEX (claim titles Set A + derived verdicts from locked vocabulary + section visuals) → each opens an elsec detail sub-screen; Domains teaser speaks the gods first (persona + 汉字 + §2 defline + chips, TG_DEFLINE rehomed to tgNames.js); GATING: mechanism + function free in full, Domains detail = the Seeker flagship (god intros/chips/seat names/deflines free; domain readings + full position readings gated). Sweep 16/16; audits green

## POS-T — the position teaser corpus (owner rulings ×3, 2026-08-19; register REA_16 §2c `POSITION.teaser`, research REA_04 §9)

Therapist/psychic register: analytical personality truth + ONE tendency-framed predictive beat, ≤30w, drawn from classical palace×god reasoning (REA_04 §9.4 formula).

### POS-T-A · Template ×7 — ✅ APPROVED + LOCKED (owner 2026-08-19)
### POS-T-B · Batch ×63 — ✅ COMPLETE (2026-08-19): corpus ×70 locked (positions.js + station synced ×70); registry row locked; enforcement negative-tested; verified on 庚 + 甲 charts; sweep 16/16
### POS-T-C · Full-reading expansion — ✅ COMPLETE (owner 2026-08-19: template approved → batch ×63): reading v2 corpus LOCKED ×70 (§9.5 ladder, 80–115w, registry locked) + SET-PIECES LIVE ×5 (chart-aware: 庚 fires 比劫夺财/枭神夺食, 甲 fires 杀印相生). **POS-T CLOSED END TO END.** Role turns deferred to the 大运 surface (REA_04 §9.5 note)

## POS-D — per-domain paragraphs + the TG_PATTERN axis (owner feedback ×3, 2026-08-19; REA_02 §5g + REA_04 §9)

### POS-D-A · Constructs LIVE v2 (2026-08-19): patterns INVISIBLE (you-language rewrite ×9, woven into the matching domain ¶ via target_domains; names/汉字 = Codex ore; box retired) + the FULL cell anatomy (domain_readings + life_chapter under the §5e chapter names + relations 六亲 + turn_catalyst/turn_friction band-resolved + shadow_line + health_line wellness-register)
### POS-D-B · ✅ COMPLETE (owner lock 2026-08-19): anatomy corpus ×70 (522 batched units; turns = unlabeled tone-modifiers on the domain block per owner re-ruling; domains = declared-only, guard-validated; health lines god×palace-based after the chart-invariance accuracy fix); registry ×11 locked; sweep 16/16. **POS-D CLOSED.**
### POS-D-C · Later: canon expansion (财坏印 · 财滋杀) · the Codex patterns/domains/gates chapter (where the pattern names + classical translations finally teach)

### LADDER · The distillation ladder — ✅ WIRED (owner rulings ×3, 2026-08-19): documented FIRST (DES_04 §AM.11 + REA_02 §5e ranking law + REA_03 row) then built — catalogue takeaway strip (pattern + deep seat, deep-linked w/ seat pre-open), dot-card deep-seat hint, two-stage seat disclosure, rank-ordered seats w/ START HERE. Zero new content (all derived). Italic law enforced on my 3 additions; prototype italics = defect chip

## OWNER — review & decisions (no deadline)

| ID | Task |
|---|---|
| OWNER-1 | Skim `/legal` (incl. the AI Consultant amendment) + the 55 Self-Report fragments (`src/content/selfReportContent.js`) |
| OWNER-2 | Decide the dangling branch `origin/claude/cloud-github-edits-1s7h92` (design mockup: merge / keep / delete) |
| OWNER-3 | Confirm the real elementum.life registration price (Cloudflare billing) → correct `BIZ_01` §1/§2 |
| OWNER-4 | WAITING-EXTERNAL: Google OAuth brand verification (Google's queue; consent screen shows supabase.co until it clears) |
| OWNER-5 | **The Self-Report is no longer sold as its own item (owner 2026-12-04).** It will be folded into the Seeker tier, how is to be decided. **Sale turned off in the app 2026-12-05** on the owner's word ("deactivate self report first"): `SELF_REPORT_FOR_SALE = false` in `src/infra/pricing.js`, and `selfReportCheckout` is `null` in `src/infra/links.js`. A reader who does not own it sees no Guidance tile, no price, no buy button and no Consultant hint, and the `app-selfreport` route says it is not offered. A reader who owns it keeps the tile and the report. The owner deactivates the $6.99 Payment Link in Stripe. Still open: the fold into Seeker, and the rest of this row. What the row said before the switch: Until that is ruled, the code still treats it as a $6.99 purchase: the screen and its buy button (`src/components/dashboard/SelfReportScreen.jsx`, the Guidance tile, the `app-selfreport` route in `App.jsx`), the payment link (`selfReportCheckout` in `src/infra/links.js`), the price in `src/infra/pricing.js`, the entitlement flag `has_self_report` (`store/chartContext.jsx`, migration 0001), the webhook's 699 row (`workers/stripe-webhook/index.js` PRODUCTS, with its cases in `tools/qa-stripe-webhook.mjs`) and the 55 fragments (`src/content/selfReportContent.js`, OWNER-1). To do once ruled: deactivate the $6.99 Payment Link in Stripe first, then remove the buy path, gate the report by tier instead of the flag, keep `has_self_report` honoured for the accounts that already bought it, and drop the 699 row from the webhook in the same deploy. Legal: `/legal` names the product, so the page and its snapshot change with it |

## HK — housekeeping & maintenance (none urgent)

| ID | Task |
|---|---|
| HK-1 | ✅ **DONE 2026-07-09** — see completed log; residual = HK-9 (GCS third copy, owner console steps) |
| HK-9 | **GCS third copy — ⏸ DEFERRED 2026-07-09 (owner call: org-policy friction > marginal value; two-copy system suffices at this scale).** Infra 80% built and parked FREE ($0.00, empty bucket): project `elementum-backups` + billing + bucket `elementum-userbackups-07092026` (us-east1, Standard, uniform, public-prevention ON) + 30-day delete lifecycle + `backup-writer` SA with Object-Creator-on-bucket-only. **Blocked at credential issuance:** the account's auto-created Google org enforces secure-by-default policies (`iam.disableServiceAccountKeyCreation`; HMAC creation also greyed). **Unblock recipe (if ever resumed):** org-level IAM (project picker → 🏢 building icon → IAM) → grant self **Organization Policy Administrator** → switch to `elementum-backups` → Organization Policies → "Disable service account key creation" → Override parent's policy → Enforcement Off → then SA → Keys → Add JSON key → save to `C:/Users/NOBOD/.elementum/gcs-backup-key.json` → script auto-activates next run, zero code changes (upload code is DONE and shipped, incl. timestamped object names for the create-only key). |
| HK-2 | Account hygiene: add company email to Supabase org + Google Cloud IAM (per the ownership map's dual-identity pattern) |
| HK-3 | Anthropic console: workspace spend limit for the elementum-llm key (console-enforced cap independent of the worker kill-switch) |
| HK-4 | One-time check: elementum.life auto-renew enabled in Cloudflare Registrar |
| HK-5 | Deferred code items: App.jsx size split (889 ln) · ~20 unused engine exports (with CR-1 h) · ~~push-worker per-sub JWT reuse~~ (done 2026-12-05: one signed header per push service, reused while it has an hour left, tested in `qa-push-worker.mjs`; live at the owner's next push deploy) · ~~batchGenerate .js→.mjs~~ (the file was removed 2026-12-04, CR-1 i) |
| HK-6 | `DEV_05` Tier-D deferred backlog: reuse extraction (BackBar/SectionCard/PigmentBadge + hooks) + 3 strict-lint react-hooks items |
| HK-7 | Design-system owner rulings parked for the design-library rebuild: radius scale · InkTile alpha · UpgradeModal palette · un-tokenized grays (`DES_13`) |
| HK-8 | Optional: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (stops Windows fighting dev .ps1 tooling) |
| HK-10 | **Customer-data backup task — ⏸ FORMALLY DISABLED 2026-07-27 (owner ruling during the workflow revision; supersedes the 07-21 hibernate call).** `schtasks /Change /TN "Elementum Customer Data Backup" /DISABLE` executed; the routine no longer counts toward the daily stack and agents must NOT flag its silence. **Revive trigger = first real users onboard / before beta:** `/ENABLE` the task, flip the three power flags (`AllowStartIfOnBatteries` + `DontStopIfGoingOnBatteries` + `StartWhenAvailable` — the proven fix from the 07-27 dispatch diagnosis), run once by hand to back-fill, verify both destinations, then correct `PM_01` §3.6. Backup script `tools/backup-customer-data.mjs` stays HANDS-OFF forever. |

### HK-11 · Housekeeping, round 2: the items kept on 2026-12-04 ⏳ BACKLOG (owner 2026-12-04: "Backlog the pending items, I need to revisit to them soon")
Record: `Memory/handoffs/_HOUSEKEEPING_2026-12-04.md` (what was deleted and moved, every stale citation, and why each item below was kept). Round 1 moved the handoffs to `Memory/handoffs/` and removed 783 files (20 MB). Each item below needs an owner decision before anything is deleted.

| # | Item | Size | The decision |
|---|---|---|---|
| a | `ComparativeAnalysis/Prompts/out/` | 37 MB | Ruled A 2026-12-04: keep |
| b | `Design/Library/Elementum Design Handoff_JourneyCatalogue/` | 53 MB | ✅ DONE 2026-12-04: deleted, citations reworded |
| c | `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/` and `section-audit-2026-10-21/` | 73 MB | Ruled A 2026-12-04: one pass when the Beta 1 audit closes |
| d | `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/round-2` to `round-4` | 3.8 MB | ✅ DONE 2026-12-04: the three rounds and the four scripts deleted |
| e | Four handoff folders a tool reads (`2026-10-17-domains`, `2026-12-02-year-reading`, `2026-11-29-humanized-language`, `2026-10-01-geng-golden-v07`) | 7 MB | Ruled A 2026-12-04. Done for `2026-10-01-geng-golden-v07`. The other three wait for the audit to close (in use by running sessions), with item c |
| f | `ComparativeAnalysis/Prompts/handoff.mjs` | Ruled A 2026-12-04: leave it |
| g | The five September notes in `Memory/` | 57 KB | ✅ DONE 2026-12-04: deleted. The lines that lived only there are carried into `Memory/2026-12-04_housekeeping-qa-and-code-review.md` |
| h | `ComparativeAnalysis/Reference/competitor-voice/owner-screenshots/` | 10.5 MB | ✅ DONE 2026-12-04: the three largest compressed, 8.65 MB to 1.26 MB |
| i | The older evaluation records (batches 1 to 5, the domains audit, the September evaluation) | 9 MB | Ruled A 2026-12-04: keep in place |
| j | The Design Library pages kept twice (`Design/Library/` and `Elementum_App/public/Library/`) | 15 MB | Ruled A 2026-12-04, changed on inspection: the copies in `public/Library/` were the newer ones, so `Design/Library/` was brought level with them. The mirror is not deleted, it is what the dev link serves. Waits on the owner |
| k | `Design/Library/Library_Screens/Reading_Journey.html` | 4.6 MB | ✅ DONE 2026-12-04: deleted in both places |
| l | ✅ DONE 2026-12-04: the citations of the nine moved folders now read `Memory/handoffs/<name>` in 31 files (documents and code comments). Left as they were: evaluation records, the station files and the data map, and the `sources` label that three build tools write into generated files (`build-almanac-content.mjs` line 40, `build-chapters-content.mjs` line 88, `build-stars-content.mjs` line 51). Changing those three rewrites station files, so it goes with the next content build | 3 lines | |
| m | The three handoff folders that were in use (`2026-12-04-data-var-map`, `2026-12-03-content-coverage`, `2026-11-29-pre-beta`) | Done 10 December 2026 (B9): moved to `Memory/handoffs/` |
| n | A citation that was already broken | ✅ DONE 2026-12-04 |

### CR-1 · The full QA sweep and code review of 2026-12-04: what was not fixed that day ⏳ BACKLOG
Record: `Memory/handoffs/2026-12-04-qa-and-code-review/REVIEW.md` (the criteria, every finding with its evidence, what was fixed and what waits). Rows that need the owner are in `PM_04` §3: ENG6, ENG7, PAY-1, PAY-2, LLM-1, PUSH-1, DEV-ACCESS, APP-ANON, PERF-1. The rest is engineering work that changes no behavior and needs no ruling. In the order the review recommends:

| # | Item | Review code |
|---|---|---|
| a | ✅ DONE 2026-12-05: the rule is path patterns, 25 deep imports now go through the barrels, the kept doors are named in `eslint.config.js` and `DEV_03` A1. Was: Make the boundary rule true: the lint rule lists 19 files and misses 76 deep imports. Replace the list with patterns, name the two sub-barrels (`engine/almanac`, `engine/depth`) in DEV_03 A1 | A-H2 |
| b | The engine imports three content files (`compatContent.js`, `metrics.js`, `k2.js`). Move the numeric tables into the engine unchanged and leave the words in content | A-H1 |
| c | Give the resolver layer a home. About 2,260 lines of pure logic (`*Resolve.js`, `journeyData.js`) live under `components/` and are imported by tools. Update DEV_02 and the app README, which still describe the April tree and do not account for `store/`, `lib/`, `services/`, `icons/`, `styles/` and the three flag files | assessment |
| d | Retire finished switches: fold the nine release flags that are always true, delete the Legacy almanac pages and the dead arms. Flag by flag, with the sweeps | A-M7 |
| e | Split `JourneyStage.jsx` (one function of 1,789 lines, touched by 40 of the last 184 commits) into views over one state hook, after (d). Memoize its resolvers on the way | A-M1, P-13 |
| f | Endpoints part DONE 2026-12-05: the analytics address and the QA report tool read `site.config.json`. Two copies stay, each commented: `public/push-sw.js` (not bundled) and `tools/backup-customer-data.mjs` (owner: never edit). The tables and colours wait for the content and design sessions. Was: One home for each table and color: stem pinyin (4 copies), stem to element (4), the cycle maps (9), element hanzi (5), the palette declared three times, endpoints in four places | A-M2, A-M3, A-M4, S-12 |
| g | ✅ DONE 2026-12-05 (wired, not deleted: the data var map tool reads three lists from it): `inscription`, `keywords` and `overview` are declared, and `tools/qa-archetype-schema.mjs` in `npm run check` fails when a card and the schema drift apart. The word limits the locked corpus exceeds (manifesto 3 cards, elementIntro 14, one chip) are printed as warnings for the reading owner. The "three retired fields" were not found: every declared field is present on all ten cards. Was: The contract chunk has no runtime reader and no longer matches what the reading consumes (three live fields undeclared, three retired ones still listed). Delete it or wire a real check | A-M5, P-6 |
| h | Partly DONE 2026-12-05, engine, infra, services, icons and `styles/backgrounds.js`: 31 names used only in their own file lost the `export` word (line numbers unchanged, so cited lines still hold), and `formatCityLine` was deleted. Left on purpose: `lib/motion.js` (design pass motion API), `styles/tokens*` (the design director, with l), the engine names the docs still cite (`getDominantTenGod`, `getArchetypeKey`, `TG_PATTERN_LABELS`, the wheel's `GEOM`, `SHENG`, `nodePos`, with c), `READING_ICON_IDS` (read by the data map tool), and everything under `components/` and `content/` while their sessions run. Was: 228 exports with no importer outside their own file. Delete, or drop the `export` word | A-M11 |
| i | ✅ DONE 2026-12-04: `export-screens-html.mjs` and `tools/batchGenerate.js` removed. `capture-replicas.mjs` no longer captures the ten retired routes | A-M8 |
| j | ✅ DONE 2026-12-04: the 36 images deleted from `public/` (6.1 MB). The source copies in `Design/Assets/` stay | P-8 |
| k | ✅ DONE 2026-12-05: `infra/sentry.js` re-exports only `init` and `captureException`. The chunk went from 419 KB to 89 KB, a test error still reaches the ingest address. Was: Sentry is imported whole (419 KB, 175 KB of it never started). Import only what is used | P-3 |
| l | Design tokens: three seal reds and three inks close to the token values, 148 off-scale corner radii. A visible change of a few units, so it goes through the design director | P-7 |
| m | Partly DONE 2026-12-05: the Codex and chart resonance go back to the screen they came from (C-L1). The reminder keeps its hour across summer time and is never late in half-hour zones, for reminders set from now on (C-L2). `ALMANAC_PUSH` is in the push worker's config as "0" (S-13, takes effect at the owner's next push deploy). Left: the layout-property transitions (P-15, design pass session) and the billing portal link (S-14, owner, Stripe). Was: Smaller items: the two fixed back targets (Codex, chart resonance), the push time that ignores minutes and summer time, the layout-property transitions, the `ALMANAC_PUSH` variable missing from the push worker's config, the billing portal link that carries the same id as the Founding link (check it in Stripe before the button is wired) | C-L1, C-L2, P-15, S-13, S-14 |
| n | Three cosmetic items on the unreleased design at 360 wide (the friends caption, the year card label), and the profile notice "Location not confirmed" beside a confirmed city. For the design pass session | QA |
| p | ✅ DONE 2026-12-05: the friend flow's day wheel holds the real month length. The data map already marked the share files removed. BIZ_07 and the icon library page no longer name them as live. Was: Left by the fixes of the day: the unreleased friend flow (`CompatFriendB1.jsx:150`) still offers 31 days in every month. `Reading/Database/datamap/variables.json` and `obsolete.json`, `BIZ_07` line 154 and the Library pages still name the three deleted share files | fixes |
| q | From the second sweep (2026-12-04, evening), cosmetic, for the design pass session: step 4a's Continue button is 4 to 10 px below the fold on short screens (it scrolls). "Swipe up" and the reveal's footnote sit on the painting. The "STEP n OF 7" eyebrow is overlapped by the step painting on the dev build. Also to check: the paintings are not in the service worker's precache, only the runtime cache | QA 2 |
| o | ✅ DONE 2026-12-05: `tools/lib/launchBrowser.mjs` launches `/opt/pw-browsers/chromium` where it exists (or `PW_CHROMIUM`). The route sweep, the journey sweep and `render-icons.mjs` use it, so a cloud session runs them with no shim. `qa-schema-sweep.mjs` belongs to the data var map session and is left to it. Was: The repository's Playwright (1.60.0) wants a Chromium build the cloud containers do not have, so the sweeps need a shim there. Pin one or the other | QA |

---

## Completed log

| Date | Task |
|---|---|
| 2026-07-09 | **HK-1 customer-data backup DEPLOYED + first snapshot verified** (3 entitlements / 3 users / 4 push subs, owner's real Founding purchase confirmed in the export): nightly 02:45 schtasks → `tools/backup-customer-data.mjs` → `D:/Elementum/Backups/` + OneDrive `Desktop/Elementum/Backups/`, rotate 30, sentinel on failure; routine #12 in `PM_01` (§3.6 rebuild). Lessons: Supabase 401s sb_secret keys from Mozilla-UA clients; dedicated `customer_backup` key per one-key-per-consumer rule. GCS third copy = HK-9 |
| 2026-07-09 | D-U-N-S number secured (14-193-9711, same-day D&B verification) — unblocked STORE-1/STORE-2 |
| 2026-07-08 | Anthropic API key rotated clean (`tools/rotate-llm-key.ps1` created); wrangler OAuth fixed on owner's PowerShell |
| 2026-07-08 | §4.3 Phase-1 gates closed: /legal AI amendment + on-device chat persistence |
