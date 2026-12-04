# AXIS · GOD·POSITION × 70: God by seat

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. Its 3 variables all sit in the files of this folder. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `GOD_POSITION`, shown as GOD·POSITION |
| Name | God by seat |
| Kind | compound |
| Count | 70 |
| Made of | `GOD` × 10, `POSITION` × 7 |
| Members | 70 members: GOD × POSITION. Samples: `bijian_year_stem`, `bijian_year_branch`, `bijian_month_stem`, `zhengyin_hour_branch` |
| Basis | 十神 by 宫位: the same god reads differently in each seat (the day branch speaks of the partner, the month pillar of work, the year pillar of roots, the hour pillar of what comes after). Ten gods by seven seats. |
| Proof of the count | src/content/positions.js · POSITION_READINGS:57. 10 gods x 7 seats = 70 |
| Station folder | `by_axis/json/POSITION/` |
| Status | live |
| Flags | `AXIS_CHANGED`: REA_03 section 1 gives POSITION ×7. The folder POSITION holds 70 files, god by seat. The map names the compound GOD_POSITION and keeps POSITION for the seven seats (ruling 1). |
| Part of | `GOD_POSITION_DOMAIN` |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`POSITION.term`](../../../by_variable/md/term.md) | Seat name (the god at the gate) | text.vocab | GOD·POSITION × 70 | 1 | 1 | 70 | 70 | 0 | live | code: `src/content/positions.js`, positionTerm (line 47), called at components/reading/positionsResolve.js:59. Station twin no code reads: `POSITION/*.json`, key `term` | guidance.domain.how, guidance.domain.locked, guidance.domain.seats, profile.chart |
| [`POSITION.term_zh`](../../../by_variable/md/term_zh.md) | Seat name in Chinese | text.vocab | GOD·POSITION × 70 | 1 | 1 | 70 | 70 | 0 | live | code: `src/content/positions.js`, positionZh (line 49), called at components/reading/positionsResolve.js:60. Station twin no code reads: `POSITION/*.json`, key `term_zh` | profile.chart |
| [`POSITION.domains`](../../../by_variable/md/domains.md) | The parts of life a seat rules | text.vocab | GOD·POSITION × 70 | 3 | 1 | 160 | 160 | 0 | live | this folder: `POSITION/*.json`, key `domains` | profile.chart |

## New since the Beta 1 design (0)

None. The old map named every variable of this class.

