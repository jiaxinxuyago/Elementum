# AXIS · GOD × 10: The ten gods

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 5 of its 6 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `GOD`, shown as GOD |
| Name | The ten gods |
| Kind | primitive |
| Count | 10 |
| Members | `比肩`, `劫财`, `食神`, `伤官`, `偏财`, `正财`, `七杀`, `正官`, `偏印`, `正印` |
| Basis | 十神: what a stem is to the Day Master, by the relation of the two elements and by polarity. 比肩, 劫财, 食神, 伤官, 偏财, 正财, 七杀, 正官, 偏印, 正印. |
| Proof of the count | src/engine/almanac/index.js · GOD_ID:36. also content/k2.js GOD_FN (10 keys), content/tgNames.js TG_PERSONA (10). calculator.js getTenGod returns one of the 10 |
| Station folder | `by_axis/json/GOD/` |
| Folder of its templates | `by_axis/json/GOD/` |
| Status | live |
| Flags | none |
| Part of | `ELEMENT_GOD`, `GOD_POSITION`, `ELEMENT_GOD_DIRECTION`, `GOD_DOMAIN`, `GOD_SHOWN`, `GOD_SEEN_KIND` |

## Variables homed here (6)

### Text (6)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`GOD.persona_name`](../../../by_variable/md/persona_name.md) | Persona name of a god | text.vocab | GOD × 10 | 1 | 1 | 10 | 10 | 0 | live | this folder: `GOD/*.json`, key `persona_name` | guidance.blueprint.runs, guidance.blueprint.season, guidance.blueprint.seen, guidance.blueprint.structure, guidance.blueprint.unseen, guidance.domain.decade and 9 more |
| [`GOD.adj_catalyst`](../../../by_variable/md/adj_catalyst.md) | Three trait words of a god, to grow (fallback) | text.vocab | GOD × 10 | 3 | 1 | 30 | 30 | 0 | dormant | this folder: `GOD/*.json`, key `adj_catalyst` | no page |
| [`GOD.adj_friction`](../../../by_variable/md/adj_friction.md) | Three trait words of a god, to release (fallback) | text.vocab | GOD × 10 | 3 | 1 | 30 | 30 | 0 | dormant | this folder: `GOD/*.json`, key `adj_friction` | no page |
| [`tpl_depth · GOD · missing`](../../../by_variable/md/tpl_depth.GOD.missing.md) | Missing god line | text.reading | GOD × 10 | 1 | 1 | 10 | 10 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["GOD bijian · missing"] and its family` | guidance.blueprint.runs |
| [`code.depthResolve.GLOSS`](../../../by_variable/md/gloss.md) | Short gloss of a god, printed inside reading lines | text.vocab | GOD × 10 | 1 | 1 | 10 | 10 | 0 | dormant | this folder: `GOD/*.json`, key `gloss`. Also in: components/reading/depthResolve.js:43 GLOSS (The app reads this code copy until its B26 batch switches the screen.) | no page |
| [`code.facesContent.PERSONA_READING`](../../../by_variable/md/persona_reading.md) | Persona reading sent to the Mentor | text.reading | GOD × 10 | 5 | 1 | 50 | 50 | 0 | live | this folder: `GOD/*.json`, key `persona_reading`. Also in: content/reading/facesContent.js:73 PERSONA_READING (The app reads this code copy until its B26 batch switches the screen.) | guidance.mentor |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_depth · GOD · missing`](../../../by_variable/md/tpl_depth.GOD.missing.md) (text.reading, live): Missing god line
- [`code.depthResolve.GLOSS`](../../../by_variable/md/gloss.md) (text.vocab, dormant): Short gloss of a god, printed inside reading lines

## Obsolete here (38)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `GOD.domains` | variable | old_design_only | 30 | GOD/*.json · candidates.domains | Drawn only where the design switch is off. To be deleted on release (ruling 11). settled from the code: vocabulary of the older seats list (Savings, Steady love, Self-reliance): its one reader is journeyData.js:768 for JourneyStage.jsx:1590, which has no door with the switch on (QA2 B5) |   |
| `GOD.definition_line` | variable | old_design_only | 10 | GOD/*.json · candidates.definition_line | Drawn only where the design switch is off. To be deleted on release (ruling 11). settled from the code: its two readers are off the new design: journey/DomainsViews.jsx:190 sits in DomainPage, rendered only when DOMAINS_V2 is true (JourneyStage.jsx:120 sets it false), and journeyData.js:765 feeds the older seats list (JourneyStage.jsx:1586). The one string a walk matched is a run a decade line also holds (QA2 B5) |   |
| `GOD.charge` | variable | written_no_page | 10 | GOD/*.json · candidates.charge | Written, and no page of the new design draws it (ruling 11). settled from the code: no table in src holds it and no file reads it. The ten words are common words (QA S3) |   |
| `GOD.pole_catalyst` | variable | old_design_only | 10 | GOD/*.json · candidates.pole_catalyst | Drawn only where the design switch is off. To be deleted on release (ruling 11). short labels only: 7 of 10 seen with the switch off, 5 with it on |   |
| `GOD.pole_friction` | variable | written_no_page | 10 | GOD/*.json · candidates.pole_friction | Written, and no page of the new design draws it (ruling 11). settled from the code: no page reader: the model carries it and only the dev bar prints it |   |
| `GOD.face_kw` | variable | written_no_page | 30 | GOD/*.json · candidates.face_kw | Written, and no page of the new design draws it (ruling 11). settled from the code: no page reader: the model row carries faceKw and no page prints it |   |
| `GOD.face_teaser` | variable | old_design_only | 10 | GOD/*.json · candidates.face_teaser | Drawn only where the design switch is off. To be deleted on release (ruling 11). settled from the code: static: its reader is the older energy page and its seats list (JourneyStage.jsx), which have no door with the switch on |   |
| `GOD.family_brief` | variable | written_no_page | 10 | GOD/*.json · candidates.family_brief | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: FAMILY_BRIEF is exported by content/reading and imported by no screen |   |
| `GOD.family_clause` | variable | written_no_page | 10 | GOD/*.json · candidates.family_clause | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: FAMILY_CLAUSE is exported by content/reading and imported by no screen |   |
| `GOD.family_element` | variable | written_no_page | 20 | GOD/*.json · candidates.family_element | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: FAMILY_ELEMENT is exported by content/reading and imported by no screen. A walk matched 1 of 20 strings, which reads as a chance match |   |
| `code.archetypeSource.TG_CARD_DATA` | variable | written_no_page | 247 | src/content/archetypeSource.js | Written, and no page of the new design draws it (ruling 11). read by dashboard/EnergyManualScreen.jsx:72 (route app-manual, no door) and by reading/readingResolve.js resolveEnergyReading, which no file calls |   |
| `code.facesContent.FACE_CARD` | variable | written_no_page | 10 | src/content/reading/facesContent.js | Written, and no page of the new design draws it (ruling 11). kw and teaser are station text. ruleT and ruleB are named by no file outside content/reading |   |
| `code.facesContent.PERSONA_DOMAINS` | variable | written_no_page | 13 | src/content/reading/facesContent.js | Written, and no page of the new design draws it (ruling 11). no importer: exported by content/reading/index.js and named by no other file |   |
| `ore.GOD.note.in_candidates` | variable | retired_ore | 10 | GOD/*.json · __ore.note | TG corpus — the K2 generation source (kept per REA_03 §2.4) A note only, not content. |   |
| `ore.GOD.rulingRealm.in_candidates` | variable | retired_ore | 20 | GOD/*.json · __ore.rulingRealm | Retired content, kept in the station. |   |
| `ore.GOD.chips.in_candidates` | variable | retired_ore | 50 | GOD/*.json · __ore.chips | Retired content, kept in the station. |   |
| `ore.GOD.gifts.in_candidates` | variable | retired_ore | 30 | GOD/*.json · __ore.gifts | Retired content, kept in the station. |   |
| `ore.GOD.shadows.in_candidates` | variable | retired_ore | 30 | GOD/*.json · __ore.shadows | Retired content, kept in the station. |   |
| `ore.GOD.hiddenDynamic.in_candidates` | variable | retired_ore | 10 | GOD/*.json · __ore.hiddenDynamic | Retired content, kept in the station. |   |
| `ore.GOD.outputs.in_candidates` | variable | retired_ore | 60 | GOD/*.json · __ore.outputs | Retired content, kept in the station. |   |
| `ore.GOD.frictions.in_candidates` | variable | retired_ore | 60 | GOD/*.json · __ore.frictions | Retired content, kept in the station. |   |
| `ore.GOD.domainSignatures.in_candidates` | variable | retired_ore | 80 | GOD/*.json · __ore.domainSignatures | Retired content, kept in the station. |   |
| `ore.GOD.sixRelations.in_candidates` | variable | retired_ore | 0 | GOD/*.json · __ore.sixRelations | Retired content, kept in the station. |   |
| `ore.GOD.retired_2026-09-20_evaluation_rulings.in_candidates` | variable | retired_ore | 10 | GOD/*.json · __ore.retired_2026-09-20_evaluation_rulings | Retired content, kept in the station. | the live field GOD.definition_line |
| `ore.GOD.domains_round1_retired_2026-10-21.in_candidates` | variable | retired_ore | 99 | GOD/*.json · __ore.domains_round1_retired_2026-10-21 | DOM-1 round-1 text replaced by the round-2 revisions (owner B4 A; R2 A 2026-10-21). Kept per the station law: retired text goes to __ore. | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-10-21_section_audit.in_candidates` | variable | retired_ore | 24 | GOD/*.json · __ore.retired_2026-10-21_section_audit | owner 2026-10-17 B4 A (land round 2, re-audit By position); R2 A 2026-10-21 | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-11-14_rulings_round.in_candidates` | variable | retired_ore | 120 | GOD/*.json · __ore.retired_2026-11-14_rulings_round | owner 2026-11-14: R1–R17, G1, MN all A (Domains + Blueprint section audit) | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-11-29_reaudit.in_candidates` | variable | retired_ore | 13 | GOD/*.json · __ore.retired_2026-11-29_reaudit | owner AU-1 to AU-16 A (2026-11-29, the re-audit's rulings; the MINOR findings ride with each family); owner 2026-11-30 "All sixteen now" | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-11-29_au.in_candidates` | variable | retired_ore | 83 | GOD/*.json · __ore.retired_2026-11-29_au | owner AU-1 to AU-16 A (2026-11-29, the re-audit's rulings; the MINOR findings ride with each family); owner 2026-11-30 "All sixteen now" | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-12-03_beta1_batch.in_candidates` | variable | retired_ore | 35 | GOD/*.json · __ore.retired_2026-12-03_beta1_batch | Beta 1 content audit 2026-11-30, the Domains rewrite batch, ruling AU-5 (D-003) (DOM-421); owner AD-ALL A and CS-ALL A, 2026-12-01 | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-12-01_beta1_audit.in_candidates` | variable | retired_ore | 3 | GOD/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK X-027 | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-11-29_fw3` | variable | retired_ore | 1 | GOD/*.json · __ore.retired_2026-11-29_fw3 | owner AU-1 to AU-16 A (2026-11-29, the re-audit's rulings; the MINOR findings ride with each family); owner 2026-11-30 "All sixteen now" |   |
| `ore.GOD.retired_2026-11-29_humanized.in_candidates` | variable | retired_ore | 1 | GOD/*.json · __ore.retired_2026-11-29_humanized | owner AU-1 to AU-16 A (2026-11-29, the re-audit's rulings; the MINOR findings ride with each family); owner 2026-11-30 "All sixteen now" | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-09-20_batch3.in_candidates` | variable | retired_ore | 3 | GOD/*.json · __ore.retired_2026-09-20_batch3 | Retired content, kept in the station. | the live field GOD.domains |
| `ore.GOD.retired_2026-12-04_beta1_rescore.in_candidates` | variable | retired_ore | 2 | GOD/*.json · __ore.retired_2026-12-04_beta1_rescore | Domains corrective batch of 2026-12-04 (re-score rules 1 to 10): 359 rows were written again in the station, 2 of them in GOD. The set holds each line as it read before the batch (commit 1832055). | the live field GOD.decade_lines |
| `ore.GOD.retired_2026-12-04_beta1_final.in_candidates` | variable | retired_ore | 102 | GOD/*.json · __ore.retired_2026-12-04_beta1_final | Domains final pass of 2026-12-04 (the Hour era and the decade "You" gate rules): 429 rows were written again in the station, 102 of them in GOD. The set holds each line as it read before the pass (commit c961787). | the live field GOD.decade_lines |
| `image.persona_painting` | image | image_unused | 0 | Elementum_App/public/concept-arts/personas/{god}.png | static: PERSONA_ART is drawn where EJ_LIVE and not DP2 (JourneyStage.jsx:1483). 0 of 10 files exist. ASR-2 A: the persona seal slot is hidden. |   |
| `GOD.keyword` | variable | written_no_page | 10 | GOD/*.json · candidates.keyword | Written, and no page of the new design draws it (rulings 1 and 11). Its only reader is the block WHO RUNS IT of the older domains section of an energy (components/journey/JourneyStage.jsx:1578 to 1581, the journey screen elsec with the part dom), which is the obsolete page legacy.energy.domains: no door of the new design opens it. The base had it as read with no reader named. |   |

## Classes held inside this folder (1)

The files of this folder also hold the content of one other class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `GOD_DOMAIN_PERIOD_SIDE` | God by part of life, helping or heavy | 60 | NEW, to write, held in GOD | 3 |

### NEW AXIS, CONTENT TO WRITE · GOD·DOMAIN·PERIOD_SIDE × 60: God by part of life, helping or heavy

**New axis, held inside the folder `GOD`.** The class had no name of its own. 1 of its 3 variables sit in the files of this folder. The tables below say where the others live. It gets no second folder: one class keeps one home.

|   |   |
|---|---|
| Axis | `GOD_DOMAIN_PERIOD_SIDE`, shown as GOD·DOMAIN·PERIOD_SIDE |
| Name | God by part of life, helping or heavy |
| Kind | compound |
| Count | 60 |
| Made of | `GOD_DOMAIN` × 30, `PERIOD_SIDE` × 2 |
| Members | `比肩.Family.helping`, `比肩.Family.heavy`, `比肩.Social.helping`, `比肩.Social.heavy`, `比肩.Growth.helping`, `比肩.Growth.heavy`, `劫财.Career.helping`, `劫财.Career.heavy`, `劫财.Wealth.helping`, `劫财.Wealth.heavy`, `劫财.Social.helping`, `劫财.Social.heavy`, `食神.Career.helping`, `食神.Career.heavy`, `食神.Family.helping`, `食神.Family.heavy`, `食神.Health.helping`, `食神.Health.heavy`, `伤官.Career.helping`, `伤官.Career.heavy`, `伤官.Social.helping`, `伤官.Social.heavy`, `伤官.Mind.helping`, `伤官.Mind.heavy`, `偏财.Wealth.helping`, `偏财.Wealth.heavy`, `偏财.Family.helping`, `偏财.Family.heavy`, `偏财.Social.helping`, `偏财.Social.heavy`, `正财.Career.helping`, `正财.Career.heavy`, `正财.Wealth.helping`, `正财.Wealth.heavy`, `正财.Family.helping`, `正财.Family.heavy`, `七杀.Career.helping`, `七杀.Career.heavy`, `七杀.Health.helping`, `七杀.Health.heavy`, `七杀.Growth.helping`, `七杀.Growth.heavy`, `正官.Career.helping`, `正官.Career.heavy`, `正官.Family.helping`, `正官.Family.heavy`, `正官.Social.helping`, `正官.Social.heavy`, `偏印.Career.helping`, `偏印.Career.heavy`, `偏印.Mind.helping`, `偏印.Mind.heavy`, `偏印.Growth.helping`, `偏印.Growth.heavy`, `正印.Family.helping`, `正印.Family.heavy`, `正印.Health.helping`, `正印.Health.heavy`, `正印.Mind.helping`, `正印.Mind.heavy` |
| Basis | A god's period (a decade, a month, a day) read for one part of life it rules, as a period the chart welcomes or one that weighs on it. |
| Proof of the count | src/components/reading/domainsResolve.js · decadePole:74. Engine: main run: all 120 decade lines met (60 cells in two tenses), and all 120 day and month pairs |
| Station folder | `by_axis/json/GOD/` |
| Folder of its templates | `by_axis/json/GOD/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder of its own in the station and no name in REA_01: its content is held today inside the folder GOD (ruling 55). To write: 1 of its 3 variables wait for content a ruling asks for (CBR-2 A).<br>`SPECIAL_FAMILY`: One of its parts is computed for the period (PERIOD_SIDE). |

#### Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`tpl_almanac · GOD · month_line`](../../../by_variable/md/tpl_almanac.GOD.month_line.md) | planned | 60 | 0 | 60 | CBR-2 A | Month line for a part of life (the fuller line) |

#### Variables homed here (3)

##### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`GOD.decade_lines`](../../../by_variable/md/decade_lines.md) | Decade line of a god for a part of life | text.reading | GOD·DOMAIN·PERIOD_SIDE × 60 | 2 | 1 | 120 | 120 | 0 | live | this folder: `GOD/*.json`, key `decade_lines` | guidance.domain.decade |
| [`tpl_almanac · GOD · favours`](../../../by_variable/md/tpl_almanac.GOD.favours.md) | Part-of-life pair for a day and a month (lean into, ease over) | text.reading | GOD·DOMAIN·PERIOD_SIDE × 60 | 2 | 1 | 120 | 120 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["GOD bijian · favours.day.Family.heavy"] and its family` | almanac.day.cond.measures, almanac.day.sits.lands, almanac.month.lands.domains |
| [`tpl_almanac · GOD · month_line`](../../../by_variable/md/tpl_almanac.GOD.month_line.md) | Month line for a part of life (the fuller line) | text.reading | GOD·DOMAIN·PERIOD_SIDE × 60 | 1 | 1 | 60 | 0 | 60 | planned | station: `TEMPLATED/tpl_almanac.json`, key `to be written (60 new units)` | almanac.month.lands.domains |

#### New since the Beta 1 design (3)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`GOD.decade_lines`](../../../by_variable/md/decade_lines.md) (text.reading, live): Decade line of a god for a part of life
- [`tpl_almanac · GOD · favours`](../../../by_variable/md/tpl_almanac.GOD.favours.md) (text.reading, live): Part-of-life pair for a day and a month (lean into, ease over)
- [`tpl_almanac · GOD · month_line`](../../../by_variable/md/tpl_almanac.GOD.month_line.md) (text.reading, planned): Month line for a part of life (the fuller line)

#### Obsolete here (0)

None.

## Keys in this folder's files (1)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `GOD.ruling_domains` | `GOD` | 10 | the three parts of life a god rules: engine/almanac/index.js RULING and k2.js GOD_RULING_DOMAINS steer every domain lookup |

## Retired sets (23)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 23 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (9)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`GOD.persona_name.template.json`](GOD.persona_name.template.json) | [`GOD.persona_name`](../../../by_variable/md/persona_name.md) | `GOD` | 10 | 10 | 0 | 0 | 0 |
| [`GOD.adj_catalyst.template.json`](GOD.adj_catalyst.template.json) | [`GOD.adj_catalyst`](../../../by_variable/md/adj_catalyst.md) | `GOD` | 30 | 30 | 0 | 0 | 0 |
| [`GOD.adj_friction.template.json`](GOD.adj_friction.template.json) | [`GOD.adj_friction`](../../../by_variable/md/adj_friction.md) | `GOD` | 30 | 30 | 0 | 0 | 0 |
| [`GOD.decade_lines.template.json`](GOD.decade_lines.template.json) | [`GOD.decade_lines`](../../../by_variable/md/decade_lines.md) | `GOD_DOMAIN_PERIOD_SIDE` | 120 | 120 | 0 | 0 | 0 |
| [`tpl_almanac.GOD.favours.template.json`](tpl_almanac.GOD.favours.template.json) | [`tpl_almanac · GOD · favours`](../../../by_variable/md/tpl_almanac.GOD.favours.md) | `GOD_DOMAIN_PERIOD_SIDE` | 120 | 120 | 0 | 0 | 0 |
| [`tpl_depth.GOD.missing.template.json`](tpl_depth.GOD.missing.template.json) | [`tpl_depth · GOD · missing`](../../../by_variable/md/tpl_depth.GOD.missing.md) | `GOD` | 10 | 10 | 0 | 0 | 0 |
| [`tpl_almanac.GOD.month_line.template.json`](tpl_almanac.GOD.month_line.template.json) | [`tpl_almanac · GOD · month_line`](../../../by_variable/md/tpl_almanac.GOD.month_line.md) | `GOD_DOMAIN_PERIOD_SIDE` | 60 | 0 | 0 | 60 | 0 |
| [`code.depthResolve.GLOSS.template.json`](code.depthResolve.GLOSS.template.json) | [`code.depthResolve.GLOSS`](../../../by_variable/md/gloss.md) | `GOD` | 10 | 10 | 0 | 0 | 0 |
| [`code.facesContent.PERSONA_READING.template.json`](code.facesContent.PERSONA_READING.template.json) | [`code.facesContent.PERSONA_READING`](../../../by_variable/md/persona_reading.md) | `GOD` | 50 | 50 | 0 | 0 | 0 |
