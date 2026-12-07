# `tpl_year · title.meet`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_year · title.meet` |
| Name | Title of a meeting section |
| Type | text.vocab |
| Axis and count | MEET_KIND × 4 |
| Axis | `MEET_KIND`: Rare meetings of a year sign (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_year.json`, key `units["title.meet.birth_same"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: MEET_KIND: Computed from the year's sign against the chart. |
| Notes | Settled by the engine: yearResolve.js:57 reads it for each meeting, and the main run drew all 4 over 2026 and 2027. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.zodiac.open`: Contents: section titles under each part - tpl_year · title.meet - MEET_KIND × 4 (text.vocab, from free, SPECIAL_FAMILY). When: Seeker and up, a year with a rare meeting
- `almanac.year.zodiac.meetings`: Meeting heading - tpl_year · title.meet - MEET_KIND × 4 (text.vocab, from seeker, SPECIAL_FAMILY). When: for this year and the year after

## Members of MEET_KIND × 4

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `birth_same` | written |   | `title.meet.birth_same` | A full circle closes |
| `day_opposed` | written |   | `title.meet.day_opposed` | The year that tests you |
| `day_same` | written |   | `title.meet.day_same` | You meet yourself |
| `decade_same` | written |   | `title.meet.decade_same` | The decade comes to a head |
<!-- view seal b357c748a49b ffe8e3b08814e3b05da0e3b02cb2e3b08c83419969d05f58e230c63357100ad3574d874d175f8d4d4c78c6c43c7f6545b0dce3b0ecafe3b007d7e3b097aecec5e3b060e5e3b092d7e3b0735c12afd1f8d1dac1ca9d62e3b0 -->
