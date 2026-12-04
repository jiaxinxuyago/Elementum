# `code.AlmanacDayB1.condition_head`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacDayB1.condition_head` |
| Name | Headline of the day condition (which measure runs highest and which lowest) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/dashboard/almanac/AlmanacDayB1.jsx`, the headline of the condition tile and page |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: A reader sees this text and it lives in code, with no station file. |
| Notes | Slots: two day measure names (code.dayMetrics.labels). Two frames. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "Your condition": headline - code.AlmanacDayB1.condition_head - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)
- `almanac.day.cond.open`: Headline of the condition - code.AlmanacDayB1.condition_head - TEMPLATED × 1 (text.template, from free, NOT_IN_STATION)

## Members of TEMPLATED × 1

One row a member.

| Member | State |
|---|---|
| `one` | written |
