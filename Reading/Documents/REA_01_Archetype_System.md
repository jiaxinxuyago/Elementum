# REA_01 — The Compound Archetype System — an overview

> **Product anchor (owner 2026-11-05, PL1 A):** Elementum is the Five Elements personality system, built on four pillars: (1) a new identity system from BaZi, the Day Master as the sign and fifty types as the depth; (2) the easiest BaZi to understand, energies as plain functions; (3) practical guidance, not what will happen to you but how to use what you have; (4) the most visual app, painted in Chinese ink. Canon and the pillar test every proposal passes: `Operations/Business/BIZ_07_Product_Pillars.md`.

> **Formerly DES_01** (moved to the Reading library 2026-07-23) **and before that DOC2** (2026-07-09). Historical citations of "DES_01" or "DOC2" refer to this file (registry: Operations/README.md).

> **REWRITTEN 2026-07-28 (owner-directed) as the reading library's front door.** The old body (the April-2026 2-layer key system + v2.1 banner) is superseded: its 50-key taxonomy and "why 50" argument moved to **REA_03 §4b**; its 庚 reference derivation to **REA_03 Appendix A**; its locked names live in **REA_02 §2**; its assembly rules in **REA_03 §2**. The old body is in git. This doc explains the system in prose — it defines nothing normatively; every table it mentions has one canonical home elsewhere.

## The one idea

**The same Day Master living under different dominant energies is a categorically different person.** That is what 子平真诠 actually describes, and it is what this system implements: identity is not a single type looked up in a table — it is a **compound**, assembled per chart from fixed, authored parts. Elementum's calculation commits to a 子平真诠 (structure-core) + 滴天髓 (relative-clash) synthesis (engine rules: DEV_01 §3; sources: REA_04); the reading layer consumes the engine's output through the axes below. Two laws govern everything on top: **the engine owns every number** (nothing in the reading layer computes), and **substance vs function** — dominance ranking is 五行 substance; 合-binding and 刑/害/破 are relational texture that colors a reading but never reorders it (the full contract: REA_03 §2.2).

## The compound, axis by axis

A user's archetype is the composition of archetype dimensions — each one an axis of the NORMATIVE taxonomy below, each with its own locked vocabulary (REA_02) and its own authored data (REA_03):

1. **The STEM core (×10)** — who you are. The day pillar's stem names one of ten archetypes (roster below): name, manifesto, inscription, claims. The identity card reads this and only this.
2. **The CONDITION (×3)** — how your core runs. Overfueled / Balanced / Underfueled, with its remedy verb (Channel / Refill). Locked terms + definition lines: REA_02 §5c.
3. **The five FAMILY relations (×5, fixed per Day Master)** — what each element *is to you*. For any DM, each element resolves to exactly one family: Core · Root · Drive · Voice · Duty (REA_02 §5b). This is singular and certain — for a Metal DM, Earth is always the Root.
4. **The GOD faces (ELEMENT·GOD, ×50)** — the *character* inside each relation. Polarity splits every relation into up to two Ten-God personas (The Twin … The Sage), surfaced strictly by math (1–2 present faces per element; whole-element absence reads as the ghost). The 50-key pool — every valid element×god pairing, each authored once and shared by every user whose chart selects it — is the system's content engine: **REA_03 §4b**.
5. **The POSITION axis (宫位, ×7)** — where a god sits changes what it speaks to: 日支 = partner, 时柱 = children/legacy, 年 = origins, 月 = career. Composed from the same 50-key pool × palace frames; nothing new authored per cell.

Around the compound sit the two non-archetype classes: **derived values** (percentages, roles, ordering, presence frames — engine-owned, never authored) select and pitch the compound per chart; **vocabulary constants** (REA_02) name every part of it identically for every user. Dominance never rewrites a persona's words — it decides *which* faces surface, in *what order*, at *what register* (REA_03 §2).

## The taxonomy (NORMATIVE — the archetype classification method)

