# AXIS NAMED IN REA_01 · LUNAR_SIDE × 2: Lunar New Year before or after 立春

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `LUNAR_SIDE`, shown as LUNAR_SIDE |
| Name | Lunar New Year before or after 立春 |
| Kind | calendar |
| Count | 2 |
| Members | `after`, `before` |
| Basis | The reading year runs from 立春. The Lunar New Year falls before it in some years and after it in others, and the page says which. |
| Proof of the count | src/components/dashboard/almanac/yearResolve.js · lunarUnit:74. yearResolve.js builds lunar.before or lunar.after. Engine: calendar run: both sides met over 2024 to 2035 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/LUNAR_SIDE/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A calendar fact of the year. |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · lived.lunar`](../../../by_variable/md/tpl_year.lived.lunar.md) | Lunar year line, lived form | text.template | LUNAR_SIDE × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.lunar.after"] and its family` | almanac.year.zodiac.open |
| [`tpl_year · lunar`](../../../by_variable/md/tpl_year.lunar.md) | Lunar year line (立春 and the Lunar New Year) | text.template | LUNAR_SIDE × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lunar.after"] and its family` | almanac.year.zodiac.open |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · lived.lunar`](../../../by_variable/md/tpl_year.lived.lunar.md) (text.template, live): Lunar year line, lived form
- [`tpl_year · lunar`](../../../by_variable/md/tpl_year.lunar.md) (text.template, live): Lunar year line (立春 and the Lunar New Year)

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.lived.lunar.template.json`](tpl_year.lived.lunar.template.json) | [`tpl_year · lived.lunar`](../../../by_variable/md/tpl_year.lived.lunar.md) | `LUNAR_SIDE` | 2 | 2 | 0 | 0 | 0 |
| [`tpl_year.lunar.template.json`](tpl_year.lunar.template.json) | [`tpl_year · lunar`](../../../by_variable/md/tpl_year.lunar.md) | `LUNAR_SIDE` | 2 | 2 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, they go into this folder, beside this card, and `station_folder` is set on the axis in `datamap/axes.json`. The next run then writes this card as the card of a station folder.
