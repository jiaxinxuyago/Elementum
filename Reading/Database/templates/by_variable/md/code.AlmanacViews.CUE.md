# `code.AlmanacViews.CUE`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.AlmanacViews.CUE` |
| Name | Word of a part of life in a period (Quiet, Open, Tested, Mixed) |
| Type | text.vocab |
| Axis and count | DOMAIN_STATE × 4 |
| Axis | `DOMAIN_STATE`: How a period touches a part of life (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 4 |
| Written | 4 |
| Missing | 0 |
| Status | live |
| Lives today | code: `src/components/dashboard/almanac/AlmanacViews.jsx`, CUE. Also in: components/journey/DepthViews.jsx:218 (its own copy of Quiet, Open, Tested, Mixed, read by a domain page) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: DOMAIN_STATE: No folder in the station and no name in REA_01. To home: 1 variable is keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: DOMAIN_STATE: Computed from a period against the chart.<br>`NOT_IN_STATION`: The words live in code and have no station file (ruling 12). |
| Notes | Four words for the four outcomes of metric.parts_of_life.level. The axis DOMAIN_STATE × 4 is not in the base: builder 2P3 proposes it (vars_needed_3.json, axes_needed) and binds this same id on the day and month pages. The four words are typed in two files. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.open`: Measures: This year cue - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.day.sits.lands`: Top two parts of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month`: Tile "Where it lands": cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month.lands.domains`: Part of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month.lands.open`: Six parts of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.year`: Measures tile: state word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.year.measures.domain`: State word of the part - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from seeker, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.year.measures.open`: Six strokes: state word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of DOMAIN_STATE × 4

One row a member.

| Member | State |
|---|---|
| `quiet` | written |
| `open` | written |
| `tested` | written |
| `mixed` | written |
