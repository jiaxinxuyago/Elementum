# `icon.ar`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `icon.ar` |
| Name | Grow and release arrow |
| Type | icon |
| Axis and count | DIRECTION × 2 |
| Axis | `DIRECTION`: Grow or release (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Picked by | grow (ar-up) or release (ar-down). POLE is 3 and 2 are drawn: keep has no arrow |
| Lives today | icons: `src/icons/readingIcons.js`, ar-down, ar-up |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DIRECTION: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | Two arrows: grow draws ar-up, release ar-down. An energy held even draws no arrow, so the axis is DIRECTION and not POLE (rulings 28 and 45). |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.catalogue`: Wheel node: role pip - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS)
- `reading.daymaster.five`: Energy row: role pill - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS). When: the arrow up or down
- `reading.energy`: Function tile: role pill - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS). When: the arrow up or down
- `reading.energy.fn.remedy`: Head: role pill - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS). When: the arrow up or down
- `reading.energy.fn.where`: Head: role pill - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS). When: the arrow up or down
- `reading.sheet`: Raised wheel: role pip of each node - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS)
- `reading.sheet`: Sheet head: role pill - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS). When: the arrow up or down
- `reading.wordsheet`: Watermark sign - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS). When: the words Grow and Release
- `guidance.chapters.board`: Decade grow or release arrow - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS)
- `guidance.chapters.chapter`: Chapter energy: grow or release arrow - icon.ar - DIRECTION × 2 (icon, from free, singleton, NEW_AXIS)
- `guidance.chapters.chapter`: Decade grow or release arrow - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS)
- `guidance.chapters.decade`: Year card: grow or release arrow - icon.ar - DIRECTION × 2 (icon, from advisor, NEW_AXIS)
- `guidance.chapters.decade`: Decade grow or release arrow - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS)
- `guidance.chapters.gap`: Decade grow or release arrow - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS)
- `guidance.chapters.years`: Year card: grow or release arrow - icon.ar - DIRECTION × 2 (icon, from advisor, NEW_AXIS)
- `almanac.day`: Header: grow or release arrow on the dot - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS)
- `almanac.day.sits.work.energy`: Energy rows: grow or release arrow on each dot - icon.ar - DIRECTION × 2 (icon, from advisor, NEW_AXIS)
- `almanac.day.sits.work.five`: Five energies: grow or release arrow - icon.ar - DIRECTION × 2 (icon, from advisor, singleton, NEW_AXIS)
- `almanac.month`: Header: grow or release arrow on the dot - icon.ar - DIRECTION × 2 (icon, from free, NEW_AXIS)
- `almanac.month.sits.work.energy`: Energy rows: grow or release arrow on each dot - icon.ar - DIRECTION × 2 (icon, from advisor, NEW_AXIS)
- `almanac.month.sits.work.five`: Five energies: grow or release arrow - icon.ar - DIRECTION × 2 (icon, from advisor, singleton, NEW_AXIS)

## Members of DIRECTION × 2

One row a member.

| Member | State |
|---|---|
| `grow` | drawn |
| `release` | drawn |