> **Owner-finalized 2026-07-30; Construct column refreshed 2026-09-21** (the TBD markers replaced with the rulings each axis now stands on; per-field prompts in REA_17). This table is the system's classification authority: each axis is a CLASS OF ARCHETYPES; the count dictates how many archetypes that class contains; and each class carries its own **construct of data variables** — decided per axis, owner-supervised (the data-ruling task). The data station mirrors this table one-to-one: `Reading/Database/templates/by_axis/json/<AXIS>/` holds one template per archetype (a generated comparative pivot lives beside it in `templates/by_variable/` — REA_05 §1). REA_03 applies this taxonomy to the variables; when they disagree, THIS table wins.

| Axis (archetype class) | Count | What its archetypes are | Station folder | Construct |
|---|---|---|---|---|
| **STEM** | ×10 | The day-master identities (甲…癸 → The Oak…The Rain) | `STEM/` | RULED per field: identity seal (manifesto + inscription, LOCKED ×10 2026-08-03) · dm_overview THE SIGN (2026-08-14) · yourNature baseline · door-tagged gift/shadow pools ×7 + ×7 with the derivation law (2026-09-15/16) · dm_claims / dm_mechanism PLANNED (REA_17 §3) |
| **STEM·BAND** | ×30 | Stem × energy band (the K1b self-card grain) | `STEM_BAND/` | LOCKED ×30 (owner 2026-08-14): yourNature v2 bridge 50–75w + self_card {face, presence} (REA_17 §3) |
| **STEM·BAND·PATTERN** | ×150 | The legacy Layer-1 grain | `STEM_BAND_PATTERN/` | **HELD** — circle back at its data ruling (15 庚 entries exist in `stemVariants.js`) |
| **ELEMENT** | ×5 | The five elements as reading surfaces | `ELEMENT/` | INTERIM, unrendered since 2026-09-01 (tile hook/tag); the element surface is carried by ELEMENT·PAIR and ELEMENT·GOD |
| **GOD** | ×10 | The Ten-God personas (The Twin…The Sage) | `GOD/` | V-CLASS LOCKS (REA_02 §2, §4, §4b; domains ×3 2026-08-19; deflines comma-joined 2026-09-20); face_teaser unrendered, R5 open (REA_17 §3) |
| **ELEMENT·GOD** | ×50 | The K2 persona units (the two-faces corpus) | `ELEMENT_GOD/` | LOCKED ×50: the K2 cell (overview + functional + domain readings, 2026-08-19) · adj_chips under the derivation chain and the B1–B2 zone (2026-09-03/04) · the three-angle ledger fn_reading (2026-09-03/04); k2_card registers remain a stub (REA_17 §3) |
| **CONDITION** | ×3 (+2) | Overfueled · Balanced · Underfueled (+ Channel · Refill) | `CONDITION/` | V-CLASS LOCKS (REA_02 §5c, re-locked 2026-07-16; Balanced guard 2026-09-17) |
| **FAMILY** | ×5 | The five relations (Core · Root · Drive · Voice · Duty) | `FAMILY/` | V-CLASS, RETIRED from live surfaces 2026-09-02 (the function nouns of REA_02 §5f replaced them); derivation history |
| **POSITION** | ×7 slots (×70 cells: god × slot) | The pillar palaces (宫位), read as named events | `POSITION/` | LOCKED ×70 (owner 2026-08-19): term · domains · defline · reading v2 · teaser · domain_readings · life_chapter · relations · turns · shadow_line · health_line (REA_02 §5e; REA_04 PART 9; REA_17 §3) |
| **ELEMENT·PAIR** | ×25 | The Day-Master-element × energy-element cells (20 relations + 5 self pairs): mechanism · function (define/advise) · carry · carry_yin · mechanism_yin | `ELEMENT_PAIR/` | LOCKED/LIVE (2026-08-19 → 2026-09-17; added to this table 2026-09-20) |
| **TG·PATTERN** | ×9 | The named ten-god relation patterns (枭神夺食 …), a conditional reading angle | `TG_PATTERN/` | canon ×9 authored (2026-08-19): line · reading · fused_line; §2c rows locked, the REA_02 §5g axis header still PROPOSED pending the owner's formal lock (REA_17 §3) |
| **TEMPLATED** | ×21 | The sentence patterns (each pattern is its own template, authored once) | `TEMPLATED/` | derived slot templates, slot-filled from vocabulary + derived values only (REA_03 §5, §10 rule 3); tpl_pool_note retired 2026-09-20 |
| **DERIVED** | — | Engine-computed selection values — never authored, no station folder | — | n/a |

