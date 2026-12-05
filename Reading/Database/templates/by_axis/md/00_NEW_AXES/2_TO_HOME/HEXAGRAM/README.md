# NEW AXIS, WRITTEN, NEEDS A HOME · HEXAGRAM × 64: The sixty-four hexagrams

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds this card and one placeholder template for each of its variables, which points at the place each line lives today.

|   |   |
|---|---|
| Axis | `HEXAGRAM`, shown as HEXAGRAM |
| Name | The sixty-four hexagrams |
| Kind | computed |
| Count | 64 |
| Members | `1`, `2`, `3`, `4`, `5`, `6`, `7`, `8`, `9`, `10`, `11`, `12`, `13`, `14`, `15`, `16`, `17`, `18`, `19`, `20`, `21`, `22`, `23`, `24`, `25`, `26`, `27`, `28`, `29`, `30`, `31`, `32`, `33`, `34`, `35`, `36`, `37`, `38`, `39`, `40`, `41`, `42`, `43`, `44`, `45`, `46`, `47`, `48`, `49`, `50`, `51`, `52`, `53`, `54`, `55`, `56`, `57`, `58`, `59`, `60`, `61`, `62`, `63`, `64` |
| Basis | 六十四卦: eight trigrams squared. The year reading gives the reader one hexagram a year by 河洛理数, worked from the chart and the year, with one of its six lines. |
| Proof of the count | src/engine/almanac/heluo.js · GRID:40. 8 trigrams (TRI) squared. Each has 6 lines: 384 line units |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/HEXAGRAM/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Keyed by an outcome the engine works out from the chart and the year, not by a standing class of the chart. |

## Variables homed here (4)

### Text (3)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · hex`](../../../../../by_variable/md/tpl_year.hex.md) | Your own sign for the year (hexagram and line) | text.reading | HEXAGRAM × 64 | 7 | 1 | 448 | 448 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["hex.1"] and its family` | almanac.year.energy.signs |
| [`tpl_year · hexname`](../../../../../by_variable/md/tpl_year.hexname.md) | Name of your own sign | text.vocab | HEXAGRAM × 64 | 1 | 1 | 64 | 64 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["hexname.1"] and its family` | almanac.year.energy.open, almanac.year.energy.signs |
| [`code.heluo.GRID`](../../../../../by_variable/md/code.heluo.GRID.md) | Chinese name of a hexagram (同人, 大过) | text.vocab | HEXAGRAM × 64 | 1 | 1 | 64 | 64 | 0 | live | code: `src/engine/almanac/heluo.js`, GRID | almanac.year.energy.signs |

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.year_hexagram.reader`](../../../../../by_variable/md/metric.year_hexagram.reader.md) | The reader's own sign of the year: a hexagram with one line marked | metric | HEXAGRAM × 64 | 6 | 1 | 384 | computed |   | live | engine: `src/engine/almanac/heluo.js`, `yearHexagram` | almanac.year.energy.signs |

## New since the Beta 1 design (4)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · hex`](../../../../../by_variable/md/tpl_year.hex.md) (text.reading, live): Your own sign for the year (hexagram and line)
- [`tpl_year · hexname`](../../../../../by_variable/md/tpl_year.hexname.md) (text.vocab, live): Name of your own sign
- [`metric.year_hexagram.reader`](../../../../../by_variable/md/metric.year_hexagram.reader.md) (metric, live): The reader's own sign of the year: a hexagram with one line marked
- [`code.heluo.GRID`](../../../../../by_variable/md/code.heluo.GRID.md) (text.vocab, live): Chinese name of a hexagram (同人, 大过)

## Obsolete here (0)

None.

## Placeholder templates in this folder (4)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_year.hex.template.json`](tpl_year.hex.template.json) | [`tpl_year · hex`](../../../../../by_variable/md/tpl_year.hex.md) | `HEXAGRAM` | 448 | 448 | 0 | 0 | 0 |
| [`tpl_year.hexname.template.json`](tpl_year.hexname.template.json) | [`tpl_year · hexname`](../../../../../by_variable/md/tpl_year.hexname.md) | `HEXAGRAM` | 64 | 64 | 0 | 0 | 0 |
| [`metric.year_hexagram.reader.template.json`](metric.year_hexagram.reader.template.json) | [`metric.year_hexagram.reader`](../../../../../by_variable/md/metric.year_hexagram.reader.md) | `HEXAGRAM` | 384 | 0 | 384 | 0 | 0 |
| [`code.heluo.GRID.template.json`](code.heluo.GRID.template.json) | [`code.heluo.GRID`](../../../../../by_variable/md/code.heluo.GRID.md) | `HEXAGRAM` | 64 | 64 | 0 | 0 | 0 |

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/HEXAGRAM/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
