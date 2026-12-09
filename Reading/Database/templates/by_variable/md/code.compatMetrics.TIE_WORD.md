# `code.compatMetrics.TIE_WORD`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.compatMetrics.TIE_WORD` |
| Name | The word of a tie between two branches (word), and its verb (verb) |
| Type | text.vocab |
| Axis and count | TIE × 7 |
| Axis | `TIE`: How two branches stand (pair) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 14 |
| Written | 14 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/TIE/ties.json`, key `tie` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: TIE: Its home is two charts at once. |
| Notes | The seven ties are typed in two tables. B26 S6 (8 December 2026): the words moved into the station file beside the card of TIE (owner Q34), read from the code by script, never retyped. Forms 2 (PART), units 14. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: engine/compatMetrics.js, TIE_WORD. B26 G4 (9 December 2026): engine/compatMetrics.js reads the word of a tie from the content file, through its early slice (list EAGER). B26 G4 (9 December 2026): engine/dayMetrics.js reads the verb of a tie from the content file (through the dev door, the joined reader, inside dayMetrics()). No code copy is left, so the lock is off. BlueprintFigures.jsx TIE_WORD is another table (keyed by bond kind), not this variable. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `almanac.day.cond.why.1`: Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 (text.vocab, from advisor, SPECIAL_FAMILY). When: slot: the tie between the day's branch and a branch of the chart (dayMetrics.js reads the same seven words from code.compatMetrics.TIE_WORD since B26 G4, line 65)
- `almanac.day.cond.why.2`: Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 (text.vocab, from advisor, SPECIAL_FAMILY). When: slot: the tie between the day's branch and a branch of the chart (dayMetrics.js reads the same seven words from code.compatMetrics.TIE_WORD since B26 G4, line 65)
- `compat.meas.behind`: Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 (text.vocab, from advisor, SPECIAL_FAMILY). When: slot: the tie between two branches

## Members of TIE × 7

One row a member.

| Member | State |
|---|---|
| `bind` | written |
| `join` | written |
| `clash` | written |
| `punish` | written |
| `harm` | written |
| `repeat` | written |
| `same` | written |
