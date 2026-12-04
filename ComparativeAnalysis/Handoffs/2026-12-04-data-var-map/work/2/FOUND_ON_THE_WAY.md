# Found on the way

Date 2026-12-04. Ruling 38: every defect, contradiction, duplicate copy and dead link the five builders and the merge met while they mapped the app. One row each, with its code line under `Elementum_App/src/`. Nothing here is fixed in this task. Made by `work/2/merge/write_docs.py` from `work/2/merge/found.json`.

46 rows in 4 groups.

## Defects a reader can meet

| # | What | Code line | Met by |
|---|---|---|---|
| 1 | From 4 February 2027 the year switch offers the Fire Horse year as the year before, and its lived form has no units. A Seeker or Advisor who picks it gets the older year layout. The Earth Monkey year is offered from 1 July 2027 and is not written either. The Fire Goat painting is due by 4 February 2027 (rulings 24 and 37). | components/dashboard/almanac/AlmanacYearB2.jsx:101, components/dashboard/almanac/yearResolve.js:102 | 2P4 |
| 2 | The older year layout opens on the wrong year. AlmanacYearB1 keeps its own switch state, so it opens on this year and not on the year the reader picked. Picking the empty year again inside it falls through to a third layout, AlmanacYearOld. | components/dashboard/almanac/AlmanacViews.jsx:530 | 2P4 |
| 3 | The world's sign of a year is entered by hand for nine years and ends in 2032. | engine/almanac/yearReactions.js:94 | 2P4 |
| 4 | The hour finder gives the reader an animal (The Snake Hour). The year reading's rule is that an animal names the year and never the reader (owner YR2 A). The two pages disagree. | components/dashboard/ChartResonanceScreen.jsx:148 | 2P4 |
| 5 | The profile shows Beijing when no place was picked, beside the notice that the location is not confirmed. | components/dashboard/tabs/ProfileScreen.jsx:53 | 2P4 |
| 6 | The line What's a pillar? → Codex at the foot of the birth chart has no tap handler. It reads as a link and does nothing. | components/reading/ReadingPillarChartCard.jsx:118 | 2P4 |
| 7 | A name changed in the station does not reach the welcome screen or the upgrade welcome: each reads its own copy of the ten Day Master names. | components/onboarding/WelcomeScreen.jsx:19, components/dashboard/UpgradeModal.jsx:31 | 2P1, 2P4 |
| 8 | If the station's Day Master reading and its code copy ever differ, the Mentor reads the code copy. | components/dashboard/consultantPayload.js:149, content/reading/readingContent.js:14 | 2P2 |
| 9 | A reader who owns a Self-Report still has it sent to the Mentor, though the Self-Report is parked and has no door (GD14, ruling 22). | components/dashboard/consultantPayload.js:162 | 2P2 |
| 10 | The two code homes of a period's side disagree on one case: the own element of a Balanced chart is heavy for a decade and helping for a day, a month or a year (ruling 56). | components/reading/domainsResolve.js:77, engine/almanac/index.js:225 | QA S4 |

## Text typed twice or more

