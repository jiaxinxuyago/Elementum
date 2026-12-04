# `code.yearSign.YEAR_ANIMAL`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.yearSign.YEAR_ANIMAL` |
| Name | Name of the year animal (Rat to Pig) |
| Type | text.vocab |
| Axis and count | ANIMAL × 12 |
| Axis | `ANIMAL`: The twelve animals (calendar) |
| Forms | 1 |
| Alternates | 1 |
| Units | 12 |
| Written | 12 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/engine/almanac/yearSign.js`, YEAR_ANIMAL. Also in: components/dashboard/almanac/AlmanacViews.jsx:299 (a second copy of the twelve names) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: ANIMAL: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: ANIMAL: A calendar sign of the year, not of the chart.<br>`NOT_IN_STATION`: The words live in code and have no station file (ruling 12). |
| Notes | The animal is the sign of the year, never of the reader (BIZ_07 pillar 1). The hour finder holds its own copy of the twelve names for the twelve hours (code.ChartResonanceScreen.HOURS). The twelve names are held in two tables. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year`: Zodiac tile: the animal of the year - code.yearSign.YEAR_ANIMAL - ANIMAL × 12 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of ANIMAL × 12

One row a member.

| Member | State |
|---|---|
| `Rat` | written |
| `Ox` | written |
| `Tiger` | written |
| `Rabbit` | written |
| `Dragon` | written |
| `Snake` | written |
| `Horse` | written |
| `Goat` | written |
| `Monkey` | written |
| `Rooster` | written |
| `Dog` | written |
| `Pig` | written |
