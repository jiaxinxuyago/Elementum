# poles  ·  POLE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/POLE/poles.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S7. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | POLE |
| **key** | poles |
| **construct** | Grow, release, keep: the role word of an energy (pill), and the energy row of a period in the Almanac (energy_row). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · moved from code (B26 S7), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S7) |

## Reading words (editable)

| Key | Words |
|---|---|
| `pill.grow.word` · read-only: still shown from Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/journey/WheelMotion.jsx, Elementum_App/src/components/journey/BlueprintFigures.jsx, Elementum_App/src/components/journey/ChaptersViews.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | Grow |
| `pill.grow.button` · read-only: still shown from Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/journey/WheelMotion.jsx, Elementum_App/src/components/journey/BlueprintFigures.jsx, Elementum_App/src/components/journey/ChaptersViews.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | Grow it |
| `pill.release.word` · read-only: still shown from Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/journey/WheelMotion.jsx, Elementum_App/src/components/journey/BlueprintFigures.jsx, Elementum_App/src/components/journey/ChaptersViews.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | Release |
| `pill.release.button` · read-only: still shown from Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/journey/WheelMotion.jsx, Elementum_App/src/components/journey/BlueprintFigures.jsx, Elementum_App/src/components/journey/ChaptersViews.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | Release it |
| `pill.keep.word` · read-only: still shown from Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/journey/WheelMotion.jsx, Elementum_App/src/components/journey/BlueprintFigures.jsx, Elementum_App/src/components/journey/ChaptersViews.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | Keep |
| `pill.keep.button` · read-only: still shown from Elementum_App/src/components/journey/MergedViews.jsx, Elementum_App/src/components/journey/WheelMotion.jsx, Elementum_App/src/components/journey/BlueprintFigures.jsx, Elementum_App/src/components/journey/ChaptersViews.jsx, Elementum_App/src/components/journey/EnergyJourney.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, Elementum_App/src/components/journey/RunSequence.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/reading/ReadingDayMasterCard.jsx, editable once its screen reads the content file | Keep |
| `energy_row.grow` | you grow it |
| `energy_row.release` | you release it |
| `energy_row.keep` | you hold it even |
| `energy_row.row.over` | {el}, over {gel} |
| `energy_row.row.under` | {gel} underneath |
