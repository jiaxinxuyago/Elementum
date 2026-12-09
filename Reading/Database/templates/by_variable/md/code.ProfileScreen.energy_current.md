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
| Lives today | station: `00_NAMED/POLARITY/polarities.json`, key `energy_current` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Two labels, by the polarity of the Day Master stem. B26 S8 (8 December 2026): the words moved into the station file beside the card of POLARITY (owner Q34), read from the code by script, never retyped. The same two words are typed as the labels of the two choices of the current, where a reader or a friend is entered (the onboarding step and the two friend forms). The map counts those as fixed labels of their pages. They are listed under source.also so that the lock holds until those screens read the station too. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/tabs/ProfileScreen.jsx, line 64: energyCurrent. B26 G4 (9 December 2026): the profile, the step of the energy current in the onboarding and the two friend forms read the two words from the content file by the polarity (yang, yin). The onboarding loads with the first screens, so it reads the early slice: the variable is on the list EAGER of tools/build-reading-content.mjs. The small labels beside the choices (Outward, Receptive) stay fixed labels of their pages. No code copy is left, so the lock is off. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `profile`: Birth data: energy current - code.ProfileScreen.energy_current - POLARITY × 2 (text.vocab, from free, singleton)

## Members of POLARITY × 2

One row a member.

| Member | State |
|---|---|
| `yang` | written |
| `yin` | written |
