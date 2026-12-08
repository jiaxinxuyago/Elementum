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
| Members | `bijian_year_stem`, `bijian_year_branch`, `bijian_month_stem`, `bijian_month_branch`, `bijian_day_branch`, `bijian_hour_stem`, `bijian_hour_branch`, `jiecai_year_stem`, `jiecai_year_branch`, `jiecai_month_stem`, `jiecai_month_branch`, `jiecai_day_branch`, `jiecai_hour_stem`, `jiecai_hour_branch`, `shishen_year_stem`, `shishen_year_branch`, `shishen_month_stem`, `shishen_month_branch`, `shishen_day_branch`, `shishen_hour_stem`, `shishen_hour_branch`, `shangguan_year_stem`, `shangguan_year_branch`, `shangguan_month_stem`, `shangguan_month_branch`, `shangguan_day_branch`, `shangguan_hour_stem`, `shangguan_hour_branch`, `piancai_year_stem`, `piancai_year_branch`, `piancai_month_stem`, `piancai_month_branch`, `piancai_day_branch`, `piancai_hour_stem`, `piancai_hour_branch`, `zhengcai_year_stem`, `zhengcai_year_branch`, `zhengcai_month_stem`, `zhengcai_month_branch`, `zhengcai_day_branch`, `zhengcai_hour_stem`, `zhengcai_hour_branch`, `qisha_year_stem`, `qisha_year_branch`, `qisha_month_stem`, `qisha_month_branch`, `qisha_day_branch`, `qisha_hour_stem`, `qisha_hour_branch`, `zhengguan_year_stem`, `zhengguan_year_branch`, `zhengguan_month_stem`, `zhengguan_month_branch`, `zhengguan_day_branch`, `zhengguan_hour_stem`, `zhengguan_hour_branch`, `pianyin_year_stem`, `pianyin_year_branch`, `pianyin_month_stem`, `pianyin_month_branch`, `pianyin_day_branch`, `pianyin_hour_stem`, `pianyin_hour_branch`, `zhengyin_year_stem`, `zhengyin_year_branch`, `zhengyin_month_stem`, `zhengyin_month_branch`, `zhengyin_day_branch`, `zhengyin_hour_stem`, `zhengyin_hour_branch` |
| Basis | 十神 by 宫位: the same god reads differently in each seat (the day branch speaks of the partner, the month pillar of work, the year pillar of roots, the hour pillar of what comes after). Ten gods by seven seats. |
| Proof of the count | src/content/positions.js · POSITION_READINGS:57. 10 gods x 7 seats = 70 |
| Station folder | `by_axis/json/POSITION/` |
| Folder of its templates | `by_axis/json/POSITION/` |
| Status | live |
| Flags | `AXIS_CHANGED`: REA_03 section 1 gives POSITION ×7. The folder POSITION holds 70 files, god by seat. The map names the compound GOD_POSITION and keeps POSITION for the seven seats (ruling 1). |
| Part of | `GOD_POSITION_DOMAIN` |

## Variables homed here (3)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`POSITION.term`](../../../by_variable/md/term.md) | Seat name (the god at the gate) | text.vocab | GOD·POSITION × 70 | 1 | 1 | 70 | 70 | 0 | live | this folder: `POSITION/*.json`, key `term`. Also in: content/positions.js:47 positionTerm (builds the 70 names from the persona name of the god and the gate name. The app reads this code copy until its B26 batch switches the screen.). components/reading/positionsResolve.js:59 positionTerm (the call that names each seat of the chart) | guidance.domain.how, guidance.domain.locked, guidance.domain.seats, profile.chart |
| [`POSITION.term_zh`](../../../by_variable/md/term_zh.md) | Seat name in Chinese | text.vocab | GOD·POSITION × 70 | 1 | 1 | 70 | 70 | 0 | live | this folder: `POSITION/*.json`, key `term_zh`. Also in: content/positions.js:49 positionZh (builds the 70 names from the god and SLOTS[].zh. The app reads this code copy until its B26 batch switches the screen.). components/reading/positionsResolve.js:60 positionZh (the call that names each seat of the chart) | profile.chart |
| [`POSITION.domains`](../../../by_variable/md/domains.md) | The parts of life a seat rules | text.vocab | GOD·POSITION × 70 | 3 | 1 | 160 | 160 | 0 | live | this folder: `POSITION/*.json`, key `domains` | profile.chart |

## New since the Beta 1 design (0)

None. The old map named every variable of this class.

