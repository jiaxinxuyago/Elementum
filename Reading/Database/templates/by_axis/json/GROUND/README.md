# AXIS NAMED IN REA_01 · GROUND × 5: The ground under a period's energy

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `GROUND`, shown as GROUND |
| Name | The ground under a period's energy |
| Kind | computed |
| Count | 5 |
| Members | `feeds`, `drains`, `presses`, `resists`, `matches` |
| Basis | 生克 inside one pillar: how the branch's element stands to the stem's. It feeds it, drains it, presses it, resists it, or matches it. |
| Proof of the count | src/engine/almanac/index.js · groundRelation:145. Engine: calendar run: 5 of 5 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/GROUND/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed from a period's own stem and branch. |
| Part of | `GROUND_DIRECTION` |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · TEMPLATED · ground`](../../../by_variable/md/tpl_almanac.TEMPLATED.ground.md) | Ground line of a period | text.reading | GROUND × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · ground.drains"] and its family` | almanac.day.sits.work.energy, almanac.month.sits.work.energy |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · TEMPLATED · ground`](../../../by_variable/md/tpl_almanac.TEMPLATED.ground.md) (text.reading, live): Ground line of a period

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.TEMPLATED.ground.template.json`](tpl_almanac.TEMPLATED.ground.template.json) | [`tpl_almanac · TEMPLATED · ground`](../../../by_variable/md/tpl_almanac.TEMPLATED.ground.md) | `GROUND` | 5 | 5 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
