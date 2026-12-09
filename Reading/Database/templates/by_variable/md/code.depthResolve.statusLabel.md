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
| Lives today | station: `00_NAMED/STRUCTURE_STATUS/structure_status.json`, key `label` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | none |
| Notes | B26 S7 (8 December 2026): the words moved into the station file beside the card of STRUCTURE_STATUS (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/reading/depthResolve.js, resolveBlueprint · statusLabel. B26 G2 (9 December 2026): depthResolve.js reads the content file through the loader, so its place has left source.also. No code place is left, so the lock is off and the words can be edited in the md twin. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.blueprint.structure`: Structure state - code.depthResolve.statusLabel - STRUCTURE_STATUS × 3 (text.reading, from advisor)

## Members of STRUCTURE_STATUS × 3

One row a member.

| Member | State |
|---|---|
| `formed` | written |
| `strained` | written |
| `broken` | written |
