# NEW AXIS, WRITTEN, NEEDS A HOME · MARK × 5: The marks of a reader's calendar

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `MARK`, shown as MARK |
| Name | The marks of a reader's calendar |
| Kind | computed |
| Count | 5 |
| Members | `year`, `month`, `birthday`, `gate`, `decade` |
| Basis | The dated turns of a reader's calendar: a new 立春 year, a new solar month, the birthday, a new gate, a new decade (大运). |
| Proof of the count | src/engine/almanac/index.js · MARK_SCORE:46. Engine: main and calendar runs: 4 of 5 lead a day. A new decade falls on the birthday and the birthday mark leads |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A calendar event of one reader. |
| Part of | `PERIOD_LEAD` |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_almanac · PUSH · mark`](../../../../../by_variable/md/tpl_almanac.PUSH.mark.md) | Push line, a mark day | text.template | MARK × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["PUSH · mark.birthday"] and its family` | no page (surface: push) |
| [`tpl_almanac · TEMPLATED · mark`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.mark.md) | Mark line (a new month, year, birthday, gate) | text.reading | MARK × 5 (4 to write) | 1 | 1 | 4 | 4 | 0 | live | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · mark.birthday"] and its family` | almanac.day, almanac.day.sits.open |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_almanac · PUSH · mark`](../../../../../by_variable/md/tpl_almanac.PUSH.mark.md) (text.template, live): Push line, a mark day
- [`tpl_almanac · TEMPLATED · mark`](../../../../../by_variable/md/tpl_almanac.TEMPLATED.mark.md) (text.reading, live): Mark line (a new month, year, birthday, gate)

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/MARK/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
