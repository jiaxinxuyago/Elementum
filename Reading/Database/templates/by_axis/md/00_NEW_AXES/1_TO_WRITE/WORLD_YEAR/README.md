# NEW AXIS, CONTENT TO WRITE · WORLD_YEAR × 9: The years with a world hexagram

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis with content still to write.** It has no station folder yet. This folder holds this card and one placeholder template for each of its variables. The variables that wait are listed under "Still to write".

|   |   |
|---|---|
| Axis | `WORLD_YEAR`, shown as WORLD_YEAR |
| Name | The years with a world hexagram |
| Kind | calendar |
| Count | 9 |
| Members | `2024`, `2025`, `2026`, `2027`, `2028`, `2029`, `2030`, `2031`, `2032` |
| Other keys for a member | `2024` = 甲辰. `2025` = 乙巳. `2026` = 丙午. `2027` = 丁未. `2028` = 戊申. `2029` = 己酉. `2030` = 庚戌. `2031` = 辛亥. `2032` = 壬子 |
| Basis | The world's hexagram for a year, entered by hand for 2024 to 2032. One a year. |
| Proof of the count | src/engine/almanac/yearReactions.js · WORLD:94 |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/1_TO_WRITE/WORLD_YEAR/` |
| Status | live |
| New axis tier | to_write: NEW, to write |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To write: 4 of its 5 variables wait for content a ruling asks for (ruling 24).<br>`SPECIAL_FAMILY`: A calendar class that grows: one entry a year, nine entered. |

## Still to write (4)

| Variable | Status | Units | Written | Missing | Ruling | What it is |
|---|---|---|---|---|---|---|
| [`tpl_year · lived.world`](../../../../../by_variable/md/tpl_year.lived.world.md) | partial | 90 | 10 | 10 due each year (1 year written) | ruling 24 | The world's sign for the year, lived form |
| [`tpl_year · lived.worldname`](../../../../../by_variable/md/tpl_year.lived.worldname.md) | partial | 9 | 1 | 1 due each year (1 year written) | ruling 24 | Name of the world's sign, lived form |
| [`tpl_year · world`](../../../../../by_variable/md/tpl_year.world.md) | partial | 90 | 20 | 10 due each year (2 years written) | ruling 24 | The world's sign for the year, in ten parts |
| [`tpl_year · worldname`](../../../../../by_variable/md/tpl_year.worldname.md) | partial | 9 | 2 | 1 due each year (2 years written) | ruling 24 | Name of the world's sign |

## Variables homed here (5)

### Text (4)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · lived.world`](../../../../../by_variable/md/tpl_year.lived.world.md) | The world's sign for the year, lived form | text.reading | WORLD_YEAR × 9 | 10 | 1 | 90 | 10 | 10 due each year (1 year written) | partial | station: `TEMPLATED/tpl_year.json`, key `units["lived.world.乙巳.asks"] and its family` | almanac.year.energy.signs |
| [`tpl_year · lived.worldname`](../../../../../by_variable/md/tpl_year.lived.worldname.md) | Name of the world's sign, lived form | text.vocab | WORLD_YEAR × 9 | 1 | 1 | 9 | 1 | 1 due each year (1 year written) | partial | station: `TEMPLATED/tpl_year.json`, key `units["lived.worldname.乙巳"] and its family` | almanac.year.energy.open, almanac.year.energy.signs |
| [`tpl_year · world`](../../../../../by_variable/md/tpl_year.world.md) | The world's sign for the year, in ten parts | text.reading | WORLD_YEAR × 9 | 10 | 1 | 90 | 20 | 10 due each year (2 years written) | partial | station: `TEMPLATED/tpl_year.json`, key `units["world.丁未.asks"] and its family` | almanac.year.energy.signs |
| [`tpl_year · worldname`](../../../../../by_variable/md/tpl_year.worldname.md) | Name of the world's sign | text.vocab | WORLD_YEAR × 9 | 1 | 1 | 9 | 2 | 1 due each year (2 years written) | partial | station: `TEMPLATED/tpl_year.json`, key `units["worldname.丁未"] and its family` | almanac.year.energy.open, almanac.year.energy.signs |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.year_hexagram.world`](../../../../../by_variable/md/metric.year_hexagram.world.md) | The world's sign of the year: a hexagram | metric | WORLD_YEAR × 9 | 1 | 1 | 9 | computed |   | live | code: `src/engine/almanac/yearReactions.js`, WORLD (line 94) | almanac.year.energy.signs |

## New since the Beta 1 design (5)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · lived.world`](../../../../../by_variable/md/tpl_year.lived.world.md) (text.reading, partial): The world's sign for the year, lived form
- [`tpl_year · lived.worldname`](../../../../../by_variable/md/tpl_year.lived.worldname.md) (text.vocab, partial): Name of the world's sign, lived form
- [`tpl_year · world`](../../../../../by_variable/md/tpl_year.world.md) (text.reading, partial): The world's sign for the year, in ten parts
- [`tpl_year · worldname`](../../../../../by_variable/md/tpl_year.worldname.md) (text.vocab, partial): Name of the world's sign
- [`metric.year_hexagram.world`](../../../../../by_variable/md/metric.year_hexagram.world.md) (metric, live): The world's sign of the year: a hexagram

## Obsolete here (0)

None.

## Placeholder templates in this folder (5)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.lived.world.template.json`](tpl_year.lived.world.template.json) | [`tpl_year · lived.world`](../../../../../by_variable/md/tpl_year.lived.world.md) | `WORLD_YEAR` | 90 | 10 | 0 | 10 | 0 |
| [`tpl_year.lived.worldname.template.json`](tpl_year.lived.worldname.template.json) | [`tpl_year · lived.worldname`](../../../../../by_variable/md/tpl_year.lived.worldname.md) | `WORLD_YEAR` | 9 | 1 | 0 | 1 | 0 |
| [`tpl_year.world.template.json`](tpl_year.world.template.json) | [`tpl_year · world`](../../../../../by_variable/md/tpl_year.world.md) | `WORLD_YEAR` | 90 | 20 | 0 | 10 | 0 |
| [`tpl_year.worldname.template.json`](tpl_year.worldname.template.json) | [`tpl_year · worldname`](../../../../../by_variable/md/tpl_year.worldname.md) | `WORLD_YEAR` | 9 | 2 | 0 | 1 | 0 |
| [`metric.year_hexagram.world.template.json`](metric.year_hexagram.world.template.json) | [`metric.year_hexagram.world`](../../../../../by_variable/md/metric.year_hexagram.world.md) | `WORLD_YEAR` | 9 | 0 | 9 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/WORLD_YEAR/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
