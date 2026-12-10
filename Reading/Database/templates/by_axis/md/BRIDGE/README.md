# AXIS NAMED IN REA_01 · BRIDGE × 2: The two bridging cases

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `BRIDGE`, shown as BRIDGE |
| Name | The two bridging cases |
| Kind | computed |
| Count | 2 |
| Members | `low_release`, `high_grow` |
| Basis | The two cases where amount and step pull apart: a low amount of an energy to release, a high amount of an energy to grow. |
| Proof of the count | src/content/ladder.js · ladderTry:323 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/BRIDGE/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A computed case (ruling 23). |
| Part of | `FAMILY_BRIDGE` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_ladder · bridge`](../../../by_variable/md/tpl_ladder.bridge.md) | Bridging line | text.reading | BRIDGE × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `bridge` | revelation.story.rx, reading.daymaster.five, reading.daymaster.type, reading.dm.type, reading.energy.fn.remedy, reading.energy.fn.where |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_ladder · bridge`](../../../by_variable/md/tpl_ladder.bridge.md) (text.reading, live): Bridging line

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_ladder.bridge.template.json`](tpl_ladder.bridge.template.json) | [`tpl_ladder · bridge`](../../../by_variable/md/tpl_ladder.bridge.md) | `BRIDGE` | 2 | 2 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
