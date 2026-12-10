# AXIS NAMED IN REA_01 · DIRECTION × 2: Grow or release

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `DIRECTION`, shown as DIRECTION |
| Name | Grow or release |
| Kind | primitive |
| Count | 2 |
| Members | `grow`, `release` |
| Basis | The same 喜忌 judgement where no line is written or drawn for an energy held even: an energy to grow or an energy to release. A rare even energy reads with grow. |
| Proof of the count | src/components/reading/chaptersResolve.js · readEnergy:52 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/DIRECTION/` |
| Status | live |
| Flags | none |
| Part of | `ELEMENT_GOD_DIRECTION`, `FAMILY_DIRECTION`, `FAMILY_GATE_DIRECTION`, `FAMILY_DOMAIN_DIRECTION`, `GROUND_DIRECTION`, `FUNCTION_MEASURE_BAND` |
| Note | POLE without keep (ruling 28). Every compound whose side has two members names DIRECTION, and every one with three names POLE. Keyed alone by the grow and release arrows (icon.ar) and by the advice line of a period (tpl_almanac · TEMPLATED · rule), where nothing is drawn or written for an energy held even. |

## Variables homed here (1)

### Icons (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.ar`](../../../by_variable/md/icon.ar.md) | Grow and release arrow | icon | DIRECTION × 2 | 1 | 1 | 2 | 2 | 0 | live | icons: `src/icons/readingIcons.js`, ar-down, ar-up | reading.catalogue, reading.daymaster.five, reading.energy, reading.energy.fn.remedy, reading.energy.fn.where, reading.sheet and 12 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`icon.ar`](../../../by_variable/md/icon.ar.md) (icon, live): Grow and release arrow

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`icon.ar.template.json`](icon.ar.template.json) | [`icon.ar`](../../../by_variable/md/icon.ar.md) | `DIRECTION` | 2 | 2 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
