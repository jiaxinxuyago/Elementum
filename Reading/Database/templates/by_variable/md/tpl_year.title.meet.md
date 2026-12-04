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
| Flags | `NEW_AXIS`: MEET_KIND: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: MEET_KIND: Computed from the year's sign against the chart. |
| Notes | Settled by the engine: yearResolve.js:57 reads it for each meeting, and the main run drew all 4 over 2026 and 2027. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.zodiac.open`: Contents: section titles under each part - tpl_year · title.meet - MEET_KIND × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY). When: Seeker and up, a year with a rare meeting
- `almanac.year.zodiac.meetings`: Meeting heading - tpl_year · title.meet - MEET_KIND × 4 (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY). When: for this year and the year after

## Members of MEET_KIND × 4

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `birth_same` | written |   | `title.meet.birth_same` | A full circle closes |
| `day_opposed` | written |   | `title.meet.day_opposed` | The year that tests you |
| `day_same` | written |   | `title.meet.day_same` | You meet yourself |
| `decade_same` | written |   | `title.meet.decade_same` | The decade comes to a head |
