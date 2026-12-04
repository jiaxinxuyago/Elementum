# `tpl_year · turn`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `tpl_year · turn` |
| Name | Turning month line |
| Type | text.reading |
| Axis and count | TURN_KIND·POLE × 9 |
| Axis | `TURN_KIND_POLE`: Turning month by grow, release, even (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 9 |
| Written | 9 |
| Missing | 0 |
| Status | live |
| Lives today | station: `TEMPLATED/tpl_year.json`, key `units["turn.clash.even"] and its family` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `NEW_AXIS`: TURN_KIND_POLE: No folder in the station and no name in REA_01. To home: 2 variables are keyed by it and nothing waits to be written. The content lives in a TEMPLATED file or in code, or is a mark the engine works out, and the class needs only a name and a home.<br>`SPECIAL_FAMILY`: TURN_KIND_POLE: Computed for a year. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.year.zodiac.turns`: Turning point: line - tpl_year · turn - TURN_KIND·POLE × 9 (text.reading, from seeker, NEW_AXIS, SPECIAL_FAMILY). When: for this year and the year after

## Members of TURN_KIND·POLE × 9

One row a member. The text is read from the station file `TEMPLATED/tpl_year.json`, which stays the place to edit it.

| Member | State | Form | Station key | Text |
|---|---|---|---|---|
| `clash_grow` | written |   | `turn.clash.grow` | The pace that has carried you all year breaks here. Something that ran smoothly stops short, and the help you were counting on pauses with it. Rest in the gap, finish what is half done, and trust that the current picks up again. |
| `clash_release` | written |   | `turn.clash.release` | Something that has pressed on you all year lets go in these weeks. The pace breaks, a demand falls away, and you breathe out for the first time in a long while. Leave the space empty for now. Use it to rest. |
| `clash_keep` | written |   | `turn.clash.even` | The rhythm of the year stops short here. A thing you had grown used to ends or changes direction, and the days feel oddly loose. Let it go without a fight, tidy up what it leaves, and wait a little before starting anything new. |
| `double_grow` | written |   | `turn.double.grow` | These are the fullest weeks of your year, and they are on your side. Everything the year has been bringing arrives together, so the help is doubled and so is the workload. Say yes to more than usual, and sleep well so you can carry it. |
| `double_release` | written |   | `turn.double.release` | Here the year is at its loudest, and it is already more than you need. Everything comes at once and your shoulders feel it first. Cut your list in half for these weeks, and let the smaller things wait at the door. |
| `double_keep` | written |   | `turn.double.even` | The year gathers itself and arrives all at once in these weeks. You feel the pace rise at work and at home, and the fullness is neither kind nor cruel. Clear your calendar where you can and deal with one thing at a time. |
| `loud_grow` | written |   | `turn.loud.grow` | This is when the year reaches you personally. Something lands in your own life, close to home or close to the heart, and it carries a gift with it. Be easy to find in these weeks, and answer when your name is called. |
| `loud_release` | written |   | `turn.loud.release` | These weeks touch your own life more than any others. What lands on you is personal and it asks a lot. Keep your days simple, tell someone you trust what is happening, and decide slowly. |
| `loud_keep` | written |   | `turn.loud.even` | Of all the weeks in the year, these move your own life the most. Something that was happening around you now happens to you. Pay attention, keep your plans loose, and give yourself time to feel it before you act. |
