# `code.depthResolve.bond_label`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.bond_label` |
| Name | Label of a bond between gates |
| Type | text.template |
| Axis and count | BOND × 6 |
| Axis | `BOND`: The bonds between branches (primitive) |
| Forms | 3 (`PART`) |
| Alternates | 1 |
| Units | 13. 13 of 18: a verb and a line for each of the six kinds, and one more line for a punishment of three branches (trio), which joins three or four gates. No other kind has a second line. |
| Written | 13 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/BOND/bonds.json`, key `label`. Also in: components/reading/depthResolve.js:56 BOND_LABEL (verb. The app reads this code copy until its B26 batch switches the screen.). components/reading/depthResolve.js:330 label (line). components/reading/depthResolve.js:331 lab (trio) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | Slots: the gate names (code.positions.GATES) and the branch signs of the chart. B26 S7 (8 December 2026): the words moved into the station file beside the card of BOND (owner Q34), read from the code by script, never retyped. Forms 3 (PART), units 13 (the map counted forms 1, units 6): each spelling the code types is a unit of its own, see units_reason. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/reading/depthResolve.js, resolveBlueprint · bonds[].label, BOND_LABEL. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Bond: label - code.depthResolve.bond_label - BOND × 6 (text.template, from advisor, NOT_IN_STATION)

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
