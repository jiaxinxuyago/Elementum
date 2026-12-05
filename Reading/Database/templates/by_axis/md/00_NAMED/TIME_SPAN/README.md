# AXIS NAMED IN REA_01 · TIME_SPAN × 5: Chapter, decade, year, month, day

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Named in REA_01, with no station folder of its own.** The owner named the class in REA_01 on 2026-12-05, in the table under the taxonomy, and its content stays where it lives today: every variable of this class is a mark the engine works out or a fact derived from the chart. This folder is not a station folder. It holds this card and one placeholder template for each of its variables, which says where the value comes from.

|   |   |
|---|---|
| Axis | `TIME_SPAN`, shown as TIME_SPAN |
| Name | Chapter, decade, year, month, day |
| Kind | calendar |
| Count | 5 |
| Members | `chapter`, `decade`, `year`, `month`, `day` |
| Basis | The five spans a pillar is set against the chart for: a gate's own pillar (a life chapter, 四柱), a decade (大运), a year (流年), a month (流月) and a day (流日). The lift of each is measured the same way. |
| Proof of the count | components/reading/chaptersResolve.js · liftOf at lines 63 (chapter), 85 (decade), 173 and 193 (year). components/dashboard/almanac/almanacResolve.js reads it for a day, a month and a year. PERIOD (day, month, year) is the Almanac's own set and is a part of this one |
| Station folder | none of its own. The content stays where it lives today |
| Named in | `Reading/Documents/REA_01_Archetype_System.md`, the table under the taxonomy (owner, 2026-12-05) |
| Folder of its templates | `by_axis/json/00_NAMED/TIME_SPAN/` |
| Status | live |
| Flags | `SPECIAL_FAMILY`: A span of the calendar set against the chart, not a chart class. Nothing is written for it: the lift is a metric. |

## Variables homed here (1)

### Metrics (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.lift.step`](../../../../by_variable/md/metric.lift.step.md) | The lift of a span of time | metric | TIME_SPAN × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/almanac/index.js`, `liftOf` | guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade, guidance.chapters.gap, guidance.chapters.open, guidance.chapters.sections and 7 more |

## New since the Beta 1 design (1)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`metric.lift.step`](../../../../by_variable/md/metric.lift.step.md) (metric, live): The lift of a span of time

## Obsolete here (0)

None.

## Placeholder templates in this folder (1)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`metric.lift.step.template.json`](metric.lift.step.template.json) | [`metric.lift.step`](../../../../by_variable/md/metric.lift.step.md) | `TIME_SPAN` | 5 | 0 | 5 | 0 | 0 |

## Where this card goes next

Nothing is written for this class, so no station file will come for it. The card stays here unless a written variable comes to be keyed by the class.
