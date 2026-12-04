# `tpl_codex_tests · reason`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_codex_tests · reason` |
| Name | Strength score reason |
| Type | text.template |
| Axis and count | STRENGTH_TEST_OUTCOME × 4 |
| Axis | `STRENGTH_TEST_OUTCOME`: The outcomes of the strength score (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_codex_tests.json`, key `reason` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: STRENGTH_TEST_OUTCOME: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: STRENGTH_TEST_OUTCOME: A computed outcome (ruling 23). |
| Notes | Slots: Core. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.run`: Codex: score line - tpl_codex_tests · reason - STRENGTH_TEST_OUTCOME × 4 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY). When: fills {reason}, by which of season and root hold

## Members of STRENGTH_TEST_OUTCOME × 4

One row a member. The text is read from the station file `TEMPLATED/tpl_codex_tests.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `season_and_root` | written |   | `reason.season_and_root` | Your season and your root both feed your {Core}, and they are the two heaviest tests. |
| `neither` | written |   | `reason.neither` | Neither your season nor your root feeds your {Core}, and they are the two heaviest tests. |
| `season_only` | written |   | `reason.season_only` | Your season feeds your {Core} and your root does not. They are the two heaviest tests, and you pass one. |
| `root_only` | written |   | `reason.root_only` | Your root holds up your {Core} and your season does not. They are the two heaviest tests, and you pass one. |
