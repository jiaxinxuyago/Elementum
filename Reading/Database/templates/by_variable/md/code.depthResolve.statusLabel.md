# `code.depthResolve.statusLabel`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.depthResolve.statusLabel` |
| Name | Status word of a structure (Formed. Formed, under strain. Broken.) |
| Type | text.vocab |
| Axis and count | STRUCTURE_STATUS × 3 |
| Axis | `STRUCTURE_STATUS`: Formed, strained, broken (primitive) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/reading/depthResolve.js`, resolveBlueprint · statusLabel |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: STRUCTURE_STATUS: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`NOT_IN_STATION`: The text lives in code and has no station file (ruling 12) |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.structure`: Structure state - code.depthResolve.statusLabel - STRUCTURE_STATUS × 3 (text.reading, from advisor, NEW_AXIS, NOT_IN_STATION)

## Members of STRUCTURE_STATUS × 3

One row a member.

| Member | State |
|---|---|
| `formed` | written |
| `strained` | written |
| `broken` | written |
