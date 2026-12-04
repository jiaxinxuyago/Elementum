# `tpl_almanac · PUSH · mark`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · PUSH · mark` |
| Name | Push line, a mark day |
| Type | text.template |
| Axis and count | MARK × 5 |
| Axis | `MARK`: The marks of a reader's calendar (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Surface | push (met outside a page) |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · mark.birthday"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: MARK: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: MARK: A calendar event of one reader. |
| Notes | Read by the push worker (tools/build-push-copy.mjs) and sent as a notification. No page of the app draws it. |

## Fields that draw it

No page draws it. It is met on the surface `push`.

## Members of MARK × 5

One row a member. The text is read from the station file `TEMPLATED/tpl_almanac.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `year` | written |   | `PUSH · mark.year` | The new year opens today. Read your year. |
| `month` | written |   | `PUSH · mark.month` | The month changes today. Read your month. |
| `birthday` | written |   | `PUSH · mark.birthday` | Your birthday opens a new year today. Read your year. |
| `gate` | written |   | `PUSH · mark.gate` | A different season of your life begins this year. Read your year. |
| `decade` | written |   | `PUSH · mark.decade` | The next ten years of your life take shape this year. Read your year. |
