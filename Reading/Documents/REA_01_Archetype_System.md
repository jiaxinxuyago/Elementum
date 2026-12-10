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

### The axes of the map, named on 2026-12-05

The data variable map of 2026-12-04 found classes of archetypes that the content and the code already use and that the table above does not name. On 2026-12-05 the owner named 76 of them here, one row each, and ruled that their content stays where it is (owner answers Q8 and Q26, recorded in `ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md`). None of these classes has a station folder of its own. Four have their content inside a coarser station folder, and the row says which. The others have their lines in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works them out. The table above still owns the classes with a station folder. The rows below are written by `Elementum_App/tools/build-data-var-map.mjs` from `Reading/Database/datamap/axes.json` (each class there carries `named_in: "REA_01"`), so they stay true to the map. The full catalogue, with the basis, the proof and the members of every class, is REA_03 M3.

<!-- GENERATED:datamap:rea01_named START -->
<!-- Made by Elementum_App/tools/build-data-var-map.mjs from Reading/Database/datamap/ (source hash a5af2f4f28f8). Do not edit between the marks. -->

76 classes, in five groups by kind. Each row names the class, its count, what its archetypes are and where its content lives today. The last column is the folder of its card and of one placeholder template for each of its variables, under `Reading/Database/templates/by_axis/json/`. No content moved.

**Plain classes of the chart (16).**

