# AXIS NAMED IN REA_01 · ELEMENT_PAIR_UNORDERED × 15: Two Day Master elements, in either order

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `ELEMENT_PAIR_UNORDERED`, shown as ELEMENT_PAIR_UNORDERED |
| Name | Two Day Master elements, in either order |
| Kind | pair |
| Count | 15 |
| Made of | `ELEMENT` × 5, `ELEMENT` × 5 |
| Cells cut | 10 cut of 25: a pair reads the same in either order |
| Members | `Metal×Metal`, `Wood×Wood`, `Fire×Fire`, `Earth×Earth`, `Water×Water`, `Metal×Fire`, `Metal×Wood`, `Metal×Water`, `Earth×Metal`, `Fire×Wood`, `Earth×Wood`, `Water×Wood`, `Earth×Fire`, `Fire×Water`, `Earth×Water` |
| Basis | Two people's Day Master elements: the five same pairs and the ten mixed ones. The pair reading is written once a pair (owner ruling CBR-4 A). |
| Proof of the count | src/content/compatContent.js · COMPAT_PAIR_TEXT:3. engine/compatibility.js SCORES has the same 15 keys. Engine: main run: 15 of 15 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/ELEMENT_PAIR_UNORDERED/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Its home is two charts at once (ruling 8). |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_compat · pairs`](../../../../by_variable/md/tpl_compat.pairs.md) | Pair reading (archetype, headline, reading) | text.reading | ELEMENT_PAIR_UNORDERED × 15 | 3 | 1 | 45 | 45 | 0 | live | station: `TEMPLATED/tpl_compat.json`, key `pairs` | compat.door, compat.fit.open, compat.fit.reading, compat.meas.behind, compat.meas.measure, compat.meas.open and 1 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_compat · pairs`](../../../../by_variable/md/tpl_compat.pairs.md) (text.reading, live): Pair reading (archetype, headline, reading)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_compat.pairs.template.json`](tpl_compat.pairs.template.json) | [`tpl_compat · pairs`](../../../../by_variable/md/tpl_compat.pairs.md) | `ELEMENT_PAIR_UNORDERED` | 45 | 45 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/ELEMENT_PAIR_UNORDERED/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
