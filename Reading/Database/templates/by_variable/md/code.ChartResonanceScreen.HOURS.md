# `code.ChartResonanceScreen.HOURS`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.ChartResonanceScreen.HOURS` |
| Name | The twelve branch hours of the hour finder (sign, animal, clock window) |
| Type | text.vocab |
| Axis and count | BRANCH × 12 |
| Axis | `BRANCH`: The twelve branches (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 36 |
| Written | 36 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/BRANCH/branches.json`, key `hour` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Three parts a branch hour: the character, the animal name, the clock window. 36 units. The animal names repeat code.yearSign.YEAR_ANIMAL, here as the names of the twelve double-hours. The new design does not print the animal (ruling Q9 of 4 December): the hour reads by its character and its clock window. The twelve names stay in the table for the older version. B26 S8 (8 December 2026): the words moved into the station file beside the card of BRANCH (owner Q34), read from the code by script, never retyped. Forms: sign (br in the code), animal and window (win). Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/ChartResonanceScreen.jsx, HOURS. B26 G4 (9 December 2026): ChartResonanceScreen.jsx reads the sign, the animal and the clock window of each hour from the content file (H, by the branch). The page prints the sign read from the station (top.sign, h.sign). No code copy is left, so the lock is off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile.hour.result`: Found hour: branch character - code.ChartResonanceScreen.HOURS - BRANCH × 12 (text.vocab, from free)
- `profile.hour.result`: Found hour: clock window - code.ChartResonanceScreen.HOURS - BRANCH × 12 (text.vocab, from free)
- `profile.hour.result`: Runner chips - code.ChartResonanceScreen.HOURS - BRANCH × 12 (text.vocab, from free)

## Members of BRANCH × 12

One row a member.

| Member | State |
|---|---|
| `子` | written |
| `丑` | written |
| `寅` | written |
| `卯` | written |
| `辰` | written |
| `巳` | written |
| `午` | written |
| `未` | written |
| `申` | written |
| `酉` | written |
| `戌` | written |
| `亥` | written |
