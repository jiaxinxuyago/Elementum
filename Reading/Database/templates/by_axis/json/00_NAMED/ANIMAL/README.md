# AXIS NAMED IN REA_01 · ANIMAL × 12: The twelve animals

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: in a `TEMPLATED` file, in code, in the icon set or the picture files, or the engine works it out. The tables below say where each variable lives. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `ANIMAL`, shown as ANIMAL |
| Name | The twelve animals |
| Kind | calendar |
| Count | 12 |
| Members | `Rat`, `Ox`, `Tiger`, `Rabbit`, `Dragon`, `Snake`, `Horse`, `Goat`, `Monkey`, `Rooster`, `Dog`, `Pig` |
| Basis | 生肖: the twelve animals name the twelve branches of a year. A year's animal is its branch. |
| Proof of the count | src/engine/almanac/yearSign.js · YEAR_ANIMAL:19. Engine: calendar run: 12 of 12 met over 2024 to 2035 |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/ANIMAL/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A calendar sign of the year, not of the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.yearSign.YEAR_ANIMAL`](../../../../by_variable/md/code.yearSign.YEAR_ANIMAL.md) | Name of the year animal (Rat to Pig) | text.vocab | ANIMAL × 12 | 1 | 1 | 12 | 12 | 0 | live | station: `00_NAMED/ANIMAL/animals.json`, key `name`. Also in: engine/almanac/yearSign.js:19 YEAR_ANIMAL (the twelve names by the branch of the year. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacViews.jsx:302 YEAR_ANIMAL (a second copy of the twelve names, handed to the year page in its kit) | almanac.year |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.yearSign.YEAR_ANIMAL`](../../../../by_variable/md/code.yearSign.YEAR_ANIMAL.md) (text.vocab, live): Name of the year animal (Rat to Pig)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.yearSign.YEAR_ANIMAL.template.json`](code.yearSign.YEAR_ANIMAL.template.json) | [`code.yearSign.YEAR_ANIMAL`](../../../../by_variable/md/code.yearSign.YEAR_ANIMAL.md) | `ANIMAL` | 12 | 12 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/ANIMAL/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
