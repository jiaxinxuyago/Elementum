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
| Flags | `SPECIAL_FAMILY`: STRENGTH_TEST_OUTCOME: A computed outcome (ruling 23). |
| Notes | Slots: Core. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.dm.run`: Codex: score line - tpl_codex_tests · reason - STRENGTH_TEST_OUTCOME × 4 (text.template, from free, SPECIAL_FAMILY). When: fills {reason}, by which of season and root hold

## Members of STRENGTH_TEST_OUTCOME × 4

One row a member. The text is read from the station file `TEMPLATED/tpl_codex_tests.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `season_and_root` | written |   | `reason.season_and_root` | Your season and your root both feed your {Core}, and they are the two heaviest tests. |
| `neither` | written |   | `reason.neither` | Neither your season nor your root feeds your {Core}, and they are the two heaviest tests. |
| `season_only` | written |   | `reason.season_only` | Your season feeds your {Core} and your root does not. They are the two heaviest tests, and you pass one. |
| `root_only` | written |   | `reason.root_only` | Your root holds up your {Core} and your season does not. They are the two heaviest tests, and you pass one. |
<!-- view seal fb6e09b06406 eca3e3b08814e3b05da0e3b02cb2e3b08c834199410ff567ad55c0084dcd0ad3574d874d175f8d4d4c78c0933c7f1c7e4b10e3b0ecafe3b007d7e3b03b13e3b09fd6e3b051cbe3b0735c12afc14f64dfbd80d914e3b0 -->
