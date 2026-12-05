# AXIS NAMED IN REA_01 · TURN_KIND·POLE × 9: Turning month by grow, release, even

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `TURN_KIND_POLE`, shown as TURN_KIND·POLE |
| Name | Turning month by grow, release, even |
| Kind | computed |
| Count | 9 |
| Made of | `TURN_KIND` × 3, `POLE` × 3 |
| Members | `clash_grow`, `clash_release`, `clash_keep`, `double_grow`, `double_release`, `double_keep`, `loud_grow`, `loud_release`, `loud_keep` |
| Basis | Each turning month read by what the chart does with that month's energy. |
| Proof of the count | src/engine/almanac/yearReactions.js · turningPoints:84. Engine: calendar run: 9 of 9 met |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/TURN_KIND_POLE/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: Computed for a year. |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · lived.turn`](../../../../by_variable/md/tpl_year.lived.turn.md) | Turning month line, lived form | text.reading | TURN_KIND·POLE × 9 | 1 | 1 | 9 | 9 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.turn.clash.even"] and its family` | almanac.year.zodiac.turns |
| [`tpl_year · turn`](../../../../by_variable/md/tpl_year.turn.md) | Turning month line | text.reading | TURN_KIND·POLE × 9 | 1 | 1 | 9 | 9 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["turn.clash.even"] and its family` | almanac.year.zodiac.turns |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · lived.turn`](../../../../by_variable/md/tpl_year.lived.turn.md) (text.reading, live): Turning month line, lived form
- [`tpl_year · turn`](../../../../by_variable/md/tpl_year.turn.md) (text.reading, live): Turning month line

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.lived.turn.template.json`](tpl_year.lived.turn.template.json) | [`tpl_year · lived.turn`](../../../../by_variable/md/tpl_year.lived.turn.md) | `TURN_KIND_POLE` | 9 | 9 | 0 | 0 | 0 |
| [`tpl_year.turn.template.json`](tpl_year.turn.template.json) | [`tpl_year · turn`](../../../../by_variable/md/tpl_year.turn.md) | `TURN_KIND_POLE` | 9 | 9 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/TURN_KIND_POLE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
