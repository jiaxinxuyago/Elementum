# `tpl_year · lived.title.meet`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_year · lived.title.meet` |
| Name | Title of a meeting section, lived form |
| Type | text.vocab |
| Axis and count | MEET_KIND × 4 |
| Axis | `MEET_KIND`: Rare meetings of a year sign (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_year.json`, key `units["lived.title.meet.birth_same"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: MEET_KIND: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: MEET_KIND: Computed from the year's sign against the chart. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.zodiac.open`: Contents: section titles under each part - tpl_year · lived.title.meet - MEET_KIND × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY). When: for the year before, read in the past tense (Seeker and Advisor)
- `almanac.year.zodiac.meetings`: Meeting heading - tpl_year · lived.title.meet - MEET_KIND × 4 (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY). When: for the year before, read in the past tense (Seeker and Advisor)

## Members of MEET_KIND × 4

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `birth_same` | written |   | `lived.title.meet.birth_same` | A full circle closed |
| `day_opposed` | written |   | `lived.title.meet.day_opposed` | The year that tested you |
| `day_same` | written |   | `lived.title.meet.day_same` | You met yourself |
| `decade_same` | written |   | `lived.title.meet.decade_same` | The decade came to a head |
