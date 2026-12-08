# `code.chaptersResolve.LAND_VERB`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.chaptersResolve.LAND_VERB` |
| Name | Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats) |
| Type | text.vocab |
| Axis and count | EVENT_KIND × 6 |
| Axis | `EVENT_KIND`: The six landings (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 6 |
| Written | 6 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/EVENT_KIND/event_kinds.json`, key `land_verb`. Also in: components/reading/chaptersResolve.js:34 LAND_VERB (the six verbs with a capital, set before "your {gate name}". The app reads this code copy until its B26 batch switches the screen.). components/dashboard/almanac/almanacResolve.js:32 VERB (the same six verbs with a small first letter, set into the landing clause) |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: EVENT_KIND: Computed from a period's branch against the chart. |
| Notes | Slot: the gate name (code.positions.GATES). The six verbs are typed in two tables, one with a capital and one without. B26 S8 (8 December 2026): the words moved into the station file beside the card of EVENT_KIND (owner Q34), read from the code by script, never retyped. The second table holds the word in lower case: a reader of the station takes the word and lowers it. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/reading/chaptersResolve.js, LAND_VERB. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.decade`: Year card: landing label - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, SPECIAL_FAMILY, NOT_IN_STATION)
- `guidance.chapters.years`: Year card: landing label - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, SPECIAL_FAMILY, NOT_IN_STATION)
- `almanac.day.sits.work.land`: Landing clause - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, SPECIAL_FAMILY, NOT_IN_STATION). When: the verb of the landing kind
- `almanac.month.sits.work.land`: Landing clause - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 (text.vocab, from advisor, SPECIAL_FAMILY, NOT_IN_STATION). When: the verb of the landing kind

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
