# tpl_relation_row  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_relation_row.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Slot-filled at runtime from derived values only (REA_03 §10 rule 3). The screens print it three ways: as it stands (RunSequence.jsx, MergedViews.jsx, AlmanacYearB2.jsx), with a full stop (LadderViews.jsx, EnergyJourney.jsx, FunctionReading.jsx), and with " energy." after the function (EnergyJourney.jsx, MergedViews.jsx). {El} is the element, {Fn} the function it plays for the reader (7 December 2026).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_relation_row |
| **construct** | Derived slot template (REA_03 §5; REA_02 §5h) |
| **status** | LIVE |
| **budget** | one line |
| **sources** | REA_03 §5 (patterns) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pattern` · read-only: still shown from Elementum_App/src/components/journey/LadderViews.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/FunctionReading.jsx, Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | {El} is your {Fn} |

## Ore (retired words, read-only)

| Field | Value |
|---|---|
| `retired_2026-12-07_live_words.pattern` | {El} is your {Relation} |
