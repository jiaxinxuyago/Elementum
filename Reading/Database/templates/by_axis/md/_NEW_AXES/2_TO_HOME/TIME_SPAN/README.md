# NEW AXIS, WRITTEN, NEEDS A HOME · TIME_SPAN × 5: Chapter, decade, year, month, day

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, with nothing to write.** Every variable of this class is a mark the engine works out or a fact derived from the chart. Nothing is written for it and no station file will come. It needs a name in the catalogue. This folder holds only this card.

|   |   |
|---|---|
| Axis | `TIME_SPAN`, shown as TIME_SPAN |
| Name | Chapter, decade, year, month, day |
| Kind | calendar |
| Count | 5 |
| Members | `chapter`, `decade`, `year`, `month`, `day` |
| Basis | The five spans a pillar is set against the chart for: a gate's own pillar (a life chapter, 四柱), a decade (大运), a year (流年), a month (流月) and a day (流日). The lift of each is measured the same way. |
| Proof of the count | components/reading/chaptersResolve.js · liftOf at lines 63 (chapter), 85 (decade), 173 and 193 (year). components/dashboard/almanac/almanacResolve.js reads it for a day, a month and a year. PERIOD (day, month, year) is the Almanac's own set and is a part of this one |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A span of the calendar set against the chart, not a chart class. Nothing is written for it: the lift is a metric. |

## Variables homed here (1)

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.lift.step`](../../../../../by_variable/md/metric.lift.step.md) | The lift of a span of time | metric | TIME_SPAN × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/almanac/index.js`, `liftOf` | guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade, guidance.chapters.gap, guidance.chapters.open, guidance.chapters.sections and 7 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.lift.step`](../../../../../by_variable/md/metric.lift.step.md) (metric, live): The lift of a span of time

## Obsolete here (0)

None.

## Where this card goes next

Nothing is written for this class, so no station file will come for it. The card stays here unless a written variable comes to be keyed by the class.
