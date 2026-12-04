# `tpl_type · needs`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_type · needs` |
| Name | Needs clause of the type line |
| Type | text.template |
| Axis and count | NEED_STATE × 7 |
| Axis | `NEED_STATE`: What the chart needs (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 7 |
| Written | 7 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_type.json`, key `needs` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: NEED_STATE: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: NEED_STATE: A computed state (ruling 23). |
| Notes | Slots: El. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.catalogue`: Type line - tpl_type · needs - NEED_STATE × 7 (text.template, from free, singleton, NEW_AXIS, SPECIAL_FAMILY). When: fills {needs}, by the amount of the energy to grow, or same, or balanced
- `reading.daymaster.type`: Type line (a Balanced chart) - tpl_type · needs - NEED_STATE × 7 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY). When: fills {needs}, the form balanced

## Members of NEED_STATE × 7

One row a member. The text is read from the station file `TEMPLATED/tpl_type.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `absent` | written |   | `needs.absent` | and it holds none of the {El} you need. |
| `thin` | written |   | `needs.thin` | and it holds little of the {El} you need. |
| `present` | written |   | `needs.present` | and it could use more of the {El} you need. |
| `abundant` | written |   | `needs.abundant` | and the {El} you need is already there to use. |
| `dominant` | written |   | `needs.dominant` | and the {El} you need is already there to use. |
| `same` | written |   | `needs.same` | and that is the {El} you need. |
| `balanced` | written |   | `needs.balanced` | and your five energies stay close to even. |