## The ten archetypes (the system's public face)

*Names locked in REA_02 §2; manifesto values authored in `archetypeSource.js` (roster shown for orientation — the variable: REA_03 §3 `manifesto`).*

| 干 | Archetype · manifesto |
|---|---|
| 甲 | **The Oak** — Motion before readiness · You are the Wood that rises before the path is clear. |
| 乙 | **The Vine** — Route bends. Destination holds. · You are the Wood that gets there anyway. |
| 丙 | **The Sun** — Warmth without permission · You are the Fire that gives light before anyone asks. |
| 丁 | **The Candle** — Intimacy over range · You are the Fire that burns closest, not widest. |
| 戊 | **The Mountain** — Immovable by design · You are the Earth others use to find their footing. |
| 己 | **The Field** — Nourish without credit · You are the Earth that turns what it holds into growth. |
| 庚 | **The Blade** — Precision before intention · You are the Metal that cuts things clean. |
| 辛 | **The Jewel** — Refinement over output · You are the Metal that refines until nothing extra remains. |
| 壬 | **The Ocean** — Depth before disclosure · You are the Water that keeps moving without losing its depth. |
| 癸 | **The Rain** — Felt before spoken · You are the Water that quietly changes whatever it touches. |

## One chart, end to end (the golden reference)

Born 1995-04-29 at 18:00 in Beijing → pillars 乙亥 / 庚辰 / 庚寅 / 乙酉. The engine derives: day stem **庚 → The Blade** (STEM). The core runs **Overfueled → Channel it** (CONDITION). The five relations resolve (FAMILY): Earth is the Root (33%), Wood the Drive (33%), Metal the Core (23%), Water the Voice (6%), Fire the Duty (5%). Each relation carries its lead face (GOD): the Root speaks as **The Alchemist** (偏印 · Insight), the Drive as **The Steward** (正财 · Caution), the Core as **The Twin** (比肩 · Independence), the Voice as **The Artisan** (食神 · Flow), the Duty as **The General** (七杀 · Force) — and because the self runs Overfueled, the Root and the Core itself read as Friction ("curdling into Distance / Isolation") while Wood, Water, and the scarce-but-needed Fire read as Catalyst ("rising toward Security / Grace / Command"). One person: *a Blade — Overfueled, Alchemist-heavy, seeking the forge.* No sentence of that compound was written for this user; every part was authored once and selected by the chart. Full derivation: REA_03 Appendix A.

## Where everything lives

| You need | Go to |
|---|---|
| What any term means (names, keywords, poles, condition terms, definition lines) | **REA_02 Concept_Dictionary** |
| What data exists, its axis, budget, templates, the assembly model, open rulings | **REA_03 Reading_Generation_Schema** (+ xlsx twin in `Reading/Database/`) |
| How templates are stored + piped into code/engine | **REA_05 Generation_Architecture** |
| What order concepts are taught | **REA_06 Concept_Ladder** |
| How every field is prompted for generation or comparison (master prompt, input pack per axis, one card per field) | **REA_17 Generation_Prompt_Pack** (DRAFT 2026-09-21) |
| Why v2.1 decided what it decided | _ARCHIVE_Reading_V2.1_Reconciliation_Audit (record) |
| The engine's math | **DEV_01** (Operations/Development/) |
| The authored values themselves | `Elementum_App/src/content/` (runtime truth) · `Reading/Database/elementum_profile_database.html` (HTML twin) |

