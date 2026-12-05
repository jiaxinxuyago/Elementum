# AXIS · ELEMENT·GOD × 50: God by the Day Master's element

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. Its 2 variables all sit in the files of this folder. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `ELEMENT_GOD`, shown as ELEMENT·GOD |
| Name | God by the Day Master's element |
| Kind | compound |
| Count | 50 |
| Made of | `ELEMENT` × 5, `GOD` × 10 |
| Members | `木_比肩`, `木_劫财`, `木_食神`, `木_伤官`, `木_偏财`, `木_正财`, `木_七杀`, `木_正官`, `木_偏印`, `木_正印`, `火_比肩`, `火_劫财`, `火_食神`, `火_伤官`, `火_偏财`, `火_正财`, `火_七杀`, `火_正官`, `火_偏印`, `火_正印`, `土_比肩`, `土_劫财`, `土_食神`, `土_伤官`, `土_偏财`, `土_正财`, `土_七杀`, `土_正官`, `土_偏印`, `土_正印`, `金_比肩`, `金_劫财`, `金_食神`, `金_伤官`, `金_偏财`, `金_正财`, `金_七杀`, `金_正官`, `金_偏印`, `金_正印`, `水_比肩`, `水_劫财`, `水_食神`, `水_伤官`, `水_偏财`, `水_正财`, `水_七杀`, `水_正官`, `水_偏印`, `水_正印` |
| Basis | 十神 by 日主五行: the element a god takes is fixed by the Day Master's element, so each god is written once for each of the five. |
| Proof of the count | src/content/k2.js · K2_CELLS:77 |
| Station folder | `by_axis/json/ELEMENT_GOD/` |
| Folder of its templates | `by_axis/json/ELEMENT_GOD/` |
| Status | live |
| Flags | none |
| Note | REA_03 section 1 marks ELEMENT·GOD Planned. It is written 50 of 50 and drawn. |

## Still to write (1)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`ELEMENT_GOD.edge_latent`](../../../by_variable/md/ELEMENT_GOD.edge_latent.md) | planned | 50 | 0 | 50 | CBR-3 A | Edge lead for an energy to grow that the chart holds thin or absent |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`ELEMENT_GOD.edge`](../../../by_variable/md/edge.md) | The edge of a god (lead, three parts of life, measure) | text.reading | ELEMENT·GOD × 50 | 5 | 1 | 250 | 250 | 0 | live | this folder: `ELEMENT_GOD/*.json`, key `edge` | reading.energy.fn.where |
| [`ELEMENT_GOD.edge_latent`](../../../by_variable/md/ELEMENT_GOD.edge_latent.md) | Edge lead for an energy to grow that the chart holds thin or absent | text.reading | ELEMENT·GOD × 50 | 1 | 1 | 50 | 0 | 50 | planned | this folder: `ELEMENT_GOD/*.json`, key `edge (a new key, to be written)` | reading.energy.fn.where |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`ELEMENT_GOD.edge`](../../../by_variable/md/edge.md) (text.reading, live): The edge of a god (lead, three parts of life, measure)
- [`ELEMENT_GOD.edge_latent`](../../../by_variable/md/ELEMENT_GOD.edge_latent.md) (text.reading, planned): Edge lead for an energy to grow that the chart holds thin or absent

