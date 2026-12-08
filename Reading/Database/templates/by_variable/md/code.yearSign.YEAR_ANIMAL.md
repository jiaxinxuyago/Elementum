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
| Lives today | station: `00_NAMED/ANIMAL/animals.json`, key `name`. Also in: engine/almanac/yearSign.js:19 YEAR_ANIMAL (the twelve names by the branch of the year. The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/AlmanacViews.jsx:302 YEAR_ANIMAL (a second copy of the twelve names, handed to the year page in its kit) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: ANIMAL: A calendar sign of the year, not of the chart. |
| Notes | The animal is the sign of the year, never of the reader (BIZ_07 pillar 1). The hour finder holds its own copy of the twelve names for the twelve hours (code.ChartResonanceScreen.HOURS). The twelve names are held in two tables. B26 S8 (8 December 2026): the words moved into the station file beside the card of ANIMAL (owner Q34), read from the code by script, never retyped. The member is the animal, and the engine keeps the branch of the year as its key (owner Q35). Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/almanac/yearSign.js, YEAR_ANIMAL. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year`: Zodiac tile: the animal of the year - code.yearSign.YEAR_ANIMAL - ANIMAL × 12 (text.vocab, from free, SPECIAL_FAMILY, NOT_IN_STATION)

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
