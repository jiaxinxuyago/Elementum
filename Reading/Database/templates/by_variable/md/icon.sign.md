# `icon.sign`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `icon.sign` |
| Name | Day sign |
| Type | icon |
| Axis and count | DAY_SIGN × 8 |
| Axis | `DAY_SIGN`: The signs of a day's lead (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 8 |
| Written | 8 |
| Missing | 0 |
| Status | live |
| Picked by | the kind of the day’s lead: six landings, a star day, a Void day |
| Lives today | icons: `src/icons/readingIcons.js`, sign-bind, sign-clash, sign-frame, sign-harm, sign-punish, sign-repeat, sign-star, sign-void |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DAY_SIGN: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: DAY_SIGN: Keyed by a day's computed lead. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.week`: Week: sign of each day's lead - icon.sign - DAY_SIGN × 8 (icon, from seeker, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.day.sits.work.land`: Landing map: sign on each line - icon.sign - DAY_SIGN × 8 (icon, from advisor, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.month.sits.work.land`: Landing map: sign on each line - icon.sign - DAY_SIGN × 8 (icon, from advisor, NEW_AXIS, SPECIAL_FAMILY)
- `almanac.year.zodiac.months`: Month strip: sign of the month - icon.sign - DAY_SIGN × 8 (icon, from advisor, NEW_AXIS, SPECIAL_FAMILY)

## Members of DAY_SIGN × 8

One row a member.

| Member | State |
|---|---|
| `sign-bind` | drawn |
| `sign-clash` | drawn |
| `sign-frame` | drawn |
| `sign-harm` | drawn |
| `sign-punish` | drawn |
| `sign-repeat` | drawn |
| `sign-star` | drawn |
| `sign-void` | drawn |