## Obsolete here (11)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `ELEMENT_GOD.structural_interaction` | variable | written_no_page | 50 | ELEMENT_GOD/*.json · candidates.structural_interaction | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: K2_CELLS does not carry the field and no file names it |   |
| `ELEMENT_GOD.k2_overview` | variable | written_no_page | 50 | ELEMENT_GOD/*.json · candidates.k2_overview | Written, and no page of the new design draws it (ruling 11). settled from the code: no reader: journeyData.js reads fnReading, adj, edge, functional and domain_readings of a cell, never overview |   |
| `ELEMENT_GOD.k2_functional` | variable | old_design_only | 50 | ELEMENT_GOD/*.json · candidates.k2_functional | Drawn only where the design switch is off. To be deleted on release (ruling 11). text walk: drawn with the switch off, never with it on |   |
| `ELEMENT_GOD.k2_domain_readings` | variable | old_design_only | 150 | ELEMENT_GOD/*.json · candidates.k2_domain_readings | Drawn only where the design switch is off. To be deleted on release (ruling 11). text walk: 39 variants drawn only with the switch off. 1 seen with it on in the first walk, never in the deep walk |   |
| `ELEMENT_GOD.k2_card` | variable | held_empty | 0 | ELEMENT_GOD/*.json · candidates.k2_card | The field is held in the station and holds no text in any file. No page of the new design reads it. |   |
| `ore.ELEMENT_GOD.retired_2026-11-29_humanized` | variable | retired_ore | 206 | ELEMENT_GOD/*.json · __ore.retired_2026-11-29_humanized | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) | the live field ELEMENT_GOD.k2_domain_readings. the live field ELEMENT_GOD.k2_functional. the live field ELEMENT_GOD.fn_reading |
| `ore.ELEMENT_GOD.retired_2026-09-20_batch3.in_candidates` | variable | retired_ore | 13 | ELEMENT_GOD/*.json · __ore.retired_2026-09-20_batch3 | Retired content, kept in the station. | the live field ELEMENT_GOD.k2_domain_readings. the live field ELEMENT_GOD.fn_reading. the live field ELEMENT_GOD.k2_functional |
| `ore.ELEMENT_GOD.retired_2026-11-14_fw1` | variable | retired_ore | 11 | ELEMENT_GOD/*.json · __ore.retired_2026-11-14_fw1 | owner 2026-11-14: FW1 A (fate words rewritten as how to use what the reader has; BIZ_07 pillar 3, PL2 A) |   |
| `ore.ELEMENT_GOD.retired_2026-12-01_beta1_audit` | variable | retired_ore | 1 | ELEMENT_GOD/*.json · __ore.retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK DM-T13 | the live field ELEMENT_GOD.edge |
| `ore.ELEMENT_GOD.retired_2026-09-20_nurture.in_candidates` | variable | retired_ore | 4 | ELEMENT_GOD/*.json · __ore.retired_2026-09-20_nurture | Retired content, kept in the station. | the live field ELEMENT_GOD.k2_domain_readings |
| `ore.ELEMENT_GOD.retired_2026-11-29_fw3` | variable | retired_ore | 2 | ELEMENT_GOD/*.json · __ore.retired_2026-11-29_fw3 | owner 2026-11-29: HS1 A (the humanized-language pass; H1 A, H2 A) |   |

## Classes held inside this folder (1)

The files of this folder also hold the content of one other class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

| Axis | Name | Count | State | Variables |
|---|---|---|---|---|
| `ELEMENT_GOD_DIRECTION` | God by Day Master element, to grow or to release | 100 | NEW, to home, held in ELEMENT_GOD | 2 |

### NEW AXIS, WRITTEN, NEEDS A HOME · ELEMENT·GOD·DIRECTION × 100: God by Day Master element, to grow or to release

**New axis, held inside the folder `ELEMENT_GOD`.** The class had no name of its own. Its 2 variables all sit in the files of this folder. It gets no second folder: one class keeps one home.

|   |   |
|---|---|
| Axis | `ELEMENT_GOD_DIRECTION`, shown as ELEMENT·GOD·DIRECTION |
| Name | God by Day Master element, to grow or to release |
| Kind | compound |
| Count | 100 |
| Made of | `ELEMENT` × 5, `GOD` × 10, `DIRECTION` × 2 |
| Members | `wood_比肩_grow`, `wood_比肩_release`, `wood_劫财_grow`, `wood_劫财_release`, `wood_食神_grow`, `wood_食神_release`, `wood_伤官_grow`, `wood_伤官_release`, `wood_偏财_grow`, `wood_偏财_release`, `wood_正财_grow`, `wood_正财_release`, `wood_七杀_grow`, `wood_七杀_release`, `wood_正官_grow`, `wood_正官_release`, `wood_偏印_grow`, `wood_偏印_release`, `wood_正印_grow`, `wood_正印_release`, `fire_比肩_grow`, `fire_比肩_release`, `fire_劫财_grow`, `fire_劫财_release`, `fire_食神_grow`, `fire_食神_release`, `fire_伤官_grow`, `fire_伤官_release`, `fire_偏财_grow`, `fire_偏财_release`, `fire_正财_grow`, `fire_正财_release`, `fire_七杀_grow`, `fire_七杀_release`, `fire_正官_grow`, `fire_正官_release`, `fire_偏印_grow`, `fire_偏印_release`, `fire_正印_grow`, `fire_正印_release`, `earth_比肩_grow`, `earth_比肩_release`, `earth_劫财_grow`, `earth_劫财_release`, `earth_食神_grow`, `earth_食神_release`, `earth_伤官_grow`, `earth_伤官_release`, `earth_偏财_grow`, `earth_偏财_release`, `earth_正财_grow`, `earth_正财_release`, `earth_七杀_grow`, `earth_七杀_release`, `earth_正官_grow`, `earth_正官_release`, `earth_偏印_grow`, `earth_偏印_release`, `earth_正印_grow`, `earth_正印_release`, `metal_比肩_grow`, `metal_比肩_release`, `metal_劫财_grow`, `metal_劫财_release`, `metal_食神_grow`, `metal_食神_release`, `metal_伤官_grow`, `metal_伤官_release`, `metal_偏财_grow`, `metal_偏财_release`, `metal_正财_grow`, `metal_正财_release`, `metal_七杀_grow`, `metal_七杀_release`, `metal_正官_grow`, `metal_正官_release`, `metal_偏印_grow`, `metal_偏印_release`, `metal_正印_grow`, `metal_正印_release`, `water_比肩_grow`, `water_比肩_release`, `water_劫财_grow`, `water_劫财_release`, `water_食神_grow`, `water_食神_release`, `water_伤官_grow`, `water_伤官_release`, `water_偏财_grow`, `water_偏财_release`, `water_正财_grow`, `water_正财_release`, `water_七杀_grow`, `water_七杀_release`, `water_正官_grow`, `water_正官_release`, `water_偏印_grow`, `water_偏印_release`, `water_正印_grow`, `water_正印_release` |
| Basis | 十神 by 日主五行, read as 喜 or 忌: the same god is a gift where the chart grows its element and a cost where the chart must release it. |
| Proof of the count | src/content/k2.js · K2_CELLS:77. Engine: dense run: 100 of 100 cells met (catalyst and friction) |
| Station folder | `by_axis/json/ELEMENT_GOD/` |
| Folder of its templates | `by_axis/json/ELEMENT_GOD/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder of its own in the station and no name in REA_01: its content is held today inside the folder ELEMENT_GOD (ruling 55). To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Note | Held inside the ELEMENT_GOD files as the two keys catalyst and friction. Named ELEMENT_GOD_POLE before ruling 28. |

#### Variables homed here (2)

##### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`ELEMENT_GOD.adj_chips`](../../../by_variable/md/adj_chips.md) | Three trait chips of a god | text.vocab | ELEMENT·GOD·DIRECTION × 100 | 3 | 1 | 300 | 300 | 0 | dormant | this folder: `ELEMENT_GOD/*.json`, key `adj_chips` | no page |
| [`ELEMENT_GOD.fn_reading`](../../../by_variable/md/fn_reading.md) | Function reading of a god (define line and the three-angle ledger) | text.reading | ELEMENT·GOD·DIRECTION × 100 | 13 | 1 | 1,300 | 1,300 | 0 | live | this folder: `ELEMENT_GOD/*.json`, key `fn_reading` | revelation.story.energy, reading.energy, reading.energy.fn.keywords, reading.energy.fn.open |

#### New since the Beta 1 design (0)

None. The old map named every variable of this class.

#### Obsolete here (0)

None.

## Keys in this folder's files (1)

A field that only steers a lookup. It is not content and nobody writes for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `ELEMENT_GOD.dm_element` | `ELEMENT_GOD` | 50 | the Day Master element a cell belongs to (a derivation aid, K2 lookup) |

## Retired sets (6)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 6 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (4)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`ELEMENT_GOD.adj_chips.template.json`](ELEMENT_GOD.adj_chips.template.json) | [`ELEMENT_GOD.adj_chips`](../../../by_variable/md/adj_chips.md) | `ELEMENT_GOD_DIRECTION` | 300 | 300 | 0 | 0 | 0 |
| [`ELEMENT_GOD.fn_reading.template.json`](ELEMENT_GOD.fn_reading.template.json) | [`ELEMENT_GOD.fn_reading`](../../../by_variable/md/fn_reading.md) | `ELEMENT_GOD_DIRECTION` | 1,300 | 1,300 | 0 | 0 | 0 |
| [`ELEMENT_GOD.edge.template.json`](ELEMENT_GOD.edge.template.json) | [`ELEMENT_GOD.edge`](../../../by_variable/md/edge.md) | `ELEMENT_GOD` | 250 | 250 | 0 | 0 | 0 |
| [`ELEMENT_GOD.edge_latent.template.json`](ELEMENT_GOD.edge_latent.template.json) | [`ELEMENT_GOD.edge_latent`](../../../by_variable/md/ELEMENT_GOD.edge_latent.md) | `ELEMENT_GOD` | 50 | 0 | 0 | 50 | 0 |
