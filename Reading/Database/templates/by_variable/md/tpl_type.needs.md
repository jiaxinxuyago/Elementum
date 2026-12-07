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
| Flags | `SPECIAL_FAMILY`: NEED_STATE: A computed state (ruling 23). |
| Notes | Slots: El. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.catalogue`: Type line - tpl_type · needs - NEED_STATE × 7 (text.template, from free, singleton, SPECIAL_FAMILY). When: fills {needs}, by the amount of the energy to grow, or same, or balanced
- `reading.daymaster.type`: Type line (a Balanced chart) - tpl_type · needs - NEED_STATE × 7 (text.template, from free, SPECIAL_FAMILY). When: fills {needs}, the form balanced
- `reading.dm.type`: Type line (a Balanced chart) - tpl_type · needs - NEED_STATE × 7 (text.template, from free, SPECIAL_FAMILY). When: fills {needs}, the form balanced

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
<!-- view seal 9c4daab2f0d0 73ade3b08814e3b05da0e3b02cb2e3b08c83419905cc3b37ad55b6e1f2e50ad3574df733eeb48d4d4c78e2293c7f2b13087ae3b0ecafe3b007d7e3b089f6c45aa4abe3b0a294e3b027f8e3b0735c12afdf61af0e81a1c8fc6151380117c7e3b0 -->