| # | What | Code line | Met by |
|---|---|---|---|
| 1 | The ten Day Master names: the station (STEM.archetype_name) and two code copies. | components/onboarding/WelcomeScreen.jsx:19 WELCOME_PLATES, components/dashboard/UpgradeModal.jsx:31 ARCHETYPE_NAMES | 2P1, 2P4 |
| 2 | The five painted dots of the wheel are embedded in the stylesheet as data URIs, a copy of the dot files (image.dot_sign). | components/journey/journey.css:71 | 2P1 |
| 3 | The three keyword chips (ELEMENT_GOD.adj_chips) repeat the first three ledger words of ELEMENT_GOD.fn_reading in all 100 cells. The page reads the ledger, so the chips are a second copy that never shows and must stay in step. | components/journey/journeyData.js:505 | 2P1 |
| 4 | The sentence {Element} is your {Function}. is typed in JSX in six files, and the station holds it in older words that no code reads (tpl_relation_row). | components/journey/LadderViews.jsx:125, RunSequence.jsx:69, EnergyJourney.jsx:252, FunctionReading.jsx:37, MergedViews.jsx:382, components/dashboard/almanac/AlmanacYearB2.jsx:171 and 216 | 2P1, 2P4 |
| 5 | The seat names are built in code, and the station holds the same 70 names, 70 Chinese names and 7 seat names under keys no code reads (POSITION.term, term_zh, slot_zh). | content/positions.js:47, 49 and 37, components/reading/positionsResolve.js:59 | 2P2, 2P4 |
| 6 | The hour chip line is typed in JSX, and the station holds it in older words that no code reads (tpl_hour_chip). | components/reading/ReadingPillarChartCard.jsx:116 | base, ruling 21 |
| 7 | The Day Master reading has a code copy (DM_READING) beside the station text (STEM.dm_claims, STEM.dm_mechanism). | content/reading/readingContent.js:14 | 2P2 |
| 8 | The five element names are held in three tables. | contract/archetypeSchema.js:52 ELEMENTS, components/journey/journeyData.js:28 EL_NAME, engine/calculator.js:30 STEM_ELEM | 2P1, 2P4 |
| 9 | The five function names are held in two tables. | content/k2.js:33 K2_FUNCTIONS, engine/almanac/index.js:37 FN_OF_FAMILY | 2P4 |
| 10 | The eight names of the parts of life are held in two tables. | content/positions.js:32 DOMAIN_TAXONOMY, engine/almanac/index.js:29 DOMAINS | 2P4 |
| 11 | The twelve animal names are held in two tables. | engine/almanac/yearSign.js:19 YEAR_ANIMAL, components/dashboard/almanac/AlmanacViews.jsx:299 | 2P4 |
| 12 | The four words Quiet, Open, Tested, Mixed are typed twice. | components/dashboard/almanac/AlmanacViews.jsx:171 CUE, components/journey/DepthViews.jsx:218 YEAR_CUE | 2P2, 2P3 |
| 13 | The sentence that says where a measure stands is typed in three files. | components/journey/MetricBars.jsx, components/dashboard/almanac/AlmanacDayB1.jsx:194, components/dashboard/tabs/CompatB1.jsx:72 | 2P3 |
| 14 | The seven ties are held in two tables, one as plain words and one as verbs. | engine/compatMetrics.js:79 TIE_WORD, engine/dayMetrics.js:65 TIE_WORD | 2P3 |
| 15 | The frame Also touched and Quiet is typed in three files. | components/dashboard/almanac/AlmanacViews.jsx:348, AlmanacMonthB1.jsx:141, AlmanacYearB2.jsx:315 | 2P3, 2P4 |
| 16 | The six landing verbs are held in two tables, one with a capital and one without. | components/reading/chaptersResolve.js:34 LAND_VERB, components/dashboard/almanac/almanacResolve.js:32 VERB | 2P2, 2P3 |
| 17 | The five lift words are held in two tables. | components/dashboard/almanac/almanacResolve.js:35 LIFT_WORD, components/reading/chaptersResolve.js:30 LIFT_WORD | 2P2 |
| 18 | The sentence {Domain} carries the most weight in your life is typed in four files. | components/journey/DomainsViews.jsx:72, DepthViews.jsx:117, V5Views.jsx:164, JourneyStage.jsx:596 | 2P1, 2P2 |
| 19 | The role words Grow, Release and Keep are typed in three files. | components/journey/MergedViews.jsx:227 pillOf, WheelMotion.jsx:69 VERB, JourneyStage.jsx:515 | 2P1 |
| 20 | The age span of a chapter is typed in four spellings, and the chapter name in three files. | components/journey/DepthViews.jsx:27 and 29, components/reading/domainsResolve.js:43, components/journey/ChaptersViews.jsx:211, components/reading/chaptersResolve.js:26, components/reading/depthResolve.js:34 | 2P2 |
| 21 | The headline Who completes your chart? is a literal on the compatibility door and a station line (tpl_type · circle, the cta form) on the reading catalogue. | components/dashboard/tabs/CompatB1.jsx:206 | 2P3 |
| 22 | The five element characters are typed in three tables. The two pages that draw them read their own copies, not the table the map first named. | components/journey/journeyData.js EL_HZ, components/journey/EnergyJourney.jsx:25 HAN, components/journey/RunSequence.jsx:52 HAN | QA S5 |

