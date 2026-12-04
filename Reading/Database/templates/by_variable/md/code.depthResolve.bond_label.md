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
| Forms | 1 |
| Alternates | 1 |
| Units | 6 |
| Written | 6 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/reading/depthResolve.js`, resolveBlueprint · bonds[].label, BOND_LABEL |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: BOND: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |
| Notes | Slots: the gate names (code.positions.GATES) and the branch signs of the chart. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.pairings`: Bond: label - code.depthResolve.bond_label - BOND × 6 (text.template, from advisor, NEW_AXIS, NOT_IN_STATION)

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
