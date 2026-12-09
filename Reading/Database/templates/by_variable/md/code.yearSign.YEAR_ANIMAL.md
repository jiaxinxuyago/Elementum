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
| Units | 15. Units 15: one name an animal (12), and the three frames around it, which no animal keys (frame.year, frame.animal, frame.unwritten). |
| Written | 15 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/ANIMAL/animals.json`, key `name` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: ANIMAL: A calendar sign of the year, not of the chart. |
| Notes | The animal is the sign of the year, never of the reader (BIZ_07 pillar 1). The hour finder holds its own copy of the twelve names for the twelve hours (code.ChartResonanceScreen.HOURS). The twelve names are held in two tables. B26 S8 (8 December 2026): the words moved into the station file beside the card of ANIMAL (owner Q34), read from the code by script, never retyped. The member is the animal, and the engine keeps the branch of the year as its key (owner Q35). Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/almanac/yearSign.js, YEAR_ANIMAL. B26 G3 (9 December 2026): engine/almanac/yearSign.js builds YEAR_ANIMAL (the word a page prints) from the content file, by YEAR_ANIMAL_KEY. AlmanacViews.jsx holds no copy any more. No code copy is left, so the lock is off. B26 G3 (9 December 2026), the J list: the three frames around the animal (frame.year, frame.animal, frame.unwritten), read from yearResolve.js and AlmanacYearB2.jsx by script, are in the station under candidates.name.frame. The resolver and the year page read them from the content file. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year`: Zodiac tile: the animal of the year - code.yearSign.YEAR_ANIMAL - ANIMAL × 12 (text.vocab, from free, SPECIAL_FAMILY)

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