## Document Metadata

| | |
|---|---|
| **Document** | REA_01 — The Compound Archetype System (overview / front door) |
| **Version** | 2.2 · 2026-09-21 (Construct column refreshed to the ruled state per axis; 2.1 · 2026-07-30 taxonomy finalized) |
| **Status** | OWNS the axis taxonomy normatively (owner-finalized 2026-07-30); the prose sections are orientation |
| **Audience** | Anyone entering the reading library cold |

## Addendum 2026-12-04 · The axes of the data variable map

The data variable map (REA_03, rebuilt 2026-12-04 for the Beta 1 design) traced every field of the UI to its variable and its axis family. It found classes of archetypes this document does not name, and classes it names that the code no longer keys content by. The list below is written by `Elementum_App/tools/build-data-var-map.mjs` from `Reading/Database/datamap/axes.json`. The full catalogue, with the basis, the proof and the members of every axis, is REA_03 M3. The taxonomy above is left as it was finalized: the owner rules which of these classes join it.

<!-- GENERATED:datamap:rea01 START -->
<!-- Made by Elementum_App/tools/build-data-var-map.mjs from Reading/Database/datamap/ (source hash 01523eed669f). Do not edit between the marks. -->

The map of 2026-12-04 holds 133 axes: 122 live and 11 obsolete. 101 of the live ones had no folder of their own in the station and no name in this document.

**Axes with content still to write (11).**

| Axis | Count | Name | Variables |
|---|---|---|---|
| `GOD·DOMAIN·PERIOD_SIDE` | 60 | God by part of life, helping or heavy | 3 |
| `FAMILY·ENERGY_STATE` | 17 | Function by the state of its energy | 12 |
| `DAY_MEASURE` | 5 | The five day measures | 5 |
| `PAIR_MEASURE` | 7 | The seven pair measures | 5 |
| `DOMAIN_MEASURE` | 3 | The three measures of a part of life | 2 |
| `FUNCTION_MEASURE·BAND` | 75 | Function measure by band (and side, for a trait) | 1 |
| `DAY_MEASURE·BAND` | 15 | Day measure by band | 1 |
| `PAIR_MEASURE·BAND` | 21 | Pair measure by band | 1 |
| `DOMAIN_MEASURE·BAND` | 9 | Domain measure by band | 1 |
| `JIAZI` | 60 | The sixty signs | 17 |
| `WORLD_YEAR` | 9 | The years with a world hexagram | 5 |

