# AXIS NAMED IN REA_01 · PILLAR_ECHO × 2: The reader's own day comes back

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `PILLAR_ECHO`, shown as PILLAR_ECHO |
| Name | The reader's own day comes back |
| Kind | computed |
| Count | 2 |
| Members | `return` 伏吟, the day pillar returns, `turned` 反吟, the day pillar turned over |
| Basis | 伏吟 and 反吟: a day whose pillar is the reader's own day pillar again, or its opposite in both stem and branch. Two of the twelve leads of a day, and the only two that read the pillar line. |
| Proof of the count | components/dashboard/almanac/almanacResolve.js · landing:96 reads pillar.return or pillar.turned. The station holds the two units (TEMPLATED/tpl_almanac.json). The other ten leads read other variables |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/PILLAR_ECHO/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed from a day against the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · TEMPLATED · pillar`](../../../by_variable/md/tpl_almanac.TEMPLATED.pillar.md) | Pillar day line (your day returns, your day turns over) | text.reading | PILLAR_ECHO × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · pillar.return"] and its family` | almanac.day, almanac.day.sits.open |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · TEMPLATED · pillar`](../../../by_variable/md/tpl_almanac.TEMPLATED.pillar.md) (text.reading, live): Pillar day line (your day returns, your day turns over)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_almanac.TEMPLATED.pillar.template.json`](tpl_almanac.TEMPLATED.pillar.template.json) | [`tpl_almanac · TEMPLATED · pillar`](../../../by_variable/md/tpl_almanac.TEMPLATED.pillar.md) | `PILLAR_ECHO` | 2 | 2 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
