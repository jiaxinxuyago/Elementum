# NEW AXIS, WRITTEN, NEEDS A HOME · HEXAGRAM × 64: The sixty-four hexagrams

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `HEXAGRAM`, shown as HEXAGRAM |
| Name | The sixty-four hexagrams |
| Kind | computed |
| Count | 64 |
| Members | 64 members: HEXAGRAM. Samples: `1`, `2`, `3`, `64` |
| Basis | 六十四卦: eight trigrams squared. The year reading gives the reader one hexagram a year by 河洛理数, worked from the chart and the year, with one of its six lines. |
| Proof of the count | src/engine/almanac/heluo.js · GRID:40. 8 trigrams (TRI) squared. Each has 6 lines: 384 line units |
| Station folder | none yet |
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

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/HEXAGRAM/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
