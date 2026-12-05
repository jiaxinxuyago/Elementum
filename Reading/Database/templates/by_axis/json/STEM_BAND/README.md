# AXIS · STEM·BAND × 30: Day Master by condition

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. Its one variable sits in the files of this folder. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `STEM_BAND`, shown as STEM·BAND |
| Name | Day Master by condition |
| Kind | compound |
| Count | 30 |
| Made of | `STEM` × 10, `CONDITION` × 3 |
| Members | `甲_concentrated`, `甲_balanced`, `甲_open`, `乙_concentrated`, `乙_balanced`, `乙_open`, `丙_concentrated`, `丙_balanced`, `丙_open`, `丁_concentrated`, `丁_balanced`, `丁_open`, `戊_concentrated`, `戊_balanced`, `戊_open`, `己_concentrated`, `己_balanced`, `己_open`, `庚_concentrated`, `庚_balanced`, `庚_open`, `辛_concentrated`, `辛_balanced`, `辛_open`, `壬_concentrated`, `壬_balanced`, `壬_open`, `癸_concentrated`, `癸_balanced`, `癸_open` |
| Basis | 日主 by 身强弱: each of the ten Day Masters in each of the three conditions. |
| Proof of the count | src/content/stemVariants.js · STEM_VARIANTS:18 |
| Station folder | `by_axis/json/STEM_BAND/` |
| Folder of its templates | `by_axis/json/STEM_BAND/` |
| Status | live |
| Flags | none |
| Note | REA_03 section 1 marks STEM·BAND Planned. It is written 30 of 30 and drawn. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`STEM_BAND.yourNature_desc`](../../../by_variable/md/yourNature_desc.md) | Your nature, by condition | text.reading | STEM·BAND × 30 | 1 | 1 | 30 | 30 | 0 | live | this folder: `STEM_BAND/*.json`, key `yourNature_desc` | reading.dm.condition |

## New since the Beta 1 design (0)

None. The old map named every variable of this class.

## Obsolete here (5)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `ore.STEM_BAND.retired_2026-10-17_band_card.in_candidates` | variable | retired_ore | 90 | STEM_BAND/*.json · __ore.retired_2026-10-17_band_card | The band card 'How your core is running' (BAND-C, 2026-08-14), removed from the core's energy page on 2026-10-17 (owner: "Remove the band card from the energy reading page. That page is already packed"). Kept whole, neve |   |
| `ore.STEM_BAND.yourNature_desc_retired_2026-11-29_cc3.in_candidates` | variable | retired_ore | 30 | STEM_BAND/*.json · __ore.yourNature_desc_retired_2026-11-29_cc3 | owner 2026-11-29: CC3 A (the R2 shape for all 30) |   |
| `ore.STEM_BAND.retired_2026-11-29_fw3` | variable | retired_ore | 1 | STEM_BAND/*.json · __ore.retired_2026-11-29_fw3 | owner 2026-11-29: CC3 A (the R2 shape for all 30) |   |
| `ore.STEM_BAND.yourNature_desc_retired_2026-12-01_beta1_audit.in_candidates` | variable | retired_ore | 3 | STEM_BAND/*.json · __ore.yourNature_desc_retired_2026-12-01_beta1_audit | Beta 1 content audit 2026-11-30, TWEAK DM-T14 |   |
| `ore.STEM_BAND.retired_2026-09-20_evaluation_rulings.in_candidates` | variable | retired_ore | 2 | STEM_BAND/*.json · __ore.retired_2026-09-20_evaluation_rulings | Retired content, kept in the station. | the live field STEM_BAND.yourNature_desc |

## Retired sets (5)

A retired row names a set of retired lines (a key under `__ore`), not the files that hold it. The files of this folder that hold each of the 5 sets are listed in [`00_ORE_FILES.md`](00_ORE_FILES.md). That list is read from the station.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`STEM_BAND.yourNature_desc.template.json`](STEM_BAND.yourNature_desc.template.json) | [`STEM_BAND.yourNature_desc`](../../../by_variable/md/yourNature_desc.md) | `STEM_BAND` | 30 | 30 | 0 | 0 | 0 |
