# `tpl_almanac · TEMPLATED · rule`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · TEMPLATED · rule` |
| Name | Rule line of a period (how to use the energy) |
| Type | text.reading |
| Axis and count | FAMILY·DIRECTION × 10 |
| Axis | `FAMILY_DIRECTION`: Function by grow or release (compound) |
| Forms | 1 |
| Alternates | 1 |
| Units | 10 |
| Written | 10 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · rule.action.grow"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: FAMILY_DIRECTION: No folder in the station and no name in REA_01. To home: 3 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |
| Notes | Ten lines: one a function for an energy to grow and one for an energy to release (almanacResolve.js ruleLine:73). The line for an energy held even is a variable of its own. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.sits.open`: Advice line - tpl_almanac · TEMPLATED · rule - FAMILY·DIRECTION × 10 (text.reading, from free, NEW_AXIS). When: the period's energy is one to grow or to release
- `almanac.month.sits.open`: Advice line - tpl_almanac · TEMPLATED · rule - FAMILY·DIRECTION × 10 (text.reading, from free, NEW_AXIS). When: the period's energy is one to grow or to release

## Members of FAMILY·DIRECTION × 10

One row a member. The text is read from the station file `TEMPLATED/tpl_almanac.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `body_grow` | written |   | `TEMPLATED tpl_almanac · rule.body.grow` | Use your Body on the load only you can carry. |
| `body_release` | written |   | `TEMPLATED tpl_almanac · rule.body.release` | Use your Body to hand one load to someone else. |
| `mind_grow` | written |   | `TEMPLATED tpl_almanac · rule.mind.grow` | Use your Mind on one thing worth learning properly. |
| `mind_release` | written |   | `TEMPLATED tpl_almanac · rule.mind.release` | Use your Mind to decide once, then stop reviewing. |
| `expression_grow` | written |   | `TEMPLATED tpl_almanac · rule.expression.grow` | Use your Expression to finish one thing and show it. |
| `expression_release` | written |   | `TEMPLATED tpl_almanac · rule.expression.release` | Use your Expression on one thing said well, and hold the rest. |
| `action_grow` | written |   | `TEMPLATED tpl_almanac · rule.action.grow` | Use your Action on the task that pays you back. |
| `action_release` | written |   | `TEMPLATED tpl_almanac · rule.action.release` | Use your Action to finish one task before you take another. |
| `order_grow` | written |   | `TEMPLATED tpl_almanac · rule.order.grow` | Use your Order to set one deadline and keep it. |
| `order_release` | written |   | `TEMPLATED tpl_almanac · rule.order.release` | Use your Order on the rules that matter, and let the rest go. |
