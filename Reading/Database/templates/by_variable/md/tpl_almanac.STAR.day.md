# `tpl_almanac · STAR · day`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · STAR · day` |
| Name | Star day line |
| Type | text.reading |
| Axis and count | STAR_DAY × 8 (5 to write) |
| Axis | `STAR_DAY`: The stars of a passing day (computed) |
| To write | 5 of 8 members. Left out: 空亡 (it reads the Void line, tpl_almanac · TEMPLATED · land.void), and 文昌 and 红鸾, which score under the lead line and never lead a day. |
| Forms | 1 |
| Alternates | 1 |
| Units | 5. Units 5, not 8: five stars can lead a day. 空亡 reads the Void line, and 文昌 and 红鸾 score under the lead line. |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["STAR taohua · day"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: STAR_DAY: Computed from a day against the chart. |
| Notes | Units 5, not 8: five stars can lead a day. 空亡 reads the Void line, and 文昌 and 红鸾 score under the lead line. To write: 5 of 8. Left out: 空亡 (it reads the Void line, tpl_almanac · TEMPLATED · land.void), and 文昌 and 红鸾, which score under the lead line and never lead a day. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Tile "How it sits with you": first sentence of the reading - tpl_almanac · STAR · day - STAR_DAY × 8 (5 to write) (text.reading, from free, SPECIAL_FAMILY). When: a star day leads
- `almanac.day.sits.open`: Day reading: what leads the day - tpl_almanac · STAR · day - STAR_DAY × 8 (5 to write) (text.reading, from free, SPECIAL_FAMILY). When: a star day leads

## Members of STAR_DAY × 8

One row a member. The text is read from the station file `TEMPLATED/tpl_almanac.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `tianyi` | written |   | `STAR tianyi · day` | You get help from someone with standing, an elder or a near stranger who owes you no favour. You pay for it with a little pride. |
| `kongwang` | not written for (see to_write in the record) |   |   |   |
| `taohua` | written |   | `STAR taohua · day` | People notice you more than usual today, with glances and easy talk. You draw attention you did not seek, and some of it wants your reply. |
| `yima` | written |   | `STAR yima · day` | You spend the day on the move, with a trip, an errand across town or a change of place. Your plans stretch to fit the distance. |
| `tiande` | written |   | `STAR tiande · day` | Tense moments today arrive with less weight, and harsh words land more gently. That lasts only while you keep your own tone mild. |
| `yuede` | written |   | `STAR yuede · day` | You hit a setback today that carries something useful inside it. The gain in it comes out only through your own work. |
| `wenchang` | not written for (see to_write in the record) |   |   |   |
| `hongluan` | not written for (see to_write in the record) |   |   |   |
<!-- view seal c830c5cf411c 3988e3b08814e3b05da0e3b02cb2e3b08c8341991f800cb9593487d0af83ddb20ad3574d3a60aaf58d4d4c78a4483c7fd64b6e88e3b0ecafe3b007d7e3b0a4bb66f8e3b0895ae3b0d360e3b0735c12af48f1e9dd4195c8ad9902b4504c3c5224e3b0 -->