## Obsolete here (10)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `POSITION.defline` | variable | written_no_page | 70 | POSITION/*.json · candidates.defline | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). settled from the code: static: its readers are JourneyStage.jsx:1138 and :1549, the older energy page and its seats list, which have no door with the switch on (the new energy page has two tiles, EP1) |   |
| `POSITION.reading` | variable | written_no_page | 70 | POSITION/*.json · candidates.reading | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: 16 variants drawn only with the switch off. 3 seen with it on in the first walk, never in the deep walk |   |
| `POSITION.teaser` | variable | written_no_page | 70 | POSITION/*.json · candidates.teaser | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). settled from the code: static: its reader is JourneyStage.jsx:1138, the older energy page, which has no door with the switch on. A walk matched 1 of 70 strings, which reads as a chance match |   |
| `POSITION.domain_readings` | variable | written_no_page | 160 | POSITION/*.json · candidates.domain_readings | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.relations` | variable | written_no_page | 70 | POSITION/*.json · candidates.relations | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.turn_catalyst` | variable | written_no_page | 70 | POSITION/*.json · candidates.turn_catalyst | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.turn_friction` | variable | written_no_page | 70 | POSITION/*.json · candidates.turn_friction | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.shadow_line` | variable | written_no_page | 70 | POSITION/*.json · candidates.shadow_line | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.health_line` | variable | written_no_page | 70 | POSITION/*.json · candidates.health_line | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.life_chapter` | variable | held_empty | 0 | POSITION/*.json · candidates.life_chapter | The field is held in the station and holds no text in any file. No page of the new design reads it. |   |

## Classes held inside this folder (1)

The files of this folder also hold the content of one finer class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `GOD_POSITION_DOMAIN` | Seat by the part of life it rules | 160 | NEW, to home, held in POSITION | 1 |

### NEW AXIS, WRITTEN, NEEDS A HOME · GOD·POSITION·DOMAIN × 160: Seat by the part of life it rules

**New axis, held inside the folder `POSITION`.** The class had no name of its own. Its one variable sits in the files of this folder. It gets no second folder: one class keeps one home.

|   |   |
|---|---|
| Axis | `GOD_POSITION_DOMAIN`, shown as GOD·POSITION·DOMAIN |
| Name | Seat by the part of life it rules |
| Kind | compound |
| Count | 160 |
| Made of | `GOD_POSITION` × 70, `DOMAIN` × 8 |
| Cells cut | 400 cut of 560: a seat rules two or three of the eight parts of life (POSITION.domains holds 160 names) |
| Members | GOD_POSITION × DOMAIN, less the cells cut |
| Basis | A god in a seat speaks to two or three parts of life: those the god rules that the seat can carry. |
| Proof of the count | src/content/positions.js · POSITION_READINGS:57 |
| Station folder | `by_axis/json/POSITION/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder of its own in the station and no name in REA_01: its content is held today inside the folder POSITION (ruling 55). To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

#### Variables homed here (1)

##### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`POSITION.domain_climb`](../../../by_variable/md/domain_climb.md) | Seat reading for a part of life (headline, recognition, lived, ahead, past) | text.reading | GOD·POSITION·DOMAIN × 160 | 5 | 1 | 620 | 620 | 0 | live | this folder: `POSITION/*.json`, key `domain_climb` | guidance.domain.how, guidance.domain.open, guidance.domain.seats, guidance.domains |

#### New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`POSITION.domain_climb`](../../../by_variable/md/domain_climb.md) (text.reading, live): Seat reading for a part of life (headline, recognition, lived, ahead, past)

#### Obsolete here (0)

None.

## Other classes with content in this folder's files (1)

These variables are keyed by another axis of the map and their content sits in this folder's files.

| File | Variable | Type | Axis and count | Units | Written | Missing | Status |
|---|---|---|---|---|---|---|---|
| `POSITION/*.json` (a station twin no code reads) | [`POSITION.slot_zh`](../../../by_variable/md/slot_zh.md) | text.vocab | POSITION × 7 | 7 | 7 | 0 | live |

## Obsolete rows of other classes in this folder's files (13)

Retired keys and sets that sit in this folder's files and are keyed by an axis this card does not head. Nothing is deleted.

| Id | Axis | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `ore.POSITION.domains_round1_retired_2026-10-21.in_candidates` | `POSITION` | retired_ore | 407 | POSITION/*.json · __ore.domains_round1_retired_2026-10-21 | DOM-1 round-1 text replaced by the round-2 revisions (owner B4 A; R2 A 2026-10-21). Kept per the station law: retired text goes to __ore. | the live field POSITION.domain_climb. the live field POSITION.reading. the live field POSITION.defline |
| `ore.POSITION.retired_2026-10-21_section_audit.in_candidates` | `POSITION` | retired_ore | 53 | POSITION/*.json · __ore.retired_2026-10-21_section_audit | owner 2026-10-17 B4 A (land round 2, re-audit By position); R2 A 2026-10-21 | the live field POSITION.domain_climb. the live field POSITION.reading. the live field POSITION.defline |
| `ore.POSITION.retired_2026-11-14_rulings_round.in_candidates` | `POSITION` | retired_ore | 410 | POSITION/*.json · __ore.retired_2026-11-14_rulings_round | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field POSITION.domain_climb |
| `ore.POSITION.retired_2026-11-29_humanized.in_candidates` | `POSITION` | retired_ore | 569 | POSITION/*.json · __ore.retired_2026-11-29_humanized | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_readings. the live field POSITION.health_line. the live field POSITION.relations. the live field POSITION.shadow_line. the live field POSITION.turn_catalyst. the live field POSITION.turn_friction |
| `ore.POSITION.retired_2026-11-29_unshown.in_candidates` | `POSITION` | retired_ore | 70 | POSITION/*.json · __ore.retired_2026-11-29_unshown | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.life_chapter |
| `ore.POSITION.retired_2026-11-29_reaudit.in_candidates` | `POSITION` | retired_ore | 177 | POSITION/*.json · __ore.retired_2026-11-29_reaudit | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_climb. the live field POSITION.domain_readings. the live field POSITION.relations. the live field POSITION.health_line. the live field POSITION.teaser. the live field POSITION.turn_catalyst |
| `ore.POSITION.retired_2026-11-29_au.in_candidates` | `POSITION` | retired_ore | 766 | POSITION/*.json · __ore.retired_2026-11-29_au | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_climb. the live field POSITION.domain_readings. the live field POSITION.defline. the live field POSITION.relations. the live field POSITION.health_line. the live field POSITION.teaser |
| `ore.POSITION.retired_2026-12-03_beta1_batch.in_candidates` | `POSITION` | retired_ore | 484 | POSITION/*.json · __ore.retired_2026-12-03_beta1_batch | Beta 1 content audit 2026-11-30, the Domains rewrite batch, ruling P-1 (DOM-006); owner AD-ALL A and CS-ALL A, 2026-12-01 | the live field POSITION.domain_climb. the live field POSITION.reading. the live field POSITION.domain_readings. the live field POSITION.shadow_line. the live field POSITION.turn_friction. the live field POSITION.turn_catalyst |
| `ore.POSITION.retired_2026-11-14_dom_p1.in_candidates` | `POSITION` | retired_ore | 48 | POSITION/*.json · __ore.retired_2026-11-14_dom_p1 | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field POSITION.domain_climb |
| `ore.POSITION.retired_2026-11-29_dom_p2.in_candidates` | `POSITION` | retired_ore | 51 | POSITION/*.json · __ore.retired_2026-11-29_dom_p2 | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_climb. the live field POSITION.reading |
| `ore.POSITION.retired_2026-12-01_beta1_audit.in_candidates` | `POSITION` | retired_ore | 8 | POSITION/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK S-006 | the live field POSITION.turn_catalyst. the live field POSITION.domain_climb. the live field POSITION.health_line. the live field POSITION.reading. the live field POSITION.relations. the live field POSITION.teaser |
| `ore.POSITION.retired_2026-11-14_p0_wording.in_candidates` | `POSITION` | retired_ore | 22 | POSITION/*.json · __ore.retired_2026-11-14_p0_wording | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field POSITION.teaser. the live field POSITION.domain_readings. the live field POSITION.relations |
| `ore.POSITION.retired_2026-11-29_dom_fw2.in_candidates` | `POSITION` | retired_ore | 7 | POSITION/*.json · __ore.retired_2026-11-29_dom_fw2 | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.teaser. the live field POSITION.turn_catalyst |

## Keys in this folder's files (2)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `POSITION.gate` | `GOD_POSITION` | 70 | the gate of the seat (year, month, day, hour): positionsResolve.js groups seats by it |
| `POSITION.slot_kind` | `GOD_POSITION` | 70 | stem or branch: positions.js SLOTS |

## Retired sets (13)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 13 sets are listed in [`_ORE_FILES.md`](_ORE_FILES.md). That list is read from the station.
