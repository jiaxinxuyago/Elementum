# NEW AXIS, WRITTEN, NEEDS A HOME · LUNAR_SIDE × 2: Lunar New Year before or after 立春

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**New axis, written, with no home of its own.** Its content is written and drawn. It lives inside a `TEMPLATED` file or in code, or the engine works it out. It needs a name and a home, and no writing. This folder holds only this card.

|   |   |
|---|---|
| Axis | `LUNAR_SIDE`, shown as LUNAR_SIDE |
| Name | Lunar New Year before or after 立春 |
| Kind | calendar |
| Count | 2 |
| Members | `after`, `before` |
| Basis | The reading year runs from 立春. The Lunar New Year falls before it in some years and after it in others, and the page says which. |
| Proof of the count | src/components/dashboard/almanac/yearResolve.js · lunarUnit:74. yearResolve.js builds lunar.before or lunar.after. Engine: calendar run: both sides met over 2024 to 2035 |
| Station folder | none yet |
| Status | live |
| New axis tier | to_home: NEW, to home |
| Flags | `NEW_AXIS`: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: A calendar fact of the year. |

## Variables homed here (2)

### Text (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_year · lived.lunar`](../../../../../by_variable/md/tpl_year.lived.lunar.md) | Lunar year line, lived form | text.template | LUNAR_SIDE × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lived.lunar.after"] and its family` | almanac.year.zodiac.open |
| [`tpl_year · lunar`](../../../../../by_variable/md/tpl_year.lunar.md) | Lunar year line (立春 and the Lunar New Year) | text.template | LUNAR_SIDE × 2 | 1 | 1 | 2 | 2 | 0 | live | station: `TEMPLATED/tpl_year.json`, key `units["lunar.after"] and its family` | almanac.year.zodiac.open |

## New since the Beta 1 design (2)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_year · lived.lunar`](../../../../../by_variable/md/tpl_year.lived.lunar.md) (text.template, live): Lunar year line, lived form
- [`tpl_year · lunar`](../../../../../by_variable/md/tpl_year.lunar.md) (text.template, live): Lunar year line (立春 and the Lunar New Year)

## Obsolete here (0)

None.

## Where this card goes next

When this class gets station files of its own, the folder `by_axis/json/LUNAR_SIDE/` is made, `station_folder` is set on the axis in `datamap/axes.json`, and the next run writes this card there.
