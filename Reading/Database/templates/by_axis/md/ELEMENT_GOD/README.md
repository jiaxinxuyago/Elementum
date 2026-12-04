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
| Members | 50 members: ELEMENT × GOD. Samples: `木_比肩`, `木_劫财`, `木_食神`, `水_正印` |
| Basis | 十神 by 日主五行: the element a god takes is fixed by the Day Master's element, so each god is written once for each of the five. |
| Proof of the count | src/content/k2.js · K2_CELLS:77 |
| Station folder | `by_axis/json/ELEMENT_GOD/` |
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

The files of this folder also hold the content of one finer class. Each is an axis of the map with its own count. None has a folder of its own, so its card is here.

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
| Members | 100 members: ELEMENT × GOD × DIRECTION. Samples: `wood_比肩_grow`, `wood_比肩_release`, `wood_劫财_grow`, `water_正印_release` |
| Basis | 十神 by 日主五行, read as 喜 or 忌: the same god is a gift where the chart grows its element and a cost where the chart must release it. |
| Proof of the count | src/content/k2.js · K2_CELLS:77. Engine: dense run: 100 of 100 cells met (catalyst and friction) |
| Station folder | `by_axis/json/ELEMENT_GOD/` |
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

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 6 sets are listed in [`_ORE_FILES.md`](_ORE_FILES.md). That list is read from the station.
