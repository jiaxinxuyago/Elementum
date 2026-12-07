# `metric.lift.step`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.lift.step` |
| Name | The lift of a span of time |
| Type | metric |
| Axis and count | TIME_SPAN × 5 |
| Axis | `TIME_SPAN`: Chapter, decade, year, month, day (calendar) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | `LIFT` × 5 |
| Lives today | engine: `src/engine/almanac/index.js`, `liftOf` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: TIME_SPAN: A span of the calendar set against the chart, not a chart class. Nothing is written for it: the lift is a metric. |
| Notes | One step a span: a chapter, a decade, a year, a month, a day. The lift of a pillar set against the chart (liftOf). Engine, calendar run: 5 of 5 steps met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.board`: Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `guidance.chapters.board`: Decade lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `guidance.chapters.chapter`: Chapter lift: arrows and word - metric.lift.step - TIME_SPAN × 5 (metric, from free, singleton, SPECIAL_FAMILY)
- `guidance.chapters.chapter`: Decade lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `guidance.chapters.decade`: Year card: lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from advisor, SPECIAL_FAMILY)
- `guidance.chapters.decade`: Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `guidance.chapters.decade`: Decade lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `guidance.chapters.gap`: Decade lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `guidance.chapters.open`: Age line: lift arrows of each decade - metric.lift.step - TIME_SPAN × 5 (metric, from free, singleton, SPECIAL_FAMILY)
- `guidance.chapters.sections`: Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from seeker, SPECIAL_FAMILY)
- `guidance.chapters.years`: Year card: lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from advisor, SPECIAL_FAMILY)
- `guidance.chapters.years`: Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 (metric, from advisor, SPECIAL_FAMILY)
- `almanac.day`: Tile "How it sits with you": bead on the weighs to lifts thread - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `almanac.day.sits.open`: Weighs to lifts thread: where the bead sits - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `almanac.month`: Tile "How it sits with you": bead on the weighs to lifts thread - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `almanac.month.sits.open`: Weighs to lifts thread: where the bead sits - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `almanac.year`: Energy tile: lift bead - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)
- `almanac.year.energy.portrait`: Lift bead - metric.lift.step - TIME_SPAN × 5 (metric, from free, SPECIAL_FAMILY)

## Members of TIME_SPAN × 5

One row a member.

| Member | State |
|---|---|
| `chapter` | computed by the engine, never written |
| `decade` | computed by the engine, never written |
| `year` | computed by the engine, never written |
| `month` | computed by the engine, never written |
| `day` | computed by the engine, never written |
<!-- view seal 3bec05530a89 d032e3b08814e3b05da0e3b02cb2e3b08c8341995f303348633dce6102360ad3574d500f47794c78a99eefb23c7fe21fb5d5e3b0ecafe3b007d7e3b05377ffc7267f5d6e1c5ec80eb2e3e1dd18ba434cae34a2ea62380c23274a8ee230a2043ee3b03a36e3b0e3dae3b0479c4199ad244bc40ae53eefceabe3b0 -->
