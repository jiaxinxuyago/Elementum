# NEW AXIS, WRITTEN, NEEDS A HOME · PERIOD × 3: Day, month, year

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, with nothing to write.** Every variable of this class is a mark the engine works out or a fact derived from the chart. Nothing is written for it and no station file will come. It needs a name in the catalogue. This folder holds this card and one placeholder template for each of its variables, which says where the value comes from.

|   |   |
|---|---|
| Axis | `PERIOD`, shown as PERIOD |
| Name | Day, month, year |
| Kind | calendar |
| Count | 3 |
| Members | `day`, `month`, `year` |
| Basis | The three horizons of the Almanac. Life Chapters and Stars add the decade (大运) in their own keys. |
| Proof of the count | src/engine/almanac/index.js · RARITY:47. resolveAlmanac takes four kinds (day, hub, month, year): the hub is a view over the three. Life Chapters and Stars add decade as a fourth period in their keys |
| Station folder | none yet |
| Folder of its templates | `by_axis/json/00_NEW_AXES/2_TO_HOME/PERIOD/` |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A calendar horizon, not a chart class. Where one archetype is written for a day and for a month, it is a form. |
| Note | A part of TIME_SPAN (chapter, decade, year, month, day), which the lift is measured over. |

## Variables homed here (2)

### Metrics (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.loudness.level`](../../../../../by_variable/md/metric.loudness.level.md) | Loudness of a period | metric | PERIOD × 3 | 1 | 1 | 3 | computed |   | live | engine: `src/engine/almanac/index.js`, `readPeriod` | almanac.day.sits.work.energy, almanac.month.sits.work.energy |
| [`metric.period_keywords.words`](../../../../../by_variable/md/metric.period_keywords.words.md) | The keywords of a day, a month, a year | metric | PERIOD × 3 | 1 | 1 | 3 | computed |   | live | engine: `src/engine/functionMetrics.js`, `periodKeywords` | almanac.day, almanac.hub, almanac.month, almanac.year, almanac.year.energy.open |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.loudness.level`](../../../../../by_variable/md/metric.loudness.level.md) (metric, live): Loudness of a period
- [`metric.period_keywords.words`](../../../../../by_variable/md/metric.period_keywords.words.md) (metric, live): The keywords of a day, a month, a year

## Obsolete here (0)

None.

## Placeholder templates in this folder (2)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.loudness.level.template.json`](metric.loudness.level.template.json) | [`metric.loudness.level`](../../../../../by_variable/md/metric.loudness.level.md) | `PERIOD` | 3 | 0 | 3 | 0 | 0 |
| [`metric.period_keywords.words.template.json`](metric.period_keywords.words.template.json) | [`metric.period_keywords.words`](../../../../../by_variable/md/metric.period_keywords.words.md) | `PERIOD` | 3 | 0 | 3 | 0 | 0 |

## Where this card goes next

Nothing is written for this class, so no station file will come for it. The card stays here unless a written variable comes to be keyed by the class.
