# NEW AXIS, WRITTEN, NEEDS A HOME · STEM·MONTH × 120: Day Master by birth month

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `STEM_MONTH`, shown as STEM·MONTH |
| Name | Day Master by birth month |
| Kind | compound |
| Count | 120 |
| Made of | `STEM` × 10, `BRANCH` × 12 |
| Members | 10 stems x 12 month branches. Samples: `甲_子`, `甲_丑`, `甲_寅`, `癸_亥` |
| Basis | 調候 by 穷通宝鉴: what each Day Master needs in each month of birth. Ten stems by twelve month branches. |
| Proof of the count | src/engine/depth/seasonTable.js · SEASON_TABLE:3. 10 stems x 12 month branches. Engine: main run: 120 of 120 cells met. dense run: 120 of 120, the rarest cell 2,698 charts |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

## Variables homed here (2)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_depth · SEASON · reading`](../../../../../by_variable/md/tpl_depth.SEASON.reading.md) | Season reading (調候) | text.reading | STEM·MONTH × 120 | 1 | 1 | 120 | 120 | 0 | live | station: `TEMPLATED/tpl_depth.json`, key `units["SEASON bing.chen · reading"] and its family` | guidance.blueprint.season |

### Derived facts (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`derived.season_cell`](../../../../../by_variable/md/derived.season_cell.md) | Name of the season cell (the lunar month and the Day Master stem, as the classic names it) | derived | STEM·MONTH × 120 | 1 | 1 | 0 | worked out |   | live | engine: `src/engine/depth/season.js`, `seasonOf · monthName` | guidance.blueprint.season |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_depth · SEASON · reading`](../../../../../by_variable/md/tpl_depth.SEASON.reading.md) (text.reading, live): Season reading (調候)
- [`derived.season_cell`](../../../../../by_variable/md/derived.season_cell.md) (derived, live): Name of the season cell (the lunar month and the Day Master stem, as the classic names it)

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/STEM_MONTH/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
