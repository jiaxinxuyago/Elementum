# `code.depthResolve.need_label`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.need_label` |
| Name | Label of a season need: the state word in the label and under the stem seal, the rank words, the lines of a stem the chart does not hold, and the frame of the label |
| Type | text.template |
| Axis and count | SHOWN × 3 |
| Axis | `SHOWN`: Shown, rooted, hidden (computed) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 13. 13: two state words a state (word in the label, figure under the stem seal, 6), and the lines no state keys: four rank words a reader can meet, two lines for a stem the chart does not hold, and the frame of the label. One more word is written and out of reach: the rank word need, for a fourth first-rank need, and no cell of the season table (engine/depth/seasonTable.js) asks for more than three. |
| Written | 13 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/SHOWN/shown.json`, key `need_label`. Also in: components/reading/depthResolve.js:298 STATE_WORD (word. The app reads this code copy until its B26 batch switches the screen.). components/reading/depthResolve.js:301 (frame, and the five rank words). components/journey/BlueprintFigures.jsx:136 STATE_WORD (figure). components/journey/BlueprintFigures.jsx:140 rank (the five rank words, the same). components/journey/BlueprintFigures.jsx:149 (absent: known_gates and chart) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: SHOWN: A computed state. |
| Notes | Units 10: five rank words, three state words and the two absent lines of the figure. Slots: the stem asked for and its persona name (GOD.persona_name). B26 S7 (8 December 2026): the words moved into the station file beside the card of SHOWN (owner Q34), read from the code by script, never retyped. Forms 2 (PART), units 13 (the map counted forms 4, units 10): each spelling the code types is a unit of its own, see units_reason. Members beside the axis: rank, absent, frame (members_beside_axis). Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/reading/depthResolve.js, resolveBlueprint · needs[].label, STATE_WORD. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.season`: Season need: label - code.depthResolve.need_label - SHOWN × 3 (text.template, from advisor, SPECIAL_FAMILY, NOT_IN_STATION)
- `guidance.blueprint.season`: Season figure: rank and state under each seal - code.depthResolve.need_label - SHOWN × 3 (text.vocab, from advisor, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of SHOWN × 3

One row a member.

| Member | State |
|---|---|
| `hidden` | written |
| `rooted` | written |
| `shown` | written |