| Axis (archetype class) | Count | What its archetypes are | Where its content lives | Card and templates |
|---|---|---|---|---|
| **POLARITY** | ×2 | Yang and yin | the icon set, `00_NAMED/POLARITY/polarities.json` | [00_NAMED/POLARITY/](../Database/templates/by_axis/json/00_NAMED/POLARITY/README.md) |
| **BRANCH** | ×12 | The twelve branches | `00_NAMED/BRANCH/branches.json` | [00_NAMED/BRANCH/](../Database/templates/by_axis/json/00_NAMED/BRANCH/README.md) |
| **POLE** | ×3 | Grow, release, keep | `TEMPLATED/tpl_year.json`, `00_NAMED/POLE/poles.json` | [00_NAMED/POLE/](../Database/templates/by_axis/json/00_NAMED/POLE/README.md) |
| **DIRECTION** | ×2 | Grow or release | the icon set | [00_NAMED/DIRECTION/](../Database/templates/by_axis/json/00_NAMED/DIRECTION/README.md) |
| **VOLUME** | ×5 | How much of an energy | `TEMPLATED/tpl_now_line.json` | [00_NAMED/VOLUME/](../Database/templates/by_axis/json/00_NAMED/VOLUME/README.md) |
| **GATE** | ×4 | The four gates (life chapters) | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json`, `00_NAMED/GATE/gates.json`, picture files, the engine (worked out) | [00_NAMED/GATE/](../Database/templates/by_axis/json/00_NAMED/GATE/README.md) |
| **DOMAIN** | ×8 | The eight parts of life | `TEMPLATED/tpl_domains.json`, `TEMPLATED/tpl_year.json`, the engine (worked out), the icon set, picture files and more | [00_NAMED/DOMAIN/](../Database/templates/by_axis/json/00_NAMED/DOMAIN/README.md) |
| **STAR** | ×19 | The nineteen stars | `TEMPLATED/tpl_stars.json`, `TEMPLATED/tpl_year.json`, `00_NAMED/STAR/stars.json` | [00_NAMED/STAR/](../Database/templates/by_axis/json/00_NAMED/STAR/README.md) |
| **STAR_KIND** | ×2 | Helping and testing stars | `TEMPLATED/tpl_stars.json` | [00_NAMED/STAR_KIND/](../Database/templates/by_axis/json/00_NAMED/STAR_KIND/README.md) |
| **STAR_FAMILY** | ×8 | The painting families of the stars | picture files | [00_NAMED/STAR_FAMILY/](../Database/templates/by_axis/json/00_NAMED/STAR_FAMILY/README.md) |
| **STRUCTURE** | ×11 | The eleven structures | `TEMPLATED/tpl_depth.json`, `00_NAMED/STRUCTURE/structures.json` | [00_NAMED/STRUCTURE/](../Database/templates/by_axis/json/00_NAMED/STRUCTURE/README.md) |
| **STRUCTURE_STATUS** | ×3 | Formed, strained, broken | `00_NAMED/STRUCTURE_STATUS/structure_status.json` | [00_NAMED/STRUCTURE_STATUS/](../Database/templates/by_axis/json/00_NAMED/STRUCTURE_STATUS/README.md) |
| **BOND** | ×6 | The bonds between branches | `00_NAMED/BOND/bonds.json` | [00_NAMED/BOND/](../Database/templates/by_axis/json/00_NAMED/BOND/README.md) |
| **LIFE_STAGE** | ×12 | The twelve life stages | `00_NAMED/LIFE_STAGE/life_stages.json` | [00_NAMED/LIFE_STAGE/](../Database/templates/by_axis/json/00_NAMED/LIFE_STAGE/README.md) |
| **CHART** | ×1 | The whole chart | the engine (worked out), code (`chaptersResolve.js`), code (`depthResolve.js`), code (`RunSequence.jsx`), code (`almanacResolve.js`) | [00_NAMED/CHART/](../Database/templates/by_axis/json/00_NAMED/CHART/README.md) |
| **CODEX_ENTRY** | ×8 | The entries of the Codex | `00_NAMED/CODEX_ENTRY/codex.json` | [00_NAMED/CODEX_ENTRY/](../Database/templates/by_axis/json/00_NAMED/CODEX_ENTRY/README.md) |

**Compounds of two or three classes (21).**

| Axis (archetype class) | Count | What its archetypes are | Where its content lives | Card and templates |
|---|---|---|---|---|
| **ELEMENT_PAIR_OTHER** | ×20 | Two different elements, in order (ELEMENT by ELEMENT) | `TEMPLATED/tpl_ladder.json` | [00_NAMED/ELEMENT_PAIR_OTHER/](../Database/templates/by_axis/json/00_NAMED/ELEMENT_PAIR_OTHER/README.md) |
| **ELEMENT·GOD·DIRECTION** | ×100 | God by Day Master element, to grow or to release (ELEMENT by GOD by DIRECTION) | inside the folder `ELEMENT_GOD`, `ELEMENT_GOD/*.json` | [ELEMENT_GOD/](../Database/templates/by_axis/json/ELEMENT_GOD/README.md) |
| **ELEMENT·PAIR·CARRY_STATE** | ×115 | Element pair by carry state (ELEMENT·PAIR by CARRY_STATE) | inside the folder `ELEMENT_PAIR`, `ELEMENT_PAIR/*.json` | [ELEMENT_PAIR/](../Database/templates/by_axis/json/ELEMENT_PAIR/README.md) |
| **STEM·ELEMENT** | ×50 | Day Master by energy element (STEM by ELEMENT) | picture files | [00_NAMED/STEM_ELEMENT/](../Database/templates/by_axis/json/00_NAMED/STEM_ELEMENT/README.md) |
| **ELEMENT·POLARITY** | ×10 | Element by polarity (ELEMENT by POLARITY) | picture files | [00_NAMED/ELEMENT_POLARITY/](../Database/templates/by_axis/json/00_NAMED/ELEMENT_POLARITY/README.md) |
| **STEM·MONTH** | ×120 | Day Master by birth month (STEM by BRANCH) | `TEMPLATED/tpl_depth.json`, the engine (worked out) | [00_NAMED/STEM_MONTH/](../Database/templates/by_axis/json/00_NAMED/STEM_MONTH/README.md) |
| **GOD·DOMAIN** | ×30 | God by the part of life it rules (GOD by DOMAIN) | `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | [00_NAMED/GOD_DOMAIN/](../Database/templates/by_axis/json/00_NAMED/GOD_DOMAIN/README.md) |
| **GOD·POSITION·DOMAIN** | ×160 | Seat by the part of life it rules (GOD·POSITION by DOMAIN) | inside the folder `POSITION`, `POSITION/*.json` | [POSITION/](../Database/templates/by_axis/json/POSITION/README.md) |
| **TG_PAIRING·DOMAIN** | ×18 | Pairing by the part of life it touches (TG_PAIRING by DOMAIN) | inside the folder `TG_PATTERN`, `TG_PATTERN/*.json` | [TG_PATTERN/](../Database/templates/by_axis/json/TG_PATTERN/README.md) |
| **STAR·GATE** | ×68 | Star by the gate it sits in (STAR by GATE) | `TEMPLATED/tpl_stars.json` | [00_NAMED/STAR_GATE/](../Database/templates/by_axis/json/00_NAMED/STAR_GATE/README.md) |
| **GOD·SHOWN** | ×30 | God by how it shows (GOD by SHOWN) | `TEMPLATED/tpl_depth.json` | [00_NAMED/GOD_SHOWN/](../Database/templates/by_axis/json/00_NAMED/GOD_SHOWN/README.md) |
| **GOD·SEEN_KIND** | ×20 | God seen plainly or carried inside (GOD by SEEN_KIND) | `TEMPLATED/tpl_depth.json` | [00_NAMED/GOD_SEEN_KIND/](../Database/templates/by_axis/json/00_NAMED/GOD_SEEN_KIND/README.md) |
| **DOMAIN·GATE** | ×21 | Part of life by a gate with no seat for it (DOMAIN by GATE) | `TEMPLATED/tpl_domains.json` | [00_NAMED/DOMAIN_GATE/](../Database/templates/by_axis/json/00_NAMED/DOMAIN_GATE/README.md) |
| **FAMILY·VOLUME** | ×25 | Function by amount (FAMILY by VOLUME) | `TEMPLATED/tpl_ladder.json` | [00_NAMED/FAMILY_VOLUME/](../Database/templates/by_axis/json/00_NAMED/FAMILY_VOLUME/README.md) |
| **FAMILY·LEVEL_BAND** | ×15 | Function by low, middle, high (FAMILY by LEVEL_BAND) | `TEMPLATED/tpl_ladder.json` | [00_NAMED/FAMILY_LEVEL_BAND/](../Database/templates/by_axis/json/00_NAMED/FAMILY_LEVEL_BAND/README.md) |
| **FAMILY·POLE** | ×15 | Function by grow, release, keep (FAMILY by POLE) | `TEMPLATED/tpl_ladder.json` | [00_NAMED/FAMILY_POLE/](../Database/templates/by_axis/json/00_NAMED/FAMILY_POLE/README.md) |
| **FAMILY·BRIDGE** | ×10 | Function by a bridging case (FAMILY by BRIDGE) | `TEMPLATED/tpl_ladder.json` | [00_NAMED/FAMILY_BRIDGE/](../Database/templates/by_axis/json/00_NAMED/FAMILY_BRIDGE/README.md) |
| **FAMILY·DIRECTION** | ×10 | Function by grow or release (FAMILY by DIRECTION) | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json` | [00_NAMED/FAMILY_DIRECTION/](../Database/templates/by_axis/json/00_NAMED/FAMILY_DIRECTION/README.md) |
| **FAMILY·GATE·DIRECTION** | ×40 | Function by gate, to grow or to release (FAMILY by GATE by DIRECTION) | `TEMPLATED/tpl_chapters.json` | [00_NAMED/FAMILY_GATE_DIRECTION/](../Database/templates/by_axis/json/00_NAMED/FAMILY_GATE_DIRECTION/README.md) |
| **FAMILY·DOMAIN·DIRECTION** | ×80 | Function by part of life, to grow or to release (FAMILY by DOMAIN by DIRECTION) | `TEMPLATED/tpl_chapters.json` | [00_NAMED/FAMILY_DOMAIN_DIRECTION/](../Database/templates/by_axis/json/00_NAMED/FAMILY_DOMAIN_DIRECTION/README.md) |
| **CONDITION·FAMILY** | ×12 | Condition by function (not the core) (CONDITION by FAMILY) | `TEMPLATED/tpl_now_line.json` | [00_NAMED/CONDITION_FAMILY/](../Database/templates/by_axis/json/00_NAMED/CONDITION_FAMILY/README.md) |

**Outcomes the engine works out (30).**

| Axis (archetype class) | Count | What its archetypes are | Where its content lives | Card and templates |
|---|---|---|---|---|
| **HEXAGRAM** | ×64 | The sixty-four hexagrams | `TEMPLATED/tpl_year.json`, the engine (worked out), `00_NAMED/HEXAGRAM/hexagrams.json` | [00_NAMED/HEXAGRAM/](../Database/templates/by_axis/json/00_NAMED/HEXAGRAM/README.md) |
| **LEVEL** | ×5 | The five levels of a measure | `00_NAMED/LEVEL/levels.json` | [00_NAMED/LEVEL/](../Database/templates/by_axis/json/00_NAMED/LEVEL/README.md) |
| **THREAD_STAND** | ×5 | The five stands on a thread | `00_NAMED/THREAD_STAND/thread_stands.json` | [00_NAMED/THREAD_STAND/](../Database/templates/by_axis/json/00_NAMED/THREAD_STAND/README.md) |
| **LIFT** | ×5 | The lift of a period | `00_NAMED/LIFT/lifts.json` | [00_NAMED/LIFT/](../Database/templates/by_axis/json/00_NAMED/LIFT/README.md) |
| **FAMILY·PERIOD·POLE** | ×13 | Function of a period's energy by grow, release, even (FAMILY by POLE) | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_year.json` | [00_NAMED/FAMILY_PERIOD_POLE/](../Database/templates/by_axis/json/00_NAMED/FAMILY_PERIOD_POLE/README.md) |
| **GROUND** | ×5 | The ground under a period's energy | `TEMPLATED/tpl_almanac.json` | [00_NAMED/GROUND/](../Database/templates/by_axis/json/00_NAMED/GROUND/README.md) |
| **GROUND·DIRECTION** | ×10 | Ground by grow or release (GROUND by DIRECTION) | `TEMPLATED/tpl_chapters.json` | [00_NAMED/GROUND_DIRECTION/](../Database/templates/by_axis/json/00_NAMED/GROUND_DIRECTION/README.md) |
| **NEED_STATE** | ×7 | What the chart needs | `TEMPLATED/tpl_type.json` | [00_NAMED/NEED_STATE/](../Database/templates/by_axis/json/00_NAMED/NEED_STATE/README.md) |
| **BRIDGE** | ×2 | The two bridging cases | `TEMPLATED/tpl_ladder.json` | [00_NAMED/BRIDGE/](../Database/templates/by_axis/json/00_NAMED/BRIDGE/README.md) |
| **STRENGTH_TEST_OUTCOME** | ×4 | The outcomes of the strength score | `TEMPLATED/tpl_codex_tests.json` | [00_NAMED/STRENGTH_TEST_OUTCOME/](../Database/templates/by_axis/json/00_NAMED/STRENGTH_TEST_OUTCOME/README.md) |
| **TEST_RESULT** | ×3 | The result of one strength test | `TEMPLATED/tpl_codex_tests.json` | [00_NAMED/TEST_RESULT/](../Database/templates/by_axis/json/00_NAMED/TEST_RESULT/README.md) |
| **STRUCTURE_RULE** | ×9 | The rule that named the structure | `TEMPLATED/tpl_depth.json` | [00_NAMED/STRUCTURE_RULE/](../Database/templates/by_axis/json/00_NAMED/STRUCTURE_RULE/README.md) |
| **STRUCTURE_STATE** | ×87 | The state of a structure (STRUCTURE by STRUCTURE_STATUS by BREAKER by BREAKER_DETAIL) | `TEMPLATED/tpl_depth.json` | [00_NAMED/STRUCTURE_STATE/](../Database/templates/by_axis/json/00_NAMED/STRUCTURE_STATE/README.md) |
| **SHOWN** | ×3 | Shown, rooted, hidden | `00_NAMED/SHOWN/shown.json` | [00_NAMED/SHOWN/](../Database/templates/by_axis/json/00_NAMED/SHOWN/README.md) |
| **BOND·GATE_SET** | ×41 | Bond by the gates it joins (BOND by GATE_SET) | `TEMPLATED/tpl_depth.json` | [00_NAMED/BOND_GATE_SET/](../Database/templates/by_axis/json/00_NAMED/BOND_GATE_SET/README.md) |
| **YEAR_REACTION** | ×14 | The reactions of a year | `00_NAMED/YEAR_REACTION/year_reactions.json` | [00_NAMED/YEAR_REACTION/](../Database/templates/by_axis/json/00_NAMED/YEAR_REACTION/README.md) |
| **YEAR_REACTION·FAMILY** | ×22 | Reaction by the function of the year's god (YEAR_REACTION by FAMILY) | `TEMPLATED/tpl_year.json` | [00_NAMED/YEAR_REACTION_FAMILY/](../Database/templates/by_axis/json/00_NAMED/YEAR_REACTION_FAMILY/README.md) |
| **YEAR_REACTION·FAMILY·STRENGTH** | ×42 | Reaction by function and strength (YEAR_REACTION·FAMILY by STRENGTH) | `TEMPLATED/tpl_year.json` | [00_NAMED/YEAR_REACTION_FAMILY_STRENGTH/](../Database/templates/by_axis/json/00_NAMED/YEAR_REACTION_FAMILY_STRENGTH/README.md) |
| **MEET_KIND** | ×4 | Rare meetings of a year sign | `TEMPLATED/tpl_year.json` | [00_NAMED/MEET_KIND/](../Database/templates/by_axis/json/00_NAMED/MEET_KIND/README.md) |
| **TURN_KIND·POLE** | ×9 | Turning month by grow, release, even (TURN_KIND by POLE) | `TEMPLATED/tpl_year.json` | [00_NAMED/TURN_KIND_POLE/](../Database/templates/by_axis/json/00_NAMED/TURN_KIND_POLE/README.md) |
| **DOMAIN_STATE** | ×4 | How a period touches a part of life | `00_NAMED/DOMAIN_STATE/domain_states.json` | [00_NAMED/DOMAIN_STATE/](../Database/templates/by_axis/json/00_NAMED/DOMAIN_STATE/README.md) |
| **EVENT_KIND** | ×6 | The six landings | `00_NAMED/EVENT_KIND/event_kinds.json` | [00_NAMED/EVENT_KIND/](../Database/templates/by_axis/json/00_NAMED/EVENT_KIND/README.md) |
| **EVENT_KIND·GATE** | ×24 | Landing by the gate it lands on (EVENT_KIND by GATE) | `TEMPLATED/tpl_almanac.json`, `TEMPLATED/tpl_chapters.json`, `TEMPLATED/tpl_depth.json`, `TEMPLATED/tpl_year.json` | [00_NAMED/EVENT_KIND_GATE/](../Database/templates/by_axis/json/00_NAMED/EVENT_KIND_GATE/README.md) |
| **LANDING** | ×25 | The lead landing of a period, or none (EVENT_KIND·GATE) | `TEMPLATED/tpl_year.json` | [00_NAMED/LANDING/](../Database/templates/by_axis/json/00_NAMED/LANDING/README.md) |
| **LEAD_KIND** | ×12 | What leads a period | `00_NAMED/LEAD_KIND/lead_kinds.json` | [00_NAMED/LEAD_KIND/](../Database/templates/by_axis/json/00_NAMED/LEAD_KIND/README.md) |
| **PILLAR_ECHO** | ×2 | The reader's own day comes back | `TEMPLATED/tpl_almanac.json` | [00_NAMED/PILLAR_ECHO/](../Database/templates/by_axis/json/00_NAMED/PILLAR_ECHO/README.md) |
| **PERIOD_LEAD** | ×37 | The lead of a period, in full (LEAD_KIND by GATE by MARK by STAR_DAY) | `TEMPLATED/tpl_almanac.json` | [00_NAMED/PERIOD_LEAD/](../Database/templates/by_axis/json/00_NAMED/PERIOD_LEAD/README.md) |
| **MARK** | ×5 | The marks of a reader's calendar | `TEMPLATED/tpl_almanac.json` | [00_NAMED/MARK/](../Database/templates/by_axis/json/00_NAMED/MARK/README.md) |
| **STAR_DAY** | ×8 | The stars of a passing day | `TEMPLATED/tpl_almanac.json` | [00_NAMED/STAR_DAY/](../Database/templates/by_axis/json/00_NAMED/STAR_DAY/README.md) |
| **DAY_SIGN** | ×8 | The signs of a day's lead | the icon set | [00_NAMED/DAY_SIGN/](../Database/templates/by_axis/json/00_NAMED/DAY_SIGN/README.md) |

**Classes of the calendar (4).**

| Axis (archetype class) | Count | What its archetypes are | Where its content lives | Card and templates |
|---|---|---|---|---|
| **ANIMAL** | ×12 | The twelve animals | `00_NAMED/ANIMAL/animals.json` | [00_NAMED/ANIMAL/](../Database/templates/by_axis/json/00_NAMED/ANIMAL/README.md) |
| **PERIOD** | ×3 | Day, month, year | the engine (worked out) | [00_NAMED/PERIOD/](../Database/templates/by_axis/json/00_NAMED/PERIOD/README.md) |
| **TIME_SPAN** | ×5 | Chapter, decade, year, month, day | the engine (worked out) | [00_NAMED/TIME_SPAN/](../Database/templates/by_axis/json/00_NAMED/TIME_SPAN/README.md) |
| **LUNAR_SIDE** | ×2 | Lunar New Year before or after 立春 | `TEMPLATED/tpl_year.json` | [00_NAMED/LUNAR_SIDE/](../Database/templates/by_axis/json/00_NAMED/LUNAR_SIDE/README.md) |

**Classes of two charts (5).**

| Axis (archetype class) | Count | What its archetypes are | Where its content lives | Card and templates |
|---|---|---|---|---|
| **TIE** | ×7 | How two branches stand | `00_NAMED/TIE/ties.json` | [00_NAMED/TIE/](../Database/templates/by_axis/json/00_NAMED/TIE/README.md) |
| **ELEMENT_PAIR_UNORDERED** | ×15 | Two Day Master elements, in either order (ELEMENT by ELEMENT) | `TEMPLATED/tpl_compat.json` | [00_NAMED/ELEMENT_PAIR_UNORDERED/](../Database/templates/by_axis/json/00_NAMED/ELEMENT_PAIR_UNORDERED/README.md) |
| **PAIR_RELATION** | ×5 | How one element stands to the other | `TEMPLATED/tpl_compat.json`, `00_NAMED/PAIR_RELATION/pair_relations.json` | [00_NAMED/PAIR_RELATION/](../Database/templates/by_axis/json/00_NAMED/PAIR_RELATION/README.md) |
| **COMPAT_ART** | ×11 | The picture class of a pair (ELEMENT by ELEMENT) | picture files | [00_NAMED/COMPAT_ART/](../Database/templates/by_axis/json/00_NAMED/COMPAT_ART/README.md) |
| **PAIR** | ×1 | The pair of charts | the engine (worked out) | [00_NAMED/PAIR/](../Database/templates/by_axis/json/00_NAMED/PAIR/README.md) |

<!-- GENERATED:datamap:rea01_named END -->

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
| The authored values themselves | `Elementum_App/src/content/` (runtime truth). The profile page of April 2026 is not a twin of the code: it is a record, archived on 2026-12-07 (ruling Q17) at `Reading/Database/_archive/elementum_profile_database.html`, deleted on 10 December 2026 (B31) and held in git history (last in `b4be8eb8`) |

## Document Metadata

| | |
|---|---|
| **Document** | REA_01 — The Compound Archetype System (overview / front door) |
| **Version** | 2.3 · 2026-12-05 (the owner named 76 classes of the data variable map in a table under the taxonomy, made from the map's source). Before: 2.2 · 2026-09-21 (Construct column refreshed to the ruled state per axis; 2.1 · 2026-07-30 taxonomy finalized) |
| **Status** | OWNS the axis taxonomy normatively (owner-finalized 2026-07-30); the prose sections are orientation |
| **Audience** | Anyone entering the reading library cold |

## Addendum 2026-12-04 · The axes of the data variable map

The data variable map (REA_03, rebuilt 2026-12-04 for the Beta 1 design) traced every field of the UI to its variable and its axis family. It found classes of archetypes this document did not name, and classes it names that the code no longer keys content by. The list below is written by `Elementum_App/tools/build-data-var-map.mjs` from `Reading/Database/datamap/axes.json`. The full catalogue, with the basis, the proof and the members of every axis, is REA_03 M3. The taxonomy table was left as it was finalized until 2026-12-05, when the owner named 76 of these classes in the table "The axes of the map, named on 2026-12-05" under it. That table is made from the map's source, so a change to `Reading/Database/datamap/axes.json` rewrites its rows on the next run of the map tool.

<!-- GENERATED:datamap:rea01 START -->
<!-- Made by Elementum_App/tools/build-data-var-map.mjs from Reading/Database/datamap/ (source hash a5af2f4f28f8). Do not edit between the marks. -->

The map of 2026-12-04 holds 133 axes: 122 live and 11 obsolete. 101 of the live ones had no folder of their own in the station and no name in this document. On 2026-12-05 the owner named 76 of them in the table under the taxonomy. 25 are still new.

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

**Axes that were written and needed only a name and a home, named on 2026-12-05 (76).** Each has a row in the table under the taxonomy, "The axes of the map, named on 2026-12-05". Their content stays where it lives.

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
