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
| Lives today | station: `00_NAMED/DOMAIN_STATE/domain_states.json`, key `cue`. Also in: components/dashboard/almanac/AlmanacViews.jsx:174 CUE (the four words. The app reads this code copy until its B26 batch switches the screen.). components/journey/DepthViews.jsx:218 YEAR_CUE (its own copy of the four words, read by a domain page). components/dashboard/almanac/AlmanacYearB2.jsx:53 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacYearB2.jsx:54 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacYearB2.jsx:67 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacYearB2.jsx:70 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacMonthB1.jsx:51 (the word of quiet, typed for a part that is not lit). components/dashboard/almanac/AlmanacMonthB1.jsx:54 (the word of quiet, typed for a part that is not lit) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: DOMAIN_STATE: Computed from a period against the chart. |
| Notes | Four words for the four outcomes of metric.parts_of_life.level. The axis DOMAIN_STATE × 4 is not in the base: builder 2P3 proposes it (vars_needed_3.json, axes_needed) and binds this same id on the day and month pages. The four words are typed in two files. B26 S8 (8 December 2026): the words moved into the station file beside the card of DOMAIN_STATE (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/almanac/AlmanacViews.jsx, CUE. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.domain.open`: Measures: This year cue - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.day.sits.lands`: Top two parts of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from seeker, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month`: Tile "Where it lands": cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month.lands.domains`: Part of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from seeker, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.month.lands.open`: Six parts of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.year`: Measures tile: state word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.year.measures.domain`: State word of the part - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from seeker, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.year.measures.open`: Six strokes: state word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 (text.vocab, from free, SPECIAL_FAMILY, NOT_IN_STATION)

## Members of DOMAIN_STATE × 4

One row a member.

| Member | State |
|---|---|
| `quiet` | written |
| `open` | written |
| `tested` | written |
| `mixed` | written |
