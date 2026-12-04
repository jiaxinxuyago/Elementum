# `code.almanac.BOND_KIND`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.almanac.BOND_KIND` |
| Name | Classical name of a landing, printed small beside its heading (六冲, 半合) |
| Type | text.vocab |
| Axis and count | EVENT_KIND × 6 |
| Axis | `EVENT_KIND`: The six landings (computed) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 8. 8 of 12: frame holds 半合 and 三合, punish holds 刑 and 伏吟, and the other four kinds hold one name. |
| Written | 8 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/engine/almanac/index.js`, BOND_KIND keys, and 伏吟 at line 196 |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: EVENT_KIND: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: EVENT_KIND: Computed from a period's branch against the chart.<br>`NOT_IN_STATION`: The words live in code and have no station file (ruling 12). |
| Notes | Units 8 over 6 kinds: frame holds 半合 and 三合, punish holds 刑 and 伏吟. The others are 六合, 六冲, 六害, 自刑. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.measures.domain`: Landing heading: classical name - code.almanac.BOND_KIND - EVENT_KIND × 6 (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of EVENT_KIND × 6

One row a member.

| Member | State |
|---|---|
| `clash` | written |
| `punish` | written |
| `harm` | written |
| `bind` | written |
| `frame` | written |
| `repeat` | written |
