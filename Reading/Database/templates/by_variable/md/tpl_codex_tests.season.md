# `tpl_codex_tests · season`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_codex_tests · season` |
| Name | Season test line (得令) |
| Type | text.template |
| Axis and count | TEST_RESULT × 3 |
| Axis | `TEST_RESULT`: The result of one strength test (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 3 |
| Written | 3 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_codex_tests.json`, key `season` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: TEST_RESULT: No folder in the station and no name in REA_01. To home: 3 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: TEST_RESULT: A computed outcome (ruling 23). |
| Notes | Slots: Core, MonthEl, a. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.run`: Codex: test row, the line - tpl_codex_tests · season - TEST_RESULT × 3 (text.template, from free, NEW_AXIS, SPECIAL_FAMILY). When: the Season row

## Members of TEST_RESULT × 3

One row a member. The text is read from the station file `TEMPLATED/tpl_codex_tests.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `pass` | written |   | `season.pass` | You were born in {a} {MonthEl} month, and {MonthEl} feeds {Core}. |
| `pass_same` | written |   | `season.pass_same` | You were born in {a} {MonthEl} month, the season of your own element. |
| `fail` | written |   | `season.fail` | You were born in {a} {MonthEl} month, and {MonthEl} spends {Core}. |
