# `code.MetricBars.stand_words`  ·  by-variable record

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

## In the data variable map

|   |   |
|---|---|
| Variable | `code.MetricBars.stand_words` |
| Name | The stand of a measure in words (N of 5, Leans X, Between the two) |
| Type | text.template |
| Axis and count | LEVEL × 5 |
| Axis | `LEVEL`: The five levels of a measure (computed) |
| Forms | 2 (`PART`) |
| Alternates | 1 |
| Units | 16. 16: two words a level (trait and style, 10), and the six frames around the measures, which no level keys (frame: aria.step, aria.level, aria.list, aria.list_fallback, deep.head, deep.or). |
| Written | 16 |
| Missing | 0 |
| Status | live |
| Lives today | station: `00_NAMED/LEVEL/levels.json`, key `stand` |
| New since the Beta 1 design | yes: the old map did not hold it |
| Flags | `SPECIAL_FAMILY`: LEVEL: A computed outcome: the level a measure takes for this chart, this day or this pair. |
| Notes | A sentence built from the level or the end a thread leans to. The same sentence pattern is typed in three files. B26 S6 (8 December 2026): the words moved into the station file beside the card of LEVEL (owner Q34), read from the code by script, never retyped. Forms 2 (PART), units 10. Every code place that still holds them: source.also. The app still reads the code until its screen batch, and the md twin holds the words locked. The code before the switch: code: components/journey/MetricBars.jsx, the stand line. B26 G3 (9 December 2026): the day page reads the words from the content file (almanacWords.js standWord). The energy page and the pair page still hold their copies. B26 G4 (9 December 2026): MetricBars.jsx and the pair page of the design pass (CompatB1.jsx, through the dev door) read the words of a level from the content file. The J list: the words around the measures (the label a screen reader reads on a thread and on a level, the head of the measures read one at a time, the words that join the two ends of a thread: MetricBars.jsx:18, 22, 36, 62, 66, and the same label of a level at CompatB1.jsx:157), read from the code by script, are in the station under candidates.stand.frame, a member beside the axis. No code copy is left, so the lock is off. B26 G6 (9 December 2026): the frame aria.level is read also by JourneyStage.jsx:1375 and :1417 (the dots of an edge) and DepthViews.jsx:223 (the weight row of a star), through journeyWords.js levelAria. Those three places typed the same frame (S6, the J list). The aria labels they print are the same for every label and level (work/30/G6, level-aria-proof). B26 G6 S2 (the check of G6): AlmanacDayB1.jsx:211 (the day measures of the dev design) typed it too and reads it now through the same levelAria (almanacWords.js re-exports it), 132 cases, 0 differ. B26 G6 S3 (the check of G6): the list label of the measures, "{label} metrics", and its fallback "Function" (MetricBars.jsx:16, :29) were typed in code and counted by no variable. Read from the code by script (work/30/G6/scripts/g6words.mjs), never retyped, into candidates.stand.frame (aria.list, aria.list_fallback). MetricBars.jsx reads them now. |

## Fields that draw it

Each line reads `[UI Field] - [Var] - [AXIS] × [Count]`.

- `reading.energy.fn.measures`: Measure: where you stand, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, SPECIAL_FAMILY)
- `almanac.day.cond.measures`: Measure: where it stands, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, SPECIAL_FAMILY)
- `compat.meas.measure`: Measure: where the two stand, in words - code.MetricBars.stand_words - LEVEL × 5 (text.template, from free, SPECIAL_FAMILY). When: a level: "{level} of 5"

## Members of LEVEL × 5

One row a member.

| Member | State |
|---|---|
| `1` | written |
| `2` | written |
| `3` | written |
| `4` | written |
| `5` | written |
