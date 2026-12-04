# `tpl_year · meet`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_year · meet` |
| Name | Rare meeting reading |
| Type | text.reading |
| Axis and count | MEET_KIND × 4 |
| Axis | `MEET_KIND`: Rare meetings of a year sign (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_year.json`, key `units["meet.birth_same"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: MEET_KIND: No folder in the station and no name in REA_01. To home: 4 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: MEET_KIND: Computed from the year's sign against the chart. |
| Notes | main run: 4 of 4 met. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.zodiac.meetings`: Meeting paragraph - tpl_year · meet - MEET_KIND × 4 (text.reading, from seeker, NEW_AXIS, SPECIAL_FAMILY). When: for this year and the year after

## Members of MEET_KIND × 4

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `birth_same` | written |   | `meet.birth_same` | The year you were born in has come round again. A circle that took a lifetime to draw is closing, and you feel it in the way old memories visit, old debts feel paid and old wishes turn up at the door asking whether you still want them. There is some grief in it for the time gone. There is more freedom. What was begun at your birth is handed back to you. Begin again, with everything you know now. |
| `day_opposed` | written |   | `meet.day_opposed` | The year stands across from you and pushes on everything you are. Your usual way of doing things meets resistance at every turn, at work, at home and inside your own head, and there are weeks when you wonder what is left of you. A great deal is left. What survives this pressure is truly yours and no one can take it afterwards. Keep your sleep, your closest friend and one daily habit steady, and let the rest be shaken. |
| `day_same` | written |   | `meet.day_same` | This is your own year, and it comes once in a lifetime. Everything about you is doubled and seen, so that your gifts stand out in plain daylight and your habits do too, the stubborn ones as much as the kind ones. People see you more clearly than they ever have. That is thrilling. It also leaves you nowhere to hide. Be exactly who you are, on purpose, and mend the one habit you would hate to see copied. |
| `decade_same` | written |   | `meet.decade_same` | Whatever these ten years of your life have been about, this year says it at full strength. The theme you have been living with slowly, in your work and in your heart, arrives all at once, and questions you have been putting off for a long time now ask to be settled. It is intense. It is also clear in a way the quieter years never were. Look back over the decade, name what it has been teaching you, and act on it now. |
