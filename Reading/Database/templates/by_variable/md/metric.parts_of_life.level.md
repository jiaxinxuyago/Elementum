# `metric.parts_of_life.level`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.parts_of_life.level` |
| Name | The eight parts of life of a period |
| Type | metric |
| Axis and count | DOMAIN × 8 |
| Axis | `DOMAIN`: The eight parts of life (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 8 |
| Written | computed. a metric is computed, never written |
| Status | live |
| Outcomes | level 0 to 3 with a direction: open, tested, mixed, quiet |
| Lives today | engine: `src/engine/almanac/index.js`, `readPeriod` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DOMAIN: No folder in the station and no name in REA_01. To home: 11 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`AXIS_CHANGED`: DOMAIN: The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D). |
| Notes | One mark a part of life. Engine, main run: 10 level and direction pairs met for a day. The direction of a part of life is DOMAIN_STATE (quiet, open, tested, mixed). Its word is code.AlmanacViews.CUE. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.open`: Measures: This year cue - metric.parts_of_life.level - DOMAIN × 8 (metric, from free, NEW_AXIS). When: the outcome the word names
- `almanac.day.sits.lands`: Top two parts of life: weight stroke - metric.parts_of_life.level - DOMAIN × 8 (metric, from seeker, NEW_AXIS)
- `almanac.month`: Tile "Where it lands": weight stroke - metric.parts_of_life.level - DOMAIN × 8 (metric, from free, NEW_AXIS)
- `almanac.month.lands.domains`: Part of life: weight stroke - metric.parts_of_life.level - DOMAIN × 8 (metric, from seeker, NEW_AXIS)
- `almanac.month.lands.open`: Six parts of life: weight stroke - metric.parts_of_life.level - DOMAIN × 8 (metric, from free, NEW_AXIS)
- `almanac.year`: Measures tile: weight stroke - metric.parts_of_life.level - DOMAIN × 8 (metric, from free, NEW_AXIS)
- `almanac.year.measures.domain`: Weight stroke of the part - metric.parts_of_life.level - DOMAIN × 8 (metric, from seeker, NEW_AXIS)
- `almanac.year.measures.open`: Six strokes: weight stroke - metric.parts_of_life.level - DOMAIN × 8 (metric, from free, NEW_AXIS)

## Members of DOMAIN × 8

One row a member.

| Member | State |
|---|---|
| `Career` | computed by the engine, never written |
| `Wealth` | computed by the engine, never written |
| `Love` | computed by the engine, never written |
| `Family` | computed by the engine, never written |
| `Social` | computed by the engine, never written |
| `Health` | computed by the engine, never written |
| `Mind` | computed by the engine, never written |
| `Growth` | computed by the engine, never written |