**Axes that are written and need only a name and a home (76).** `POLARITY` 2, `BRANCH` 12, `POLE` 3, `DIRECTION` 2, `VOLUME` 5, `GATE` 4, `DOMAIN` 8, `STAR` 19, `STAR_KIND` 2, `STAR_FAMILY` 8, `STRUCTURE` 11, `STRUCTURE_STATUS` 3, `BOND` 6, `LIFE_STAGE` 12, `HEXAGRAM` 64, `ELEMENT_PAIR_OTHER` 20, `ELEMENT·GOD·DIRECTION` 100, `ELEMENT·PAIR·CARRY_STATE` 115, `STEM·ELEMENT` 50, `ELEMENT·POLARITY` 10, `STEM·MONTH` 120, `GOD·DOMAIN` 30, `GOD·POSITION·DOMAIN` 160, `TG_PAIRING·DOMAIN` 18, `STAR·GATE` 68, `GOD·SHOWN` 30, `GOD·SEEN_KIND` 20, `DOMAIN·GATE` 21, `FAMILY·VOLUME` 25, `FAMILY·LEVEL_BAND` 15, `FAMILY·POLE` 15, `FAMILY·BRIDGE` 10, `FAMILY·DIRECTION` 10, `FAMILY·GATE·DIRECTION` 40, `FAMILY·DOMAIN·DIRECTION` 80, `CONDITION·FAMILY` 12, `LEVEL` 5, `THREAD_STAND` 5, `LIFT` 5, `FAMILY·PERIOD·POLE` 13, `GROUND` 5, `GROUND·DIRECTION` 10, `NEED_STATE` 7, `BRIDGE` 2, `STRENGTH_TEST_OUTCOME` 4, `TEST_RESULT` 3, `STRUCTURE_RULE` 9, `STRUCTURE_STATE` 87, `SHOWN` 3, `BOND·GATE_SET` 41, `YEAR_REACTION` 14, `YEAR_REACTION·FAMILY` 22, `YEAR_REACTION·FAMILY·STRENGTH` 42, `MEET_KIND` 4, `TURN_KIND·POLE` 9, `DOMAIN_STATE` 4, `EVENT_KIND` 6, `EVENT_KIND·GATE` 24, `LANDING` 25, `LEAD_KIND` 12, `PILLAR_ECHO` 2, `PERIOD_LEAD` 37, `MARK` 5, `STAR_DAY` 8, `DAY_SIGN` 8, `TIE` 7, `ANIMAL` 12, `PERIOD` 3, `TIME_SPAN` 5, `LUNAR_SIDE` 2, `ELEMENT_PAIR_UNORDERED` 15, `PAIR_RELATION` 5, `COMPAT_ART` 11, `CHART` 1, `PAIR` 1, `CODEX_ENTRY` 8.

**Parts and sets of outcomes (14).** `STRENGTH` 2, `ROLE` 5, `TRIGRAM` 8, `LEVEL_BAND` 3, `ENERGY_STATE` 7, `PERIOD_SIDE` 2, `CARRY_STATE` 8, `BREAKER` 16, `BREAKER_DETAIL` 12, `SEEN_KIND` 2, `GATE_SET` 11, `TURN_KIND` 3, `SOLAR_TERM` 12, `STAR_ARRIVAL_PERIOD` 2.

**Axes this document names that the code now holds differently (7).**

- `FAMILY` × 5: REA_01 names the five as Core, Root, Drive, Voice, Duty and calls the class retired from live surfaces. The code keys them five ways (K2_FUNCTIONS, FAMILY_FN, RELATION_LABELS, FN_OF_FAMILY, the chartDepth FAMILY map) and every page of the new design draws them as the five functions.
- `CONDITION` × 3: REA_01 and REA_03 give CONDITION ×3 (+2). The code has two classes, CONDITION 3 and REMEDY 2, and the folder CONDITION holds both (ruling 2).
- `REMEDY` × 2: REA_01 and REA_03 give the two remedies as (+2) under CONDITION. The code has them as a class of their own (journeyData.js APPROACH), and the map records REMEDY as its own axis (ruling 2).
- `DOMAIN` × 8: The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D).
- `TG_PAIRING` × 9: REA_01 and the folder call it TG·PATTERN ×9. The contract file gives tgPattern ×5, which is a different and obsolete class (CHART_PATTERN). The map names this one TG_PAIRING (ruling D).
- `GOD·POSITION` × 70: REA_03 section 1 gives POSITION ×7. The folder POSITION holds 70 files, god by seat. The map names the compound GOD_POSITION and keeps POSITION for the seven seats (ruling 1).
- `TEMPLATED` × 1: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.

**Axes the map retires (11).** No content of the new design is keyed by them. `STEM·BAND·PATTERN` 150, `CHART_PATTERN` 5, `SCHEMA_LIFE_DOMAIN` 4, `SELF_REPORT_CHAPTER` 5, `SELF_REPORT_DOMAIN` 5, `SELF_REPORT_CHAPTER·ELEMENT` 25, `SELF_REPORT_DOMAIN·ELEMENT` 25, `DRAW_DECK` 5, `ROLE_STATE` 8, `PRESENCE` 4, `SEASON_JOB` 6.

<!-- GENERATED:datamap:rea01 END -->
