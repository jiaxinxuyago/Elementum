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
| Flags | `NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |
| Notes | Slots: the gate names (code.positions.GATES) and the branch signs of the chart. |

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
<!-- view seal 499171a0e207 0acce3b08814e3b05da0e3b02cb2e3b08c834199031dcc95ad553d4e14ce0ad3574d4555c1768d4d4c7828bb3c7fccddf648e3b0ecafe3b007d7e3b031f7e3b0f96be3b0e3dae3b0479c4199c456e2c6b382393f49471d80e3b0 -->
