# `code.BlueprintFigures.TIE_ZH`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.BlueprintFigures.TIE_ZH` |
| Name | Sign of a tie on the gates figure (合, 冲, 刑, 害) |
| Type | text.vocab |
| Axis and count | BOND × 6 |
| Axis | `BOND`: The bonds between branches (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 6 |
| Written | 6 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/BOND/bonds.json`, key `sign_zh`. Also in: components/journey/BlueprintFigures.jsx:27 TIE_ZH (the six signs. The app reads this code copy until its B26 batch switches the screen.) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Six kinds, four signs. B26 S7 (8 December 2026): the words moved into the station file beside the card of BOND (owner Q34), read from the code by script, never retyped. Forms 1, units 6 (the map counted forms 1, units 4): each spelling the code types is a unit of its own. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/journey/BlueprintFigures.jsx, TIE_ZH. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Ties figure: sign of each tie - code.BlueprintFigures.TIE_ZH - BOND × 6 (text.vocab, from advisor, NOT_IN_STATION)

## Members of BOND × 6

One row a member.

| Member | State |
|---|---|
| `bind` | written |
| `clash` | written |
| `punish` | written |
| `harm` | written |
| `frame` | written |
| `selfpunish` | written |
