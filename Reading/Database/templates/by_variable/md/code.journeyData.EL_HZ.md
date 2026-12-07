# `code.journeyData.EL_HZ`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.journeyData.EL_HZ` |
| Name | Element character (木, 火, 土, 金, 水) |
| Type | text.vocab |
| Axis and count | ELEMENT × 5 |
| Axis | `ELEMENT`: The five elements (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/journey/journeyData.js`, EL_HZ. Also in: components/journey/EnergyJourney.jsx:25 HAN. components/journey/RunSequence.jsx:73 HAN |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NOT_IN_STATION`: The words live in a code table and the station has no file for them (ruling 12). |
| Notes | One id for the character of an element wherever a page prints it. The five characters are typed in three tables. The two pages that draw them read their own copies (HAN), not this table. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.core`: Core energy: element name and character - code.journeyData.EL_HZ - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: the character beside the name
- `reading.energy`: Energy tile: element name and character - code.journeyData.EL_HZ - ELEMENT × 5 (text.vocab, from free, singleton, NOT_IN_STATION). When: the character beside the name

## Members of ELEMENT × 5

One row a member.

| Member | State |
|---|---|
| `wood` | written |
| `fire` | written |
| `earth` | written |
| `metal` | written |
| `water` | written |
<!-- view seal ea6e7836eba1 dea7e3b08814e3b05da0e3b02cb2e3b08c834199a7484e0ee2301b5316f50ad3574d500faaf58d4d4c7853873c7fdf725952e3b0ecafe3b007d7e3b0b383d3b9e3b04320e3b0e3dae3b0479c4199d078e223276e3c949887e3b0 -->
