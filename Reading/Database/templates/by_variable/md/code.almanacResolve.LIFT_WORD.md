# `code.almanacResolve.LIFT_WORD`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.almanacResolve.LIFT_WORD` |
| Name | The word of a lift step (Weighs on you to Lifts you) |
| Type | text.vocab |
| Axis and count | LIFT × 5 |
| Axis | `LIFT`: The lift of a period (computed) |
| Forms | 1 |
| Alternates | 1 |
| Units | 5 |
| Written | 5 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/LIFT/lifts.json`, key `word` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: LIFT: A computed outcome of a period read against the chart. |
| Notes | chaptersResolve.js holds the same five words. The five words are typed in two files. B26 S6 (8 December 2026): the words moved into the station file beside the card of LIFT (owner Q34), read from the code by script, never retyped. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/dashboard/almanac/almanacResolve.js, LIFT_WORD. B26 G2 (9 December 2026): chaptersResolve.js reads the content file through the loader, so its place has left source.also. Code places in other files were left then, so the lock stayed until their batches switched them. B26 G3 (9 December 2026): almanacResolve.js reads the word from the content file (liftWord). Its list LIFT_STEP holds the five members as keys. Life Chapters read its own copy until G2 and G3 were joined. B26 W1 (9 December 2026, the merge of wave 1): with G1, G2 and G3 in one stack no code place is left in source.also, so the lock base went with the last place and the words are editable in the md twin. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `guidance.chapters.chapter`: Chapter lift: arrows and word - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, singleton, SPECIAL_FAMILY)
- `almanac.day`: Tile "How it sits with you": the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, SPECIAL_FAMILY)
- `almanac.day.sits.open`: Weighs to lifts thread: the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, SPECIAL_FAMILY)
- `almanac.month`: Tile "How it sits with you": the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, SPECIAL_FAMILY)
- `almanac.month.sits.open`: Weighs to lifts thread: the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, SPECIAL_FAMILY)
- `almanac.year`: Energy tile: lift word - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, SPECIAL_FAMILY)
- `almanac.year.energy.portrait`: Lift word - code.almanacResolve.LIFT_WORD - LIFT × 5 (text.vocab, from free, SPECIAL_FAMILY)

## Members of LIFT × 5

One row a member.

| Member | State |
|---|---|
| `Weighs on you` | written |
| `Leans against you` | written |
| `Even` | written |
| `Leans with you` | written |
| `Lifts you` | written |
