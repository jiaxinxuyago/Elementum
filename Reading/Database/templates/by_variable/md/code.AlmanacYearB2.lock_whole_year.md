# `code.AlmanacYearB2.lock_whole_year`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacYearB2.lock_whole_year` |
| Name | Lock line with the year name (the whole year opens with Advisor) |
| Type | text.template |
| Axis and count | TEMPLATED × 1 |
| Axis | `TEMPLATED`: Written once (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 1 |
| Written | 1 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/dashboard/almanac/AlmanacYearB2.jsx`, line 140 |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `AXIS_CHANGED`: TEMPLATED: REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34.<br>`NOT_IN_STATION`: The words live in code and have no station file (ruling 12). |
| Notes | One pattern. Slot: the year name (derived.year_name). Ruling 25 names it as data. B26 S3 (8 December 2026): the year voice gate refused this line (build-year-content.mjs --gate: unknown family "lock", slot {year} not allowed), so it does not go into tpl_year. By the fallback of work/21/PLAN.md S3 it goes to tpl_almanac in batch S4. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.energy.reactions`: Lock line: the whole year opens with Advisor - code.AlmanacYearB2.lock_whole_year - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)
- `almanac.year.measures.open`: Lock line: the whole year opens with Advisor - code.AlmanacYearB2.lock_whole_year - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)
- `almanac.year.zodiac.stars`: Lock line: the whole year opens with Advisor - code.AlmanacYearB2.lock_whole_year - TEMPLATED × 1 (text.template, from seeker, NOT_IN_STATION)

## Members of TEMPLATED × 1

One row a member.

| Member | State |
|---|---|
| `one` | written |
