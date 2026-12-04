# `metric.chapter_board.weight`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `metric.chapter_board.weight` |
| Name | Where a chapter lands: the weight of each part of life |
| Type | metric |
| Axis and count | DOMAIN × 8 |
| Axis | `DOMAIN`: The eight parts of life (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 8 |
| Written | computed |
| Status | live |
| Outcomes | 0 to 4 beads |
| Lives today | code: `src/components/reading/chaptersResolve.js`, readEnergy · weights |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DOMAIN: No folder in the station and no name in REA_01. To home: 11 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`AXIS_CHANGED`: DOMAIN: The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D). |
| Notes | The rule stays in code. A reader under sixteen has no Career, Wealth or Love cell. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.board`: Where it lands board: beads - metric.chapter_board.weight - DOMAIN × 8 (metric, from free, singleton, NEW_AXIS)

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