## Obsolete here (10)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `POSITION.defline` | variable | written_no_page | 70 | POSITION/*.json · candidates.defline | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). settled from the code: static: its readers are JourneyStage.jsx:1143 and :1554, the older energy page and its seats list, which have no door with the switch on (the new energy page has two tiles, EP1) |   |
| `POSITION.reading` | variable | written_no_page | 70 | POSITION/*.json · candidates.reading | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: 16 variants drawn only with the switch off. 3 seen with it on in the first walk, never in the deep walk |   |
| `POSITION.teaser` | variable | written_no_page | 70 | POSITION/*.json · candidates.teaser | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). settled from the code: static: its reader is JourneyStage.jsx:1143, the older energy page, which has no door with the switch on. A walk matched 1 of 70 strings, which reads as a chance match |   |
| `POSITION.domain_readings` | variable | written_no_page | 160 | POSITION/*.json · candidates.domain_readings | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.relations` | variable | written_no_page | 70 | POSITION/*.json · candidates.relations | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.turn_catalyst` | variable | written_no_page | 70 | POSITION/*.json · candidates.turn_catalyst | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.turn_friction` | variable | written_no_page | 70 | POSITION/*.json · candidates.turn_friction | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.shadow_line` | variable | written_no_page | 70 | POSITION/*.json · candidates.shadow_line | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.health_line` | variable | written_no_page | 70 | POSITION/*.json · candidates.health_line | Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. Written, and no page of the new design draws it (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `POSITION.life_chapter` | variable | held_empty | 0 | POSITION/*.json · candidates.life_chapter | The field is held in the station and holds no text in any file. No page of the new design reads it. |   |

## Classes held inside this folder (2)

The files of this folder also hold the content of 2 other classes. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `POSITION` | The seven seats | 7 | EXISTS, held in POSITION | 1 |
| `GOD_POSITION_DOMAIN` | Seat by the part of life it rules | 160 | NAMED in REA_01, held in POSITION | 1 |

### AXIS · POSITION × 7: The seven seats

**Existing class, held inside the folder `POSITION`.** The class has no folder of its own, because its data sits in the files of this folder. Its one variable sits in the files of this folder.

|   |   |
|---|---|
| Axis | `POSITION`, shown as POSITION |
| Name | The seven seats |
| Kind | primitive |
| Count | 7 |
| Members | `year_stem`, `year_branch`, `month_stem`, `month_branch`, `day_branch`, `hour_stem`, `hour_branch` |
| Basis | 宫位: the seven seats a god can hold. The stems of the year, month and hour, and the four branches. The day stem is the Day Master and holds no god. |
| Proof of the count | src/content/positions.js · SLOTS:37. engine/calculator.js POS_WEIGHTS has the same 7: yearStem, yearBranch, monthStem, monthBranch, dayBranch, hourStem, hourBranch |
| Station folder | none of its own. Its data sits in the files of `by_axis/json/POSITION/` |
| Folder of its templates | `by_axis/json/POSITION/` |
| Status | live |
| Flags | none |
| Part of | `GOD_POSITION` |

#### Variables homed here (1)

##### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`POSITION.slot_zh`](../../../by_variable/md/slot_zh.md) | Seat in Chinese (年干 and the like) | text.vocab | POSITION × 7 | 10 | 1 | 70 | 70 | 0 | live | this folder: `POSITION/*.json`, key `slot_zh`. Also in: content/positions.js:37 SLOTS[].zh (the seven seat names. The app reads this code copy until its B26 batch switches the screen.). components/reading/positionsResolve.js:55 slotZh (each seat of the chart takes slot.zh) | profile.chart |

#### New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`POSITION.slot_zh`](../../../by_variable/md/slot_zh.md) (text.vocab, live): Seat in Chinese (年干 and the like)

#### Obsolete here (15)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `ore.POSITION.domains_round1_retired_2026-10-21.in_candidates` | variable | retired_ore | 407 | POSITION/*.json · __ore.domains_round1_retired_2026-10-21 | DOM-1 round-1 text replaced by the round-2 revisions (owner B4 A; R2 A 2026-10-21). Kept per the station law: retired text goes to __ore. | the live field POSITION.domain_climb. the live field POSITION.reading. the live field POSITION.defline |
| `ore.POSITION.retired_2026-10-21_section_audit.in_candidates` | variable | retired_ore | 53 | POSITION/*.json · __ore.retired_2026-10-21_section_audit | owner 2026-10-17 B4 A (land round 2, re-audit By position); R2 A 2026-10-21 | the live field POSITION.domain_climb. the live field POSITION.reading. the live field POSITION.defline |
| `ore.POSITION.retired_2026-11-14_rulings_round.in_candidates` | variable | retired_ore | 410 | POSITION/*.json · __ore.retired_2026-11-14_rulings_round | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field POSITION.domain_climb |
| `ore.POSITION.retired_2026-11-29_humanized.in_candidates` | variable | retired_ore | 569 | POSITION/*.json · __ore.retired_2026-11-29_humanized | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_readings. the live field POSITION.health_line. the live field POSITION.relations. the live field POSITION.shadow_line. the live field POSITION.turn_catalyst. the live field POSITION.turn_friction |
| `ore.POSITION.retired_2026-11-29_unshown.in_candidates` | variable | retired_ore | 70 | POSITION/*.json · __ore.retired_2026-11-29_unshown | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.life_chapter |
| `ore.POSITION.retired_2026-11-29_reaudit.in_candidates` | variable | retired_ore | 177 | POSITION/*.json · __ore.retired_2026-11-29_reaudit | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_climb. the live field POSITION.domain_readings. the live field POSITION.relations. the live field POSITION.health_line. the live field POSITION.teaser. the live field POSITION.turn_catalyst |
| `ore.POSITION.retired_2026-11-29_au.in_candidates` | variable | retired_ore | 766 | POSITION/*.json · __ore.retired_2026-11-29_au | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_climb. the live field POSITION.domain_readings. the live field POSITION.defline. the live field POSITION.relations. the live field POSITION.health_line. the live field POSITION.teaser |
| `ore.POSITION.retired_2026-12-03_beta1_batch.in_candidates` | variable | retired_ore | 484 | POSITION/*.json · __ore.retired_2026-12-03_beta1_batch | Beta 1 content audit 2026-11-30, the Domains rewrite batch, ruling P-1 (DOM-006); owner AD-ALL A and CS-ALL A, 2026-12-01 | the live field POSITION.domain_climb. the live field POSITION.reading. the live field POSITION.domain_readings. the live field POSITION.shadow_line. the live field POSITION.turn_friction. the live field POSITION.turn_catalyst |
| `ore.POSITION.retired_2026-11-14_dom_p1.in_candidates` | variable | retired_ore | 48 | POSITION/*.json · __ore.retired_2026-11-14_dom_p1 | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field POSITION.domain_climb |
| `ore.POSITION.retired_2026-11-29_dom_p2.in_candidates` | variable | retired_ore | 51 | POSITION/*.json · __ore.retired_2026-11-29_dom_p2 | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.domain_climb. the live field POSITION.reading |
| `ore.POSITION.retired_2026-12-01_beta1_audit.in_candidates` | variable | retired_ore | 8 | POSITION/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK S-006 | the live field POSITION.turn_catalyst. the live field POSITION.domain_climb. the live field POSITION.health_line. the live field POSITION.reading. the live field POSITION.relations. the live field POSITION.teaser |
| `ore.POSITION.retired_2026-11-14_p0_wording.in_candidates` | variable | retired_ore | 22 | POSITION/*.json · __ore.retired_2026-11-14_p0_wording | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field POSITION.teaser. the live field POSITION.domain_readings. the live field POSITION.relations |
| `ore.POSITION.retired_2026-11-29_dom_fw2.in_candidates` | variable | retired_ore | 7 | POSITION/*.json · __ore.retired_2026-11-29_dom_fw2 | owner H1 A, H2 A (2026-11-29) and the Domains sample DOM-H1–H5: whole sentences in which the reader acts, one picture kept, meaning unchanged | the live field POSITION.teaser. the live field POSITION.turn_catalyst |
| `ore.POSITION.retired_2026-12-04_beta1_rescore.in_candidates` | variable | retired_ore | 222 | POSITION/*.json · __ore.retired_2026-12-04_beta1_rescore | Domains corrective batch of 2026-12-04 (re-score rules 1 to 10): 359 rows were written again in the station, 222 of them in POSITION. The set holds each line as it read before the batch (commit 1832055). | the live field POSITION.reading. the live field POSITION.domain_climb. the live field POSITION.domain_readings. the live field POSITION.turn_friction. the live field POSITION.health_line. the live field POSITION.teaser. the live field POSITION.relations. the live field POSITION.turn_catalyst. the live field POSITION.shadow_line |
| `ore.POSITION.retired_2026-12-04_beta1_final.in_candidates` | variable | retired_ore | 206 | POSITION/*.json · __ore.retired_2026-12-04_beta1_final | Domains final pass of 2026-12-04 (the Hour era and the decade "You" gate rules): 429 rows were written again in the station, 206 of them in POSITION. The set holds each line as it read before the pass (commit c961787). | the live field POSITION.teaser. the live field POSITION.domain_climb. the live field POSITION.domain_readings. the live field POSITION.reading. the live field POSITION.relations. the live field POSITION.health_line. the live field POSITION.turn_catalyst. the live field POSITION.turn_friction. the live field POSITION.shadow_line |

### AXIS NAMED IN REA_01 · GOD·POSITION·DOMAIN × 160: Seat by the part of life it rules

**Named in REA_01, held inside the folder `POSITION`.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it is. Its one variable sits in the files of this folder. It gets no second folder: one class keeps one home.

|   |   |
|---|---|
| Axis | `GOD_POSITION_DOMAIN`, shown as GOD·POSITION·DOMAIN |
| Name | Seat by the part of life it rules |
| Kind | compound |
| Count | 160 |
| Made of | `GOD_POSITION` × 70, `DOMAIN` × 8 |
| Cells cut | 400 cut of 560: a seat rules two or three of the eight parts of life (POSITION.domains holds 160 names) |
| Members | `bijian_year_stem_Family`, `bijian_year_stem_Social`, `bijian_year_branch_Family`, `bijian_year_branch_Growth`, `bijian_month_stem_Career`, `bijian_month_stem_Social`, `bijian_month_branch_Career`, `bijian_month_branch_Growth`, `bijian_day_branch_Love`, `bijian_day_branch_Social`, `bijian_hour_stem_Family`, `bijian_hour_stem_Growth`, `bijian_hour_branch_Family`, `bijian_hour_branch_Growth`, `jiecai_year_stem_Wealth`, `jiecai_year_stem_Social`, `jiecai_year_branch_Wealth`, `jiecai_year_branch_Family`, `jiecai_month_stem_Career`, `jiecai_month_stem_Social`, `jiecai_month_branch_Career`, `jiecai_month_branch_Wealth`, `jiecai_month_branch_Social`, `jiecai_day_branch_Wealth`, `jiecai_day_branch_Love`, `jiecai_hour_stem_Wealth`, `jiecai_hour_stem_Growth`, `jiecai_hour_branch_Wealth`, `jiecai_hour_branch_Family`, `shishen_year_stem_Social`, `shishen_year_stem_Health`, `shishen_year_branch_Family`, `shishen_year_branch_Health`, `shishen_month_stem_Career`, `shishen_month_stem_Social`, `shishen_month_branch_Career`, `shishen_month_branch_Health`, `shishen_day_branch_Love`, `shishen_day_branch_Family`, `shishen_day_branch_Health`, `shishen_hour_stem_Career`, `shishen_hour_stem_Family`, `shishen_hour_branch_Family`, `shishen_hour_branch_Health`, `shangguan_year_stem_Social`, `shangguan_year_stem_Mind`, `shangguan_year_branch_Family`, `shangguan_year_branch_Growth`, `shangguan_month_stem_Career`, `shangguan_month_stem_Social`, `shangguan_month_branch_Career`, `shangguan_month_branch_Mind`, `shangguan_day_branch_Love`, `shangguan_day_branch_Mind`, `shangguan_hour_stem_Career`, `shangguan_hour_stem_Growth`, `shangguan_hour_branch_Family`, `shangguan_hour_branch_Mind`, `piancai_year_stem_Wealth`, `piancai_year_stem_Family`, `piancai_year_branch_Wealth`, `piancai_year_branch_Family`, `piancai_month_stem_Career`, `piancai_month_stem_Wealth`, `piancai_month_stem_Social`, `piancai_month_branch_Career`, `piancai_month_branch_Wealth`, `piancai_day_branch_Wealth`, `piancai_day_branch_Love`, `piancai_day_branch_Social`, `piancai_hour_stem_Wealth`, `piancai_hour_stem_Growth`, `piancai_hour_branch_Wealth`, `piancai_hour_branch_Family`, `zhengcai_year_stem_Wealth`, `zhengcai_year_stem_Family`, `zhengcai_year_branch_Wealth`, `zhengcai_year_branch_Family`, `zhengcai_month_stem_Career`, `zhengcai_month_stem_Wealth`, `zhengcai_month_branch_Career`, `zhengcai_month_branch_Wealth`, `zhengcai_day_branch_Love`, `zhengcai_day_branch_Family`, `zhengcai_hour_stem_Wealth`, `zhengcai_hour_stem_Family`, `zhengcai_hour_branch_Wealth`, `zhengcai_hour_branch_Family`, `zhengcai_hour_branch_Health`, `qisha_year_stem_Career`, `qisha_year_stem_Social`, `qisha_year_branch_Family`, `qisha_year_branch_Health`, `qisha_year_branch_Growth`, `qisha_month_stem_Career`, `qisha_month_stem_Social`, `qisha_month_branch_Career`, `qisha_month_branch_Health`, `qisha_day_branch_Love`, `qisha_day_branch_Health`, `qisha_hour_stem_Career`, `qisha_hour_stem_Family`, `qisha_hour_stem_Growth`, `qisha_hour_branch_Family`, `qisha_hour_branch_Health`, `qisha_hour_branch_Growth`, `zhengguan_year_stem_Family`, `zhengguan_year_stem_Social`, `zhengguan_year_branch_Family`, `zhengguan_year_branch_Growth`, `zhengguan_month_stem_Career`, `zhengguan_month_stem_Social`, `zhengguan_month_branch_Career`, `zhengguan_month_branch_Social`, `zhengguan_month_branch_Growth`, `zhengguan_day_branch_Love`, `zhengguan_day_branch_Family`, `zhengguan_hour_stem_Career`, `zhengguan_hour_stem_Family`, `zhengguan_hour_stem_Social`, `zhengguan_hour_branch_Family`, `zhengguan_hour_branch_Growth`, `pianyin_year_stem_Social`, `pianyin_year_stem_Mind`, `pianyin_year_branch_Family`, `pianyin_year_branch_Mind`, `pianyin_year_branch_Growth`, `pianyin_month_stem_Career`, `pianyin_month_stem_Mind`, `pianyin_month_branch_Career`, `pianyin_month_branch_Mind`, `pianyin_month_branch_Growth`, `pianyin_day_branch_Love`, `pianyin_day_branch_Mind`, `pianyin_hour_stem_Career`, `pianyin_hour_stem_Mind`, `pianyin_hour_stem_Growth`, `pianyin_hour_branch_Family`, `pianyin_hour_branch_Mind`, `pianyin_hour_branch_Growth`, `zhengyin_year_stem_Family`, `zhengyin_year_stem_Mind`, `zhengyin_year_branch_Family`, `zhengyin_year_branch_Health`, `zhengyin_year_branch_Growth`, `zhengyin_month_stem_Career`, `zhengyin_month_stem_Social`, `zhengyin_month_stem_Mind`, `zhengyin_month_branch_Career`, `zhengyin_month_branch_Mind`, `zhengyin_month_branch_Growth`, `zhengyin_day_branch_Love`, `zhengyin_day_branch_Family`, `zhengyin_day_branch_Health`, `zhengyin_hour_stem_Family`, `zhengyin_hour_stem_Mind`, `zhengyin_hour_stem_Growth`, `zhengyin_hour_branch_Family`, `zhengyin_hour_branch_Health`, `zhengyin_hour_branch_Mind` |
| Basis | A god in a seat speaks to two or three parts of life: those the god rules that the seat can carry. |
| Proof of the count | src/content/positions.js · POSITION_READINGS:57 |
| Station folder | `by_axis/json/POSITION/` |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/POSITION/` |
| Status | live |
| Flags | none |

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

## Keys in this folder's files (2)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `POSITION.gate` | `GOD_POSITION` | 70 | the gate of the seat (year, month, day, hour): positionsResolve.js groups seats by it |
| `POSITION.slot_kind` | `GOD_POSITION` | 70 | stem or branch: positions.js SLOTS |

## Retired sets (15)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 15 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (5)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`POSITION.term.template.json`](POSITION.term.template.json) | [`POSITION.term`](../../../by_variable/md/term.md) | `GOD_POSITION` | 70 | 70 | 0 | 0 | 0 |
| [`POSITION.term_zh.template.json`](POSITION.term_zh.template.json) | [`POSITION.term_zh`](../../../by_variable/md/term_zh.md) | `GOD_POSITION` | 70 | 70 | 0 | 0 | 0 |
| [`POSITION.slot_zh.template.json`](POSITION.slot_zh.template.json) | [`POSITION.slot_zh`](../../../by_variable/md/slot_zh.md) | `POSITION` | 70 | 70 | 0 | 0 | 0 |
| [`POSITION.domains.template.json`](POSITION.domains.template.json) | [`POSITION.domains`](../../../by_variable/md/domains.md) | `GOD_POSITION` | 210 | 160 | 0 | 0 | 50 |
| [`POSITION.domain_climb.template.json`](POSITION.domain_climb.template.json) | [`POSITION.domain_climb`](../../../by_variable/md/domain_climb.md) | `GOD_POSITION_DOMAIN` | 800 | 620 | 0 | 0 | 180 |
