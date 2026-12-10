# AXIS NAMED IN REA_01 · ELEMENT_PAIR_OTHER × 20: Two different elements, in order

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `ELEMENT_PAIR_OTHER`, shown as ELEMENT_PAIR_OTHER |
| Name | Two different elements, in order |
| Kind | compound |
| Count | 20 |
| Made of | `ELEMENT` × 5, `ELEMENT` × 5 |
| Cells cut | 5 cut: the five same pairs have no relation to name |
| Members | `wood_fire`, `wood_earth`, `wood_metal`, `wood_water`, `fire_wood`, `fire_earth`, `fire_metal`, `fire_water`, `earth_wood`, `earth_fire`, `earth_metal`, `earth_water`, `metal_wood`, `metal_fire`, `metal_earth`, `metal_water`, `water_wood`, `water_fire`, `water_earth`, `water_metal` |
| Basis | ELEMENT_PAIR without the five same pairs: the twenty 生克 relations between two different elements. |
| Proof of the count | src/content/ladder.js · LADDER:19 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/ELEMENT_PAIR_OTHER/` |
| Status | live |
| Flags | none |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_ladder · nature_pair`](../../../by_variable/md/tpl_ladder.nature_pair.md) | Nature of a pair of elements | text.reading | ELEMENT_PAIR_OTHER × 20 | 1 | 1 | 20 | 20 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `nature_pair` | reading.daymaster.five, reading.energy, reading.energy.own.nature |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_ladder · nature_pair`](../../../by_variable/md/tpl_ladder.nature_pair.md) (text.reading, live): Nature of a pair of elements

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_ladder.nature_pair.template.json`](tpl_ladder.nature_pair.template.json) | [`tpl_ladder · nature_pair`](../../../by_variable/md/tpl_ladder.nature_pair.md) | `ELEMENT_PAIR_OTHER` | 20 | 20 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
