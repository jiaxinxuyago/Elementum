# `tpl_now_line · fn_clause`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_now_line · fn_clause` |
| Name | Now line clause (what a function does for this condition) |
| Type | text.reading |
| Axis and count | CONDITION·FAMILY × 12 |
| Axis | `CONDITION_FAMILY`: Condition by function (not the core) (compound) |
| Forms | 1 |
| Alternates | 1 |
| Units | 12 |
| Written | 12 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_now_line.json`, key `fn_clause` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: CONDITION_FAMILY: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.energies`: Energy row: why line - tpl_now_line · fn_clause - CONDITION·FAMILY × 12 (text.reading, from free, NEW_AXIS). When: another row: by condition and function

## Members of CONDITION·FAMILY × 12

One row a member. The text is read from the station file `TEMPLATED/tpl_now_line.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `Overfueled_mind` | written |   | `fn_clause.Overfueled.mind` | It adds to a core that is already full |
| `Overfueled_expression` | written |   | `fn_clause.Overfueled.expression` | It drains off your surplus |
| `Overfueled_action` | written |   | `fn_clause.Overfueled.action` | It puts your surplus to work |
| `Overfueled_order` | written |   | `fn_clause.Overfueled.order` | It gives your surplus a shape and a use |
| `Balanced_mind` | written |   | `fn_clause.Balanced.mind` | It keeps your core topped up |
| `Balanced_expression` | written |   | `fn_clause.Balanced.expression` | It lets your steady strength out |
| `Balanced_action` | written |   | `fn_clause.Balanced.action` | It gives your steady strength a job |
| `Balanced_order` | written |   | `fn_clause.Balanced.order` | It gives your steady strength a shape |
| `Underfueled_mind` | written |   | `fn_clause.Underfueled.mind` | It refills a core that runs low |
| `Underfueled_expression` | written |   | `fn_clause.Underfueled.expression` | It lets out energy you need to keep |
| `Underfueled_action` | written |   | `fn_clause.Underfueled.action` | It spends strength you are short of |
| `Underfueled_order` | written |   | `fn_clause.Underfueled.order` | It asks more of a core that is already stretched |
