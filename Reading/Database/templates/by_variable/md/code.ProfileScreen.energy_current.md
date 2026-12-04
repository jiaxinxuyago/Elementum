# `code.ProfileScreen.energy_current`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.ProfileScreen.energy_current` |
| Name | Energy current of the Day Master (Inward / Yin, Forward / Yang) |
| Type | text.vocab |
| Axis and count | POLARITY × 2 |
| Axis | `POLARITY`: Yang and yin (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 2 |
| Written | 2 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/dashboard/tabs/ProfileScreen.jsx`, line 64: energyCurrent |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: POLARITY: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: The words live in code and have no station file (ruling 12). |
| Notes | Two labels, by the polarity of the Day Master stem. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile`: Birth data: energy current - code.ProfileScreen.energy_current - POLARITY × 2 (text.vocab, from free, singleton, NEW_AXIS, NOT_IN_STATION)

## Members of POLARITY × 2

One row a member.

| Member | State |
|---|---|
| `yang` | written |
| `yin` | written |
