# Elementum — Project Status & Design-Audit Backlog

Source: full audit of the live Elementum app against **DES_04** (incl. §AMENDMENT), **REA_05** (generation architecture), **REA_03** (manual), **REA_03** (field schema). Eleven discrepancies were surfaced and decided with the product owner. This file is the **tracked backlog** for the items deferred under decision **D11** ("decisions-only doc patch, defer the rest"), plus the two large execution workstreams.

> **Doc reorg (2026-06-24):** the **Reading Schema is now Doc 6** (`REA_03_Reading_Generation_Schema.md`); the old **Doc 6 / Manual is retired** (`_ARCHIVE_Manual_RETIRED.md`). Backlog items **#5** (remove `ElementNature_DATA.js` from REA_03) and **#9** (REA_03 stale cross-refs) are therefore **MOOT** — the Manual no longer exists.

> **2026-06-10:** This file now doubles as the **project status record** (§0 below). No separate status doc is needed.

---

## 0 · Project status (2026-06-10)

**Milestone — Elementum is at a shippable-alpha "real product" state.** Content, reading structure, and docs are complete and mutually consistent for all 10 day-masters; remaining work is enrichment / polish, not repair.

**Complete**
- **Content** — all 10 day-masters render on every live surface (庚 reference + the D9 sprint + S7's 7 classical anchors → `CLASSICAL_STEM_ANCHORS` 10/10). The earlier "99 missing fields" were vestigial `status:'internal'` schema with no live consumer (S1) — not authoring debt.
- **Reading IA** — settled per the S-series: Reveal → Reading catalogue (Identity Card + 6 rows + conditional Seasonal) → detail pager (`getReadingSections`) → Energy Map; 5-tab nav icons-only. Schema ↔ UI ↔ docs agree. **⚠ D12 (2026-06-10): the reading schema/structure is RE-OPENED for redesign** — see the D12 row and `the retired format audit (git)`; the navigation IA above remains live until the redesign lands.
- **Design system** — canonical (`Design/Library/` Library_*.html + JourneyCatalogue benchmark, plus `Design/Source/{tokens.css, icons.svg, manifest.md}`); StemSeal PNGs are the identity visual.
- **App** — QA'd bug-free alpha; code-split; demo entitlement stubs (`tier` / `hasSelfReport` / scripted consultant) at clean seams.
- **Docs** — DEV_01–INF_01 current; this ledger holds the D-series (D1–D11) + S-series (S1–S8) decisions; folder decluttered to core docs only (2026-06-10).
- **Backend** — scoped + deferred to pre-beta (INF_01): managed BaaS + ~3 serverless functions, no dedicated server.
- **Live demo / installable PWA (2026-06-10)** — **https://elementum.life** (Cloudflare Workers static assets, `Elementum_App/wrangler.jsonc`). Phase A of iOS testing: PWA manifest + SW, 庚-seal icons, mobile-fullscreen shell with safe-areas, dist pruned of design references (246→192 MB). Phase B (Capacitor + TestFlight) deferred to pre-beta with INF_01.

> **Dev rule — the live demo tracks the working tree.** Every app change must reach the live URL. Automated: a Claude Code `Stop` hook (`.claude/settings.local.json`, machine-local) runs `Elementum_App/tools/sync-live.ps1`, which fingerprints the app tree and runs `npm run build` + `npx wrangler deploy` only when something changed. Manual fallback from `Elementum_App/`: `npm run build; npx wrangler deploy` (re-auth with `npx wrangler login` if deploy fails).

> **CURRENT FOCUS (end of 2026-06-10 session) — the D12/D13 reading redesign is in full flight.** State: DES_04 §0 charter + reading-first principle locked · concept inventory/ladder/charters complete (`REA_02_Concept_Dictionary.md`) · journey wireframe v5 + Claude Design brief dispatched (`Design/Wireframes/d13-five-energies-journey.html` + `CLAUDE_DESIGN_BRIEF_d13-journey.md`; canvas export PENDING — verify against the brief's 8 acceptance criteria when it returns) · schema v2 drafted (now `REA_03_Reading_Generation_Schema.md`, at v2.1) · worked example = batch #1 authored (`d13-reading-example-19950429.html`, awaiting owner markup + the tester-zero cold read). Next moves: owner markup → schema freeze → Pipeline A1 retarget → Resonance Spec (D12 Step 2, not started). **New-machine note:** the live-demo Stop hook + wrangler login + `.claude/launch.json` are machine-local — re-create on a new workspace (see `Elementum_App/tools/sync-live.ps1` header).

> **D14 — Reading v2.1 (polarity / Faces) · 2026-06-24 · EXTENDS D13.** Each element splits into up to two Ten-God personas (faces) by polarity; surfaced via a new **FACES prologue** inside the reading (1–2 cards by math; abstract + punchline + keywords + **ruling domain**). Decisions A1–A3/B1–B4/C1–C5 owner-locked; full record + per-doc edit list in `_ARCHIVE_Reading_V2.1_Reconciliation_Audit.md`; schema bumped to **v2.1**. Carries the engine **polarity-blind resolver fix** (accuracy). Supersedes the §AM.8/D3 six-row catalogue reconciliation as a child of D13 (five-element skin). **Pending:** engine rewire + recompute the 庚 reference chart, then Pipeline A2 retarget to the K2 prologue + dominant/absent registers + rulingDomain.

> **D15 — Design-system rulings from the 2026-07-07 code audit · PENDING OWNER.** *(Housekeeping review 2026-07-23: owner confirmed all four stay parked behind the design-library rebuild — surfaces re-verified live post-journey-redesign; no interaction with the reading-journey content work.)* The baseline conformance audit (`DEV_03_Code_Review_Standards.md`, commits `a63c800`/`eb22c53`) surfaced four token-law conflicts that are owner calls, not fixes — fold into the design-library rebuild ([[design-folder cleanup]] / new `library` folder), where the token law gets re-founded anyway:
> 1. **Radius scale** — `14` spread to 8 call sites (SelfReport, Codex, Onboarding, ChartResonance), plus 18/24/8/3 offenders (~25 sites incl. reading.css). Ruling: legitimize 14 (+ the bottom-sheet 24) into the DES_04 scale, or snap all sites to the legal `1/10/12/16/22/999`.
> 2. **InkTile alphas** — guidance-tile pigment alphas (0.32/0.12/0.45/…) match the screens-v2 legend verbatim but contradict the DES_04 §3.5.A ladder (10/1A/40/CC). Ruling: which is stale, the legend or the ladder?
> 3. **UpgradeModal `FLOOD_COLOR`** — a darker per-element ceremony palette diverging from the canonical pigments. Ruling: deliberate (then cite the why inline per A6) or derive from `elementPigments.js`.
> 4. **Un-tokenized grays** — `#d9d3c8` inactive-border ×7 (≈ but ≠ `borderStd`) + three drifting disabled-fill variants (`#D8D0C0`/`#CFC7B7`/`#cfc7b3`). Ruling: mint tokens (inactiveBorder, disabledFill) or map to existing ones.

**Next pending — all non-blocking enrichment / polish**
1. **Presentation polish (cosmetic):** 9 per-stem painted `identityIcon` SVGs; a `cat-seasonal.png` for the conditional Seasonal row; micro-interactions.
2. **~~24 QC violations~~ → superseded by D12 (2026-06-10):** the violations are *evidence* for the reading-schema redesign, not defects — 7/10 stems exceed both `elementIntro` budgets by 1–2 words (budget fights the voice). Do NOT trim copy to the old budgets. See `the retired format audit (git)`.
3. **~~150-variant~~ content batch → RETARGETED (D12 Step 3, 2026-06-10):** the batch is now the **50-key K2 energy-card corpus** (+30 self-cards +10 identity extensions ≈ 12,200 words total) per `REA_03_Reading_Generation_Schema.md`; TG_CARD_DATA + Profile DB are the god-core sources; still gated on the schema-v2 freeze; approve-then-scale starts with the 庚 chart's 5 cards.
4. **Backend build (pre-beta)** per INF_01.

---

## 1 · Decision ledger (D1–D12)

| # | Item | Resolution | Landed where |
|---|------|-----------|--------------|
| D1 | Identity visual: TG ring vs. seal | **Seal is canonical**; ring → Ten-Gods viz | DES_04 §11, §20 patched |
| D2 | tgPattern label on identity card | **Internal-only** (content key, not UI) | DES_04 §11 patched |
| D3 | Catalogue card set | **Keep 6 rows incl. Daily Reading** | DES_04 §AM.8 patched |
| D4 | Today screen purpose | **Keep the Readings-Hub mosaic** | DES_04 §10 patched |
| D5 | Reveal Balance Prescription | **Restore on Reveal** | ✅ App (RevealScreen.jsx) |
| D6 | Tier model | **Three tiers (Free / Seeker / Advisor)** | DES_04 §19 patched |
| D7 | Self-Report monetization | **One-time purchase (`hasSelfReport`)** | ✅ App (chartContext + SelfReportScreen + AIConsultant); real billing deferred → INF_01 |
| D8 | Compatibility gating | **Unlimited teaser; full = Seeker; drop "1/mo"** | ✅ App copy + DES_04 §13 patched |
| D9 | Content coverage | **Author all 10 day-masters** | ✅ App (all 10 authored; complete per §0 + S-series) |
| D10 | Stem identity assets | **Standardize on PNG seals**; retire SVG/dm-* | DES_04 §20, §AM.8 patched |
| D11 | Doc sweep scope | **Decisions-only; defer the rest** | This file |
| D12 | Reading schema & structure | **RE-OPENED for redesign** (owner decision, 2026-06-10) — supersedes the S-series "settled" status; goal: concept-ladder journey + resonance-engine content (Beta north star). **D12a (naming ruling):** Ten Gods use the mythic-persona register (Mirror…Sage) with mandatory structural definition lines; Profile-DB names + engine translations are non-surfacing aliases | **DES_04 §0 (charter)** · `REA_02_Concept_Dictionary.md` (Step 1.1 — vocabulary law + registry) · `the retired format audit (git)` (format evidence) · 150-key batch stays gated on the new schema freeze |
| D13 | Reading catalogue structure | **Five Energies reorganization** (owner decision 2026-06-10, driven by first field test — a BaZi-literate tester couldn't connect the invented categories to her reading; diagnosis: **payoff latency**). Catalogue reorganizes from analytic lenses to energies: **Identity Card · Five Energy Cards** (per-element; council persona, catalyst/friction status, presence/absence reading and Seasonal cultivation become layers *inside* each element's card) **· Time (Today + Life Chapters) · Patterns (advanced)**. "Dominant Energies" and "Forces in Motion" cease to be top-level rows. **Supersedes D3** (6-row set). **D13a (two-tab split, 2026-06-10):** the Reading tab is the **static** birth-chart deep-dive only (identity + Five Energies); ALL temporal readings (today's energy · Day/Month/Year · Life Chapters) consolidate under the **Calendar (Today) tab**; Patterns lives on the chart page; no cross-links between the two. **D13b (wireframe v2 rulings, 2026-06-10):** two beats only — Beat 3 removed, **Beat 2 IS the Reading tab**; the **Day Master sits at the wheel's center** (tap → Day Master card, fully free); four pillars leave Beat 2 — header link renamed **"Pillar Chart →"** opening one merged data page (pillars + Patterns + Energy Map viz folded in; the standalone Energy Map screen retires → §AM.1 doc patch when shipped). **D13c (wireframe v3 rulings, 2026-06-10):** Beat 1 = **the Naming** — a ceremonial **identity plate** (full-bleed painted scene + stamped seal + name + ONE inscription line + birth-cast mark), share-card-ready from day one; the three-claim reading lives ONLY on the Day Master card (ceremony vs reference, no overlap); transition = **the seal as continuity object** (shrinks + glides plate → wheel center on scroll, painting dissolves to silk). Governing principle recorded in DES_04 §0: **"Reading first, system second"** — a concept name without a personal claim is a defect | DES_04 §0 (principle) · `REA_02_Concept_Dictionary.md` Part 2 (ladder inverted) + Part 3 (charters) · **wireframe v1: `Design/Wireframes/d13-five-energies-journey.html`** (mirrored to public/ for preview, pruned from deploys) · app rebuild pending Part 3 → schema v2 |

**Already shipped this pass (app):** D5 (Reveal Section 3 restored — renders whenever a chart has a fully-absent element), D8 (CompatScreen tier copy reframed to unlimited-teaser / full=Seeker).

---

## 2 · Large workstreams — completed

### D7 — Self-Report one-time purchase (build) ✅
> **Built (2026-06):** `hasSelfReport` + the purchase gate (`SelfReportScreen`) + AI-Consultant context wiring shipped (demo). Real billing is deferred to pre-beta — see INF_01 §4.2. Original spec retained below for history.

Make Self-Report a separately-purchased unit (`hasSelfReport` boolean), tracked independently of `tier`, available to Seekers as a $6.99–9.99 SKU.
- **Gating today:** Self-Report is a plain Seeker tile (`SelfReportScreen`), and it is **cosmetic** — saving life-context to `localStorage` (`elementum_selfreport_v1`) does not actually feed any reading or the AI.
- **To build:** (a) a real purchase/billing flow + `hasSelfReport` state; (b) gate on `tier >= SEEKER && hasSelfReport`; (c) wire the saved context into reading generation + the AI Consultant so it genuinely "recalibrates."
- **Blocked on:** payment provider decision; confirms whether (c) ships with (a/b) or later.

### D9 — Author all 10 day-masters (content sprint) ✅
> **Done (2026-06):** all 10 day-masters authored; the S-series audit (§4) confirmed content is complete on every live surface. The fields once flagged "missing" were internal-only schema (S1), not real gaps. Original sprint scope retained below for history.

Today only **庚 (The Blade)** is fully authored. The other nine stems fall back gracefully but render thinner.
- **Missing for 9 stems:** `gifts[]` / `shadows[]` (stem-level, currently 庚 only → Gifts/Shadows sections render blank), `identity.elementIntro.punch/expand` (Reveal essence + Day Master "element intro" fall back), and the 15 `STEM_CARD_DATA` `yourNature.desc` variants per stem (≈135 entries — Pipeline A).
- **Also TODO across all 10 TGs:** `TG_CARD_DATA[tg].outputs[]` and `frictions[]` (currently `[TODO]`, filtered out at render in `TenGodsDetail`).
- **Per REA_05:** this is Pipeline A (A1 = 150 `STEM_CARD_DATA`, A2 = 50 compound cards). Run offline pre-launch.
- **Note:** owner chose "author all 10 now" — sequence this as a dedicated content sprint before further UI work.

---

## 3 · Deferred doc-hygiene backlog (D11 — clear later)

Cross-doc contradictions found during the audit.

> **✅ RESOLVED in the 2026-06 doc-hygiene sweep:**
> - **#1 庚 manifesto** → canonical "Precision before intention · An edge is never given — it is forged" (matches the app); fixed in REA_01 §2 and REA_04.
> - **#2 block count** → REA_05 `validateStem` threshold `< 7` → `< 5`; REA_03 §4 clarified that 5–11 is the *authored* pool and exactly 5 *render* (REA_05 §11).
> - **#4 `yourNature.phrase`** → INTERNAL / not rendered (matches REA_03 §3 + the app); REA_05 §5 corrected.
> - **#5 `ElementNature_DATA.js`** → renamed to `STEM_CARD_DATA.js` throughout REA_03.
> - **#6 `keywords` vs `chips`** → already canonical (`keywords`) per REA_03 §6; confirmed, no change needed.
> - **#7 removed TG fields** → REA_05 "Authoring units and frames" table + §8 Enrichment list annotated; legacy `personalityParagraph`/`decisionStyle`/`communicationStyle`/`hiddenTrait` mapped to current schema.
> - **#3 "5 vs 4" life-domains** → **clarified as two intentional systems**: the 4 force-domains (`domainSignatures` — career/relationships/wealth/health, REA_05) and the Energy Manual's 5 (adds Purpose, DES_04 §12). Note added in REA_05.
>
> **Still deferred (low impact):** **#8** DES_04 body still uses the `energy-map`/`friends` route slugs (canonical Reading/Compat is established by §AM.1 + the audit patches; slugs are cosmetic), and **#9** REA_03's REA_05 §-number cross-references are stale.

Original list (for reference):

1. **庚 manifesto exists in two wordings** — REA_01 §2 ("An edge that was never chosen — only found") vs REA_05 §3 / REA_03 §1 ("An edge is never given — it is forged"). Pick one; align the others + `archetypeSource.js`.
2. **Block count specced three ways** — REA_05 §11 locks **5 blocks**; REA_05 §9 `validateStem()` still errors at `<7`; REA_03 §4 says "5–11". Reconcile to 5 and fix the stale validator.
3. **"5 life-domains" vs the actual 4** — docs/app use **career / relationships / wealth / health** (4). Any "5 life-domain" references (and the Energy Manual's 5-domain framing) should be corrected to 4, or the 5th explicitly defined.
4. **`yourNature.phrase` tier conflict** — REA_03 §3 marks it INTERNAL (not rendered); REA_05 §5 renders it as the visible anchor. Decide and align.
5. **`ElementNature_DATA.js`** — REA_03 §2 still lists it; REA_05 v3.9 eliminated it as a naming artifact of `STEM_CARD_DATA`. Remove from REA_03.
6. **`keywords` vs `chips`** — REA_03 §6 flags `keywords` canonical; older files use `chips` (coverage walker reports missing). Normalize.
7. **Removed TG fields still referenced** — REA_05 §8 and the §9 TG authoring table still list `personalityParagraph` / `decisionStyle` / `communicationStyle` / `hiddenTrait` (replaced by outputs/frictions + `hiddenDynamic`). Strike them.
8. **Nav-label staleness beyond what was patched** — DES_04 body (§5 route map, §11 title "Energy Map Screen", various) still uses "Energy Map / Friends"; canonical is **Reading / Compat** (§AM.1). Routes still slugged `energy-map` / `friends`. Full sweep deferred.
9. **REA_03 internal cross-refs stale** — it describes REA_05's old §7–§15 ("Pass 1 / Pass 2 / Layer 2 angle generation") which no longer matches REA_05 v4.3.

### Minor app/IA notes (not blocking)
- **Reveal CTA copy** says "Enter Your Energy Map" but routes to the **Reading** tab (`app-reading`); §AM.1 copy is "Enter Your Readings." Align text to route.
- **`read-locked` / `LockedDetail`** is wired into FLOW but unreachable (no catalogue row links it). Keep as a safety net or remove.
- **Dead code:** `GuidanceScreen.FeaturedCard` (superseded by `DrawTile`); `mockup-detail` / `mockup-energymap` legacy hash-only screens.
- **Engine fallbacks:** Month/Year pages fall back to hardcoded wireframe bar values on `temporal.js` error; many drill-downs default a missing chart to a Metal/庚 chart rather than erroring.
- **Non-functional stubs (pre-launch):** Profile "Sign Out" no-op (no auth); AI Consultant scripted (no LLM — see D7/D6); tokens.jsx `BORDER_LIGHT`/`BORDER_STD` drift from the anchor's opaque palette.

---

## 4 · Reading-Structure Audit (S-series · 2026-06)

Source: structural audit of the live reading IA (`App.jsx` FLOW + dashboard tabs + `reading-detail/` screens) against **DES_04 §9/§11 + §AMENDMENT (§AM.1/§AM.2/§AM.8)**, cross-checked with the content schema. **Headline:** the content scorecard's *99 "missing required" fields were entirely S1 vestigial schema* — the live UI renders `TG_CARD_DATA` + templated logic for those surfaces, not the schema groups. Live content is complete for 9/10 stems (庚 reference + the D9 sprint); the only real live gap was S7 (now closed). Content-Readiness Phases 3–4 (baseline authoring + 150-variant batch) are therefore **enrichment, not breakage-fixing**.

| # | Item | Resolution | Landed |
|---|------|-----------|--------|
| S1 | `dominantEnergy` / `seasonalCalibration` / `liunianSignatures` — schema-`required` but no live consumer | **Keep internal-only** (`status:'internal'`, not counted missing); retained as Self-Report synthesis context | ✅ App (`archetypeSchema.js` + coverage walker) · scorecard missing **99 → 0** |
| S2/S3 | Seasonal had no catalogue entry; catalogue (6) ↔ detail pager (7) diverged | **Align both** — conditional Seasonal catalogue row; pager = the catalogue reading rows; Daily Reading = tab-jump; Identity Card = pager stop 1 | ✅ App (`ReadingScreen.jsx`) |
| S4 | Reading-tab seal-dot (§AM.1/§AM.2) absent in app | **Drop the rule** — align §AM.1/§AM.2 to the app's deliberate ink-only nav (no code change) | ✅ DES_04 §AM.1/§AM.2 + handoff patched |
| S5 | DES_04 §9/§11 base text pre-amendment (Energy Map/Friends, 8-section `getSections`, "Enter Your Dashboard") | **Patch to shipped reality** via canonical callouts | ✅ DES_04 §9 + §11 callouts |
| S6 | TenGods consolidation — old `dom_0`/`dom_1` Primary/Secondary Force routing + `dominantEnergy` | **Confirm consolidated model canonical**; retire dom routing in docs | ✅ DES_04 §11 callout |
| S7 | `CLASSICAL_STEM_ANCHORS` 3/10 → DayMasterDetail "Classical Source" card blank for 7 stems | **Hand-author the 7** (丁戊己庚辛壬癸) from 三命通会 十干体象 | ✅ App (`archetypeSource.js` — 10/10) |
| S8 | Two dev mockups + now-orphaned `mockup/` dir | **Delete** | ✅ App (`App.jsx`, `DevBar.jsx`, `mockup/` removed) |

**Resolves earlier backlog items:** §3 **#8** (DES_04 nav-label staleness — patched via the S5 callouts) and the Minor-notes **"Dead code: `mockup-*`"** (S8) + **"Reveal CTA copy"** (the `App.jsx` comment now reads "Enter Your Readings"; §AM.1 copy is canonical).

---

## 5 · Beta 1 design pass rulings (owner, 2026-12-02 and 2026-12-03)

Source: the owner's words as recorded in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` (the sections dated 2026-12-02 and 2026-12-03). What was built for each ruling, with its files and commits, is in DES_15 ("Follow-up · the log of 2 and 3 December"). The screens themselves are described in DES_04 (§4 and the "Under the Beta 1 design" block in §10, §11, §12, §13 and §15).

**Everything in this section is built behind the dev-only design switch** (`DP2` in `Elementum_App/src/designPass.js`). None of it is on elementum.life, which stays the older version until the owner releases the pass (REL1). The rulings of 2026-12-01 and earlier in this pass are in the plan and are not repeated here.

### 5a · Ruled

| # | Item | Resolution | Landed where |
|---|------|-----------|--------------|
| REL1 | What elementum.life shows during the pass | **A.** "Nothing is pushed to Elementum.life yet. Elementum.life should stay as the older version for everything." The Daily Draw is back on the live site and retired on the dev link only. This settles IL4, which the owner withdrew the same day. | `Elementum_App/src/liveFlags.js` (`DRAW_LIVE`), `Elementum_App/src/designPass.js` (`DRAW_ON`) |
| OB2, OB3, OB4, OB5 | The birth step paintings | **OB2 A:** each step's painting lies at the head of the step. **OB3:** no two steps share a subject (pine, crescent moon, rising sun, incense). **OB4 A:** the whole taichi sign on the gender step. **OB5 A:** the sequence is approved (pine, moon, sun, incense, river crossing, taichi, bell pavilion). | `Elementum_App/src/components/onboarding/OnboardingShell.jsx`, `Elementum_App/public/concept-arts/sections/` (`step_*`) |
| ENG1 | The chart's current flow on the solar-term calendar | **A**, with ENG1-D A and ENG1-C A. Merged to main behind a release switch that is off on elementum.life (ENG1-REL). Engine work, tracked in PM_04 §3. | `Elementum_App/src/liveFlags.js` (`ENG1_LIVE`), DEV_01 §2.8 |
| ENG2 | What a year shows | **A.** The solar terms are kept. Every year is named by its element and its animal, in the painting and in the reading. The 卦象 reading is for Advisor and locked with a teaser for the other tiers. | REA_20, `Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx` |
| GD8, GD9 | The Guidance scroll's buttons | **GD8 not approved**, rebuilt with the app's black arrow button on each scene and tool and a chevron either side of the seals. **GD9 A:** approved as rebuilt. | `Elementum_App/src/components/journey/GuidanceHub.jsx` |
| GD10 | The Guidance hub under the scroll | Self-Report leaves the hub on dev. The consultant is the lead card at about two thirds of the width, with the Codex beside it. The consultant takes a human name with no "AI". | `Elementum_App/src/components/journey/GuidanceHub.jsx` |
| GD15 | The consultant's name | **A: your Mentor** ("Ask your Mentor"). It settles GD11. The hub keeps the name Guidance. | `Elementum_App/src/components/guidance/guideName.js` |
| ART5 | The compatibility pair paintings | **A.** The four new checking pairs are approved. With Fire on Metal and the same-element pair, six pair paintings are approved. | `Elementum_App/public/concept-arts/sections/` (`compat_*`), DES_14 §7 |
| YS1 | The year's painted animal | **A.** The Fire Horse painting is approved. The Fire Goat is painted before 4 February 2027, each later year as it comes. | `Elementum_App/public/concept-arts/sections/yearsign_fire_horse.png` |
| EN1 | The energy page cover | **A:** the Day Master strip as a vertical box. The page it sat on was rebuilt as two tiles the next day (EP1). The strip stays on the energy tile. | `Elementum_App/src/components/journey/EnergyJourney.jsx` |
| MET | Measures on Guidance, compatibility and the Almanac | Direction: a measure shown to a reader comes from a rule in the engine, with the rule written down. The sets are ruled per screen below (AD4, AD5, YC2, CM3). | `Elementum_App/src/engine/` (`functionMetrics.js`, `dayMetrics.js`, `compatMetrics.js`) |
| RV1, RV2, RV3 | Keywords and measures on the revelation and the energy pages | Each energy card of the revelation shows one headline, three keywords, the share, the three bars and one teaser line. Keywords and bars are in view the moment an energy page opens. | `Elementum_App/src/components/journey/LadderViews.jsx`, `Elementum_App/src/components/journey/MetricBars.jsx` |
| DV0 | The ink marks | **A, the whole set** (DV1 A to DV11 A): a brush stroke for how much, a vermilion bead on a thread for a place between two ends, a washed stroke for weight with a direction, a bead on a washed thread for the lift, ripples for loudness, a tie as one line broken once for a clash, a pale wash for locked or absent, a hairline that fades at both ends, beads on a thread for a count, one headline number in a brush ring. DV11 A: the dominance wheel is left alone. Amended the same day: the stroke is subtler, a thin even line that thins at its tail. | `Elementum_App/src/components/shared/InkMarks.jsx`, `Elementum_App/src/components/shared/inkMarks.css` |
| UX-R1 to UX-R5 | How a reading page reads | **R1:** the reading about the person comes first, and nothing on a reading page explains the system. **R2:** at most two data marks in view at one time. **R3:** one page at a time, each with one job. **R4:** what each tier reads. **R5:** a technical reading is kept, in the Codex if general and as Advisor content if specific, each behind a quiet door. | `Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx`, `Elementum_App/src/components/dashboard/CodexScreen.jsx` |
| UX-R1b | The intro lines of the Life Chapters, the Stars and the Blueprint | **A:** they leave the reading and sit behind a Codex door. | `Elementum_App/src/components/journey/JourneyStage.jsx` (`onCodex`), `Elementum_App/src/App.jsx` (`onOpenCodex`), `CodexDoor` in `Elementum_App/src/components/journey/DepthViews.jsx` |
| Pass | Three sections of the App Map | The onboarding, the revelation sequence and the reading tab's catalogue page are passed as ready to implement. This is not a release to elementum.life. | No code change |
| EP1, EP2 | The energy page | Two tiles and nothing else: the energy tile and the function tile. Each opens its own reading. | `Elementum_App/src/components/journey/EnergyJourney.jsx` (`EnergyTile`, `FunctionTile`) |
| EP3 | The relation between an energy and the reader | **A: the bleed and the cut**, drawn as a mark and not written as an equation. The seal, the stroke and the stack were deleted on the ruling. | `Elementum_App/src/components/journey/relationMark.css`, DES_04 §4 |
| MO1 | The relation mark in motion | A small loop that never ends: a clash for 克, a growing for 生, told for each element. | `Elementum_App/src/components/journey/relationMark.css`, DES_04 §4 |
| WM1 | The tie on the wheel | **A:** it plays while an energy is lit. The wheel's drawing is not changed. | `Elementum_App/src/components/journey/wheelRelation.css`, DOMINANCE_WHEEL_RULES §5 |
| EP5 | Grow or release, and the remedy | The function tile says grow or release and carries a remedy teaser. The remedy and the prescriptive diagnosis read on the function's page. **EP5e A:** the remedy words stay as written in the database. | `Elementum_App/src/components/journey/EnergyJourney.jsx` (`remedyTease`, `RemedyDeep`) |
| AD1, AD2, AD3 | The Almanac day | A catalogue of two tiles, each opening a reading. A day is measured by the person's condition and a year by the parts of life. The keyword chips lose the red. | `Elementum_App/src/components/dashboard/almanac/AlmanacDayB1.jsx` |
| AD4 | The day's measures | In the owner's words: Drive, Mood, Stamina, Intimacy, Instinct vs Intellect. | `Elementum_App/src/engine/dayMetrics.js` (a draft), `Elementum_App/src/components/dashboard/almanac/dayMeasureIcons.js` |
| AD5 | The month's measures | **A:** the month keeps the parts of life. | `Elementum_App/src/components/dashboard/almanac/AlmanacMonthB1.jsx` |
| DMR1 to DMR5 | The Day Master reading | The five energy readings leave it. Three topics in two pages each. **DMR5 A:** six pages as built. | `Elementum_App/src/components/journey/RunSequence.jsx` |
| YC1, YC2, YC3, YC4 | The Almanac year | A catalogue of three tiles: the year's energy, the zodiac, the measures. Six parts of life as bars, which is the one exception to UX-R2. **YC4 A:** the money measure is named Wealth. | `Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx` |
| UI-A | Hubs and reading pages | **A.** A hub or catalogue is tiles and thumbnails. A reading page is paper. It is the rule for every hub and every reading. | DES_04 §4, `Elementum_App/src/components/shared/paperPage.css`, `Elementum_App/public/Library/Library_Components.html` §11 |
| PR1 | The remaining pages | The Almanac hub and month, the domains, the Life Chapters, the Stars, the Blueprint and compatibility move to tiles and paper. | DES_15 log |
| IC1, IC2 | Icons for the measures | Five icons for the day measures and seven for the compatibility measures, in the line of the domain icons. | `Elementum_App/src/components/reading/ReadingSprite.jsx`, `Elementum_App/public/Library/Library_Iconography.html` §4 |
| AH1 | The Almanac hub's pictures | One collection for the year, the month and the day in each of the five elements, chosen from paintings already approved. | `Elementum_App/src/components/dashboard/almanac/periodArt.js`, DES_14 §7 |
| LS1, LS2, LS3 | No long scroll in a reading | No reading scrolls down into a new section. Each section gets the same weight, as its own page or its own tile. The year's readings get a guidance mechanism of their own (LS3, in build, not on main yet). | `Elementum_App/src/components/journey/V5Reader.jsx`, DES_04 §4 |
| CM1, CM2, CM3 | The compatibility measures | **CM3, ruled:** five levels (Chemistry, Comfort, Trust, Growth, Lasting) and two places between the two people (Who gives, Who leads). It settles MET1. | `Elementum_App/src/engine/compatMetrics.js` (a draft), `Elementum_App/src/components/dashboard/tabs/CompatB1.jsx` |
| CB1 to CB5, MM1, MM2 | Content coverage and the methods behind the measures | Direction: every field the new designs show is audited against the station, every painting and icon is counted as a variant set, and every measure has its calculation written down so the app computes it in code. The audit is running. No Reading document holds the day or compatibility methods yet. | Not landed |
| DOC1, DOC2 | The documents and the library | One pass now for what is built (this section is part of it), and a full pass once every new design is in. | DES_04, DES_13, DES_14, DES_15, DOMINANCE_WHEEL_RULES, REA_19, REA_20, the four Library pages |

### 5b · Open, not ruled

The build stays on the first option until the owner rules. Nothing in this table is to be read as decided.

| # | Question | As built on dev |
|---|----------|-----------------|
| FP1 | The function's reading: a guided run of pages, or keyword pills that open their reading | Guided pages. The pills show with `localStorage 'elm.dev.fn' = 'pills'`. The one not chosen is deleted on the ruling. |
| YC5 | Growth and Social on the year's measures | Off the six bars. Still read on the measures page when the year has words for them. |
| LCV1, LCV2 | The marks on the Life Chapters, and the decades read plainly as ages (owner's direction, 2026-12-03, not a ruling by code) | The decade strip on the energy page reads as ages. The Life Chapters' own marks are in build. |
| IC3 | A second pass on the seven compatibility icons, simpler and more elegant (owner's direction, 2026-12-03) | The IC2 set is on dev. The new set is not drawn on main yet. |
| GD12 | The privacy notice names "our AI provider (Anthropic)" | Kept as it is. |
| GD13 | "AI-tailored daily readings" on the upgrade sheet | Left as it is. |
| GD14 | Self-Report, a paid add-on with no door on dev | No door on dev. Its screen, route and purchase stay in the code. |
| MET2 | The compatibility percentage: worked out from the measures, kept from the table, or dropped | Kept from the table, shown in the brush ring. |
| MET4 | A period's keywords: the reader's own bar names, or written by hand | The reader's own bar names. |
| MET5, YP1 | Who sees the compatibility bars and the year's bars | Everyone sees the bars. The written reading opens with Seeker. |
| MET6 | The compatibility and day rules: reviewed by a BaZi reader before release, or released as drafted | Both engines are drafts with no such review. |
| RV4 | A weighing energy shows hard keywords in the revelation | Shown as written. |
| UX4 | A domain page shows four marks | Weight and This year first. |
| UX5 | The Year page's length for Advisor | Three readings, page by page (LS3 in build). |
| UX6 | The Codex door and the Advisor door: on every reading with a technical layer, or the Almanac only | On the Almanac, the year, and the Life Chapters, the Stars and the Blueprint (UX-R1b A). |
| UX7 | A Free portrait for a day and a month | Not written. A content ask. |
| Card counters | The counter at the top of a reading: beads, or plain segments | Plain segments. |
| ENG1-LIVE, ENG3, ENG4, ENG5 | Engine questions found while testing ENG1 | Tracked in PM_04 §3. |

**Overtaken by later direction, with no ruling by code.** MET3 (a day's measures) is settled by AD4. MET7 (the three domain measures) and UX1 (the compatibility reveal's seven marks) were overtaken by the two-marks rule and the compatibility rebuild. UX2 (the energy page's five marks) is answered by the two-tile page (EP1). UX3 (the revelation's four marks) stands as built, since the owner passed the revelation sequence on 2026-12-03. These five readings are the design director's and are the owner's to correct.