## Content written that can never show

| # | What | Code line | Met by |
|---|---|---|---|
| 1 | The definition lines of the two remedies, Channel and Refill (REMEDY.defline). The table is read for a condition only. Now in the obsolete list. | components/journey/journeyData.js:127 DEFLINE, read at :273 and JourneyStage.jsx:842 | merge |
| 2 | CONDITION.run_line, three lines. Its only reader is the older first reading, drawn only when the type is not built, and the type is built for every chart. Dormant. | components/journey/MergedViews.jsx:510, JourneyStage.jsx:776 to 788 | merge |
| 3 | GOD.keyword, ten words. Its only reader is the block WHO RUNS IT of the older domains section of an energy, which no door of the new design opens. Now in the obsolete list. | components/journey/JourneyStage.jsx:1573 to 1576 | merge |
| 4 | GOD.adj_catalyst and GOD.adj_friction, 60 words. A fallback for a cell with no chips, and every cell has them. Dormant. | components/journey/journeyData.js:505 | base, 2P1 |
| 5 | The gloss of each god and of each star (GLOSS 10, STAR_GLOSS 19). Each is read only inside the draft line of a unit that is written. Dormant. | components/reading/depthResolve.js:43 and 44 | 2P2 |
| 6 | Five headline patterns used only where a pair has no headline, and all 25 pairs have one (REL_HEAD_FALLBACK). The same function reads a stem cell energy_faces that is empty in every stem file. | components/journey/journeyData.js:948 and 1059 | 2P1 |
| 7 | The year line of the Almanac's own energy family (tpl_almanac · ENERGY · year, 17 units and 2 more). The Life Chapters unit of the same key is read first and is always written. Dormant. | components/dashboard/almanac/almanacResolve.js energyLine | base |
| 8 | The six year_bond lines of the Blueprint file. A fallback under the Life Chapters landing line, which has all 24. Dormant. | components/dashboard/almanac/almanacResolve.js landing | base |
| 9 | A lock line written for Free on a lived year. Free reads this year only. | components/dashboard/almanac/AlmanacYearB2.jsx:270 | 2P4 |
| 10 | 321 written units in 33 variables that no chart reaches: 100 carry lines under catalyst and friction that no code reads, 30 structure notes for the older rules, 37 base lines of a bond, the Love lines of a decade, mind.even and order.even in each energy family, bridge.season_breaker (no code builds its key), mark.decade and the like. Each is named in the notes of its variable. | work/2/base/counts.md section 11 | base |

## Promises with no door

| # | What | Code line | Met by |
|---|---|---|---|
| 1 | The upgrade sheet's Seeker list names the Energy Manual and the Elemental Draw, and the upgrade welcome names the Energy Manual. Neither has a door with the switch on. Two of the hooks that open the sheet (Self-Report, Energy Manual) come from screens with no door. | components/dashboard/UpgradeModal.jsx:86, 89, 101 and 596 | 2P4 |
| 2 | The Mentor's consent card and its context row name the Energy Manual, which has no door in the new design. | components/dashboard/AIConsultantScreen.jsx:97 and 257 | 2P2 |
| 3 | The foot line of the birth chart promises the Codex and has no tap handler. | components/reading/ReadingPillarChartCard.jsx:118 | 2P4 |
| 4 | Written content with no page in the new design: 70 rows of the obsolete list carry the status written_no_page, the seat readings among them (ruling 1). | work/2/datamap/obsolete.json | base |

