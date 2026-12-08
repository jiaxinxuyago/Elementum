# tpl_journey — The Reading tab: frames the app types in code  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_journey.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Copied from the app code by script, the words as the app holds them on 2026-12-08. The app still reads its code copy (the variable's source.also in Reading/Database/datamap/variables.json) until the B26 batch of its file switches the screen, so the words are read-only in the md until then. The batches: R7 (journeyData.js) and J1 (JourneyStage.jsx, RunSequence.jsx, V5Views.jsx).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_journey |
| **canonical name** | The Reading tab: frames the app types in code |
| **construct** | Station-only words of the Reading tab that the app held only in code until B26 S5 (8 December 2026). words_sheet: the bodies of the word sheet (Core, the condition, Grow, Release, Seat, Gate, Decade, Star). body_mind_line: the Codex line of the Day Master reading. mech_title: the heading of an energy's mechanism page. across_chart: the lines of the across-your-chart box. next_chapters: the Life Chapters line of the next card. Fill-ins are {name} tokens, and the $provenance row of each key says what each one stands for. |
| **status** | LIVE |
| **sources** | Elementum_App/src/components/journey/journeyData.js · Elementum_App/src/components/journey/JourneyStage.jsx · Elementum_App/src/components/journey/RunSequence.jsx · Elementum_App/src/components/journey/V5Views.jsx |

## Reading words (editable)

| Key | Words |
|---|---|
| `words_sheet.core` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | The energy you were cast with — your day master, the fixed center every other energy is read against. It doesn’t change; it’s the you the whole chart orbits. |
| `words_sheet.cond` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | {defline} So {remedy} it: {tail} |
| `words_sheet.cond_balanced` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | {defline} Nothing to force; {balanced_line} |
| `words_sheet.cat` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | The energy your chart runs short on. Feed it and the whole system moves easier — these are the energies to grow. |
| `words_sheet.fric` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | The energy already carrying weight. Add more and it jams the works — these are the energies to release. |
| `words_sheet.seat` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Your chart has seven seats, a stem and a branch at each of four gates (the day stem is you). One of ten characters sits in each seat, and the seat says where in your life that character works. |
| `words_sheet.gate` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Each of your four gates is a stretch of your life: the Year Gate to fifteen, the Month Gate from sixteen to thirty-four, the Day Gate from thirty-five to forty-seven, the Hour Gate from forty-eight on. |
| `words_sheet.decade` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Every ten years a new character runs underneath your life, set by your birth month. Some decades help your chart and some weigh on it, and each one colours the chapter it falls in. |
| `words_sheet.star` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | The symbolic stars are an older, lighter layer of the reading. Each one colours the gate it sits in, and some arrive with a decade or a year. |
| `body_mind_line` · read-only: still shown from Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | For you, Body is {body} and Mind is {mind}. |
| `mech_title.core` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, editable once its screen reads the content file | The energy that is you |
| `mech_title.other` · read-only: still shown from Elementum_App/src/components/journey/journeyData.js, editable once its screen reads the content file | Why {element} is your {function} |
| `across_chart.decade_one` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | Your decade from {age} carries {element}. |
| `across_chart.decade_many` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | Your decades from {ages} carry {element}. |
| `across_chart.decade_one_aged` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | Your ten years from age {age} carry {element}. |
| `across_chart.decade_many_aged` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | Your decades from ages {ages} carry {element}. |
| `across_chart.returns_one` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | {periods} carries {element}. Open your Almanac. |
| `across_chart.returns_many` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | {periods} carry {element}. Open your Almanac. |
| `across_chart.period_day` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | Today |
| `across_chart.period_month` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | This month |
| `across_chart.period_year` · read-only: still shown from Elementum_App/src/components/journey/V5Views.jsx, editable once its screen reads the content file | This year |
| `next_chapters` · read-only: still shown from Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | You are in your {chapter} |
