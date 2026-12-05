# `tpl_almanac · TEMPLATED · head.lead`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_almanac · TEMPLATED · head.lead` |
| Name | Period headline, second half: what leads |
| Type | text.reading |
| Axis and count | PERIOD_LEAD × 37 (36 to write) |
| Axis | `PERIOD_LEAD`: The lead of a period, in full (computed) |
| To write | 36 of 37 members. Left out: quiet. A quiet period has no second half. |
| Forms | 1 |
| Alternates | 1 |
| Units | 36. Units 36, not 37: a quiet period has no second half. 24 landings, 4 marks, 5 star days, return, turned and Void (almanacResolve.js:52 to 56). |
| Written | 36 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_almanac.json`, key `units["TEMPLATED tpl_almanac · head.land.{kind}.{gate}"], head.mark.{mark}, head.star.{star}, head.return, head.turned, head.void` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: PERIOD_LEAD: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: PERIOD_LEAD: Computed from a day against the chart. |
| Notes | Units 36, not 37: a quiet period has no second half. 24 landings, 4 marks, 5 star days, return, turned and Void (almanacResolve.js:52 to 56). head.mark.decade is written and never met: a new decade falls on the birthday and the birthday mark leads. To write: 36 of 37. Left out: quiet. A quiet period has no second half. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day`: Header: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none
- `almanac.day.sits.week`: Days to plan around: headline of the day - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from advisor, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none
- `almanac.hub`: Day tile: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none
- `almanac.hub`: Month tile: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none
- `almanac.hub`: Year tile: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none
- `almanac.month`: Header: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from free, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none
- `almanac.month.sits.behind`: Days to plan around this month: headline of the day - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) (text.reading, from seeker, NEW_AXIS, SPECIAL_FAMILY). When: second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none

## Members of PERIOD_LEAD × 37

Members: `clash.year`, `clash.month`, `clash.day`, `clash.hour`, `punish.year`, `punish.month`, `punish.day`, `punish.hour`, `harm.year`, `harm.month`, `harm.day`, `harm.hour`, `bind.year`, `bind.month`, `bind.day`, `bind.hour`, `frame.year`, `frame.month`, `frame.day`, `frame.hour`, `repeat.year`, `repeat.month`, `repeat.day`, `repeat.hour`, `star.tianyi`, `star.taohua`, `star.yima`, `star.tiande`, `star.yuede`, `void`, `return`, `turned`, `mark.year`, `mark.month`, `mark.birthday`, `mark.gate`, `quiet`.

### Station rows (37)

The rows of this family in `TEMPLATED/tpl_almanac.json`, by station key. The station file stays the place to edit them.

| Station key | Text |
|---|---|
| `TEMPLATED tpl_almanac · head.land.bind.day` | home draws you closer |
| `TEMPLATED tpl_almanac · head.land.bind.hour` | someone younger leans closer |
| `TEMPLATED tpl_almanac · head.land.bind.month` | a work alliance takes shape |
| `TEMPLATED tpl_almanac · head.land.bind.year` | your first home calls you back |
| `TEMPLATED tpl_almanac · head.land.clash.day` | home shifts |
| `TEMPLATED tpl_almanac · head.land.clash.hour` | a plan for later moves |
| `TEMPLATED tpl_almanac · head.land.clash.month` | work pushes back |
| `TEMPLATED tpl_almanac · head.land.clash.year` | a family plan comes undone |
| `TEMPLATED tpl_almanac · head.land.frame.day` | a home matter gathers force |
| `TEMPLATED tpl_almanac · head.land.frame.hour` | plans for later gain strength |
| `TEMPLATED tpl_almanac · head.land.frame.month` | work gathers pace |
| `TEMPLATED tpl_almanac · head.land.frame.year` | your family gathers round |
| `TEMPLATED tpl_almanac · head.land.harm.day` | a small word at home stings |
| `TEMPLATED tpl_almanac · head.land.harm.hour` | someone younger pulls away |
| `TEMPLATED tpl_almanac · head.land.harm.month` | something at work quietly sours |
| `TEMPLATED tpl_almanac · head.land.harm.year` | an older relative's remark hurts |
| `TEMPLATED tpl_almanac · head.land.punish.day` | an old row at home flares up |
| `TEMPLATED tpl_almanac · head.land.punish.hour` | the young test your patience |
| `TEMPLATED tpl_almanac · head.land.punish.month` | a work dispute grinds on |
| `TEMPLATED tpl_almanac · head.land.punish.year` | a family quarrel returns |
| `TEMPLATED tpl_almanac · head.land.repeat.day` | home replays an old scene |
| `TEMPLATED tpl_almanac · head.land.repeat.hour` | a long plan loops back |
| `TEMPLATED tpl_almanac · head.land.repeat.month` | work goes over old ground |
| `TEMPLATED tpl_almanac · head.land.repeat.year` | old family stories come back |
| `TEMPLATED tpl_almanac · head.mark.birthday` | your birthday opens a new year |
| `TEMPLATED tpl_almanac · head.mark.decade` | a new ten-year chapter starts |
| `TEMPLATED tpl_almanac · head.mark.gate` | a new stage of life opens |
| `TEMPLATED tpl_almanac · head.mark.month` | a new month begins |
| `TEMPLATED tpl_almanac · head.mark.year` | spring opens the year |
| `TEMPLATED tpl_almanac · head.return` | your own day comes round |
| `TEMPLATED tpl_almanac · head.star.taohua` | eyes turn your way |
| `TEMPLATED tpl_almanac · head.star.tiande` | the day's edges soften |
| `TEMPLATED tpl_almanac · head.star.tianyi` | someone with standing helps |
| `TEMPLATED tpl_almanac · head.star.yima` | the road calls |
| `TEMPLATED tpl_almanac · head.star.yuede` | a hard turn has its uses |
| `TEMPLATED tpl_almanac · head.turned` | your own day turns over |
| `TEMPLATED tpl_almanac · head.void` | the day runs light |
