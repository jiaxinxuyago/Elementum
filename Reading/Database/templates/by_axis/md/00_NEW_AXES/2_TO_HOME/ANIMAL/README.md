# NEW AXIS, WRITTEN, NEEDS A HOME · ANIMAL × 12: The twelve animals

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `ANIMAL`, shown as ANIMAL |
| Name | The twelve animals |
| Kind | calendar |
| Count | 12 |
| Members | `Rat`, `Ox`, `Tiger`, `Rabbit`, `Dragon`, `Snake`, `Horse`, `Goat`, `Monkey`, `Rooster`, `Dog`, `Pig` |
| Basis | 生肖: the twelve animals name the twelve branches of a year. A year's animal is its branch. |
| Proof of the count | src/engine/almanac/yearSign.js · YEAR_ANIMAL:19. Engine: calendar run: 12 of 12 met over 2024 to 2035 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/ANIMAL/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A calendar sign of the year, not of the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`code.yearSign.YEAR_ANIMAL`](../../../../../by_variable/md/code.yearSign.YEAR_ANIMAL.md) | Name of the year animal (Rat to Pig) | text.vocab | ANIMAL × 12 | 1 | 1 | 12 | 12 | 0 | live | code: `src/engine/almanac/yearSign.js`, YEAR_ANIMAL. Also in: components/dashboard/almanac/AlmanacViews.jsx:299 (a second copy of the twelve names) | almanac.year |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`code.yearSign.YEAR_ANIMAL`](../../../../../by_variable/md/code.yearSign.YEAR_ANIMAL.md) (text.vocab, live): Name of the year animal (Rat to Pig)

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`code.yearSign.YEAR_ANIMAL.template.json`](code.yearSign.YEAR_ANIMAL.template.json) | [`code.yearSign.YEAR_ANIMAL`](../../../../../by_variable/md/code.yearSign.YEAR_ANIMAL.md) | `ANIMAL` | 12 | 12 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/ANIMAL/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
