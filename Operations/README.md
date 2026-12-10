# Elementum Docs — ID Registry & Naming Convention

**Reorganized 2026-07-09** (owner directive). Seven categories, uniform naming convention. **Restructured 2026-07-27** (owner directive): the Design and Reading libraries moved out to their discipline folders — `Design/Documents/` and `Reading/Documents/` — ahead of the reading design/dev phase, and later the same day this general tree was **renamed `DevLog_Docs/` → `Operations/`** (historical citations of either `Documents/` or `DevLog_Docs/` resolve here). This README remains the ONE registry of record for ALL locations — consult it before creating or citing any document.

## The naming convention

```
[CATEGORY PREFIX]_[NN]_[Doc_Name].md
```

- **Prefix:** `DES` Design · `REA` Reading · `DEV` Development · `INF` Infrastructure · `BIZ` Business · `LEG` Legal & Admin · `PM` Project Management
- **Number:** two digits, assigned by accession. **Append-only — never renumber, never reuse.** The number is an ID, not a ranking. **ONE owner-approved exception:** the REA renumberings of 2026-07-28/29 (after the V/A consolidation) — the Reading library settled at REA_01–REA_06 + archive; the renumber table below resolves any citation from an earlier era.
- **Doc_Name:** Title_Case_With_Underscores, noun phrase, ≤5 words. No dates in living docs (git is the timeline). No status words (`FINAL`, `v2` — version control's job).
- **Exempt from numbering:** archives (`_ARCHIVE_` prefix — sorted last, non-living), dated snapshots (`*_YYYY-MM-DD.*` — immutable records; the date IS their ID), and non-document reference artifacts (e.g. `.html` replicas).
- **The DOC series (DOC1–DOC10) is CLOSED.** It was the legacy canon numbering; every DOC was converted 2026-07-09 (alias table below). New canon-grade docs are born with category prefixes.

## Registry

**Read first:** `Operations/Business/BIZ_07_Product_Pillars.md`, the product anchor (four pillars, owner 2026-11-05).

### Design docs — at `Design/Documents/` (moved 2026-07-27; formerly `DevLog_Docs/Design/`)
| ID | Title | Purpose | Formerly |
|---|---|---|---|
| DES_04 | App_Design | App design + §AM locked design rules | DOC5 |
| DES_13 | Design_Audit_Backlog | THE DECISION LEDGER (D-series / S-series rulings, and in §5 the Beta 1 design pass rulings of 2 and 3 December 2026, ruled and open) | — |
| DES_14 | Asset_Map_Concept_Arts | Concept-art asset map | — |
| DES_15 | Design_Pass_2026-10 | October 2026 design pass: research, four variants, V5 shipped; the Naming re-ruled and shipped; the revelation sequence directions (RS, RV, EJ, SC, FN ruled and shipped 2026-10-21/22/25; DM1/DM2 the Day Master line awaiting owner; N1/N3 and P1–P3 art pending). Also the Beta 1 follow-ups: tiles and paper (UI-A), and the log of every ruling and build of 2 and 3 December 2026, all behind the dev-only switch | — |
| — | _ARCHIVE_Manual_RETIRED | Retired Manual (archive, exempt) | — |

### Reading docs — at `Reading/Documents/` (moved 2026-07-27; formerly `DevLog_Docs/Reading/`)
*(Library created 2026-07-23 — design/reading doc separation. Reading docs are review-grade: locked content here becomes the js data piped into the content engine. Numbers assigned by accession as files move; the DES→REA mapping below preserves old citations.)*

| ID | Title | Purpose | Lineage |
|---|---|---|---|
| REA_01 | Archetype_System | THE FRONT DOOR — the compound archetype system, explained axis-by-axis (orientation only, v2.0) | DES_01 ← DOC2 |
| REA_02 | Concept_Dictionary | THE V BOOK — vocabulary law + naming registry + BaZi concept families + ALL locked terms; finalizes the concepts (never a generation target) | old Reading_Concept_Inventory Pt 1 + old Identity_Vocabulary |
| REA_03 | Reading_Generation_Schema | THE DATA VARIABLE MAP (rebuilt 2026-12-04 for the Beta 1 design): every UI field, the variable it draws, its axis family and its count, for written text, metrics, icons and pictures. Part A is generated from the JSON source in `Reading/Database/datamap/` (`axes.json`, `variables.json`, `pages.json`, `obsolete.json`) by `Elementum_App/tools/build-data-var-map.mjs` (`npm run datamap`, and `--check` inside `npm run check`). The same run writes the companion REA_03A (the tables of every page), the xlsx twin `Reading/Database/REA_03_generation_schema.xlsx`, the dev bar's copy and the station's axis cards. The tool fails when a generated Markdown file passes 450 KB, so that github.com renders each one. `Elementum_App/tools/qa-data-var-map.mjs` proves the axis counts against the engine's own lists and is part of `npm run check`. Part B is the hand-written law: the assembly model (§2), the §7 decision log, the standing rules (§10). The older xlsx tool, `Elementum_App/tools/obsolete/build-field-map-xlsx.mjs`, was retired and then deleted on 10 December 2026 (B31), and git history holds it (last in `b4be8eb8`) | old Reading_Schema + old Reading_Data_Variables + old Archetype_Fields |
| REA_04 | Knowledge_Pool | THE SOURCES — classical/psychological corpus + translation protocol; supports the reasoning, perspective, and depth behind every field's reading | DES_02 ← DOC3 |
| REA_05 | Generation_Architecture | THE PIPING — how each data template is stored (Reading/Database/templates/) and piped into code/engine (v2.0 rewrite 2026-07-29; legacy pipelines body in git) | DES_03 ← DOC4 |
| REA_06 | Concept_Ladder | Teaching order (ladder L1–L15) + section charters + teaching-status audit | old Reading_Concept_Inventory Pts 2–3 |
| REA_16 | The_Voice | Tone canon: register scope map + THE VOICE authoring prompt + humanization gate + exemplar gallery + tone ruling log (born 2026-08-05 per append-only law — ids 07–15 retired) | *(new)* |
| REA_17 | Generation_Prompt_Pack | The overview of the prompt database `Reading/Database/Prompts/` (v0.7; the prompt text moved there as one file per field, prompts as data): the rules of the game, the map of the master prompt, the input pack and the field cards, the comparison protocol pointer. Born 2026-09-21 reverse-engineered from the shipping corpus (v0.1–v0.3 carried the text inline): the master prompt (voice + audience + vocabulary + syntax laws in one block) · the input pack per axis · one field card per authored variable (surface, register, budget, construct, reasoning chain, checks, exemplar) · the like-for-like comparison protocol. Compiles REA_01–06 + REA_16; defines nothing new | *(new)* |
| REA_18 | Reading_Quality_Workflow | THE LOOP — how reading content is regenerated, selected, assured and adopted batch by batch from a ruled north star (born 2026-09-29 after the first comparative round): prompt v0.7 → calibration on the golden set → batch generation with three-tier selection (auto-adopt, keep, contested to the owner) → reading-level assurance on three charts; the calibrated scorer as triage never judge; the harness backlog. Compiles REA_05 §1, REA_16, REA_17; defines no content rule | *(new)* |
| REA_19 | Function_Metrics | THE BARS — the three metrics on every energy page's function section (two trait bars from the ten-god distribution with everyday labels, one style bar with no better end), the scale the engine derives them by, and where their seventy-five gloss lines live (the station's FUNCTION_METRICS axis); born 2026-10-14 on the owner's rulings, step 2 of The Function section's four steps |
| REA_20 | The_Year_Reading | THE YEAR — what a year says to one reader: the name (element and animal), the eight layers of the reasoning system from BaZi, the three tiers (Free portrait, Seeker energy and domains, Advisor 卦象), the two 卦象 (the world's sign by 皇极经世, the reader's own by 河洛理数), the voice and the key families (born 2026-12-02 on the owner's rulings; the words and most of the engine not built yet) | *(new)* |
| — | _ARCHIVE_Reading_V2.1_Reconciliation_Audit | v2.1 polarity-faces decision record + the standing journey-lock sequencing ruling (archived 2026-07-29; ruling restated live in REA_03 §7) | was REA_08 ← DES_09 |
| REA_03A | Data_Variable_Map_Pages | THE PAGES OF THE MAP: every page of the Beta 1 design and every field on it, one row a field in the form `[UI Field] - [Var] - [AXIS] × [Count]`, with type, tier and flags. A generated companion of REA_03, written whole by `Elementum_App/tools/build-data-var-map.mjs` from `Reading/Database/datamap/pages.json` and never edited by hand. It carries the number of REA_03 with a letter, because it is a part of that document moved to a file of its own for size, not a new accession. REA_03 M5 is its index | the pages block of REA_03 (2026-12-04) |
| — | _ARCHIVE_REA_03_Reading_Generation_Schema_2026-12-04 | REA_03 as it stood before the rebuild of 2026-12-04, archived untouched: the registry of text variables v1.0 (§1 taxonomy, §3 to §6 variable tables, §4b the 50-key reference, §8 backlog, §9 slot index, §11 pending rulings). Its xlsx twin was `Reading/Database/_archive/REA_03_generation_schema_2026-12-04.xlsx`, deleted from the archive on 10 December 2026 (B31) and held in git history (last in `b4be8eb8`) | was REA_03 v1.0 |

**Retired in the 2026-07-29 final ordering (owner-approved; recoverable from git):** `Content_Generation_Guide` (the legacy prompt cookbook — fresh prompts get written against REA_03 when generation starts) · `Reading_Format_Audit` + `Reading_Content_Review` + their generator tools (`reading-format-audit.mjs`, `build-reading-review.mjs`, `reading-replicant.html`) — they audited fields the new schema supersedes.

**THE REA RENUMBER TABLE (owner-approved — resolves any REA citation written before 2026-07-29).** Id eras, newest first:

| Doc (current id + title) | 07-28 pipeline id | 07-28 consolidation id | 07-23 era id | DES era |
|---|---|---|---|---|
| REA_01 Archetype_System | REA_01 | — | REA_01 | DES_01 |
| REA_02 Concept_Dictionary | REA_03 | REA_13 | *(inventory Pt 1 = REA_07 · vocabulary = REA_11)* | DES_08 Pt 1 + DES_12 |
| REA_03 Reading_Generation_Schema | REA_04 | REA_14 | *(schema = REA_04 · variables = REA_12 · fields = REA_06)* | DES_05 + DES_07 |
| REA_04 Knowledge_Pool | REA_02 | — | REA_02 | DES_02 |
| REA_05 Generation_Architecture | REA_05 | — | REA_03 | DES_03 |
| REA_06 Concept_Ladder | REA_07 | REA_15 | *(inventory Pts 2–3 = REA_07)* | DES_08 Pts 2–3 |
| _ARCHIVE_Reading_V2.1… | REA_08 | REA_08 | REA_08 | DES_09 |
| *(retired)* Content_Generation_Guide | REA_06 | — | REA_05 | DES_06 |
| *(retired)* Format_Audit / Content_Review | REA_09 / REA_10 | — | REA_09 / REA_10 | DES_10 / DES_11 |

Legacy **section** citations resolve at the same § numbers in the current books: old Concept_Inventory §1–3 = REA_02 §1–3 · old Identity_Vocabulary §4–6 = REA_02 §4–6 · old Reading_Schema §7 = REA_03 §7 · old Concept_Inventory §6–12 = REA_06 §6–12 · old Knowledge_Pool PARTs/§§ = REA_04 same. Ids REA_07–REA_15 are RETIRED (transition/legacy), never reused; REA_16 (The_Voice) was born 2026-08-05; REA_17 was born 2026-09-21 and REA_18 on 2026-09-29; the next new Reading doc is born REA_20 (REA_19 was born 2026-10-14).

### Development/ — engine spec, code architecture, engineering protocols
| ID | Title | Purpose | Formerly |
|---|---|---|---|
| DEV_01 | Calculation_Engine | BaZi calculation methodology (engine spec) | DOC1 |
| DEV_02 | Code_Architecture_and_Migration | Code architecture + migration record | DOC8 |
| DEV_03 | Code_Review_Standards | Review standards (cited by the nightly review routine) | — |
| DEV_04 | Engine_Accuracy_QA | MANDATORY protocol after engine changes | — |
| DEV_05 | Arch_Cleanup_Audit | 2026-07 restructuring audit (executed; retained — still carries the open Tier-D deferred backlog) | — |

**Retired (owner-approved 2026-07-09; recoverable from git history):** `DEV_06_Screens_V2_Implementation_Edits.md` (screens-v2 landed, purely historical) · `reading-replicant.html` (generated artifact). The DEV_06 number is not reused.

### Infrastructure/ — backend, workers, external services, store enrollment
| ID | Title | Purpose | Formerly |
|---|---|---|---|
| INF_01 | Backend_Architecture | Workers, Stripe, Supabase, push, LLM, §4.2a store runbooks, §10 deploy topology, §10.0 the closed public-address inventory, §10.1 the standard workflow (all edits to `main`; cloud sessions look on dev.elementum.life, local on localhost, deliverable elementum.life) | DOC10 |
| INF_02 | Launch_Runbook | The launch safety net: the owner's account steps (support@, Workers Paid, Supabase Pro, the backup revival, Stripe Managed Payments, the tax hour), the deploy gate, the analytics events, error monitoring, privacy and GDPR basics, incident basics (2026-10-22, from BIZ_05) | — |

### Business/ — strategy, financials
| ID | Title | Purpose |
|---|---|---|
| BIZ_01 | Elementum_Expense_Report | Monthly costs + phase projections + cost triggers |
| BIZ_02 | Elementum_Validation_Sprint | Beta validation strategy |
| BIZ_03 | Audience_Tone_Research | Target-audience demographics + competitor voice matrix + tone-of-voice variants for the Reading corpus (2026-08-05; §8 tone ratified 2026-08-05 — operating canon now REA_16) |
| BIZ_04 | Friction_Framing_Research | How the friction pages frame the reader's downsides: audience evidence, blunt-versus-gentle feedback, feedback psychology, framework language; recommendation "plain cost, owned cause, open door" (2026-10-16, adopted; notes in `Business/research/BIZ_04_friction_framing_notes/`) |
| BIZ_05 | Launch_Strategy | The stage (feature-rich private alpha), a state assessment, market and positioning research, the development freeze point, the 30/60/90 day plan in marketing, infrastructure and business tracks, and owner rulings S1–S15 (2026-10-22, proposed; report https://claude.ai/artifact/WU74C1XQ1bD6QBUHCoFrSB) |
| BIZ_06 | Community_Traction_Plan | How Elementum gets users: borrowed audiences first, product loops, the Five Element houses on Discord, creators; rulings C1–C4 (all A, 2026-10-23); targets and the weekly progress log. Owned by the marketing session |
| BIZ_07 | Product_Pillars | THE PRODUCT ANCHOR: the high concept, the four pillars (identity system, easiest BaZi, practical guidance, Chinese ink visuals), the pitch, the pillar test every proposal passes, the research verdict and the ruled priority list (2026-11-05, PL1–PL5 A). Owned by the marketing session; a pillar change is an owner ruling |

### Legal_Admin/ — legal records, entity paperwork
| File | Purpose |
|---|---|
| Elementum_Legal_Terms_Snapshot_YYYY-MM-DD.html | Dated snapshots of the live /legal page (immutable; re-snapshot on material change). Canonical source: `Elementum_App/public/legal.html` |

### Project_Management/ — automation, routines, QA operations
| ID | Title | Purpose |
|---|---|---|
| PM_01 | Automation_Runbook | Inventory of record for the automation routines + machine-local rebuild list |
| PM_02 | Pending_Tasks | THE TASK BOARD — deferred/trigger-gated/owner-pending work (STORE onboarding, INFRA gates, OWNER reviews, housekeeping); agents check here for "what's open?" |
| PM_03 | Day_Log | THE daily project record — Done / Pending / Pivots per day; append-only; written each weekday (Mon–Fri ~11:45 PM) by the project-manager routine |
| PM_04 | Ruling_Queue | THE ONE QUEUE of owner rulings across sessions (D1–D3, 2026-10-22): one weekly ruling day, TWEAK and MINOR items adopted by sessions, a 7-day default to A except money, engine, legal and live items |

## DOC# alias table (legacy citations)

DOC1→DEV_01 · DOC2→DES_01→REA_01 · DOC3→DES_02→REA_04 · DOC4→DES_03→REA_05 (Generation_Architecture) · DOC5→DES_04 · DOC6→DES_05→REA_03 (Reading_Schema, consolidated into Reading_Generation_Schema) · DOC7→DES_06→(retired) Content_Generation_Guide · DOC8→DEV_02 · DOC9→DES_07→REA_03 (Archetype_Fields, consolidated into Reading_Generation_Schema) · DOC10→INF_01 *(REA targets shown at the current 2026-07-29 numbering — see the renumber table)*

Old commit messages and external artifacts may still cite DOC#; each converted file carries a "Formerly DOC#" breadcrumb in its header, so a search for the old name always lands on the right file.

## Note on the discipline folders ("Design", "Reading")

**2026-07-27 restructuring (owner-approved; supersedes the same-day "documents in this tree, artifacts at root" note):** the two content disciplines now own their documents inside their repo-root folders. Three doc locations, one registry (this file):

- `Design/Documents/` — the DES docs (formerly `DevLog_Docs/Design/`); the rest of `Design/` is design assets (legends, tokens, libraries, handoff packages).
- `Reading/Documents/`: the REA reading library (formerly `DevLog_Docs/Reading/`), review-grade. `Reading/Database/` is the reading-data home: `Prompts/` (the prompt database), `Rewrites/` (model rewrites per chart), `templates/` (the AXIS station), `datamap/` (the source of the data variable map: four JSON files, the record of the last run `_generated.json`, and the hand-written `JUDGEMENT_CALLS.md` and `FOUND_ON_THE_WAY.md`), `REA_03_generation_schema.xlsx` (generated from `datamap/`). Its `_archive/` was deleted whole on 10 December 2026 (ruling Q49), with `templates/TEMPLATED/` (the five retired station files of ruling Q18, four of which held retired words in `__ore`), and git history holds them (last in `97e07a65`). The older workbook and `elementum_profile_database.html` (the profile page of April 2026, archived on 2026-12-07 by ruling Q17: a record, not a twin of the code) were deleted from it on 10 December 2026 (B31), and git history holds them (last in `b4be8eb8`). The app's runtime content stays in `Elementum_App/src/content/` (live code lives in the app — cleanup rule #1).
- `Operations/` — everything else: Development, Infrastructure, Business, Legal_Admin, Project_Management, and this registry.
- `Reading/Database/Prompts/` — the prompt database (owner 2026-09-21: prompts are data, iterated like code): the master prompt, the input pack, the rules register, the comparison protocol, the reference files `04_READING_SYSTEM_PRIMER.md` · `05_CLASSICAL_SOURCES.md` · `06_CAPS_BY_PAGE.md` · `07_REFERENCE_BENCHMARKS.md`, one card file per authored field under `fields/`, and `backlog/` (open prompt flags); REA_17 is the overview that points here. `Reading/Database/Rewrites/<model>/` holds model rewrites per chart, never the station. `Reading/Database/templates/review-pack/` and `build-review-pack.mjs` were retired the same day (archive/README.md); the 2026-09-17 snapshot survives in `ComparativeAnalysis/Evaluations/elementum-review-pack/`.
- `ComparativeAnalysis/` — renamed from `Feedbacks/` 2026-09-21: `Prompts/` (the harness: chart reader, assembler, gate, dispatch, rewrites filer, read sheet, report) and `Evaluations/` (renamed from `Deliverables/`: the reports and rulings), plus `Handoffs/` and `Reference/`.
- `Memory/` — cross-machine session handoffs (owner-commissioned 2026-09-11): distilled Claude session state pushed through git so sessions on other machines / cloud sessions inherit it. Naming `YYYY-MM-DD_<session-title-slug>.md`; convention in `Memory/README.md`. Not registry-numbered — handoffs are session artifacts, not docs of record.

Cite with enough path to disambiguate.
