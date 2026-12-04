# NEW AXIS, WRITTEN, NEEDS A HOME · PERIOD_LEAD × 37: The lead of a period, in full

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `PERIOD_LEAD`, shown as PERIOD_LEAD |
| Name | The lead of a period, in full |
| Kind | computed |
| Count | 37 |
| Made of | `LEAD_KIND` × 12, `GATE` × 4, `MARK` × 5, `STAR_DAY` × 8 |
| Cells cut | a new decade never leads (the birthday mark of the same day comes first), and 文昌, 红鸾 score under the lead line |
| Members | LEAD_KIND × GATE × MARK × STAR_DAY, less the cells cut |
| Basis | Every lead a day can take: 24 landings by gate, four marks, five star days, return, turned, Void, and a quiet day. |
| Proof of the count | src/engine/almanac/index.js · readPeriod:178. Engine: main and calendar runs: 37 met |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: Computed from a day against the chart. |

## Variables homed here (1)

### Text (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · TEMPLATED · head.lead`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.head.lead.md) | Period headline, second half: what leads | text.reading | PERIOD_LEAD × 37 (36 to write) | 1 | 1 | 36 | 36 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · head.land.{kind}.{gate}"], head.mark.{mark}, head.star.{star}, head.return, head.turned, head.void` | almanac.day, almanac.day.sits.week, almanac.hub, almanac.month, almanac.month.sits.behind |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · TEMPLATED · head.lead`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.head.lead.md) (text.reading, live): Period headline, second half: what leads

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/PERIOD_LEAD/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
