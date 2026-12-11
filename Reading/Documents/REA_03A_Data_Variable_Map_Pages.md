# REA_03A · Data Variable Map Pages: every page and every field

> **A generated companion of [REA_03](REA_03_Reading_Generation_Schema.md), the data variable map.** This file is written whole by `Elementum_App/tools/build-data-var-map.mjs` from `Reading/Database/datamap/pages.json`. Never edit it: change the source and run the tool. REA_03 holds the law, the flags, the totals, the axis catalogue, the variables, the obsolete list and the index of these pages (M5). The pages are a file of their own so that each document stays small enough for github.com to render.

<!-- Made from Reading/Database/datamap/ (source hash b881b89df192). -->

139 pages and 1,083 fields, by area, then in the order of the source. A page id names a page template, not a numbered page: a reading whose page count changes with the chart is one template for each kind of page.

How to read a table. The first column is the display form `[UI Field] - [Var] - [AXIS] × [Count]`, one row for each variable a field can draw. `(n to write)` means the variable is read for fewer members than its axis holds. `, each year sign` means the line is written again for every year. `no axis` is a derived number or date. A field with more than one row draws them together or picks between them. Where it picks, the last column says when. **From** is the lowest tier that sees the field, and a tier after "locked for" sees a lock in its place. **Marks** holds the flags of the variable, "singleton" for the reader's own persistent chart data drawn once, and "all shown" for a set every reader sees whole. A catalogue or an art page lists its singletons first. A field that one tier sees and the same tier meets locked has its reason under the table. The types, the flags and the axes are explained in REA_03.

## Index of pages

- **First run (12).** [`firstrun.loading`](#firstrun-loading), [`firstrun.step1`](#firstrun-step1), [`firstrun.step2`](#firstrun-step2), [`firstrun.step3`](#firstrun-step3), [`firstrun.step4`](#firstrun-step4), [`firstrun.step4a`](#firstrun-step4a), [`firstrun.step5`](#firstrun-step5), [`firstrun.step6`](#firstrun-step6), [`firstrun.step6a`](#firstrun-step6a), [`firstrun.step7`](#firstrun-step7), [`firstrun.step7a`](#firstrun-step7a), [`firstrun.welcome`](#firstrun-welcome)
- **The revelation (6).** [`revelation.naming`](#revelation-naming), [`revelation.story.cond`](#revelation-story-cond), [`revelation.story.energy`](#revelation-story-energy), [`revelation.story.model`](#revelation-story-model), [`revelation.story.rx`](#revelation-story-rx), [`revelation.story.who`](#revelation-story-who)
- **Reading (28).** [`reading.catalogue`](#reading-catalogue), [`reading.daymaster.claims`](#reading-daymaster-claims), [`reading.daymaster.edge`](#reading-daymaster-edge), [`reading.daymaster.five`](#reading-daymaster-five), [`reading.daymaster.head`](#reading-daymaster-head), [`reading.daymaster.run`](#reading-daymaster-run), [`reading.daymaster.sign`](#reading-daymaster-sign), [`reading.daymaster.type`](#reading-daymaster-type), [`reading.dm.condition`](#reading-dm-condition), [`reading.dm.core`](#reading-dm-core), [`reading.dm.energies`](#reading-dm-energies), [`reading.dm.line`](#reading-dm-line), [`reading.dm.nature`](#reading-dm-nature), [`reading.dm.run`](#reading-dm-run), [`reading.dm.type`](#reading-dm-type), [`reading.dm.who`](#reading-dm-who), [`reading.energy`](#reading-energy), [`reading.energy.fn.keywords`](#reading-energy-fn-keywords), [`reading.energy.fn.measures`](#reading-energy-fn-measures), [`reading.energy.fn.open`](#reading-energy-fn-open), [`reading.energy.fn.remedy`](#reading-energy-fn-remedy), [`reading.energy.fn.where`](#reading-energy-fn-where), [`reading.energy.own.hold`](#reading-energy-own-hold), [`reading.energy.own.nature`](#reading-energy-own-nature), [`reading.energy.own.why`](#reading-energy-own-why), [`reading.share`](#reading-share), [`reading.sheet`](#reading-sheet), [`reading.wordsheet`](#reading-wordsheet)
- **Guidance (28).** [`guidance.blueprint.open`](#guidance-blueprint-open), [`guidance.blueprint.pairings`](#guidance-blueprint-pairings), [`guidance.blueprint.runs`](#guidance-blueprint-runs), [`guidance.blueprint.season`](#guidance-blueprint-season), [`guidance.blueprint.seen`](#guidance-blueprint-seen), [`guidance.blueprint.structure`](#guidance-blueprint-structure), [`guidance.blueprint.unseen`](#guidance-blueprint-unseen), [`guidance.chapters.board`](#guidance-chapters-board), [`guidance.chapters.chapter`](#guidance-chapters-chapter), [`guidance.chapters.close`](#guidance-chapters-close), [`guidance.chapters.decade`](#guidance-chapters-decade), [`guidance.chapters.gap`](#guidance-chapters-gap), [`guidance.chapters.open`](#guidance-chapters-open), [`guidance.chapters.sections`](#guidance-chapters-sections), [`guidance.chapters.years`](#guidance-chapters-years), [`guidance.domain.decade`](#guidance-domain-decade), [`guidance.domain.how`](#guidance-domain-how), [`guidance.domain.locked`](#guidance-domain-locked), [`guidance.domain.open`](#guidance-domain-open), [`guidance.domain.seats`](#guidance-domain-seats), [`guidance.domain.year`](#guidance-domain-year), [`guidance.domains`](#guidance-domains), [`guidance.hub`](#guidance-hub), [`guidance.mentor`](#guidance-mentor), [`guidance.stars.close`](#guidance-stars-close), [`guidance.stars.guests`](#guidance-stars-guests), [`guidance.stars.open`](#guidance-stars-open), [`guidance.stars.years`](#guidance-stars-years)
- **Codex (2).** [`codex.entry`](#codex-entry), [`codex.hub`](#codex-hub)
- **Almanac (37).** [`almanac.day`](#almanac-day), [`almanac.day.cond.behind`](#almanac-day-cond-behind), [`almanac.day.cond.measures`](#almanac-day-cond-measures), [`almanac.day.cond.open`](#almanac-day-cond-open), [`almanac.day.cond.why.1`](#almanac-day-cond-why-1), [`almanac.day.cond.why.2`](#almanac-day-cond-why-2), [`almanac.day.sits.behind`](#almanac-day-sits-behind), [`almanac.day.sits.lands`](#almanac-day-sits-lands), [`almanac.day.sits.open`](#almanac-day-sits-open), [`almanac.day.sits.week`](#almanac-day-sits-week), [`almanac.day.sits.work.energy`](#almanac-day-sits-work-energy), [`almanac.day.sits.work.five`](#almanac-day-sits-work-five), [`almanac.day.sits.work.land`](#almanac-day-sits-work-land), [`almanac.hub`](#almanac-hub), [`almanac.month`](#almanac-month), [`almanac.month.lands.domains`](#almanac-month-lands-domains), [`almanac.month.lands.open`](#almanac-month-lands-open), [`almanac.month.sits.behind`](#almanac-month-sits-behind), [`almanac.month.sits.open`](#almanac-month-sits-open), [`almanac.month.sits.work.energy`](#almanac-month-sits-work-energy), [`almanac.month.sits.work.five`](#almanac-month-sits-work-five), [`almanac.month.sits.work.land`](#almanac-month-sits-work-land), [`almanac.year`](#almanac-year), [`almanac.year.unwritten`](#almanac-year-unwritten), [`almanac.year.energy.close`](#almanac-year-energy-close), [`almanac.year.energy.open`](#almanac-year-energy-open), [`almanac.year.energy.portrait`](#almanac-year-energy-portrait), [`almanac.year.energy.reactions`](#almanac-year-energy-reactions), [`almanac.year.energy.signs`](#almanac-year-energy-signs), [`almanac.year.measures.domain`](#almanac-year-measures-domain), [`almanac.year.measures.open`](#almanac-year-measures-open), [`almanac.year.zodiac.animal`](#almanac-year-zodiac-animal), [`almanac.year.zodiac.months`](#almanac-year-zodiac-months), [`almanac.year.zodiac.open`](#almanac-year-zodiac-open), [`almanac.year.zodiac.stars`](#almanac-year-zodiac-stars), [`almanac.year.zodiac.meetings`](#almanac-year-zodiac-meetings), [`almanac.year.zodiac.turns`](#almanac-year-zodiac-turns)
- **Compatibility (14).** [`compat.add.current`](#compat-add-current), [`compat.add.date`](#compat-add-date), [`compat.add.gender`](#compat-add-gender), [`compat.add.hour`](#compat-add-hour), [`compat.add.hourwindow`](#compat-add-hourwindow), [`compat.add.leave`](#compat-add-leave), [`compat.add.name`](#compat-add-name), [`compat.door`](#compat-door), [`compat.fit.open`](#compat-fit-open), [`compat.fit.reading`](#compat-fit-reading), [`compat.meas.behind`](#compat-meas-behind), [`compat.meas.measure`](#compat-meas-measure), [`compat.meas.open`](#compat-meas-open), [`compat.reveal`](#compat-reveal)
- **Profile (7).** [`profile`](#profile), [`profile.auth`](#profile-auth), [`profile.chart`](#profile-chart), [`profile.hour.intro`](#profile-hour-intro), [`profile.hour.question`](#profile-hour-question), [`profile.hour.result`](#profile-hour-result), [`profile.recovery`](#profile-recovery)
- **Upgrade (3).** [`upgrade.ceremony`](#upgrade-ceremony), [`upgrade.sheet`](#upgrade-sheet), [`upgrade.welcome`](#upgrade-welcome)
- **App shell (2).** [`app.error`](#app-error), [`app.tabbar`](#app-tabbar)

## First run · 12 pages, 11 fields

<a id="firstrun-loading"></a>

### `firstrun.loading` · First run: the loading screen

Art page · Free, Seeker, Advisor · 1 field · component `LoadingScreen`.

Note: No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Five element signs, turning - icon.el - ELEMENT × 5 | icon | Free | all shown |

Fixed, the same for every reader: 2 interface labels, 0 icons, 1 picture, 0 marks.

<a id="firstrun-step1"></a>

### `firstrun.step1` · First run: birth year

Flow page · Free, Seeker, Advisor · 1 field · component `Step1_Year`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Year wheel: the year picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 12 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="firstrun-step2"></a>

### `firstrun.step2` · First run: birth month

Flow page · Free, Seeker, Advisor · 1 field · component `Step2_Month`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Month wheel: the month picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 13 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="firstrun-step3"></a>

### `firstrun.step3` · First run: birth day

Flow page · Free, Seeker, Advisor · 1 field · component `Step3_Day`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Day wheel: the day picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 13 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="firstrun-step4"></a>

### `firstrun.step4` · First run: birth hour

Flow page · Free, Seeker, Advisor · 1 field · component `Step4_Hour`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Hour wheel: the hour picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 15 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="firstrun-step4a"></a>

### `firstrun.step4a` · First run: part of the day (hour not known exactly)

Flow page · Free, Seeker, Advisor · 1 field · component `Step4A_HourWindow`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Hour window tile: element sign - icon.inline-el - ELEMENT × 5 | icon | Free | all shown |

Fixed, the same for every reader: 31 interface labels, 0 icons, 1 picture, 0 marks.

<a id="firstrun-step5"></a>

### `firstrun.step5` · First run: birth place

Flow page · Free, Seeker, Advisor · 2 fields · component `Step5_Location`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| City box: what the reader typed - derived.reader_input - no axis | derived | Free |   |
| City matches: name, region and country - derived.place_search - no axis | derived | Free |   |

Fixed, the same for every reader: 10 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="firstrun-step6"></a>

### `firstrun.step6` · First run: gender

Flow page · Free, Seeker, Advisor · 0 fields · component `Step6_Polarity`.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 9 interface labels, 0 icons, 1 picture, 1 mark.

<a id="firstrun-step6a"></a>

### `firstrun.step6a` · First run: energy current (gender not given)

Flow page · Free, Seeker, Advisor · 0 fields · component `Step6A_EnergyCurrent`.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 12 interface labels, 0 icons, 1 picture, 0 marks.

<a id="firstrun-step7"></a>

### `firstrun.step7` · First run: daily reminder

Flow page · Free, Seeker, Advisor · 0 fields · component `Step7_Notify`.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 11 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="firstrun-step7a"></a>

### `firstrun.step7a` · First run: reminder time

Flow page · Free, Seeker, Advisor · 1 field · component `Step7A_NotifyTime`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Delivery time: the time picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 11 interface labels, 1 icon, 1 picture, 0 marks.

<a id="firstrun-welcome"></a>

### `firstrun.welcome` · First run: welcome

Art page · Free, Seeker, Advisor · 2 fields · component `WelcomeScreen`.

Note: No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Day Master plate, one of ten in turn - image.stem_medallion - STEM × 10 | image | Free | all shown |
| Day Master name under the plate - STEM.archetype_name - STEM × 10 | text.vocab | Free | all shown |

Fixed, the same for every reader: 12 interface labels, 0 icons, 1 picture, 0 marks.

## The revelation · 6 pages, 55 fields

<a id="revelation-naming"></a>

### `revelation.naming` · The revelation: the Naming

Art page · Free, Seeker, Advisor · 10 fields · component `JourneyStage (the rvl-overlay block)`.

**Singletons: the reader's own persistent data (6 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Stage painting behind the name - image.dm_stage - STEM × 10 | image | Free |   |
| Day Master plate - image.stem_medallion - STEM × 10 | image | Free |   |
| Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Taichi mark: the yin or yang side - icon.inline-yy - POLARITY × 2 | icon | Free |   |
| Five energies: ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |
| Five energies: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free |   |

**Every other field (4 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Element line under the name - STEM.ladder - STEM × 10 | text.reading | Free |   |
| Recognition line - STEM.ladder - STEM × 10 | text.reading | Free |   |
| Five energies: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |
| Foot line: what a Day Master is - tpl_ladder · naming_footnote - TEMPLATED × 1 | text.reading | Free |   |

Fixed, the same for every reader: 4 interface labels, 1 icon, 0 pictures, 0 marks.

<a id="revelation-story-cond"></a>

### `revelation.story.cond` · The revelation: first reading card (cond)

Reading page · Free, Seeker, Advisor · 5 fields · component `LadderReading`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Run dial - metric.dm_strength.score - CHART × 1 | metric | Free | singleton |
| Run dial - metric.condition.band - CHART × 1 | metric | Free | singleton |
| Headline: how you run - tpl_ladder · condition - CONDITION × 3 | text.reading | Free |   |
| Body - tpl_ladder · condition - CONDITION × 3 | text.reading | Free |   |
| Try line - tpl_ladder · condition - CONDITION × 3 | text.reading | Free |   |
| Day Master painting behind the card - image.dm_painting - STEM × 10 | image | Free | singleton |

Fixed, the same for every reader: 3 interface labels, 0 icons, 0 pictures, 0 marks.

<a id="revelation-story-energy"></a>

### `revelation.story.energy` · The revelation: first reading card (energy)

Reading page · Free, Seeker, Advisor · 13 fields · component `LadderReading`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Energy: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Energy: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Energy kicker: element and its function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Energy kicker: element and its function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Function line - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the element |
| Function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills the slot for the function |
| Three words - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.vocab | Free |   | the three ledger words of the lead god's cell at the energy's pole. Two gods under 60% each blend their ledgers |
| In you: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |   |
| In you: dominance bar, this energy lit - metric.element_share.percent - ELEMENT × 5 | metric | Free | singleton |   |
| Measure row: name - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   |   |
| Measure row: level mark - metric.function_measure.level - FUNCTION_MEASURE × 15 | metric | Free |   |   |
| Measure row: thread and bead - metric.function_measure.level - FUNCTION_MEASURE × 15 | metric | Free |   |   |
| Measure row: the two ends of the thread - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   |   |
| Teaser line - ELEMENT_PAIR.cta_verdict - ELEMENT·PAIR × 25 | text.teaser | Free |   |   |

Fixed, the same for every reader: 4 interface labels, 0 icons, 0 pictures, 2 marks.

<a id="revelation-story-model"></a>

### `revelation.story.model` · The revelation: first reading card (model)

Reading page · Free, Seeker, Advisor · 10 fields · component `LadderReading`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Day Master plate - image.stem_medallion - STEM × 10 | image | Free | singleton |   |
| Day Master name and stem sign - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |   |
| Day Master name and stem sign - derived.dm_name - STEM × 10 | derived | Free | singleton | the stem character after the dot |
| Headline: the five elements as one model - tpl_ladder · model_heading - TEMPLATED × 1 | text.reading | Free |   |   |
| Energy row: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Energy row: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Energy row: element and its function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Energy row: element and its function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Energy row: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |   |
| Energy row: the function in a line - tpl_ladder · function_short - FAMILY × 5 | text.reading | Free |   |   |
| Dominance bar - metric.element_share.percent - ELEMENT × 5 | metric | Free | singleton |   |
| Closing line - tpl_ladder · model_close - TEMPLATED × 1 | text.reading | Free |   |   |

Fixed, the same for every reader: 3 interface labels, 0 icons, 0 pictures, 0 marks.

<a id="revelation-story-rx"></a>

### `revelation.story.rx` · The revelation: first reading card (rx)

Reading page · Free, Seeker, Advisor · 7 fields · component `LadderReading`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Type name - tpl_type · name - TEMPLATED × 1 | text.template | Free | singleton |   |
| Type name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton | fills {Archetype} |
| Type name - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton | fills {Fn}, the function the chart holds most of |
| Mode line - tpl_ladder · mode_plain - FAMILY × 5 | text.vocab | Free |   |   |
| Need line - tpl_ladder · need_pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Need line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Mode} |
| Need line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El}, the energy to grow first |
| Need line - tpl_ladder · need_phrase - FAMILY × 5 | text.vocab | Free |   | fills {phrase}, by the function of that energy |
| Need line - STEM.ladder - STEM × 10 | text.reading | Free |   | fills {phrase} where the stem has its own row (overrides need_phrase.\<function>) |
| Start here: the step - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | the step to grow the function of the needed energy |
| Start here: the step - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | when the needed energy is already abundant or dominant |
| Start here: the step - tpl_ladder · bridge - BRIDGE × 2 | text.reading | Free | SPECIAL_FAMILY | the bridging line that comes before a bridged step |
| Circle: plates of the Day Masters who carry the needed energy - image.stem_medallion - STEM × 10 | image | Free |   |   |
| Circle: plates of the Day Masters who carry the needed energy - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |
| Circle line - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |
| Circle line - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {Fuel} and {Bond}, in the plural for {Fuel} |
| Circle line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Circle line - tpl_ladder · circle_close - TEMPLATED × 1 | text.reading | Free |   | the closing question, when the chart has a need |
| Stage painting behind the card - image.dm_stage - STEM × 10 | image | Free | singleton |   |

Fixed, the same for every reader: 5 interface labels, 3 icons, 0 pictures, 0 marks.

<a id="revelation-story-who"></a>

### `revelation.story.who` · The revelation: first reading card (who)

Reading page · Free, Seeker, Advisor · 10 fields · component `LadderReading`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Day Master painting behind the card - image.dm_painting - STEM × 10 | image | Free | singleton |   |
| Core energy: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Core energy: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Core energy kicker - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Day Master name kicker - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |   |
| Headline: what the core element is - tpl_ladder · element_heading - ELEMENT × 5 | text.reading | Free |   |   |
| As line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| You might notice: three lines - STEM.ladder - STEM × 10 | text.reading | Free |   | the first line, the row behaviour |
| You might notice: three lines - STEM.dm_claims - STEM × 10 | text.reading | Free |   | the second and third lines, the two claims |
| Contrast line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| Inscription - STEM.inscription - STEM × 10 | text.reading | Free |   |   |

Fixed, the same for every reader: 4 interface labels, 0 icons, 0 pictures, 0 marks.

## Reading · 28 pages, 312 fields

<a id="reading-catalogue"></a>

### `reading.catalogue` · Your reading: the catalogue (wheel, what the chart asks, tiles)

Catalogue page · Free, Seeker, Advisor · 23 fields · component `AlbumHub (in JourneyStage)`.

**Singletons: the reader's own persistent data (18 fields, 24 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Identity: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |   |
| Identity: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Type line - tpl_type · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Type line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Fn}, the function the chart holds most of |
| Type line - tpl_type · mode - FAMILY × 5 | text.vocab | Free |   | fills {mode}, by that function |
| Type line - tpl_type · needs - NEED_STATE × 7 | text.template | Free | SPECIAL_FAMILY | fills {needs}, by the amount of the energy to grow, or same, or balanced |
| Type line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} inside the needs clause |
| Dominance wheel - metric.element_share.percent - ELEMENT × 5 | metric | Free |   |   |
| Wheel: release and grow zones - metric.role.pole - ELEMENT × 5 | metric | Free |   |   |
| Wheel centre: Day Master seal - image.stem_medallion - STEM × 10 | image | Free |   | every stem but 庚 |
| Wheel centre: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   | 庚, the one stem with a seal chip |
| Wheel node: painted dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Wheel node: element mark - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Wheel node: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |   |
| Wheel node: role pip - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Wheel node: role pip - metric.role.pole - ELEMENT × 5 | metric | Free |   |   |
| Wheel node: role word - code.MergedViews.pillOf - POLE × 3 | text.vocab | Free |   |   |
| Wheel node: function name - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Wheel node: relation label - tpl_cycle_line · relation_labels - FAMILY × 5 | text.vocab | Free |   |   |
| Chart asks: energy ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Chart asks: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Chart asks: function name under the dot - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Words note: condition chip - CONDITION.term - CONDITION × 3 | text.vocab | Free |   |   |
| Words note: condition mark - icon.ic-condition - CONDITION × 3 | icon | Free |   |   |

**Every other field (5 fields, 9 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Read count line - derived.reader_progress - no axis | derived | Free |   |   |
| Circle tile: headline - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |
| Circle tile: headline - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {Fuel} in the plural, or {Bond} |
| Circle tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Circle tile: plates - image.stem_medallion - STEM × 10 | image | Free |   |   |
| Circle tile: plates - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |
| Circle tile: names under the plates - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Circle tile: names under the plates - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |
| Circle tile: foot question - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |

Fixed, the same for every reader: 26 interface labels, 5 icons, 2 pictures, 0 marks.

<a id="reading-daymaster-claims"></a>

### `reading.daymaster.claims` · Day Master page (the seven-section page): claims

Reading page · Free, Seeker, Advisor · 7 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type). image.dm_painting (reading.dm.who). STEM.inscription (reading.dm.who). STEM.yourNature_desc (reading.dm.condition, core). STEM.ladder (reading.dm.core, line, nature, type). STEM.dm_claims (reading.dm.core, nature).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Nature painting - image.dm_painting - STEM × 10 | image | Free | singleton |   |
| Inscription - STEM.inscription - STEM × 10 | text.reading | Free |   |   |
| Your nature - STEM.yourNature_desc - STEM × 10 | text.reading | Free |   |   |
| As line and contrast line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| You might notice: three lines - STEM.ladder - STEM × 10 | text.reading | Free |   | the first line, the row behaviour |
| You might notice: three lines - STEM.dm_claims - STEM × 10 | text.reading | Free |   | the second and third lines, the two claims |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-daymaster-edge"></a>

### `reading.daymaster.edge` · Day Master page (the seven-section page): edge

Reading page · Free, Seeker, Advisor · 5 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type). STEM.dm_mechanism (reading.dm.line). image.dm_painting (reading.dm.who).

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |
| How your edge is built - STEM.dm_mechanism - STEM × 10 | text.reading | Free |   |
| Taichi mark inside the line - icon.inline-yy - POLARITY × 2 | icon | Free |   |
| Edge painting - image.dm_painting - STEM × 10 | image | Free | singleton |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-daymaster-five"></a>

### `reading.daymaster.five` · Day Master page (the seven-section page): five

Reading page · Free, Seeker, Advisor · 14 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type). image.dot_sign (reading.dm.core, energies). icon.el (reading.dm.core, energies). code.archetypeSchema.ELEMENTS (reading.dm.core, energies, run, type). code.k2.K2_FUNCTIONS (reading.dm.energies, run, type). derived.percent_of_chart (reading.dm.core, energies, run). image.scroll_strip (reading.dm.core). STEM.ladder (reading.dm.core, line, nature, type). icon.ic-condition (reading.dm.run). tpl_ladder · try (reading.dm.type). tpl_ladder · try_bridged (reading.dm.type). tpl_ladder · bridge (reading.dm.type).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Lead line: the five elements as one model - tpl_ladder · model_heading - TEMPLATED × 1 | text.reading | Free |   |   |
| Energy row: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Energy row: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Energy row: element and its function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Energy row: element and its function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Energy row: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |   |
| Energy row: scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Energy row: nature line - tpl_ladder · nature_pair - ELEMENT_PAIR_OTHER × 20 | text.reading | Free |   | an energy that is not the core, by the core element and this element |
| Energy row: nature line - STEM.ladder - STEM × 10 | text.reading | Free |   | the core's own row, self_nature |
| Energy row: the function in plain words - tpl_ladder · function_plain - FAMILY × 5 | text.vocab | Free |   |   |
| Energy row: In you - tpl_ladder · in_you - FAMILY·VOLUME × 25 | text.reading | Free |   |   |
| Energy row: In you - STEM.ladder - STEM × 10 | text.reading | Free |   | where the stem has its own row (overrides in_you.\<function>.\<amount>) |
| Energy row: You might notice - tpl_ladder · notice - FAMILY·LEVEL_BAND × 15 | text.reading | Free | SPECIAL_FAMILY |   |
| Energy row: You might notice - STEM.ladder - STEM × 10 | text.reading | Free |   | where the stem has its own row (overrides notice.\<function>.\<band>) |
| Energy row: role pill - code.MergedViews.pillOf - POLE × 3 | text.vocab | Free | singleton |   |
| Energy row: role pill - icon.ar - DIRECTION × 2 | icon | Free | singleton | the arrow up or down |
| Energy row: role pill - icon.ic-condition - CONDITION × 3 | icon | Free | singleton | the Keep pill of a Balanced chart draws ic-balanced |
| Energy row: try line - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | by the function and the role |
| Energy row: try line - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | when the amount and the role pull apart |
| Energy row: try line - tpl_ladder · bridge - BRIDGE × 2 | text.reading | Free | SPECIAL_FAMILY | the bridging line before a bridged step |

Fixed, the same for every reader: 6 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-daymaster-head"></a>

### `reading.daymaster.head` · Day Master page (the seven-section page): head

Reading page · Free, Seeker, Advisor · 9 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type). image.stem_medallion (reading.dm.type). STEM.archetype_name (reading.dm.condition, core, energies, line, nature, run, type, who). STEM.ladder (reading.dm.core, line, nature, type). derived.dm_name (reading.dm.line, who). STEM.manifesto (reading.dm.line). tpl_ladder · naming_footnote (reading.dm.line).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Day Master plate - image.stem_medallion - STEM × 10 | image | Free | singleton |   |
| Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |   |
| Taichi mark: the yin or yang side - icon.inline-yy - POLARITY × 2 | icon | Free | singleton |   |
| Element line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| Element line - derived.dm_name - STEM × 10 | derived | Free |   | when the stem has no element line: the stem, its polarity and element in capitals |
| Recognition line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| Manifesto - STEM.manifesto - STEM × 10 | text.reading | Free |   |   |
| Foot line: what a Day Master is - tpl_ladder · naming_footnote - TEMPLATED × 1 | text.reading | Free |   |   |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-daymaster-run"></a>

### `reading.daymaster.run` · Day Master page (the seven-section page): run

Reading page · Free, Seeker, Advisor · 5 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type).

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |
| Headline: how you run - tpl_ladder · condition - CONDITION × 3 | text.reading | Free |   |
| Body - tpl_ladder · condition - CONDITION × 3 | text.reading | Free |   |
| Try line - tpl_ladder · condition - CONDITION × 3 | text.reading | Free |   |

Fixed, the same for every reader: 5 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-daymaster-sign"></a>

### `reading.daymaster.sign` · Day Master page (the seven-section page): sign

Reading page · Free, Seeker, Advisor · 9 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type). image.dm_painting (reading.dm.who). image.dot_sign (reading.dm.core, energies). icon.el (reading.dm.core, energies). code.archetypeSchema.ELEMENTS (reading.dm.core, energies, run, type). tpl_ladder · element_heading (reading.dm.core). STEM.dm_overview (reading.dm.who).

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |
| Sign painting - image.dm_painting - STEM × 10 | image | Free | singleton |
| Core energy: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |
| Core energy: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |
| Core energy kicker - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |
| Headline: what the core element is - tpl_ladder · element_heading - ELEMENT × 5 | text.reading | Free |   |
| The sign: overview - STEM.dm_overview - STEM × 10 | text.reading | Free |   |
| Taichi mark inside the overview - icon.inline-yy - POLARITY × 2 | icon | Free |   |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-daymaster-type"></a>

### `reading.daymaster.type` · Day Master page (the seven-section page): type

Reading page · Free, Seeker, Advisor · 11 fields · component `DayMasterPage`.

Note: On the dev link the name on the catalogue opens the guided reading reading.dm.\* (F12, owner Q13), and this page is reached by the dev door \_\_journeyGo('daymaster'). On elementum.life the name is not a door, and the Archetype chip on the catalogue (TypeChips) opens it. Its blocks that the guided reading did not show are folded into reading.dm.line, reading.dm.nature, reading.dm.core and reading.dm.type on the dev link (work/16/FOLD.md). Overlap, the variables this page draws that the guided reading also draws: derived.reader_progress (reading.dm.condition, core, energies, line, nature, run, type, who). image.dm_stage (reading.dm.condition, type). tpl_type · name (reading.dm.type). STEM.archetype_name (reading.dm.condition, core, energies, line, nature, run, type, who). code.k2.K2_FUNCTIONS (reading.dm.energies, run, type). tpl_ladder · mode_plain (reading.dm.type). tpl_ladder · need_pattern (reading.dm.type). code.archetypeSchema.ELEMENTS (reading.dm.core, energies, run, type). tpl_ladder · need_phrase (reading.dm.type). STEM.ladder (reading.dm.core, line, nature, type). tpl_type · pattern (reading.dm.type). tpl_type · mode (reading.dm.type). tpl_type · needs (reading.dm.type). tpl_ladder · try (reading.dm.type). tpl_ladder · try_bridged (reading.dm.type). tpl_ladder · bridge (reading.dm.type). image.stem_medallion (reading.dm.type). derived.circle_seat (reading.dm.type). tpl_type · circle (reading.dm.type). tpl_ladder · circle_close (reading.dm.type).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Type card: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Type label - tpl_type · name - TEMPLATED × 1 | text.template | Free | singleton |   |
| Type label - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton | fills {Archetype} |
| Type label - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton | fills {Fn} |
| Mode line - tpl_ladder · mode_plain - FAMILY × 5 | text.vocab | Free |   |   |
| Need line - tpl_ladder · need_pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Need line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Mode} |
| Need line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Need line - tpl_ladder · need_phrase - FAMILY × 5 | text.vocab | Free |   | fills {phrase} |
| Need line - STEM.ladder - STEM × 10 | text.reading | Free |   | fills {phrase} where the stem has its own row |
| Type line (a Balanced chart) - tpl_type · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Type line (a Balanced chart) - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Fn} |
| Type line (a Balanced chart) - tpl_type · mode - FAMILY × 5 | text.vocab | Free |   | fills {mode} |
| Type line (a Balanced chart) - tpl_type · needs - NEED_STATE × 7 | text.template | Free | SPECIAL_FAMILY | fills {needs}, the form balanced |
| Start here: the step - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | the step to grow the function of the needed energy |
| Start here: the step - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | when the needed energy is already abundant or dominant |
| Start here: the step - tpl_ladder · bridge - BRIDGE × 2 | text.reading | Free | SPECIAL_FAMILY | the bridging line before a bridged step |
| Circle: plates of the Day Masters who carry the needed energy - image.stem_medallion - STEM × 10 | image | Free |   |   |
| Circle: plates of the Day Masters who carry the needed energy - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |
| Circle line - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |
| Circle line - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {Fuel} in the plural |
| Circle line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Circle line - tpl_ladder · circle_close - TEMPLATED × 1 | text.reading | Free |   | the closing question |
| Door: who completes your chart - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |

Fixed, the same for every reader: 5 interface labels, 3 icons, 1 picture, 0 marks.

<a id="reading-dm-condition"></a>

### `reading.dm.condition` · Day Master reading: what the condition means and what helps

Reading page · Free, Seeker, Advisor · 8 fields · component `RunSequence`.

Note: This page belongs to the guided Day Master reading, behind the seal in the wheel and, on the dev link, behind the name on the catalogue too (F12, owner Q13). Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). image.dm_stage (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.yourNature_desc (reading.daymaster.claims).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Headline: what the condition means - CONDITION.term - CONDITION × 3 | text.vocab | Free | singleton |   |
| Your nature under this condition - STEM_BAND.yourNature_desc - STEM·BAND × 30 | text.reading | Free |   |   |
| Your nature under this condition - STEM.yourNature_desc - STEM × 10 | text.reading | Free |   | when the stem has no line for the condition |
| Gifts and costs - CONDITION.reading - CONDITION × 3 | text.reading | Free |   |   |
| What helps: the verb - CONDITION.reading - CONDITION × 3 | text.vocab | Free |   |   |
| What helps: the line - CONDITION.reading - CONDITION × 3 | text.reading | Free |   |   |

Fixed, the same for every reader: 5 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-dm-core"></a>

### `reading.dm.core` · Day Master reading: its core energy

Reading page · Free, Seeker, Advisor · 13 fields · component `RunSequence`.

Note: This page belongs to the guided Day Master reading, behind the seal in the wheel and, on the dev link, behind the name on the catalogue too (F12, owner Q13). Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). image.scroll_strip (reading.daymaster.five). image.dot_sign (reading.daymaster.five, sign). icon.el (reading.daymaster.five, sign). code.archetypeSchema.ELEMENTS (reading.daymaster.five, sign, type). derived.percent_of_chart (reading.daymaster.five). tpl_ladder · element_heading (reading.daymaster.sign). STEM.ladder (reading.daymaster.claims, five, head, type). STEM.yourNature_desc (reading.daymaster.claims). STEM.dm_claims (reading.daymaster.claims).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Eyebrow: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Core energy: scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Core energy: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Core energy: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Core energy: element name and character - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free | singleton |   |
| Core energy: element name and character - code.journeyData.EL_HZ - ELEMENT × 5 | text.vocab | Free | singleton | the character beside the name |
| Core energy: share of the chart - derived.percent_of_chart - no axis | derived | Free | singleton |   |
| Core energy: share brush mark - metric.element_share.percent - ELEMENT × 5 | metric | Free | singleton |   |
| What the core element is - tpl_ladder · element_heading - ELEMENT × 5 | text.reading | Free |   |   |
| Core energy: headline - ELEMENT_PAIR.head - ELEMENT·PAIR × 25 | text.reading | Free |   | a yang Day Master |
| Core energy: headline - ELEMENT_PAIR.head_yin - ELEMENT·PAIR × 25 | text.reading | Free |   | a yin Day Master |
| Core energy: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Core energy: headline - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {the archetype} |
| Core energy: nature and story - STEM.ladder - STEM × 10 | text.reading | Free |   | the first sentence, the row self_nature |
| Core energy: nature and story - ELEMENT_PAIR.story - ELEMENT·PAIR × 25 | text.reading | Free |   | the second sentence, a yang Day Master |
| Core energy: nature and story - ELEMENT_PAIR.story_yin - ELEMENT·PAIR × 25 | text.reading | Free |   | the second sentence, a yin Day Master |
| Its character - STEM.yourNature_desc - STEM × 10 | text.reading | Free |   | when the baseline differs from the line by condition, which page 4 shows |
| Its character - STEM.dm_claims - STEM × 10 | text.reading | Free |   | else a list: the two claims |
| Its character - STEM.ladder - STEM × 10 | text.reading | Free |   | else a list: the rows recognition and behaviour |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 1 mark.

<a id="reading-dm-energies"></a>

### `reading.dm.energies` · Day Master reading: grow and release (two pages, one template)

Reading page · Free, Seeker, Advisor · 15 fields · component `RunSequence`.

Note: This page belongs to the guided Day Master reading, behind the seal in the wheel and, on the dev link, behind the name on the catalogue too (F12, owner Q13). Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). code.k2.K2_FUNCTIONS (reading.daymaster.five, type). code.archetypeSchema.ELEMENTS (reading.daymaster.five, sign, type). image.dot_sign (reading.daymaster.five, sign). icon.el (reading.daymaster.five, sign). derived.percent_of_chart (reading.daymaster.five).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Heading: the functions to grow or to release - CONDITION.reading - CONDITION × 3 | text.vocab | Free |   | the parts grow and release |
| Heading: the functions to grow or to release - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | when the condition has no reading: the function names of the rows |
| Heading: function marks - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Heading of a Balanced chart - tpl_rx_ribbon · clauses - TEMPLATED × 1 | text.template | Free |   |   |
| Start line - tpl_rx_ribbon · clauses - TEMPLATED × 1 | text.template | Free |   |   |
| Start line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Start line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Function} |
| Release and grow line - tpl_rx_ribbon · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Release and grow line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {ease} and {seek}, lists of element names |
| Energy row: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Energy row: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Energy row: headline - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Energy row: headline - tpl_relation_row · aria_tail - TEMPLATED × 1 | text.vocab | Free |   | the tail of the label a screen reader reads on the row (read only by a screen reader) |
| Energy row: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Energy row: headline - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills the function |
| Energy row: function mark in the headline - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Energy row: face chip - STEM.gifts - STEM × 10 | text.vocab | Free |   | the phrase of a gift, through an energy to grow or keep |
| Energy row: face chip - STEM.shadows - STEM × 10 | text.reading | Free |   | the phrase of a shadow, through an energy to release |
| Energy row: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |   |
| Energy row: why line - tpl_now_line · core - CONDITION × 3 | text.reading | Free |   | the core's row, by condition |
| Energy row: why line - tpl_now_line · fn_clause - CONDITION·FAMILY × 12 | text.reading | Free |   | another row: by condition and function |
| Energy row: why line - tpl_now_line · volume_clause - VOLUME × 5 | text.reading | Free |   | joined with ", and": by amount |
| Energy row: face text - STEM.gifts - STEM × 10 | text.reading | Free |   | the text of the gift |
| Energy row: face text - STEM.shadows - STEM × 10 | text.reading | Free |   | the text of the shadow |
| Energy row: face text - ELEMENT_PAIR.cta_verdict - ELEMENT·PAIR × 25 | text.teaser | Free |   | when the pool has no face at that door |

Fixed, the same for every reader: 7 interface labels, 5 icons, 1 picture, 0 marks.

<a id="reading-dm-line"></a>

### `reading.dm.line` · Day Master reading: the Day Master in its own lines, and its edge

Reading page · Free, Seeker, Advisor · 9 fields · component `RunSequence`.

Note: The head card and the edge card of the seven-section Day Master page (reading.daymaster.head, reading.daymaster.edge), folded into this reading on the dev link (F12, owner Q13). The plate and the edge painting were not folded. The taichi marks came in on the dev link with F18 (owner Q28). Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). STEM.ladder (reading.daymaster.claims, five, head, type). derived.dm_name (reading.daymaster.head). STEM.manifesto (reading.daymaster.head). tpl_ladder · naming_footnote (reading.daymaster.head). STEM.dm_mechanism (reading.daymaster.edge). icon.inline-yy (reading.daymaster.edge, head, sign).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Element line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| Element line - derived.dm_name - STEM × 10 | derived | Free |   | when the stem has no element line: the stem, its polarity and element in capitals |
| Taichi mark: the yin or yang side - icon.inline-yy - POLARITY × 2 | icon | Free | singleton |   |
| Recognition line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| Manifesto - STEM.manifesto - STEM × 10 | text.reading | Free |   |   |
| Foot line: what a Day Master is - tpl_ladder · naming_footnote - TEMPLATED × 1 | text.reading | Free |   |   |
| How your edge is built - STEM.dm_mechanism - STEM × 10 | text.reading | Free |   |   |
| Taichi mark inside the edge line - icon.inline-yy - POLARITY × 2 | icon | Free |   |   |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-dm-nature"></a>

### `reading.dm.nature` · Day Master reading: its nature

Reading page · Free, Seeker, Advisor · 5 fields · component `RunSequence`.

Note: The card Your nature of the seven-section Day Master page (reading.daymaster.claims), folded into this reading on the dev link (F12, owner Q13). The inscription and the baseline nature were already on pages 1 and 2. The nature painting was not folded. Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). STEM.ladder (reading.daymaster.claims, five, head, type). STEM.dm_claims (reading.daymaster.claims).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| As line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |
| You might notice: the lines - STEM.ladder - STEM × 10 | text.reading | Free |   | the first line, the row behaviour |
| You might notice: the lines - STEM.dm_claims - STEM × 10 | text.reading | Free |   | the second and third lines, the two claims |
| Contrast line - STEM.ladder - STEM × 10 | text.reading | Free |   |   |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-dm-run"></a>

### `reading.dm.run` · Day Master reading: how you are running

Reading page · Free, Seeker, Advisor · 17 fields · component `RunSequence`.

Note: This page belongs to the guided Day Master reading, behind the seal in the wheel and, on the dev link, behind the name on the catalogue too (F12, owner Q13). Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). icon.ic-condition (reading.daymaster.five). derived.percent_of_chart (reading.daymaster.five). code.k2.K2_FUNCTIONS (reading.daymaster.five, type). code.archetypeSchema.ELEMENTS (reading.daymaster.five, sign, type).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Condition pill: name - CONDITION.term - CONDITION × 3 | text.vocab | Free | singleton |   |
| Condition pill: mark - icon.ic-condition - CONDITION × 3 | icon | Free | singleton |   |
| Gauge: Day Master seal over the dial - image.stem_seal - STEM × 10 | image | Free | singleton |   |
| Gauge: run dial - metric.dm_strength.score - CHART × 1 | metric | Free | singleton |   |
| Gauge: run dial - metric.condition.band - CHART × 1 | metric | Free | singleton |   |
| Gauge: takes in and spends, two brush marks - metric.intake_spend.percent - CHART × 1 | metric | Free | singleton |   |
| Gauge: takes in and spends, the two percents - derived.percent_of_chart - no axis | derived | Free | singleton |   |
| Gauge: function marks of each side - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Gauge: function names of each side - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Run headline - CONDITION.run_headline - CONDITION × 3 | text.template | Free |   |   |
| Run headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {Core} |
| You will recognise it: scenes - CONDITION.reading - CONDITION × 3 | text.reading | Free |   |   |
| Codex: how the condition works - CONDITION.reading - CONDITION × 3 | text.reading | Free |   |   |
| Codex: which element is Body and which is Mind - code.RunSequence.body_mind_line - TEMPLATED × 1 | text.template | Free |   |   |
| Codex: which element is Body and which is Mind - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills both slots |
| Codex: score line - tpl_codex_tests · score - TEMPLATED × 1 | text.template | Free |   |   |
| Codex: score line - metric.dm_strength.score - CHART × 1 | metric | Free |   | fills {score} |
| Codex: score line - tpl_codex_tests · reason - STRENGTH_TEST_OUTCOME × 4 | text.template | Free | SPECIAL_FAMILY | fills {reason}, by which of season and root hold |
| Codex: score line - CONDITION.term - CONDITION × 3 | text.vocab | Free |   | fills {Condition} |
| Codex: score line - CONDITION.run_short - CONDITION × 3 | text.reading | Free |   | fills {run}, in small letters |
| Codex: score line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {Core} inside the reason |
| Codex: test row, passed or not and its points - derived.dm_strength_tests - no axis | derived | Free |   |   |
| Codex: test row, the line - tpl_codex_tests · season - TEST_RESULT × 3 | text.template | Free | SPECIAL_FAMILY | the Season row |
| Codex: test row, the line - tpl_codex_tests · root - TEST_RESULT × 3 (2 to write) | text.template | Free | SPECIAL_FAMILY | the Root row |
| Codex: test row, the line - tpl_codex_tests · allies - TEST_RESULT × 3 (2 to write) | text.template | Free | SPECIAL_FAMILY | the Allies row |
| Codex: test row, the line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {MonthEl} and {Core} |

Fixed, the same for every reader: 14 interface labels, 5 icons, 1 picture, 1 mark.

<a id="reading-dm-type"></a>

### `reading.dm.type` · Day Master reading: your type, the step to start with and the circle

Reading page · Free, Seeker, Advisor · 12 fields · component `RunSequence`.

Note: The card Your type of the seven-section Day Master page (reading.daymaster.type), folded into this reading on the dev link as its last page (F12, owner Q13), with its two doors. Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). image.dm_stage (reading.daymaster.claims, edge, five, head, run, sign, type). tpl_type · name (reading.daymaster.type). code.k2.K2_FUNCTIONS (reading.daymaster.five, type). tpl_ladder · mode_plain (reading.daymaster.type). tpl_ladder · need_pattern (reading.daymaster.type). code.archetypeSchema.ELEMENTS (reading.daymaster.five, sign, type). tpl_ladder · need_phrase (reading.daymaster.type). STEM.ladder (reading.daymaster.claims, five, head, type). tpl_type · pattern (reading.daymaster.type). tpl_type · mode (reading.daymaster.type). tpl_type · needs (reading.daymaster.type). tpl_ladder · try (reading.daymaster.five, type). tpl_ladder · try_bridged (reading.daymaster.five, type). tpl_ladder · bridge (reading.daymaster.five, type). image.stem_medallion (reading.daymaster.head, type). derived.circle_seat (reading.daymaster.type). tpl_type · circle (reading.daymaster.type). tpl_ladder · circle_close (reading.daymaster.type).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Page ground: stage painting - image.dm_stage - STEM × 10 | image | Free | singleton |   |
| Type label - tpl_type · name - TEMPLATED × 1 | text.template | Free | singleton |   |
| Type label - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton | fills {Archetype} |
| Type label - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton | fills {Fn} |
| Mode line - tpl_ladder · mode_plain - FAMILY × 5 | text.vocab | Free |   |   |
| Need line - tpl_ladder · need_pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Need line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Mode} |
| Need line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Need line - tpl_ladder · need_phrase - FAMILY × 5 | text.vocab | Free |   | fills {phrase} |
| Need line - STEM.ladder - STEM × 10 | text.reading | Free |   | fills {phrase} where the stem has its own row |
| Type line (a Balanced chart) - tpl_type · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Type line (a Balanced chart) - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills {Fn} |
| Type line (a Balanced chart) - tpl_type · mode - FAMILY × 5 | text.vocab | Free |   | fills {mode} |
| Type line (a Balanced chart) - tpl_type · needs - NEED_STATE × 7 | text.template | Free | SPECIAL_FAMILY | fills {needs}, the form balanced |
| Start here: the step - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | the step to grow the function of the needed energy |
| Start here: the step - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | when the needed energy is already abundant or dominant |
| Start here: the step - tpl_ladder · bridge - BRIDGE × 2 | text.reading | Free | SPECIAL_FAMILY | the bridging line before a bridged step |
| Circle: plates of the Day Masters who carry the needed energy - image.stem_medallion - STEM × 10 | image | Free |   |   |
| Circle: plates of the Day Masters who carry the needed energy - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |
| Circle line - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |
| Circle line - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {Fuel} in the plural |
| Circle line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Circle line - tpl_ladder · circle_close - TEMPLATED × 1 | text.reading | Free |   | the closing question |
| Door: who completes your chart - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   |   |
| Next card: claim of the Domains reading - code.DomainsViews.claim - TEMPLATED × 1 | text.template | Free |   |   |
| Next card: claim of the Domains reading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the one or two parts of life |

Fixed, the same for every reader: 7 interface labels, 3 icons, 2 pictures, 0 marks.

<a id="reading-dm-who"></a>

### `reading.dm.who` · Day Master reading (How am I running?): your Day Master

Reading page · Free, Seeker, Advisor · 9 fields · component `RunSequence`.

Note: This page belongs to the guided Day Master reading, behind the seal in the wheel and, on the dev link, behind the name on the catalogue too (F12, owner Q13). Overlap, the variables this page draws that the seven-section page (reading.daymaster.\*) also draws: derived.reader_progress (reading.daymaster.claims, edge, five, head, run, sign, type). STEM.archetype_name (reading.daymaster.head, type). image.dm_painting (reading.daymaster.claims, edge, sign). derived.dm_name (reading.daymaster.head). STEM.dm_overview (reading.daymaster.sign). STEM.inscription (reading.daymaster.claims). icon.inline-yy (reading.daymaster.edge, head, sign).

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Back row: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Day Master painting - image.dm_painting - STEM × 10 | image | Free | singleton |
| Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Stem character, polarity and element - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Three keywords - STEM.stem_keywords - STEM × 10 | text.vocab | Free |   |
| Overview - STEM.dm_overview - STEM × 10 | text.reading | Free |   |
| Taichi mark inside the overview - icon.inline-yy - POLARITY × 2 | icon | Free |   |
| Inscription - STEM.inscription - STEM × 10 | text.reading | Free |   |

Fixed, the same for every reader: 2 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-energy"></a>

### `reading.energy` · An energy: the two tiles (the energy, its function)

Catalogue page · Free, Seeker, Advisor · 24 fields · component `EnergyTile, FunctionTile`.

**Singletons: the reader's own persistent data (11 fields, 18 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Energy tile: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |   |
| Energy tile: ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Energy tile: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Energy tile: element name and character - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Energy tile: element name and character - code.journeyData.EL_HZ - ELEMENT × 5 | text.vocab | Free |   | the character beside the name |
| Energy tile: relation mark - metric.relation.family - ELEMENT × 5 | metric | Free |   |   |
| Energy tile: Day Master seal in the mark - image.stem_seal - STEM × 10 | image | Free |   |   |
| Energy tile: the energy's ink dot in the mark - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Energy tile: element mark on that dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Function tile: function emblem - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Function tile: function line - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Function tile: function line - tpl_relation_row · aria_tail - TEMPLATED × 1 | text.vocab | Free |   | the tail of the label a screen reader reads on the row (read only by a screen reader) |
| Function tile: function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Function tile: function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills the function |
| Function tile: role pill - code.MergedViews.pillOf - POLE × 3 | text.vocab | Free |   |   |
| Function tile: role pill - code.journeyData.keep_line - TEMPLATED × 1 | text.vocab | Free |   | the line of the energy's character on a Balanced chart |
| Function tile: role pill - icon.ar - DIRECTION × 2 | icon | Free |   | the arrow up or down |
| Function tile: role pill - icon.ic-condition - CONDITION × 3 | icon | Free |   | the Keep pill of a Balanced chart draws ic-balanced |

**Every other field (13 fields, 22 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Pager: the energy before and the energy after - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Energy tile: scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Energy tile: headline - ELEMENT_PAIR.head - ELEMENT·PAIR × 25 | text.teaser | Free |   | a yang Day Master |
| Energy tile: headline - ELEMENT_PAIR.head_yin - ELEMENT·PAIR × 25 | text.reading | Free |   | a yin Day Master |
| Energy tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Energy tile: headline - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {the archetype} |
| Energy tile: nature line - tpl_ladder · nature_pair - ELEMENT_PAIR_OTHER × 20 | text.teaser | Free |   | an energy that is not the core, by the core element and this element |
| Energy tile: nature line - STEM.ladder - STEM × 10 | text.reading | Free |   | the core's own row, self_nature |
| Energy tile: caption of the mark - code.EnergyJourney.RelationMark - FAMILY × 5 | text.template | Free |   |   |
| Energy tile: caption of the mark - code.EnergyJourney.relation_words - TEMPLATED × 1 | text.template | Free |   | the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none) |
| Energy tile: caption of the mark - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Function tile: three words - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.vocab | Free |   | the ledger words of the lead god's cell at the energy's pole. Two gods under 60% each blend their ledgers |
| Function tile: measure name - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   |   |
| Function tile: level mark - metric.function_measure.level - FUNCTION_MEASURE × 15 | metric | Free |   |   |
| Function tile: thread and bead - metric.function_measure.level - FUNCTION_MEASURE × 15 | metric | Free |   |   |
| Function tile: the two ends of the thread - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   |   |
| Function tile: the two ends of the thread - code.EnergyJourney.chart_asks - TEMPLATED × 1 | text.vocab | Free |   | the label of the thread whose two ends are the role words, on the energy page |
| Function tile: teaser line - ELEMENT_PAIR.function - ELEMENT·PAIR × 25 | text.teaser | Free |   | an energy to release that the chart holds enough of: the opening beat of its advice, "Seek {Element}, the {Function} energy." |
| Function tile: teaser line - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | else the last sentence of the step, by function and role |
| Function tile: teaser line - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | else the last sentence of the bridged step |
| Function tile: function mark inside the teaser - icon.fn - FAMILY × 5 | icon | Free |   |   |

Fixed, the same for every reader: 7 interface labels, 3 icons, 1 picture, 2 marks.

<a id="reading-energy-fn-keywords"></a>

### `reading.energy.fn.keywords` · An energy, the function pages: how it shows in you

Reading page · Free, Seeker, Advisor · 7 fields · component `FunctionPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Eyebrow: function mark - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Keyword strip - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.vocab | Free |   | the ledger words of the lead god's cell at the energy's pole. Two gods under 60% each blend their ledgers |
| Keyword: heading - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.vocab | Free |   | the ledger words of the lead god's cell at the energy's pole. Two gods under 60% each blend their ledgers |
| Keyword: reading - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.reading | Free |   |   |
| Closing painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |

Fixed, the same for every reader: 6 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-energy-fn-measures"></a>

### `reading.energy.fn.measures` · An energy, the function pages: how it measures

Reading page · Free, Seeker, Advisor · 11 fields · component `FunctionPages`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |
| Heading: the function name - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |
| Heading: function mark - icon.fn - FAMILY × 5 | icon | Free |   |
| Measure: name - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   |
| Measure: where you stand, in words - code.MetricBars.stand_words - LEVEL × 5 | text.template | Free | SPECIAL_FAMILY |
| Measure: ask line - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.reading | Free |   |
| Measure: level mark - metric.function_measure.level - FUNCTION_MEASURE × 15 | metric | Free |   |
| Measure: thread and bead - metric.function_measure.level - FUNCTION_MEASURE × 15 | metric | Free |   |
| Measure: the two ends of the thread - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   |
| Measure: the line for your level (planned) - MEASURES.function_line - FUNCTION_MEASURE·BAND × 75 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 2 marks.

<a id="reading-energy-fn-open"></a>

### `reading.energy.fn.open` · An energy, the function pages: the function

Reading page · Free, Seeker, Advisor · 8 fields · component `FunctionPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Function emblem - icon.fn - FAMILY × 5 | icon | Free | singleton |   |
| Title - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free | singleton |   |
| Title - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free | singleton | fills the element |
| Title - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton | fills the function |
| Definition: lead sentence - ELEMENT_PAIR.function - ELEMENT·PAIR × 25 | text.reading | Free |   | definition_catalyst, definition_friction or definition_balanced, by the role of the energy and the condition of the chart |
| Scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Definition: the rest - ELEMENT_PAIR.function - ELEMENT·PAIR × 25 | text.reading | Free |   | the second sentence of the pair's definition, and the whole text on a Balanced chart or when two gods share the energy |
| Definition: the rest - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.reading | Free |   | the lead god's own tail, the part define at the energy's pole |
| In you it shows as: keywords - ELEMENT_GOD.fn_reading - ELEMENT·GOD·DIRECTION × 100 | text.vocab | Free |   | the ledger words of the lead god's cell at the energy's pole. Two gods under 60% each blend their ledgers |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-energy-fn-remedy"></a>

### `reading.energy.fn.remedy` · An energy, the function pages: how to grow or release it

Reading page · Free, Seeker, Advisor · 11 fields · component `FunctionPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Head: function mark - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Head: role pill - code.MergedViews.pillOf - POLE × 3 | text.vocab | Free | singleton |   |
| Head: role pill - icon.ar - DIRECTION × 2 | icon | Free | singleton | the arrow up or down |
| Head: role pill - icon.ic-condition - CONDITION × 3 | icon | Free | singleton | the Keep pill of a Balanced chart draws ic-balanced |
| State line - ELEMENT_PAIR.carry - ELEMENT·PAIR·CARRY_STATE × 115 | text.reading | Free | SPECIAL_FAMILY | when the amount speaks: missing, wide, spared, thin, excess or unrooted. Its clause and its remedy joined |
| State line - ELEMENT_PAIR.carry_yin - ELEMENT·PAIR·CARRY_STATE × 115 (8 to write) | text.reading | Free | SPECIAL_FAMILY | a yin Day Master, where the pair holds its own wording |
| State line - ELEMENT_PAIR.mechanism - ELEMENT·PAIR × 25 | text.reading | Free |   | else the turn of the mechanism: friction_turn for an energy to release, catalyst_turn for one to grow |
| State line - ELEMENT_PAIR.mechanism_yin - ELEMENT·PAIR × 25 (19 to write) | text.reading | Free |   | a yin Day Master, where the pair holds its own turn |
| Remedy door: the energy to seek - ELEMENT_PAIR.function - ELEMENT·PAIR × 25 | text.reading | Free |   |   |
| Remedy door: ink dot of the energy to seek - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Remedy door: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Remedy door: function badge - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Advice - ELEMENT_PAIR.function - ELEMENT·PAIR × 25 | text.reading | Free |   |   |
| To try - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | by the function and the role |
| To try - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | when the amount and the role pull apart |
| To try - tpl_ladder · bridge - BRIDGE × 2 | text.reading | Free | SPECIAL_FAMILY | the bridging line before a bridged step |

Fixed, the same for every reader: 7 interface labels, 3 icons, 1 picture, 0 marks.

<a id="reading-energy-fn-where"></a>

### `reading.energy.fn.where` · An energy, the function pages: where it runs in your life

Reading page · Free, Seeker, Advisor · 8 fields · component `FunctionPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Head: function mark - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Head: role pill - code.MergedViews.pillOf - POLE × 3 | text.vocab | Free | singleton |   |
| Head: role pill - icon.ar - DIRECTION × 2 | icon | Free | singleton | the arrow up or down |
| Head: role pill - icon.ic-condition - CONDITION × 3 | icon | Free | singleton | the Keep pill of a Balanced chart draws ic-balanced |
| Where it runs: lead line - ELEMENT_GOD.edge - ELEMENT·GOD × 50 | text.reading | Free |   |   |
| Where it runs: lead line - ELEMENT_GOD.edge_latent - ELEMENT·GOD × 50 | text.reading | Free |   | planned: an energy to grow that the chart holds thin or absent. Today a thin energy shows the written lead and an absent one shows nothing |
| Where it runs: three doors, the part of life - ELEMENT_GOD.edge - ELEMENT·GOD × 50 | text.vocab | Free |   |   |
| Where it runs: three doors, the mark - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| To try - tpl_ladder · try - FAMILY·POLE × 15 | text.reading | Free |   | by the function and the role |
| To try - tpl_ladder · try_bridged - FAMILY·BRIDGE × 10 | text.reading | Free | SPECIAL_FAMILY | when the amount and the role pull apart |
| To try - tpl_ladder · bridge - BRIDGE × 2 | text.reading | Free | SPECIAL_FAMILY | the bridging line before a bridged step |

Fixed, the same for every reader: 4 interface labels, 3 icons, 1 picture, 0 marks.

<a id="reading-energy-own-hold"></a>

### `reading.energy.own.hold` · An energy, its own pages: how much you hold

Reading page · Free, Seeker, Advisor · 8 fields · component `EnergyPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Share box: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Share box: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Share box: share of the chart - derived.percent_of_chart - no axis | derived | Free | singleton |   |
| Share box: amount mark - metric.volume.band - ELEMENT × 5 | metric | Free | singleton |   |
| In you - tpl_ladder · in_you - FAMILY·VOLUME × 25 | text.reading | Free |   |   |
| In you - STEM.ladder - STEM × 10 | text.reading | Free |   | where the stem has its own row (overrides in_you.\<function>.\<amount>) |
| You might notice - tpl_ladder · notice - FAMILY·LEVEL_BAND × 15 | text.reading | Free | SPECIAL_FAMILY |   |
| You might notice - STEM.ladder - STEM × 10 | text.reading | Free |   | where the stem has its own row (overrides notice.\<function>.\<band>) |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 1 mark.

<a id="reading-energy-own-nature"></a>

### `reading.energy.own.nature` · An energy, its own pages: the energy and you

Reading page · Free, Seeker, Advisor · 11 fields · component `EnergyPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Nature card: scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Nature card: eyebrow - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Nature card: headline - ELEMENT_PAIR.head - ELEMENT·PAIR × 25 | text.reading | Free |   | a yang Day Master |
| Nature card: headline - ELEMENT_PAIR.head_yin - ELEMENT·PAIR × 25 | text.reading | Free |   | a yin Day Master |
| Nature card: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Nature card: headline - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {the archetype} |
| Nature card: relation mark - metric.relation.family - ELEMENT × 5 | metric | Free | singleton |   |
| Nature card: Day Master seal in the mark - image.stem_seal - STEM × 10 | image | Free | singleton |   |
| Nature card: the energy's ink dot in the mark - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Nature card: element mark on that dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Nature card: caption of the mark - code.EnergyJourney.RelationMark - FAMILY × 5 | text.template | Free |   |   |
| Nature card: caption of the mark - code.EnergyJourney.relation_words - TEMPLATED × 1 | text.template | Free |   | the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none) |
| Nature card: caption of the mark - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Nature line - tpl_ladder · nature_pair - ELEMENT_PAIR_OTHER × 20 | text.reading | Free |   | an energy that is not the core, by the core element and this element |
| Nature line - STEM.ladder - STEM × 10 | text.reading | Free |   | the core's own row, self_nature |

Fixed, the same for every reader: 5 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-energy-own-why"></a>

### `reading.energy.own.why` · An energy, its own pages: the mechanism

Reading page · Free, Seeker, Advisor · 11 fields · component `EnergyPages`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Back row: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Mechanism: function emblem - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Mechanism: heading - code.journeyData.mechTitle - TEMPLATED × 1 | text.template | Free |   |   |
| Mechanism: heading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Mechanism: heading - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills the function |
| Mechanism: classical line - ELEMENT_PAIR.mechanism - ELEMENT·PAIR × 25 | text.reading | Free |   |   |
| Mechanism: classical line - ELEMENT_PAIR.mechanism_yin - ELEMENT·PAIR × 25 (19 to write) | text.reading | Free |   | a yin Day Master, where the pair holds its own line |
| Mechanism: how the energy acts on you - ELEMENT_PAIR.mechanism - ELEMENT·PAIR × 25 | text.reading | Free |   |   |
| Mechanism: how the energy acts on you - ELEMENT_PAIR.mechanism_yin - ELEMENT·PAIR × 25 (19 to write) | text.reading | Free |   | a yin Day Master, where the pair holds its own line |
| Across your chart: heading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| When it comes: ink dot of each decade - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| When it comes: element mark on each dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| When it comes: start age of each decade - derived.age - no axis | derived | Free |   |   |
| When it comes and when it returns: note line - code.V5Views.AcrossChart - TEMPLATED × 1 | text.template | Free |   |   |
| When it comes and when it returns: note line - derived.age - no axis | derived | Free |   | fills the start ages |
| When it comes and when it returns: note line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 0 marks.

<a id="reading-share"></a>

### `reading.share` · Your reading: the identity share card

Art page · Free, Seeker, Advisor · 13 fields · component `JourneyStage (the scov block)`.

**Singletons: the reader's own persistent data (11 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Card: stem line - derived.dm_name - STEM × 10 | derived | Free |   |
| Card: taichi mark - icon.inline-yy - POLARITY × 2 | icon | Free |   |
| Card: Day Master plate - image.stem_medallion - STEM × 10 | image | Free |   |
| Card: Day Master name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Card: condition pill, name - CONDITION.term - CONDITION × 3 | text.vocab | Free |   |
| Card: condition pill, mark - icon.ic-condition - CONDITION × 3 | icon | Free |   |
| Five energies: ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |
| Five energies: element mark on the dot - icon.el - ELEMENT × 5 | icon | Free |   |
| Five energies: share of the chart - derived.percent_of_chart - no axis | derived | Free |   |
| Five energies: element name - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |
| Five energies: function name - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |

**Every other field (2 fields, 4 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Circle: plates - image.stem_medallion - STEM × 10 | image | Free |   |   |
| Circle: plates - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |
| Circle: names under the plates - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Circle: names under the plates - derived.circle_seat - no axis | derived | Free |   | which stems stand in the circle: Fuel, Bond, Mirror |

Fixed, the same for every reader: 16 interface labels, 8 icons, 1 picture, 0 marks.

<a id="reading-sheet"></a>

### `reading.sheet` · Your reading: the energy sheet

Reading page · Free, Seeker, Advisor · 24 fields · component `EnergySheet`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Raised wheel: dominance wheel - metric.element_share.percent - ELEMENT × 5 | metric | Free | singleton |   |
| Raised wheel: release and grow zones - metric.role.pole - ELEMENT × 5 | metric | Free | singleton |   |
| Raised wheel: Day Master seal at the centre - image.stem_medallion - STEM × 10 | image | Free | singleton | every stem but 庚 |
| Raised wheel: Day Master seal at the centre - image.stem_seal - STEM × 10 | image | Free | singleton | 庚 |
| Raised wheel: painted dot of each node - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Raised wheel: element mark of each node - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Raised wheel: share of each node - derived.percent_of_chart - no axis | derived | Free | singleton |   |
| Raised wheel: role pip of each node - icon.ar - DIRECTION × 2 | icon | Free | singleton |   |
| Raised wheel: role pip of each node - metric.role.pole - ELEMENT × 5 | metric | Free | singleton |   |
| Raised wheel: function name of each node - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton |   |
| Raised wheel: relation label of each node - tpl_cycle_line · relation_labels - FAMILY × 5 | text.vocab | Free | singleton |   |
| Sheet head: element mark - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Sheet head: headline - ELEMENT_PAIR.head - ELEMENT·PAIR × 25 | text.teaser | Free |   | a yang Day Master |
| Sheet head: headline - ELEMENT_PAIR.head_yin - ELEMENT·PAIR × 25 | text.reading | Free |   | a yin Day Master |
| Sheet head: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills {El} |
| Sheet head: headline - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | fills {the archetype} |
| Sheet head: function line - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Sheet head: function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Sheet head: function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | fills the function |
| Sheet head: function mark in the line - icon.fn - FAMILY × 5 | icon | Free |   |   |
| Sheet head: role pill - code.MergedViews.pillOf - POLE × 3 | text.vocab | Free | singleton |   |
| Sheet head: role pill - icon.ar - DIRECTION × 2 | icon | Free | singleton | the arrow up or down |
| Sheet head: role pill - icon.ic-condition - CONDITION × 3 | icon | Free | singleton | the Keep pill of a Balanced chart draws ic-balanced |
| Sheet head: share of the chart - derived.percent_of_chart - no axis | derived | Free | singleton |   |
| Card: scroll strip painting - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Card: relation mark - metric.relation.family - ELEMENT × 5 | metric | Free | singleton |   |
| Card: Day Master seal in the mark - image.stem_seal - STEM × 10 | image | Free | singleton |   |
| Card: the energy's ink dot in the mark - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Card: element mark on that dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Card: caption of the mark - code.EnergyJourney.RelationMark - FAMILY × 5 | text.template | Free |   |   |
| Card: caption of the mark - code.EnergyJourney.relation_words - TEMPLATED × 1 | text.template | Free |   | the caption and label of a mark between two energies neither of which is the core (feeds, shapes), and the label of the core mark (own, own_none) |
| Card: caption of the mark - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the element |
| Card: function mark - icon.fn - FAMILY × 5 | icon | Free | singleton |   |
| Card: function name - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton |   |
| Button: read the function's energy - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |

Fixed, the same for every reader: 5 interface labels, 1 icon, 0 pictures, 0 marks.

<a id="reading-wordsheet"></a>

### `reading.wordsheet` · Your reading: a word sheet (the words on this page)

Utility page · Free, Seeker, Advisor · 5 fields · component `JourneyStage (the wordpop block)`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Watermark sign - icon.el - ELEMENT × 5 | icon | Free |   | the word Core and the four words Seat, Gate, Decade, Star: the mark of the core element |
| Watermark sign - icon.ic-condition - CONDITION × 3 | icon | Free |   | the condition word |
| Watermark sign - icon.ar - DIRECTION × 2 | icon | Free |   | the words Grow and Release |
| Chip: the condition word - CONDITION.term - CONDITION × 3 | text.vocab | Free | singleton |   |
| Chip: condition mark - icon.ic-condition - CONDITION × 3 | icon | Free | singleton |   |
| Body: the fixed words - code.journeyData.words_sheet - TEMPLATED × 1 | text.reading | Free |   |   |
| Body: the condition word - CONDITION.defline - CONDITION × 3 | text.reading | Free |   |   |
| Body: the condition word - CONDITION.appr_tail - REMEDY × 2 | text.reading | Free |   | Overfueled and Underfueled: the tail of the remedy, after "So channel it:" or "So refill it:" |
| Body: the condition word - REMEDY.term - REMEDY × 2 | text.vocab | Free |   | the remedy verb in small letters inside that clause |
| Body: the condition word - CONDITION.fold_verdict - CONDITION × 3 | text.vocab | Free |   | Balanced: after "Nothing to force," |

Fixed, the same for every reader: 12 interface labels, 5 icons, 0 pictures, 0 marks.

## Guidance · 28 pages, 275 fields

<a id="guidance-blueprint-open"></a>

### `guidance.blueprint.open` · Blueprint: the opening page

Reading page · Free, Seeker, Advisor · 4 fields · component `BlueprintPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Opening painting - image.dm_painting - STEM × 10 | image | Free | singleton |   |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Structure name - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 | text.vocab | Free | singleton |   |
| Structure name - code.depthResolve.blueprint_title - TEMPLATED × 1 | text.template | Free | singleton | the frame of the title: the article and the dot before the Chinese name |
| Structure reading - tpl_depth · STRUCTURE · reading - STRUCTURE × 11 | text.reading | Advisor, locked for Free and Seeker |   |   |

Fixed, the same for every reader: 20 interface labels, 4 icons, 1 picture, 0 marks.

<a id="guidance-blueprint-pairings"></a>

### `guidance.blueprint.pairings` · Blueprint: pairings

Reading page · Advisor · 10 fields · component `BlueprintPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Ties figure: a line for each bond between gates - metric.blueprint_figures.marks - CHART × 1 | metric | Advisor |   |   |
| Ties figure: a line for each bond between gates - code.BlueprintFigures.CAP - GATE × 4 | text.vocab | Advisor |   | the caption of each gate column (over the stems, or under the branches on the ties figure) |
| Ties figure: sign of each tie - code.BlueprintFigures.TIE_ZH - BOND × 6 | text.vocab | Advisor |   |   |
| Ties figure: sign of each tie - code.BlueprintFigures.TIE_WORD - BOND × 6 | text.vocab | Advisor |   | the title over the sign of each tie |
| Ties figure: element ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Ties figure: element ink dots - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Ties figure: branch signs - derived.birth_chart - no axis | derived | Advisor | singleton |   |
| Pairing: name - TG_PATTERN.name_en - TG_PAIRING × 9 | text.vocab | Advisor |   |   |
| Pairing: name - TG_PATTERN.name_zh - TG_PAIRING × 9 | text.vocab | Advisor |   |   |
| Bond: label - code.depthResolve.bond_label - BOND × 6 | text.template | Advisor |   |   |
| Bond: label - code.positions.GATES - GATE × 4 | text.vocab | Advisor |   |   |
| Bond: label - derived.birth_chart - no axis | derived | Advisor |   | the branch signs |
| Pairing: line - tpl_depth · TG_PATTERN · blueprint_line - TG_PAIRING × 9 | text.reading | Advisor |   |   |
| Bond: line - tpl_depth · TEMPLATED · bond - BOND·GATE_SET × 41 | text.reading | Advisor | SPECIAL_FAMILY |   |
| No hard bond line - tpl_depth · TEMPLATED · bond.none_hard - TEMPLATED × 1 | text.reading | Advisor |   |   |

Fixed, the same for every reader: 12 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-blueprint-runs"></a>

### `guidance.blueprint.runs` · Blueprint: runs

Reading page · Advisor · 7 fields · component `BlueprintPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Share figure: five ink dots sized by share - metric.element_share.percent - ELEMENT × 5 | metric | Advisor | singleton |   |
| Share figure: five ink dots sized by share - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Share figure: five ink dots sized by share - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Share figure: five ink dots sized by share - metric.blueprint_figures.marks - CHART × 1 | metric | Advisor | singleton |   |
| Share figure: percent of each element - derived.percent_of_chart - no axis | derived | Advisor | singleton |   |
| Share figure: percent of each element - metric.element_share.percent - ELEMENT × 5 | metric | Advisor | singleton |   |
| Share figure: element names - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor | all shown |   |
| Strongest energies line - tpl_depth · TEMPLATED · strongest - TEMPLATED × 1 | text.template | Advisor |   |   |
| Strongest energies line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | fills the slots {a} and {b} |
| Strongest energies line - code.depthResolve.shareWords - TEMPLATED × 1 | text.vocab | Advisor |   | fills the slot {share} |
| Strongest energies line - code.depthResolve.FAMILY_NOUN - FAMILY × 5 | text.vocab | Advisor |   | fills the slots {a_noun} and {b_noun} |
| Missing god: label - code.depthResolve.missing_label - TEMPLATED × 1 | text.template | Advisor |   |   |
| Missing god: label - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slot for a persona |
| Missing god: line - tpl_depth · GOD · missing - GOD × 10 | text.reading | Advisor |   |   |

Fixed, the same for every reader: 6 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-blueprint-season"></a>

### `guidance.blueprint.season` · Blueprint: season

Reading page · Advisor · 12 fields · component `BlueprintPage`.

Note: When the chart has no season cell this page does not exist and the Grow and Release marks close the page before it.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Season figure: what the birth month asks for - metric.blueprint_figures.marks - CHART × 1 | metric | Advisor |   |   |
| Season figure: birth month ink dot - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Season figure: birth month ink dot - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Season figure: birth month branch - derived.birth_chart - no axis | derived | Advisor | singleton |   |
| Season figure: seals of the stems asked for - image.stem_seal - STEM × 10 | image | Advisor |   |   |
| Season cell name - derived.season_cell - STEM·MONTH × 120 | derived | Advisor | singleton |   |
| Season need: label - code.depthResolve.need_label - SHOWN × 3 | text.template | Advisor | SPECIAL_FAMILY |   |
| Season need: label - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slot for a persona |
| Season need: label - derived.birth_chart - no axis | derived | Advisor |   | the stem the season asks for |
| Season figure: rank and state under each seal - code.depthResolve.need_label - SHOWN × 3 | text.vocab | Advisor | SPECIAL_FAMILY |   |
| Season reading - tpl_depth · SEASON · reading - STEM·MONTH × 120 | text.reading | Advisor |   |   |
| Season and structure bridge line - tpl_depth · TEMPLATED · bridge - TEMPLATED × 1 | text.template | Advisor |   |   |
| Season and structure bridge line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | fills the slot {element} |
| Season need: line - tpl_depth · GOD · season_need - GOD·SHOWN × 30 | text.reading | Advisor | SPECIAL_FAMILY |   |
| Grow and Release: ink dots - metric.role.pole - ELEMENT × 5 | metric | Advisor | singleton |   |
| Grow and Release: ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Grow and Release: ink dots - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |

Fixed, the same for every reader: 9 interface labels, 4 icons, 1 picture, 0 marks.

<a id="guidance-blueprint-seen"></a>

### `guidance.blueprint.seen` · Blueprint: seen

Reading page · Advisor · 6 fields · component `BlueprintPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 | metric | Advisor |   |   |
| Gates figure: which cells are lit and marked - code.BlueprintFigures.row_label - TEMPLATED × 1 | text.vocab | Advisor |   | the labels of the row of stems and the row of branches |
| Gates figure: which cells are lit and marked - code.BlueprintFigures.CAP - GATE × 4 | text.vocab | Advisor |   | the caption of each gate column (over the stems, or under the branches on the ties figure) |
| Gates figure: element ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Gates figure: element ink dots - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Gates figure: stem and branch signs - derived.birth_chart - no axis | derived | Advisor | singleton |   |
| Seen: persona label - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   |   |
| Seen: line - tpl_depth · GOD · seen - GOD·SEEN_KIND × 20 | text.reading | Advisor |   |   |

Fixed, the same for every reader: 7 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-blueprint-structure"></a>

### `guidance.blueprint.structure` · Blueprint: structure

Reading page · Advisor · 8 fields · component `BlueprintPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 | metric | Advisor |   |   |
| Gates figure: which cells are lit and marked - code.BlueprintFigures.row_label - TEMPLATED × 1 | text.vocab | Advisor |   | the labels of the row of stems and the row of branches |
| Gates figure: which cells are lit and marked - code.BlueprintFigures.CAP - GATE × 4 | text.vocab | Advisor |   | the caption of each gate column (over the stems, or under the branches on the ties figure) |
| Gates figure: element ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Gates figure: element ink dots - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Gates figure: stem and branch signs - derived.birth_chart - no axis | derived | Advisor | singleton |   |
| Hidden stems of the strongest seat - derived.birth_chart - no axis | derived | Advisor | singleton |   |
| Hidden stems of the strongest seat - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Hidden stems of the strongest seat - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Why this structure - tpl_depth · TEMPLATED · structure_rule - STRUCTURE_RULE × 9 | text.template | Advisor | SPECIAL_FAMILY |   |
| Why this structure - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slot for a persona |
| Why this structure - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | fills the slot {element} |
| Structure state - code.depthResolve.statusLabel - STRUCTURE_STATUS × 3 | text.reading | Advisor |   |   |
| Structure state - tpl_depth · STRUCTURE · status - STRUCTURE_STATE × 87 | text.reading | Advisor | SPECIAL_FAMILY |   |
| Structure state - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slots {breakers} and {gods} where a note has them |
| What protects it - code.depthResolve.rescue_label - TEMPLATED × 1 | text.template | Advisor |   |   |
| What protects it - tpl_depth · TEMPLATED · rescue - FAMILY × 5 (4 to write) | text.template | Advisor |   |   |
| What protects it - code.depthResolve.WHEN - TEMPLATED × 1 | text.vocab | Advisor |   | fills the slot {when} |
| What protects it - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slot for a persona |

Fixed, the same for every reader: 10 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-blueprint-unseen"></a>

### `guidance.blueprint.unseen` · Blueprint: unseen

Reading page · Advisor · 7 fields · component `BlueprintPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Gates figure: which cells are lit and marked - metric.blueprint_figures.marks - CHART × 1 | metric | Advisor |   |   |
| Gates figure: which cells are lit and marked - code.BlueprintFigures.row_label - TEMPLATED × 1 | text.vocab | Advisor |   | the labels of the row of stems and the row of branches |
| Gates figure: which cells are lit and marked - code.BlueprintFigures.CAP - GATE × 4 | text.vocab | Advisor |   | the caption of each gate column (over the stems, or under the branches on the ties figure) |
| Gates figure: element ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Gates figure: element ink dots - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Gates figure: stem and branch signs - derived.birth_chart - no axis | derived | Advisor | singleton |   |
| Unseen: persona label - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   |   |
| Unseen: line - tpl_depth · GOD · seen - GOD·SEEN_KIND × 20 | text.reading | Advisor |   |   |
| Seen and unseen closing line - tpl_depth · TEMPLATED · seen - TEMPLATED × 1 | text.reading | Advisor |   |   |

Fixed, the same for every reader: 7 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-chapters-board"></a>

### `guidance.chapters.board` · Life Chapters: board page

Reading page · Free, Seeker, Advisor · 19 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. A chapter's second page: where it lands, the lines for each part of life, and the decades that fit under them. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Chapter name and age span (running head) - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the age span of the chapter |
| Underneath heading of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   |   |
| Underneath heading of the chapter - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Seeker, locked for Free |   |   |
| Chapter energy reading - tpl_chapters · ENERGY · chapter - FAMILY·GATE·DIRECTION × 40 | text.reading | Seeker, locked for Free |   |   |
| Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Chapter ground line - tpl_chapters · TEMPLATED · ground - GROUND·DIRECTION × 10 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY |   |
| Chapter ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} and {g} |
| Where it lands board: part-of-life marks - icon.dom - DOMAIN × 8 | icon | Free | all shown |   |
| Where it lands board: part-of-life names - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free | all shown |   |
| Where it lands board: beads - metric.chapter_board.weight - DOMAIN × 8 | metric | Free | singleton |   |
| Decade grow or release arrow - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Decade grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Free |   |   |
| Part-of-life line of the chapter - tpl_chapters · ENERGY · chapter_domain - FAMILY·DOMAIN·DIRECTION × 80 | text.reading | Seeker, locked for Free |   |   |
| Part-of-life line of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Part-of-life line: mark - icon.dom - DOMAIN × 8 | icon | Seeker, locked for Free |   |   |
| Years of this decade: year - derived.date - no axis | derived | Free |   |   |
| Years of this decade: ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Years of this decade: ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 | text.template | Free |   |   |
| Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the element |
| Decade label - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Decade label - derived.age - no axis | derived | Free |   | the ages of the decade |
| Decade label - derived.date - no axis | derived | Free |   | its first year |
| Decade ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Decade ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Decade lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Decade line - tpl_chapters · ENERGY · decade - FAMILY·DIRECTION × 10 | text.reading | Seeker, locked for Free |   |   |
| Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Lock line of the years - code.ChaptersViews.years_lock - TEMPLATED × 1 | text.template | Free |   |   |
| Lock line of the years - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the year's element |
| Lock line of the years - derived.date - no axis | derived | Free |   | this year and the last year shown |

Fixed, the same for every reader: 15 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-chapters-chapter"></a>

### `guidance.chapters.chapter` · Life Chapters: chapter page

Reading page · Free, Seeker, Advisor · 19 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. A chapter's first page: its painting, name, energy and lift, then its reading and the first decades. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Chapter painting - image.life_chapter - GATE × 4 | image | Free |   |   |
| Chapter name - code.positions.GATES - GATE × 4 | text.vocab | Free |   |   |
| Chapter age span and status - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the age span of the chapter |
| Chapter age span and status - derived.date - no axis | derived | Free |   | the year a coming chapter starts |
| Chapter energy: element name over its ground - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free | singleton |   |
| Chapter energy: element name over its ground - derived.birth_chart - no axis | derived | Free | singleton | which stem and branch the gate holds |
| Chapter energy: ink dot - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Chapter energy: ink dot - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Chapter energy: function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free | singleton |   |
| Chapter energy: function line - code.chaptersResolve.FN_WORD - FAMILY × 5 | text.vocab | Free | singleton |   |
| Chapter energy: function line - metric.role.pole - ELEMENT × 5 | metric | Free | singleton | the word grow or release |
| Chapter energy: function mark - icon.fn - FAMILY × 5 | icon | Free | singleton |   |
| Chapter energy: grow or release arrow - icon.ar - DIRECTION × 2 | icon | Free | singleton |   |
| Chapter energy: grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Free | singleton |   |
| Chapter lift: arrows and word - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY, singleton |   |
| Chapter lift: arrows and word - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY, singleton |   |
| Underneath heading of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   |   |
| Underneath heading of the chapter - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Seeker, locked for Free |   |   |
| Chapter energy reading - tpl_chapters · ENERGY · chapter - FAMILY·GATE·DIRECTION × 40 | text.reading | Seeker, locked for Free |   |   |
| Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Chapter ground line - tpl_chapters · TEMPLATED · ground - GROUND·DIRECTION × 10 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY |   |
| Chapter ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} and {g} |
| Decade line - tpl_chapters · ENERGY · decade - FAMILY·DIRECTION × 10 | text.reading | Seeker, locked for Free |   |   |
| Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 | text.template | Free |   |   |
| Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the element |
| Decade label - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Decade label - derived.age - no axis | derived | Free |   | the ages of the decade |
| Decade label - derived.date - no axis | derived | Free |   | its first year |
| Decade ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Decade ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Decade lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Decade grow or release arrow - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Decade grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Free |   |   |
| Next card: headline of Your stars - code.depthResolve.stars_claim - TEMPLATED × 1 | text.template | Seeker |   |   |

Fixed, the same for every reader: 18 interface labels, 3 icons, 2 pictures, 0 marks.

<a id="guidance-chapters-close"></a>

### `guidance.chapters.close` · Life Chapters: close page

Reading page · Free, Seeker, Advisor · 2 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. The last page when the closing lock and the door to the Codex do not fit under the last chapter. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Next card: headline of Your stars - code.depthResolve.stars_claim - TEMPLATED × 1 | text.template | Free |   |

Fixed, the same for every reader: 8 interface labels, 3 icons, 2 pictures, 0 marks.

<a id="guidance-chapters-decade"></a>

### `guidance.chapters.decade` · Life Chapters: decade page

Reading page · Free, Seeker, Advisor · 33 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. A page of decades, with the favours of the current decade, its years and, for Advisor, the first year cards. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Chapter name and age span (running head) - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the age span of the chapter |
| Year card: head - code.ChaptersViews.year_head - TEMPLATED × 1 | text.template | Advisor, locked for Free and Seeker |   |   |
| Year card: head - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor, locked for Free and Seeker |   | fills the slot for the year's element |
| Year card: head - derived.date - no axis | derived | Advisor, locked for Free and Seeker |   |   |
| Year card: ink dot - image.dot_sign - ELEMENT × 5 | image | Advisor, locked for Free and Seeker |   |   |
| Year card: ink dot - icon.el - ELEMENT × 5 | icon | Advisor, locked for Free and Seeker |   |   |
| Year card: new decade line - code.ChaptersViews.year_head - TEMPLATED × 1 | text.template | Advisor, locked for Free and Seeker |   |   |
| Year card: new decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor, locked for Free and Seeker |   | fills the slot for the new decade's element |
| Year card: function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Advisor, locked for Free and Seeker |   |   |
| Year card: lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Advisor, locked for Free and Seeker | SPECIAL_FAMILY |   |
| Year card: grow or release arrow - icon.ar - DIRECTION × 2 | icon | Advisor, locked for Free and Seeker |   |   |
| Year card: grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Advisor, locked for Free and Seeker |   |   |
| Chapter energy reading - tpl_chapters · ENERGY · chapter - FAMILY·GATE·DIRECTION × 40 | text.reading | Seeker, locked for Free |   |   |
| Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Working with it line - tpl_chapters · ENERGY · chapter_manual - FAMILY·DIRECTION × 10 | text.reading | Seeker, locked for Free |   |   |
| Working with it line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Part-of-life line of the chapter - tpl_chapters · ENERGY · chapter_domain - FAMILY·DOMAIN·DIRECTION × 80 | text.reading | Seeker, locked for Free |   |   |
| Part-of-life line of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Part-of-life line: mark - icon.dom - DOMAIN × 8 | icon | Seeker, locked for Free |   |   |
| Years of this decade: year - derived.date - no axis | derived | Free |   |   |
| Years of this decade: ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Years of this decade: ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Lock line of the years - code.ChaptersViews.years_lock - TEMPLATED × 1 | text.template | Free |   |   |
| Lock line of the years - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the year's element |
| Lock line of the years - derived.date - no axis | derived | Free |   | this year and the last year shown |
| Year card: energy line - tpl_chapters · ENERGY · year - FAMILY·ENERGY_STATE × 17 | text.reading | Advisor, locked for Free and Seeker | NEW_AXIS, SPECIAL_FAMILY |   |
| Year card: energy line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor, locked for Free and Seeker |   | fills the slot for {el} |
| Year card: landing line - tpl_chapters · TEMPLATED · land - EVENT_KIND·GATE × 24 | text.reading | Advisor, locked for Free and Seeker | SPECIAL_FAMILY |   |
| Year card: landing label - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 | text.vocab | Advisor, locked for Free and Seeker | SPECIAL_FAMILY |   |
| Year card: landing label - code.chaptersResolve.land_label - TEMPLATED × 1 | text.template | Advisor, locked for Free and Seeker |   | the frame of the landing label |
| Year card: landing label - code.positions.GATES - GATE × 4 | text.vocab | Advisor, locked for Free and Seeker |   | the gate name |
| Seek: element and function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free | singleton |   |
| Seek: element and function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Seeker, locked for Free | singleton |   |
| Seek: element and function - metric.role.pole - ELEMENT × 5 | metric | Seeker, locked for Free | singleton | which energies the chart grows |
| Seek: element sign - icon.el - ELEMENT × 5 | icon | Seeker, locked for Free | singleton |   |
| Seek: which decade brings it - code.chaptersResolve.brings - TEMPLATED × 1 | text.template | Seeker, locked for Free |   |   |
| Seek: which decade brings it - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for the element |
| Seek: which decade brings it - derived.date - no axis | derived | Seeker, locked for Free |   | the first year of that decade |
| Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 | text.template | Free |   |   |
| Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the element |
| Decade label - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Decade label - derived.age - no axis | derived | Free |   | the ages of the decade |
| Decade label - derived.date - no axis | derived | Free |   | its first year |
| Decade grow or release arrow - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Decade grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Free |   |   |
| Decade ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Decade ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Decade lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Decade line - tpl_chapters · ENERGY · decade - FAMILY·DIRECTION × 10 | text.reading | Seeker, locked for Free |   |   |
| Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Decade ground line - tpl_chapters · TEMPLATED · ground - GROUND·DIRECTION × 10 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY |   |
| Decade ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} and {g} |
| Underneath heading of the decade - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   |   |
| Year card: arriving stars - code.stars.STARS - STAR × 19 | text.vocab | Advisor, locked for Free and Seeker |   |   |
| This decade favours: lean into and over - tpl_chapters · ENERGY · favours - FAMILY·DOMAIN·DIRECTION × 80 (70 to write) | text.reading | Seeker, locked for Free |   |   |
| This decade favours: part-of-life mark - icon.dom - DOMAIN × 8 | icon | Seeker, locked for Free |   |   |
| Next card: headline of Your stars - code.depthResolve.stars_claim - TEMPLATED × 1 | text.template | Free |   |   |

Fixed, the same for every reader: 20 interface labels, 4 icons, 2 pictures, 0 marks.

<a id="guidance-chapters-gap"></a>

### `guidance.chapters.gap` · Life Chapters: gap page

Reading page · Free, Seeker, Advisor · 10 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. The Late Chapter of a reader with no birth hour: the chapter is closed and only its decades show. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Chapter painting - image.life_chapter - GATE × 4 | image | Free |   |   |
| Chapter name - code.positions.GATES - GATE × 4 | text.vocab | Free |   |   |
| Chapter age span and status - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the age span of the chapter |
| Chapter age span and status - derived.date - no axis | derived | Free |   | the year a coming chapter starts |
| Decade lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Decade grow or release arrow - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Decade grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Free |   |   |
| Decade label - code.chaptersResolve.decade_label - TEMPLATED × 1 | text.template | Free |   |   |
| Decade label - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | fills the slot for the element |
| Decade label - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Decade label - derived.age - no axis | derived | Free |   | the ages of the decade |
| Decade label - derived.date - no axis | derived | Free |   | its first year |
| Decade ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Decade ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Decade line - tpl_chapters · ENERGY · decade - FAMILY·DIRECTION × 10 | text.reading | Seeker, locked for Free |   |   |
| Decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker, locked for Free |   | fills the slot for {el} |
| Next card: headline of Your stars - code.depthResolve.stars_claim - TEMPLATED × 1 | text.template | Seeker |   |   |

Fixed, the same for every reader: 9 interface labels, 3 icons, 2 pictures, 0 marks.

<a id="guidance-chapters-open"></a>

### `guidance.chapters.open` · Life Chapters: the opening page

Reading page · Free, Seeker, Advisor · 9 fields · component `ChaptersPaper`.

Note: The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Claim headline - code.chaptersResolve.claim - TEMPLATED × 1 | text.template | Free | singleton |   |
| Claim headline - code.positions.GATES - GATE × 4 | text.vocab | Free | singleton | the chapter name |
| Claim headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free | singleton | fills the slot for the chapter's and the decade's element |
| Life line: your age on the four chapters - derived.age - no axis | derived | Free | singleton |   |
| Life line: seat dots of each gate - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Life line: seat dots of each gate - derived.birth_chart - no axis | derived | Free | singleton | which seats each gate holds |
| Age line: ink dot of each decade - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Age line: ink dot of each decade - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Age line: lift arrows of each decade - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY, singleton |   |
| Age line: lift arrows of each decade - metric.decade_strip.position - CHART × 1 | metric | Free | singleton |   |
| Age line: ages of each decade - derived.age - no axis | derived | Free | singleton |   |
| Age line: element name of each decade - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free | singleton |   |
| Age line: now mark - derived.age - no axis | derived | Free | singleton |   |

Fixed, the same for every reader: 17 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-chapters-sections"></a>

### `guidance.chapters.sections` · Life Chapters: sections page

Reading page · Seeker, Advisor · 17 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. A page of a chapter that runs on: part-of-life lines, working with it, what the decade favours, the lived years. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Seeker |   |   |
| Chapter name and age span (running head) - code.positions.GATES - GATE × 4 | text.vocab | Seeker |   | the age span of the chapter |
| This decade favours: lean into and over - tpl_chapters · ENERGY · favours - FAMILY·DOMAIN·DIRECTION × 80 (70 to write) | text.reading | Seeker |   |   |
| This decade favours: part-of-life mark - icon.dom - DOMAIN × 8 | icon | Seeker |   |   |
| Part-of-life line of the chapter - tpl_chapters · ENERGY · chapter_domain - FAMILY·DOMAIN·DIRECTION × 80 | text.reading | Seeker |   |   |
| Part-of-life line of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | fills the slot for {el} |
| Part-of-life line: mark - icon.dom - DOMAIN × 8 | icon | Seeker |   |   |
| Years of this decade: year - derived.date - no axis | derived | Seeker |   |   |
| Years of this decade: ink dot - image.dot_sign - ELEMENT × 5 | image | Seeker |   |   |
| Years of this decade: ink dot - icon.el - ELEMENT × 5 | icon | Seeker |   |   |
| Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Seeker | SPECIAL_FAMILY |   |
| Lock line of the years - code.ChaptersViews.years_lock - TEMPLATED × 1 | text.template | Seeker |   |   |
| Lock line of the years - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | fills the slot for the year's element |
| Lock line of the years - derived.date - no axis | derived | Seeker |   | this year and the last year shown |
| Working with it line - tpl_chapters · ENERGY · chapter_manual - FAMILY·DIRECTION × 10 | text.reading | Seeker |   |   |
| Working with it line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | fills the slot for {el} |
| Seek: element and function - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker | singleton |   |
| Seek: element and function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Seeker | singleton |   |
| Seek: element and function - metric.role.pole - ELEMENT × 5 | metric | Seeker | singleton | which energies the chart grows |
| Seek: element sign - icon.el - ELEMENT × 5 | icon | Seeker | singleton |   |
| Seek: which decade brings it - code.chaptersResolve.brings - TEMPLATED × 1 | text.template | Seeker |   |   |
| Seek: which decade brings it - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | fills the slot for the element |
| Seek: which decade brings it - derived.date - no axis | derived | Seeker |   | the first year of that decade |
| Underneath heading of the chapter - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   |   |
| Underneath heading of the chapter - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Seeker |   |   |
| Chapter energy reading - tpl_chapters · ENERGY · chapter - FAMILY·GATE·DIRECTION × 40 | text.reading | Seeker |   |   |
| Chapter energy reading - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | fills the slot for {el} |
| Chapter ground line - tpl_chapters · TEMPLATED · ground - GROUND·DIRECTION × 10 | text.reading | Seeker | SPECIAL_FAMILY |   |
| Chapter ground line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | fills the slot for {el} and {g} |

Fixed, the same for every reader: 14 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-chapters-years"></a>

### `guidance.chapters.years` · Life Chapters: years page

Reading page · Advisor · 17 fields · component `ChaptersPaper`.

Note: FitPages (paperFit.jsx) lays the chapters into pages that fit the screen, so one kind of block can fall on more than one of the page templates of Life Chapters. This record lists the blocks the walk met on this template. Advisor: the year cards of the decade the reader is in. The host is ChaptersPage in DepthViews.jsx. The cards are drawn by ChaptersPaper in ChaptersViews.jsx, the file named here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Chapter name and age span (running head) - code.positions.GATES - GATE × 4 | text.vocab | Advisor |   | the age span of the chapter |
| Year card: head - code.ChaptersViews.year_head - TEMPLATED × 1 | text.template | Advisor |   |   |
| Year card: head - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | fills the slot for the year's element |
| Year card: head - derived.date - no axis | derived | Advisor |   |   |
| Year card: ink dot - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Year card: ink dot - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Year card: new decade line - code.ChaptersViews.year_head - TEMPLATED × 1 | text.template | Advisor |   |   |
| Year card: new decade line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | fills the slot for the new decade's element |
| Year card: function - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Advisor |   |   |
| Year card: lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Advisor | SPECIAL_FAMILY |   |
| Year card: grow or release arrow - icon.ar - DIRECTION × 2 | icon | Advisor |   |   |
| Year card: grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Advisor |   |   |
| This decade favours: lean into and over - tpl_chapters · ENERGY · favours - FAMILY·DOMAIN·DIRECTION × 80 (70 to write) | text.reading | Advisor |   |   |
| This decade favours: part-of-life mark - icon.dom - DOMAIN × 8 | icon | Advisor |   |   |
| Years of this decade: year - derived.date - no axis | derived | Advisor |   |   |
| Years of this decade: ink dot - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Years of this decade: ink dot - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Years of this decade: lift arrows - metric.lift.step - TIME_SPAN × 5 | metric | Advisor | SPECIAL_FAMILY |   |
| Year card: landing label - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 | text.vocab | Advisor | SPECIAL_FAMILY |   |
| Year card: landing label - code.chaptersResolve.land_label - TEMPLATED × 1 | text.template | Advisor |   | the frame of the landing label |
| Year card: landing label - code.positions.GATES - GATE × 4 | text.vocab | Advisor |   | the gate name |
| Year card: energy line - tpl_chapters · ENERGY · year - FAMILY·ENERGY_STATE × 17 | text.reading | Advisor | NEW_AXIS, SPECIAL_FAMILY |   |
| Year card: energy line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | fills the slot for {el} |
| Year card: landing line - tpl_chapters · TEMPLATED · land - EVENT_KIND·GATE × 24 | text.reading | Advisor | SPECIAL_FAMILY |   |
| Year card: arriving stars - code.stars.STARS - STAR × 19 | text.vocab | Advisor |   |   |

Fixed, the same for every reader: 13 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-domain-decade"></a>

### `guidance.domain.decade` · A domain: by decade (Advisor tab)

Reading page · Advisor · 5 fields · component `DomainReadingPage`.

Note: Advisor. Free and Seeker see the lock page (guidance.domain.locked).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Advisor |   |   |
| Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Advisor |   | fills the slot {domain} |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Empty tab line - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Advisor |   |   |
| Empty tab line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Advisor |   | fills the slot {domain} |
| Decade heading - code.depthResolve.period_label - TEMPLATED × 1 | text.template | Advisor |   |   |
| Decade heading - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slot for the decade's persona |
| Decade heading - derived.date - no axis | derived | Advisor |   | the years of the decade |
| Decade line - GOD.decade_lines - GOD·DOMAIN·PERIOD_SIDE × 60 | text.reading | Advisor | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 2 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-domain-how"></a>

### `guidance.domain.how` · A domain: how you are

Reading page · Free, Seeker, Advisor · 12 fields · component `DomainReadingPage`.

Note: The first page of the By position tab: how the reader is in this domain, the life line, and the first seats when they fit.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| How you are: recognition - POSITION.domain_climb - GOD·POSITION·DOMAIN × 160 | text.reading | Free |   | a seat leads the domain: its recognition |
| How you are: recognition - tpl_domains · domain_unruled - DOMAIN × 8 (5 to write) | text.reading | Free |   | no seat rules the domain |
| How you are: recognition - tpl_domains · domain_waiting - DOMAIN × 8 (7 to write) | text.reading | Free |   | its seats all lie in chapters still ahead |
| How you are: pairing line - TG_PATTERN.domain_lines - TG_PAIRING·DOMAIN × 18 | text.reading | Free |   |   |
| How you are: pairing line - TG_PATTERN.fused_line - TG_PAIRING × 9 | text.reading | Free |   | both gods of the pairing sit in one gate: added after the line |
| Seats heading - code.DepthViews.seatHead - TEMPLATED × 1 | text.template | Free |   |   |
| Seats heading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Seats heading - code.DepthViews.NUMW - TEMPLATED × 1 | text.vocab | Free |   | fills {number} (the count of seats, in lower case) |
| Life line: your age on the four chapters - derived.age - no axis | derived | Free | singleton |   |
| Life line: seat dots, lit for this domain - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Life line: seat dots, lit for this domain - derived.birth_chart - no axis | derived | Free | singleton | which seats each gate holds |
| Door to Life Chapters - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Door to Life Chapters - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Seat: name - POSITION.term - GOD·POSITION × 70 | text.vocab | Seeker |   | one seat in the gate |
| Seat: name - GOD.persona_name - GOD × 10 | text.vocab | Seeker |   | two seats in one gate: both personas named |
| Seat: name - code.positions.GATES - GATE × 4 | text.vocab | Seeker |   | two seats in one gate: the gate name |
| Seat: chapter, ages and tense - code.depthResolve.seat_meta - TEMPLATED × 1 | text.template | Seeker |   |   |
| Seat: chapter, ages and tense - code.positions.GATES - GATE × 4 | text.vocab | Seeker |   | the chapter name |
| Seat: chapter, ages and tense - derived.date - no axis | derived | Seeker |   | the year a coming chapter starts |
| Closing note - tpl_domains · domain_note - DOMAIN × 8 | text.reading | Free |   | the station line of the part of life, where one is written |
| Closing note - code.domainsResolve.notes - TEMPLATED × 1 | text.template | Free |   | the notes still built in code (the birth hour not known, and the fallbacks) |
| Closing note - code.domainsResolve.OWN - DOMAIN × 8 | text.vocab | Free |   |   |
| Seat: reading - POSITION.domain_climb - GOD·POSITION·DOMAIN × 160 | text.reading | Seeker, locked for Free |   |   |
| Seat: reading - tpl_depth · TEMPLATED · seat - TEMPLATED × 1 | text.reading | Seeker, locked for Free |   | a heavy decade of the same god runs in those years: added after a forward line |

Fixed, the same for every reader: 12 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-domain-locked"></a>

### `guidance.domain.locked` · A domain: an Advisor tab, locked

Reading page · Free, Seeker · 10 fields · component `DomainReadingPage`.

Note: Free: the seats as a list of names under the life line, then the Seeker lock. Free and Seeker: the By decade and By year tabs as one lock page each.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Lock line - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Lock line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Seats heading - code.DepthViews.seatHead - TEMPLATED × 1 | text.template | Free |   |   |
| Seats heading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Seats heading - code.DepthViews.NUMW - TEMPLATED × 1 | text.vocab | Free |   | fills {number} (the count of seats, in lower case) |
| Life line: your age on the four chapters - derived.age - no axis | derived | Free | singleton |   |
| Life line: seat dots, lit for this domain - image.dot_sign - ELEMENT × 5 | image | Free | singleton |   |
| Life line: seat dots, lit for this domain - derived.birth_chart - no axis | derived | Free | singleton | which seats each gate holds |
| Seat list: name - POSITION.term - GOD·POSITION × 70 | text.vocab | Free |   | one seat in the gate |
| Seat list: name - GOD.persona_name - GOD × 10 | text.vocab | Free |   | two seats in one gate |
| Seat list: name - code.positions.GATES - GATE × 4 | text.vocab | Free |   | two seats in one gate: the gate name |
| Seat list: name - code.depthResolve.gap_label - TEMPLATED × 1 | text.template | Free |   | a gap row: its label only |
| Seat list: chapter, ages and tense - code.depthResolve.seat_meta - TEMPLATED × 1 | text.template | Free |   |   |
| Seat list: chapter, ages and tense - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the chapter name |
| Seat list: chapter, ages and tense - derived.date - no axis | derived | Free |   | the year a coming chapter starts |
| Closing note - tpl_domains · domain_note - DOMAIN × 8 | text.reading | Free |   | the station line of the part of life, where one is written |
| Closing note - code.domainsResolve.notes - TEMPLATED × 1 | text.template | Free |   | the notes still built in code (the birth hour not known, and the fallbacks) |
| Closing note - code.domainsResolve.OWN - DOMAIN × 8 | text.vocab | Free |   |   |
| Door to Life Chapters - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Door to Life Chapters - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |

Fixed, the same for every reader: 12 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-domain-open"></a>

### `guidance.domain.open` · A domain: the opening page

Reading page · Free, Seeker, Advisor · 13 fields · component `DomainReadingPage`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Domain painting - image.domain - DOMAIN × 8 | image | Free |   |   |
| Domain mark - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Eyebrow: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Eyebrow: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Headline - POSITION.domain_climb - GOD·POSITION·DOMAIN × 160 | text.reading | Free |   | a seat leads the domain: its headline |
| Headline - tpl_domains · domain_unruled_headline - DOMAIN × 8 (5 to write) | text.reading | Free |   | no seat rules the domain |
| Headline - tpl_domains · domain_waiting_headline - DOMAIN × 8 (7 to write) | text.reading | Free |   | its seats all lie in chapters still ahead |
| Intro: how many seats rule it and where - code.depthResolve.domain_intro - TEMPLATED × 1 | text.template | Free |   |   |
| Intro: how many seats rule it and where - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Intro: how many seats rule it and where - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the chapter names |
| Measures: Weight and This year level marks - metric.domain_measure.level - DOMAIN_MEASURE × 3 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measures: Weight cue - metric.domain_measure.level - DOMAIN_MEASURE × 3 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measures: This year cue - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Free | SPECIAL_FAMILY |   |
| Measures: This year cue - metric.parts_of_life.level - DOMAIN × 8 | metric | Free |   | the outcome the word names |
| Measures: How it comes thread - metric.domain_measure.level - DOMAIN_MEASURE × 3 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure line (planned) - MEASURES.domain_line - DOMAIN_MEASURE·BAND × 9 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure ask line (planned) - MEASURES.domain_ask - DOMAIN_MEASURE × 3 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 10 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-domain-seats"></a>

### `guidance.domain.seats` · A domain: the seats that rule it

Reading page · Seeker, Advisor · 11 fields · component `DomainReadingPage`.

Note: Seeker and Advisor: a page the seats run on to, two seats to a page.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Seeker |   |   |
| Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   | fills the slot {domain} |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Seeker |   |   |
| Seats heading - code.DepthViews.seatHead - TEMPLATED × 1 | text.template | Seeker |   |   |
| Seats heading - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   | fills the slot {domain} |
| Seats heading - code.DepthViews.NUMW - TEMPLATED × 1 | text.vocab | Seeker |   | fills {number} (the count of seats, in lower case) |
| Seat: name - POSITION.term - GOD·POSITION × 70 | text.vocab | Seeker |   | one seat in the gate |
| Seat: name - GOD.persona_name - GOD × 10 | text.vocab | Seeker |   | two seats in one gate: both personas named |
| Seat: name - code.positions.GATES - GATE × 4 | text.vocab | Seeker |   | two seats in one gate: the gate name |
| Life line: your age on the four chapters - derived.age - no axis | derived | Seeker | singleton |   |
| Life line: seat dots, lit for this domain - image.dot_sign - ELEMENT × 5 | image | Seeker | singleton |   |
| Life line: seat dots, lit for this domain - derived.birth_chart - no axis | derived | Seeker | singleton | which seats each gate holds |
| Seat: chapter, ages and tense - code.depthResolve.seat_meta - TEMPLATED × 1 | text.template | Seeker |   |   |
| Seat: chapter, ages and tense - code.positions.GATES - GATE × 4 | text.vocab | Seeker |   | the chapter name |
| Seat: chapter, ages and tense - derived.date - no axis | derived | Seeker |   | the year a coming chapter starts |
| Seat: reading - POSITION.domain_climb - GOD·POSITION·DOMAIN × 160 | text.reading | Seeker |   |   |
| Seat: reading - tpl_depth · TEMPLATED · seat - TEMPLATED × 1 | text.reading | Seeker |   | a heavy decade of the same god runs in those years: added after a forward line |
| Gap row - code.depthResolve.gap_label - TEMPLATED × 1 | text.reading | Seeker |   |   |
| Gap row - tpl_domains · domain_gaps - DOMAIN·GATE × 21 | text.reading | Seeker |   |   |
| Gap row - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   | fills the slot {domain} |
| Closing note - tpl_domains · domain_note - DOMAIN × 8 | text.reading | Seeker |   | the station line of the part of life, where one is written |
| Closing note - code.domainsResolve.notes - TEMPLATED × 1 | text.template | Seeker |   | the notes still built in code (the birth hour not known, and the fallbacks) |
| Closing note - code.domainsResolve.OWN - DOMAIN × 8 | text.vocab | Seeker |   |   |
| Door to Life Chapters - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Seeker |   |   |
| Door to Life Chapters - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   | fills the slot {domain} |

Fixed, the same for every reader: 11 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-domain-year"></a>

### `guidance.domain.year` · A domain: by year (Advisor tab)

Reading page · Advisor · 5 fields · component `DomainReadingPage`.

Note: Advisor. Free and Seeker see the lock page (guidance.domain.locked).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the domain name - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Advisor |   |   |
| Back row: the domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Advisor |   | fills the slot {domain} |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Empty tab line - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Advisor |   |   |
| Empty tab line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Advisor |   | fills the slot {domain} |
| Year heading - code.depthResolve.period_label - TEMPLATED × 1 | text.template | Advisor |   |   |
| Year heading - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | fills the slot for the year's persona |
| Year heading - derived.date - no axis | derived | Advisor |   | the year |
| Year line - tpl_depth · GOD · year_domain - GOD·DOMAIN × 30 | text.reading | Advisor |   |   |

Fixed, the same for every reader: 2 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-domains"></a>

### `guidance.domains` · Guidance: the domains hub

Catalogue page · Free, Seeker, Advisor · 8 fields · component `DomainsHubPage`.

Note: A catalogue: eight painted scrolls side by side, one in view at a time. The order follows the count of seats.

**Singletons: the reader's own persistent data (2 fields, 5 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Scroll: headline - POSITION.domain_climb - GOD·POSITION·DOMAIN × 160 | text.teaser | Free |   | a seat leads the domain: its headline |
| Scroll: headline - tpl_domains · domain_unruled_headline - DOMAIN × 8 (5 to write) | text.reading | Free |   | no seat rules the domain |
| Scroll: headline - tpl_domains · domain_waiting_headline - DOMAIN × 8 (7 to write) | text.reading | Free |   | its seats all lie in chapters still ahead |
| Scroll: seat pips - derived.birth_chart - no axis | derived | Free |   | the seats that rule this domain |
| Scroll: seat pips - derived.element_colour - ELEMENT × 5 | derived | Free |   | each pip in its seat's element colour |

**Every other field (6 fields, 9 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Scroll: domain painting - image.domain - DOMAIN × 8 | image | Free |   |   |
| Scroll: domain name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   |   |
| Scroll: domain mark - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Scroll: read button - code.DepthViews.domain_frames - TEMPLATED × 1 | text.template | Free |   |   |
| Scroll: read button - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | fills the slot {domain} |
| Index of the eight domains - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Next card: headline of Your life chapters - code.JourneyStage.v5Next - TEMPLATED × 1 | text.template | Free |   |   |
| Next card: headline of Your life chapters - code.JourneyStage.decade_clause - TEMPLATED × 1 | text.template | Free |   | the decade after the chapter, where the line names it (the album tile, the older beats) |
| Next card: headline of Your life chapters - code.positions.GATES - GATE × 4 | text.vocab | Free |   | the chapter name |

Fixed, the same for every reader: 14 interface labels, 2 icons, 2 pictures, 0 marks.

<a id="guidance-hub"></a>

### `guidance.hub` · Guidance: the hub (the scroll and the desk)

Catalogue page · Free, Seeker, Advisor · 8 fields · component `GuidanceHub`.

Note: A catalogue: the handscroll with four scenes (Domains, Life Chapters, Stars, Blueprint), and the desk under it with the Mentor and the Codex. The Mentor row shows a lock and "Advisor" to Free and Seeker.

**Singletons: the reader's own persistent data (8 fields, 20 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Scene painting - image.domain - DOMAIN × 8 | image | Free |   | Domains: the painting of the heaviest domain |
| Scene painting - image.life_chapter - GATE × 4 | image | Free |   | Life Chapters: the painting of the chapter the reader is in |
| Scene painting - image.star_family - STAR_FAMILY × 8 | image | Free | SPECIAL_FAMILY | Stars: the painting of the first guest's family |
| Scene painting - image.dm_painting - STEM × 10 | image | Free |   | Blueprint: the Day Master's first painting |
| Blueprint scene: structure name in Chinese - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 | text.vocab | Free |   |   |
| Blueprint scene: structure name in Chinese - code.depthResolve.blueprint_title - TEMPLATED × 1 | text.template | Free |   | the frame of the title: the article and the dot before the Chinese name |
| Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |   |
| Stars scene: first guests and how many more - code.stars.STARS - STAR × 19 | text.vocab | Free |   |   |
| Stars scene: first guests and how many more - metric.star_count.number - CHART × 1 | metric | Free |   | "and {n} more" |
| Day Master archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Domains scene: marks of the heaviest domains - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Life Chapters scene: the chapter you are in - code.positions.GATES - GATE × 4 | text.vocab | Free |   |   |
| Scene headline - code.JourneyStage.v5Next - TEMPLATED × 1 | text.teaser | Free |   | Life Chapters: You are in your {chapter} |
| Scene headline - code.JourneyStage.decade_clause - TEMPLATED × 1 | text.template | Free |   | the decade after the chapter, where the line names it (the album tile, the older beats) |
| Scene headline - code.DomainsViews.claim - TEMPLATED × 1 | text.template | Free |   | Domains: which parts of life carry the most weight |
| Scene headline - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | Domains: the one or two domain names |
| Scene headline - code.positions.GATES - GATE × 4 | text.vocab | Free |   | Life Chapters: the chapter name |
| Scene headline - code.depthResolve.stars_claim - TEMPLATED × 1 | text.template | Free |   | Stars |
| Scene headline - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 | text.vocab | Free |   | Blueprint: "A {name} structure" |
| Scene headline - code.depthResolve.blueprint_title - TEMPLATED × 1 | text.template | Free |   | the frame of the title: the article and the dot before the Chinese name |

Fixed, the same for every reader: 24 interface labels, 4 icons, 3 pictures, 0 marks.

<a id="guidance-mentor"></a>

### `guidance.mentor` · Guidance: your Mentor (consent, then the conversation)

Utility page · Free, Seeker, Advisor · 3 fields · component `AIConsultantScreen` · read from the component, not walked.

Note: A utility page. Every string on it is fixed. What varies is the conversation, which is typed by the reader and written by the model, and the context sent with each message. The greeting and the context row name the chart alone: the Energy Manual has no door in the new design (ruling Q10 of 4 December) and the Self-Report is not read (ruling Q11).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Conversation: your messages - derived.reader_input - no axis | derived | Free |   |   |
| Conversation: the Mentor's answers - derived.mentor_reply - no axis | derived | Advisor, locked for Free and Seeker |   |   |
| Mentor context (sent to the model, never drawn) - code.dailyGuidance.RELATIONS - FAMILY × 5 | text.reading | Advisor |   | today's guidance: label, tone, narrative, do and avoid, by what today's stem is to the Day Master |
| Mentor context (sent to the model, never drawn) - code.dailyGuidance.ELEMENT_HOURS - ELEMENT × 5 | text.vocab | Advisor |   | today's best hours, by today's element |
| Mentor context (sent to the model, never drawn) - code.facesContent.PERSONA_READING - GOD × 10 | text.reading | Advisor |   | the reading of each element's lead persona |
| Mentor context (sent to the model, never drawn) - code.archetypeSource.STEM_CARD_DATA.elementIntro - STEM × 10 | text.reading | Advisor |   | the Day Master's element intro |
| Mentor context (sent to the model, never drawn) - STEM.manifesto - STEM × 10 | text.reading | Advisor |   | the Day Master's manifesto |
| Mentor context (sent to the model, never drawn) - STEM.archetype_name - STEM × 10 | text.vocab | Advisor |   | the archetype name of the Day Master and of each pillar's stem |
| Mentor context (sent to the model, never drawn) - STEM.dm_claims - STEM × 10 | text.reading | Advisor |   | the Day Master's two claims |
| Mentor context (sent to the model, never drawn) - STEM.dm_mechanism - STEM × 10 | text.reading | Advisor |   | the Day Master's mechanism line |
| Mentor context (sent to the model, never drawn) - GOD.persona_name - GOD × 10 | text.vocab | Advisor |   | every god is sent by its persona name |
| Mentor context (sent to the model, never drawn) - derived.birth_chart - no axis | derived | Advisor |   | the pillars, the gods by seat, the faces of each element |
| Mentor context (sent to the model, never drawn) - metric.element_share.percent - ELEMENT × 5 | metric | Advisor |   | the composition of the chart |
| Mentor context (sent to the model, never drawn) - derived.date - no axis | derived | Advisor |   | today, the month, the year and the twelve months of the year, with the level of each |
| Mentor context (sent to the model, never drawn) - derived.age - no axis | derived | Advisor |   | the decade the reader is in, the one before and the one after |

Fixed, the same for every reader: 16 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-stars-close"></a>

### `guidance.stars.close` · Stars: close

Reading page · Free, Seeker · 3 fields · component `StarsPage`.

Note: Free and Seeker: the last page when the locks do not fit under the last guest.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Lock line of the guests your years bring - code.DepthViews.stars_years_lock - TEMPLATED × 1 | text.template | Free |   |   |
| Lock line of the guests your years bring - code.DepthViews.stars_seeker_lock - TEMPLATED × 1 | text.vocab | Free |   | the Seeker lock of the page, and the lock line on a guest card |
| Lock line of the guests your years bring - derived.date - no axis | derived | Free |   | the first and the last year |
| Next card: headline of Your energy blueprint - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 | text.vocab | Free |   |   |
| Next card: headline of Your energy blueprint - code.depthResolve.blueprint_title - TEMPLATED × 1 | text.template | Free |   | the frame of the title: the article and the dot before the Chinese name |

Fixed, the same for every reader: 8 interface labels, 3 icons, 2 pictures, 0 marks.

<a id="guidance-stars-guests"></a>

### `guidance.stars.guests` · Stars: a guests page (help, test, on their way)

Reading page · Free, Seeker, Advisor · 9 fields · component `StarsPage`.

Note: One template for the three groups: guests who help, guests who test, guests on their way. Free reads each star's name, place and one line. A guest on its way shows Free its name and decade only.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Star family painting - image.star_family - STAR_FAMILY × 8 | image | Free | SPECIAL_FAMILY |   |
| Guest: name and Chinese name - code.stars.STARS - STAR × 19 | text.vocab | Free | singleton |   |
| Guest: where it sits or when it comes - code.depthResolve.star_where - TEMPLATED × 1 | text.template | Free | singleton |   |
| Guest: where it sits or when it comes - code.positions.GATES - GATE × 4 | text.vocab | Free | singleton | the gate and chapter names |
| Guest: where it sits or when it comes - GOD.persona_name - GOD × 10 | text.vocab | Free | singleton | the persona of the decade it comes with |
| Guest: where it sits or when it comes - derived.date - no axis | derived | Free | singleton | a year |
| Guest reading: gate label - code.depthResolve.star_where - TEMPLATED × 1 | text.template | Seeker, locked for Free |   |   |
| Guest reading: gate label - code.positions.GATES - GATE × 4 | text.vocab | Seeker, locked for Free |   | the gate and chapter names |
| Guest: one line - tpl_stars · STAR · line - STAR × 19 | text.reading | Free |   |   |
| Guest reading: at a gate - tpl_stars · STAR · reading - STAR·GATE × 68 | text.reading | Seeker, locked for Free |   |   |
| Guest reading: arriving with a decade - tpl_stars · STAR · arriving - STAR × 19 (18 to write) | text.reading | Seeker, locked for Free |   |   |
| Empty Seat note - tpl_stars · TEMPLATED · star_void - STAR_KIND × 2 | text.reading | Seeker, locked for Free |   | under a helping or a testing star that shares a place with the Empty Seat |
| Empty Seat note - tpl_stars · TEMPLATED · star_void.own - TEMPLATED × 1 | text.reading | Seeker, locked for Free |   | on the Empty Seat's own card |

Fixed, the same for every reader: 7 interface labels, 2 icons, 1 picture, 0 marks.

<a id="guidance-stars-open"></a>

### `guidance.stars.open` · Stars: the opening page

Reading page · Free, Seeker, Advisor · 3 fields · component `StarsPage`.

Note: When the chart holds no star and none is on its way, this page also carries the locks and the door to the Codex.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Claim headline - code.depthResolve.stars_claim - TEMPLATED × 1 | text.template | Free | singleton |   |
| Claim headline - metric.star_count.number - CHART × 1 | metric | Free | singleton | the count in words |
| Who is here: star names - code.stars.STARS - STAR × 19 | text.vocab | Free | singleton |   |
| Who is here: star names - derived.date - no axis | derived | Free | singleton | a guest on its way: the years of its decade |

Fixed, the same for every reader: 7 interface labels, 3 icons, 1 picture, 0 marks.

<a id="guidance-stars-years"></a>

### `guidance.stars.years` · Stars: guests your years bring

Reading page · Advisor · 5 fields · component `StarsPage`.

Note: Advisor: the guests this year and the next four bring.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Year guest: the years it visits - derived.date - no axis | derived | Advisor |   |   |
| Year guest: name and Chinese name - code.stars.STARS - STAR × 19 | text.vocab | Advisor |   |   |
| Year guest: reading - tpl_stars · STAR · arriving - STAR × 19 (18 to write) | text.reading | Advisor |   |   |
| Next card: headline of Your energy blueprint - code.chartDepth.STRUCTURE_NAME - STRUCTURE × 11 | text.vocab | Advisor |   |   |
| Next card: headline of Your energy blueprint - code.depthResolve.blueprint_title - TEMPLATED × 1 | text.template | Advisor |   | the frame of the title: the article and the dot before the Chinese name |

Fixed, the same for every reader: 8 interface labels, 3 icons, 2 pictures, 0 marks.

## Codex · 2 pages, 8 fields

<a id="codex-entry"></a>

### `codex.entry` · The Codex: an entry, opened

Reading page · Free, Seeker, Advisor · 4 fields · component `CodexScreen`.

Note: Every string of the Codex is code text in CodexScreen.jsx, with no station file (ruling 12, NOT_IN_STATION). The entries do not vary with the chart. Only the line "In your chart" does. Its Back returns to the screen that opened it, and to the reading that opened it (Life Chapters, Stars, the Blueprint). A Codex opened by its address goes back to Guidance (App.jsx codexBack).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Entry title and sign - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free | SPECIAL_FAMILY, all shown |   |
| Entry definition - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free | SPECIAL_FAMILY |   |
| Entry explanation - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free, locked for Free | SPECIAL_FAMILY |   |
| In your chart line - code.CodexScreen.ref - CODEX_ENTRY × 8 (7 to write) | text.template | Free | SPECIAL_FAMILY, singleton |   |
| In your chart line - derived.birth_chart - no axis | derived | Free | singleton | the pillars, the Day Master, the count of each element |
| In your chart line - GOD.persona_name - GOD × 10 | text.vocab | Free | singleton | The Council: the personas on the three stems |
| In your chart line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free | singleton | the element names |
| In your chart line - derived.age - no axis | derived | Free | singleton | Life Chapters: the ages of the current decade |

Free and locked for Free, the field "Entry explanation": e.body: two paragraphs (CodexScreen.jsx:206 to 231). For the five Seeker entries Free sees them blurred, with the button "Unlock with Seeker". The three basic entries are open to Free. from and locked_for both hold free on purpose: three of the eight entries are Free's and five are Seeker's (CodexScreen.jsx:31 to 116), so Free reads some and meets a lock on the others (ruling 54).

Fixed, the same for every reader: 6 interface labels, 3 icons, 2 pictures, 0 marks.

<a id="codex-hub"></a>

### `codex.hub` · The Codex: the list of entries

Catalogue page · Free, Seeker, Advisor · 4 fields · component `CodexScreen`.

Note: Every string of the Codex is code text in CodexScreen.jsx, with no station file (ruling 12, NOT_IN_STATION). The entries do not vary with the chart. Only the line "In your chart" does. Its Back returns to the screen that opened it, and to the reading that opened it (Life Chapters, Stars, the Blueprint). A Codex opened by its address goes back to Guidance (App.jsx codexBack).

**Singletons: the reader's own persistent data (1 field, 5 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| In your chart line - code.CodexScreen.ref - CODEX_ENTRY × 8 (7 to write) | text.template | Free | SPECIAL_FAMILY |   |
| In your chart line - derived.birth_chart - no axis | derived | Free |   | the pillars, the Day Master, the count of each element |
| In your chart line - GOD.persona_name - GOD × 10 | text.vocab | Free |   | The Council: the personas on the three stems |
| In your chart line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element names |
| In your chart line - derived.age - no axis | derived | Free |   | Life Chapters: the ages of the current decade |

**Every other field (3 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Entry title and sign - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free | SPECIAL_FAMILY, all shown |
| Entry definition - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free | SPECIAL_FAMILY |
| Entry explanation - code.CodexScreen.ENTRIES - CODEX_ENTRY × 8 | text.reading | Free, locked for Free | SPECIAL_FAMILY |

Free and locked for Free, the field "Entry explanation": e.body: two paragraphs (CodexScreen.jsx:206 to 231). For the five Seeker entries Free sees them blurred, with the button "Unlock with Seeker". The three basic entries are open to Free. from and locked_for both hold free on purpose: three of the eight entries are Free's and five are Seeker's (CodexScreen.jsx:31 to 116), so Free reads some and meets a lock on the others (ruling 54).

Fixed, the same for every reader: 5 interface labels, 2 icons, 2 pictures, 0 marks.

## Almanac · 37 pages, 278 fields

<a id="almanac-day"></a>

### `almanac.day` · The Almanac, day: the two tiles

Catalogue page · Free, Seeker, Advisor · 11 fields · component `AlmanacDayB1`.

Note: The day's header and two tiles. A tap on a day of the week or on a day to plan around opens this page for that date, with one more button "Back to today". No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Header: element ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Header: element ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Header: grow or release arrow on the dot - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Header: grow or release arrow on the dot - metric.role.pole - ELEMENT × 5 | metric | Free |   | which arrow: the role of that element in the reader's chart |
| Header: eyebrow (the date and the element of the day) - derived.date - no axis | derived | Free |   |   |
| Header: eyebrow (the date and the element of the day) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the day's stem |
| Header: headline - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.teaser | Free | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Header: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Free | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Header: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slot {el}: the element of the period |
| Header: three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait name of the god of the period stem and of the main hidden stem of its branch (bars[].label of the ten trait measures) |
| Header: three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the last word: the function the period stem belongs to |
| Header: three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the two or three words |
| Tile "How it sits with you": the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| Tile "How it sits with you": bead on the weighs to lifts thread - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 | text.teaser | Free | SPECIAL_FAMILY | a landing leads the period |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land.void - TEMPLATED × 1 | text.reading | Free |   | a Void day |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land.quiet - TEMPLATED × 1 | text.reading | Free |   | nothing leads the period |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · mark - MARK × 5 (4 to write) | text.reading | Free | SPECIAL_FAMILY | a calendar mark leads: a new month, a new year, the birthday, a new gate |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · pillar - PILLAR_ECHO × 2 | text.reading | Free | SPECIAL_FAMILY | the reader's own day returns or turns over |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · STAR · day - STAR_DAY × 8 (5 to write) | text.reading | Free | SPECIAL_FAMILY | a star day leads |
| Tile "Your condition": headline - code.AlmanacDayB1.condition_head - TEMPLATED × 1 | text.template | Free |   |   |
| Tile "Your condition": headline - code.dayMetrics.labels - DAY_MEASURE × 5 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | slots: the measure that runs highest and the one that runs lowest |
| Tile "Your condition": level stroke of each measure - metric.day_measure.level - DAY_MEASURE × 5 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Tile "Your condition": bead on the Instinct to Intellect thread - metric.day_measure.level - DAY_MEASURE × 5 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 15 interface labels, 7 icons, 1 picture, 2 marks.

<a id="almanac-day-cond-behind"></a>

### `almanac.day.cond.behind` · The Almanac, day, your condition today: behind

Reading page · Free, Seeker, Advisor · 1 field · component `AlmanacDayB1`.

Note: The closing section of the condition reading at every tier: the Advisor door "How each measure was read from your chart" (a lock for Free and Seeker) and the Codex door, whose topic is fixed here (The ten gods). Nothing on it changes with the chart. At Seeker and Advisor it shares the last page of the measures.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |

Fixed, the same for every reader: 12 interface labels, 4 icons, 1 picture, 0 marks.

<a id="almanac-day-cond-measures"></a>

### `almanac.day.cond.measures` · The Almanac, day, your condition today: measures

Reading page · Free, Seeker, Advisor · 8 fields · component `AlmanacDayB1`.

Note: One section a measure, laid one to three to a page. Free reads "A line for this measure, with Seeker" under a measure that has a borrowed line.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Measure: name - code.dayMetrics.labels - DAY_MEASURE × 5 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: icon - icon.dm-measure - DAY_MEASURE × 5 | icon | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: where it stands, in words - code.MetricBars.stand_words - LEVEL × 5 | text.template | Free | SPECIAL_FAMILY |   |
| Measure: where it stands, in words - code.dayMetrics.labels - DAY_MEASURE × 5 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | slot: the end the thread leans to |
| Measure: level stroke - metric.day_measure.level - DAY_MEASURE × 5 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: bead on the Instinct to Intellect thread - metric.day_measure.level - DAY_MEASURE × 5 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: its line (Drive) - tpl_almanac · ENERGY · day - FAMILY·ENERGY_STATE × 17 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | today: the day's energy line past its first sentence (pastFirst, AlmanacDayB1.jsx:194) |
| Measure: its line (Drive) - MEASURES.day_line - DAY_MEASURE·BAND × 15 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | planned (CBR-1 A): a line of its own for each band of each measure. Not written |
| Measure: its line (Stamina, Intimacy, Instinct vs Intellect) - tpl_almanac · GOD · favours - GOD·DOMAIN·PERIOD_SIDE × 60 | text.reading | Seeker, locked for Free | NEW_AXIS, SPECIAL_FAMILY | today: the pair of the part of life the measure borrows (Health, Love, Mind) when the day's energy marks that part |
| Measure: its line (Stamina, Intimacy, Instinct vs Intellect) - tpl_almanac · TEMPLATED · favours_land - EVENT_KIND·GATE × 24 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY | today: the same, when a landing turned that part of life |
| Measure: its line (Stamina, Intimacy, Instinct vs Intellect) - MEASURES.day_line - DAY_MEASURE·BAND × 15 | text.reading | Seeker, locked for Free | NEW_AXIS, SPECIAL_FAMILY | planned (CBR-1 A): a line of its own for each band of each measure. Not written |

Fixed, the same for every reader: 6 interface labels, 3 icons, 1 picture, 2 marks.

<a id="almanac-day-cond-open"></a>

### `almanac.day.cond.open` · The Almanac, day, your condition today: open

Reading page · Free, Seeker, Advisor · 5 fields · component `AlmanacDayB1`.

Note: The opening of the condition reading: the five marks together.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the day - derived.date - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the day's stem |
| Headline of the condition - code.AlmanacDayB1.condition_head - TEMPLATED × 1 | text.template | Free |   |   |
| Headline of the condition - code.dayMetrics.labels - DAY_MEASURE × 5 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | slots: the measure that runs highest and the one that runs lowest |
| Panel: level stroke of each measure - metric.day_measure.level - DAY_MEASURE × 5 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Panel: bead on the Instinct to Intellect thread - metric.day_measure.level - DAY_MEASURE × 5 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 11 interface labels, 7 icons, 1 picture, 2 marks.

<a id="almanac-day-cond-why-1"></a>

### `almanac.day.cond.why.1` · The Almanac, day, what each measure was read from (a page the door adds): page 1

Reading page · Advisor · 3 fields · component `AlmanacDayB1`.

Note: The page the Advisor door adds: for each of the five measures, its name and the facts it was read from. The measure names and icons are drawn in a fixed order, so they are labels here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Eyebrow: the sign of the day - derived.pillar_sign - JIAZI × 60 | derived | Advisor | NEW_AXIS, SPECIAL_FAMILY |   |
| Facts each measure was read from - code.dayMetrics.facts - DAY_MEASURE × 5 | text.template | Advisor | NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN |   |
| Facts each measure was read from - code.dayMetrics.STAGE_EN - LIFE_STAGE × 12 | text.vocab | Advisor |   | slot: the stage of the Day Master on the day's branch |
| Facts each measure was read from - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Advisor |   | slot: the persona of the day's god (bars[].persona, through GOD_EN) |
| Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 | text.vocab | Advisor | SPECIAL_FAMILY | slot: the tie between the day's branch and a branch of the chart (dayMetrics.js reads the same seven words from code.compatMetrics.TIE_WORD since B26 G4, line 65) |
| Facts each measure was read from - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slot: the Day Master's element |

Fixed, the same for every reader: 8 interface labels, 7 icons, 1 picture, 0 marks.

<a id="almanac-day-cond-why-2"></a>

### `almanac.day.cond.why.2` · The Almanac, day, what each measure was read from (a page the door adds): page 2

Reading page · Advisor · 2 fields · component `AlmanacDayB1`.

Note: The second page of the same list, drawn when five measures do not fit one page.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Facts each measure was read from - code.dayMetrics.facts - DAY_MEASURE × 5 | text.template | Advisor | NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN |   |
| Facts each measure was read from - code.dayMetrics.STAGE_EN - LIFE_STAGE × 12 | text.vocab | Advisor |   | slot: the stage of the Day Master on the day's branch |
| Facts each measure was read from - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Advisor |   | slot: the persona of the day's god (bars[].persona, through GOD_EN) |
| Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 | text.vocab | Advisor | SPECIAL_FAMILY | slot: the tie between the day's branch and a branch of the chart (dayMetrics.js reads the same seven words from code.compatMetrics.TIE_WORD since B26 G4, line 65) |
| Facts each measure was read from - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slot: the Day Master's element |

Fixed, the same for every reader: 3 interface labels, 3 icons, 1 picture, 0 marks.

<a id="almanac-day-sits-behind"></a>

### `almanac.day.sits.behind` · The Almanac, day, how today sits with you: behind

Reading page · Free, Seeker, Advisor · 2 fields · component `AlmanacDayB1`.

Note: The closing section of the Day reading at every tier: the Advisor door "How today was read from your chart" (a lock for Free and Seeker) and the Codex door. It shares a page with the section before it when both fit, so the census saw it as a page of its own at Free and Advisor only.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |
| Codex door: the topic it names - code.AlmanacViews.CODEX_NOTE - CODEX_ENTRY × 8 (3 to write) | text.vocab | Free | SPECIAL_FAMILY |

Fixed, the same for every reader: 12 interface labels, 4 icons, 1 picture, 0 marks.

<a id="almanac-day-sits-lands"></a>

### `almanac.day.sits.lands` · The Almanac, day, how today sits with you: lands

Reading page · Seeker, Advisor · 8 fields · component `AlmanacDayB1`.

Note: Free reads a lock line in its place: "The two parts of your life today touches most, and your week, open with Seeker."

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Seeker |   |   |
| Eyebrow: the date and the element of the day - derived.date - no axis | derived | Seeker |   |   |
| Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | the element of the day's stem |
| Top two parts of life: name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   |   |
| Top two parts of life: icon - icon.dom - DOMAIN × 8 | icon | Seeker |   |   |
| Top two parts of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Seeker | SPECIAL_FAMILY |   |
| Top two parts of life: weight stroke - metric.parts_of_life.level - DOMAIN × 8 | metric | Seeker |   |   |
| Top two parts of life: what the day favours - tpl_almanac · GOD · favours - GOD·DOMAIN·PERIOD_SIDE × 60 | text.reading | Seeker | NEW_AXIS, SPECIAL_FAMILY | the part reads as the day's energy alone marks it (favours.day.{part}.{helping or heavy} of the day's god) |
| Top two parts of life: what the day favours - tpl_almanac · TEMPLATED · favours_land - EVENT_KIND·GATE × 24 | text.reading | Seeker | SPECIAL_FAMILY | a landing turned the part (favours_land.{kind}.{gate}) |
| The other parts of life, named in a line - code.AlmanacViews.also_touched - TEMPLATED × 1 | text.template | Seeker |   |   |
| The other parts of life, named in a line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   | slots: the names of the parts of life |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 1 mark.

<a id="almanac-day-sits-open"></a>

### `almanac.day.sits.open` · The Almanac, day, how today sits with you: open

Reading page · Free, Seeker, Advisor · 9 fields · component `AlmanacDayB1`.

Note: The first section of the Day reading. At Free a lock line for the next two sections closes the page.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the day - derived.date - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the day's stem |
| Weighs to lifts thread: where the bead sits - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Weighs to lifts thread: the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| Painting strip: the Day Master meets the day's energy - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Echo line (the month presses the same gate) - tpl_almanac · TEMPLATED · echo - GATE × 4 | text.reading | Free |   |   |
| Day reading: what leads the day - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 | text.reading | Free | SPECIAL_FAMILY | a landing leads the period |
| Day reading: what leads the day - tpl_almanac · TEMPLATED · land.void - TEMPLATED × 1 | text.reading | Free |   | a Void day |
| Day reading: what leads the day - tpl_almanac · TEMPLATED · land.quiet - TEMPLATED × 1 | text.reading | Free |   | nothing leads the period |
| Day reading: what leads the day - tpl_almanac · TEMPLATED · mark - MARK × 5 (4 to write) | text.reading | Free | SPECIAL_FAMILY | a calendar mark leads: a new month, a new year, the birthday, a new gate |
| Day reading: what leads the day - tpl_almanac · TEMPLATED · pillar - PILLAR_ECHO × 2 | text.reading | Free | SPECIAL_FAMILY | the reader's own day returns or turns over |
| Day reading: what leads the day - tpl_almanac · STAR · day - STAR_DAY × 8 (5 to write) | text.reading | Free | SPECIAL_FAMILY | a star day leads |
| Day reading: what leads the day - tpl_almanac · ENERGY · day_portrait - FAMILY·ENERGY_STATE × 17 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | planned (UX7 A): the two personal paragraphs Free is to read here. Not written |
| Void day line - code.AlmanacDayB1.void_line - TEMPLATED × 1 | text.reading | Free |   |   |
| Advice line - tpl_almanac · TEMPLATED · rule - FAMILY·DIRECTION × 10 | text.reading | Free |   | the period's energy is one to grow or to release |
| Advice line - tpl_almanac · TEMPLATED · rule.even - TEMPLATED × 1 | text.reading | Free |   | the period's energy is held even |
| Advice line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | slot {fn}: the function of the period's energy |

Fixed, the same for every reader: 7 interface labels, 4 icons, 1 picture, 1 mark.

<a id="almanac-day-sits-week"></a>

### `almanac.day.sits.week` · The Almanac, day, how today sits with you: week

Reading page · Seeker, Advisor · 7 fields · component `AlmanacDayB1`.

Note: Two sections: "Your week" (Seeker and Advisor) and "Days to plan around · the next five weeks" (Advisor). The second sits under the first or takes the next page (the census id almanac.day.sits.days, folded here). Seeker reads a lock line in its place.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Seeker |   |   |
| Eyebrow: the date and the element of the day - derived.date - no axis | derived | Seeker |   |   |
| Eyebrow: the date and the element of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | the element of the day's stem |
| Week: element ink dot of each day - image.dot_sign - ELEMENT × 5 | image | Seeker |   |   |
| Week: element ink dot of each day - icon.el - ELEMENT × 5 | icon | Seeker |   |   |
| Week: sign of each day's lead - icon.sign - DAY_SIGN × 8 | icon | Seeker | SPECIAL_FAMILY |   |
| Days to plan around: date - derived.date - no axis | derived | Advisor, locked for Seeker |   |   |
| Days to plan around: element ink dot - image.dot_sign - ELEMENT × 5 | image | Advisor, locked for Seeker |   |   |
| Days to plan around: element ink dot - icon.el - ELEMENT × 5 | icon | Advisor, locked for Seeker |   |   |
| Days to plan around: headline of the day - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.reading | Advisor, locked for Seeker | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Days to plan around: headline of the day - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Advisor, locked for Seeker | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Days to plan around: headline of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor, locked for Seeker |   | slot {el}: the element of the period |

Fixed, the same for every reader: 15 interface labels, 2 icons, 1 picture, 0 marks.

<a id="almanac-day-sits-work-energy"></a>

### `almanac.day.sits.work.energy` · The Almanac, day, the Advisor's workings (a page the door adds): energy

Reading page · Advisor · 9 fields · component `AlmanacDayB1`.

Note: The first of three pages the Advisor door adds: the first box of Workings (AlmanacViews.jsx:379). One box a page (almanacDayB1.css:153).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Loudness ripples - metric.loudness.level - PERIOD × 3 | metric | Advisor | SPECIAL_FAMILY |   |
| Energy rows: element ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Energy rows: element ink dots - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Energy rows: grow or release arrow on each dot - icon.ar - DIRECTION × 2 | icon | Advisor |   |   |
| Energy rows: grow or release arrow on each dot - metric.role.pole - ELEMENT × 5 | metric | Advisor |   | which arrow: the role of that element in the reader's chart |
| Energy rows: element names - code.AlmanacViews.energy_row - POLE × 3 | text.template | Advisor |   |   |
| Energy rows: element names - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots: the element of the stem and of the branch |
| Energy rows: function and what the reader does with it - code.AlmanacViews.energy_row - POLE × 3 | text.template | Advisor |   |   |
| Energy rows: function and what the reader does with it - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Advisor |   | slot: the function the element is to the Day Master |
| Energy rows: function icon - icon.fn - FAMILY × 5 | icon | Advisor |   |   |
| Energy line of the day - tpl_almanac · ENERGY · day - FAMILY·ENERGY_STATE × 17 | text.reading | Advisor | NEW_AXIS, SPECIAL_FAMILY |   |
| Energy line of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slot {el} |
| Ground line (the energy under it) - tpl_almanac · TEMPLATED · ground - GROUND × 5 | text.reading | Advisor | SPECIAL_FAMILY |   |
| Ground line (the energy under it) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots {g} and {e} |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 0 marks.

<a id="almanac-day-sits-work-five"></a>

### `almanac.day.sits.work.five` · The Almanac, day, the Advisor's workings (a page the door adds): five

Reading page · Advisor · 4 fields · component `AlmanacDayB1`.

Note: The third page the Advisor door adds: the reader's five energies with what the day adds.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Five energies: share of each element (dot size and percent) - metric.element_share.percent - ELEMENT × 5 | metric | Advisor | singleton |   |
| Five energies: share of each element (dot size and percent) - derived.percent_of_chart - no axis | derived | Advisor | singleton | the percent under each dot |
| Five energies: grow or release arrow - icon.ar - DIRECTION × 2 | icon | Advisor | singleton |   |
| Five energies: grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Advisor | singleton | which arrow |
| Five energies: plus on what the day adds - metric.period_mix.adds - ELEMENT × 5 | metric | Advisor |   |   |

Fixed, the same for every reader: 5 interface labels, 7 icons, 6 pictures, 0 marks.

<a id="almanac-day-sits-work-land"></a>

### `almanac.day.sits.work.land` · The Almanac, day, the Advisor's workings (a page the door adds): land

Reading page · Advisor · 8 fields · component `AlmanacDayB1`.

Note: The second page the Advisor door adds: where the day lands on the four gates. The four gate names are always drawn in the same order, so they are labels here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| How often this lead comes round - code.almanac.RARITY - LEAD_KIND × 12 (11 to write) | text.vocab | Advisor | SPECIAL_FAMILY |   |
| Landing map: the lines to the gates the day touches - metric.period_landing.gates - GATE × 4 | metric | Advisor |   |   |
| Landing map: sign on each line - icon.sign - DAY_SIGN × 8 | icon | Advisor | SPECIAL_FAMILY |   |
| Landing map: ink dot of the day's branch element - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Landing map: ink dot of the day's branch element - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Landing map: ink dot of each gate - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Landing map: ink dot of each gate - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Landing map: ink dot of each gate - derived.birth_chart - no axis | derived | Advisor | singleton | the branch of each gate |
| Landing map: the reader's age on the gate they live in - derived.age - no axis | derived | Advisor |   |   |
| Landing clause - code.almanacResolve.landing_clause - TEMPLATED × 1 | text.template | Advisor |   |   |
| Landing clause - code.almanacResolve.who - TEMPLATED × 1 | text.template | Advisor |   | slot: whose energy lands, by the period of the page |
| Landing clause - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 | text.vocab | Advisor | SPECIAL_FAMILY | the verb of the landing kind |
| Landing clause - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots: the two elements |
| Landing clause - code.positions.GATES - GATE × 4 | text.vocab | Advisor |   | slots: the gate name and what the gate stands for |

Fixed, the same for every reader: 10 interface labels, 2 icons, 1 picture, 0 marks.

<a id="almanac-hub"></a>

### `almanac.hub` · The Almanac: the hub

Catalogue page · Free, Seeker, Advisor · 18 fields · component `AlmanacHubB1`.

Note: Four tiles: the day, the month, the year and the decade. Under them the hub draws one more row when a reading is in progress (ContinueCard, V5Reader.jsx:172): "Continue reading", the title of that section, "Card k of n · d of t sections read" and a progress line. The census did not meet it, so it has no raw row. It is reading progress, not chart content. No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Day tile: painting - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |   |
| Day tile: element ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Day tile: element ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Day tile: eyebrow (the date and the element of the day) - derived.date - no axis | derived | Free |   |   |
| Day tile: eyebrow (the date and the element of the day) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the day's stem |
| Day tile: headline - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.teaser | Free | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Day tile: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Free | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Day tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slot {el}: the element of the period |
| Day tile: three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait name of the god of the period stem and of the main hidden stem of its branch (bars[].label of the ten trait measures) |
| Day tile: three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the last word: the function the period stem belongs to |
| Day tile: three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the two or three words |
| Month tile: element ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Month tile: element ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Month tile: painting - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |   |
| Month tile: eyebrow (the dates of the month) - derived.date - no axis | derived | Free |   |   |
| Month tile: headline - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.teaser | Free | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Month tile: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Free | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Month tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slot {el}: the element of the period |
| Month tile: three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait name of the god of the period stem and of the main hidden stem of its branch (bars[].label of the ten trait measures) |
| Month tile: three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the last word: the function the period stem belongs to |
| Month tile: three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the two or three words |
| Year tile: element ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Year tile: element ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Year tile: painting - image.year_sign - JIAZI × 60 | image | Free | NEW_AXIS, SPECIAL_FAMILY | the year's animal is painted (yearsign_{element}_{animal}) |
| Year tile: painting - image.year_element - ELEMENT × 5 | image | Free |   | it is not painted yet: the element's season |
| Year tile: eyebrow (the element of the year) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the year's stem |
| Year tile: headline - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.teaser | Free | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Year tile: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Free | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Year tile: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slot {el}: the element of the period |
| Year tile: three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait name of the god of the period stem and of the main hidden stem of its branch (bars[].label of the ten trait measures) |
| Year tile: three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the last word: the function the period stem belongs to |
| Year tile: three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the two or three words |
| Decade tile: element ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Decade tile: element ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Decade tile: the years of the decade - derived.date - no axis | derived | Free |   |   |
| Decade tile: year of the decade, in words and as beads - metric.decade_strip.position - CHART × 1 | metric | Free |   |   |

Fixed, the same for every reader: 3 interface labels, 1 icon, 1 picture, 0 marks.

<a id="almanac-month"></a>

### `almanac.month` · The Almanac, month: the two tiles

Catalogue page · Free, Seeker, Advisor · 13 fields · component `AlmanacMonthB1`.

Note: The month's header and two tiles. No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Header: element ink dot - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Header: element ink dot - icon.el - ELEMENT × 5 | icon | Free |   |   |
| Header: grow or release arrow on the dot - icon.ar - DIRECTION × 2 | icon | Free |   |   |
| Header: grow or release arrow on the dot - metric.role.pole - ELEMENT × 5 | metric | Free |   | which arrow: the role of that element in the reader's chart |
| Header: eyebrow (the date and the element of the month) - derived.date - no axis | derived | Free |   |   |
| Header: eyebrow (the date and the element of the month) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the month's stem |
| Header: headline - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.teaser | Free | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Header: headline - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Free | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Header: headline - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slot {el}: the element of the period |
| Header: three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait name of the god of the period stem and of the main hidden stem of its branch (bars[].label of the ten trait measures) |
| Header: three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the last word: the function the period stem belongs to |
| Header: three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the two or three words |
| Tile "How it sits with you": the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| Tile "How it sits with you": bead on the weighs to lifts thread - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 | text.teaser | Seeker | SPECIAL_FAMILY | a landing leads the period |
| Tile "How it sits with you": first sentence of the reading - tpl_almanac · TEMPLATED · land.quiet - TEMPLATED × 1 | text.reading | Seeker |   | nothing leads the period |
| Tile "Where it lands": headline - code.AlmanacMonthB1.landHead - TEMPLATED × 1 | text.template | Free |   |   |
| Tile "Where it lands": headline - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | slots: the one or two parts of life that carry the most weight |
| Tile "Where it lands": name of each part of life - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   |   |
| Tile "Where it lands": icon of each part of life - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Tile "Where it lands": cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Free | SPECIAL_FAMILY |   |
| Tile "Where it lands": weight stroke - metric.parts_of_life.level - DOMAIN × 8 | metric | Free |   |   |

Fixed, the same for every reader: 6 interface labels, 2 icons, 1 picture, 2 marks.

<a id="almanac-month-lands-domains"></a>

### `almanac.month.lands.domains` · The Almanac, month, where it lands in your life: domains

Reading page · Seeker, Advisor · 7 fields · component `AlmanacMonthB1`.

Note: One section a part of life, laid on pages as they fit. Free reads a lock line in their place: "What the month asks of each part it touches opens with Seeker."

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Seeker |   |   |
| Part of life: name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   |   |
| Part of life: icon - icon.dom - DOMAIN × 8 | icon | Seeker |   |   |
| Part of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Seeker | SPECIAL_FAMILY |   |
| Part of life: weight stroke - metric.parts_of_life.level - DOMAIN × 8 | metric | Seeker |   |   |
| Part of life: what the month favours - tpl_almanac · GOD · favours - GOD·DOMAIN·PERIOD_SIDE × 60 | text.reading | Seeker | NEW_AXIS, SPECIAL_FAMILY | the part reads as the month's energy alone marks it (favours.month.{part}.{helping or heavy} of the month's god) |
| Part of life: what the month favours - tpl_almanac · TEMPLATED · favours_land - EVENT_KIND·GATE × 24 | text.reading | Seeker | SPECIAL_FAMILY | a landing turned the part (favours_land.{kind}.{gate}) |
| Part of life: what the month favours - tpl_almanac · GOD · month_line - GOD·DOMAIN·PERIOD_SIDE × 60 | text.reading | Seeker | NEW_AXIS, SPECIAL_FAMILY | planned (CBR-2 A): the fuller line for a part of life in a month, 60 units. Not written. The slot r.line is built (AlmanacMonthB1.jsx:138) and shows the short pair until then |
| The other parts of life, named in a line - code.AlmanacViews.also_touched - TEMPLATED × 1 | text.template | Seeker |   |   |
| The other parts of life, named in a line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   | slots: the names of the parts of life |

Fixed, the same for every reader: 2 interface labels, 2 icons, 1 picture, 1 mark.

<a id="almanac-month-lands-open"></a>

### `almanac.month.lands.open` · The Almanac, month, where it lands in your life: open

Reading page · Free, Seeker, Advisor · 7 fields · component `AlmanacMonthB1`.

Note: The opening of "Where this month lands": the six strokes together.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the month - derived.date - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the month's stem |
| Headline of where the month lands - code.AlmanacMonthB1.landHead - TEMPLATED × 1 | text.template | Free |   |   |
| Headline of where the month lands - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   | slots: the one or two parts of life that carry the most weight |
| Six parts of life: name of each part of life - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   |   |
| Six parts of life: icon of each part of life - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Six parts of life: cue word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Free | SPECIAL_FAMILY |   |
| Six parts of life: weight stroke - metric.parts_of_life.level - DOMAIN × 8 | metric | Free |   |   |

Fixed, the same for every reader: 6 interface labels, 2 icons, 1 picture, 1 mark.

<a id="almanac-month-sits-behind"></a>

### `almanac.month.sits.behind` · The Almanac, month, how this month sits with you: behind

Reading page · Free, Seeker, Advisor · 6 fields · component `AlmanacMonthB1`.

Note: Two sections on one page: "Days to plan around this month" (Seeker and Advisor, when a loud day is still ahead) and the closing "Behind this reading" with its two doors (every tier). At Free a lock line for Seeker stands above the doors.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the month - derived.date - no axis | derived | Seeker |   |   |
| Eyebrow: the date and the element of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | the element of the month's stem |
| Days to plan around this month: date - derived.date - no axis | derived | Seeker |   |   |
| Days to plan around this month: element ink dot - image.dot_sign - ELEMENT × 5 | image | Seeker |   |   |
| Days to plan around this month: element ink dot - icon.el - ELEMENT × 5 | icon | Seeker |   |   |
| Days to plan around this month: headline of the day - tpl_almanac · TEMPLATED · head.energy - FAMILY·PERIOD·POLE × 13 | text.reading | Seeker | SPECIAL_FAMILY | first half: head.energy.{function}.{grow, release or even}, with the element name set in |
| Days to plan around this month: headline of the day - tpl_almanac · TEMPLATED · head.lead - PERIOD_LEAD × 37 (36 to write) | text.reading | Seeker | SPECIAL_FAMILY | second half, after ", and": head.land.{kind}.{gate}, head.mark.{mark}, head.star.{star}, head.return, head.turned or head.void. A quiet period has none |
| Days to plan around this month: headline of the day - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Seeker |   | slot {el}: the element of the period |
| Codex door: the topic it names - code.AlmanacViews.CODEX_NOTE - CODEX_ENTRY × 8 (3 to write) | text.vocab | Free | SPECIAL_FAMILY |   |

Fixed, the same for every reader: 13 interface labels, 4 icons, 1 picture, 0 marks.

<a id="almanac-month-sits-open"></a>

### `almanac.month.sits.open` · The Almanac, month, how this month sits with you: open

Reading page · Free, Seeker, Advisor · 7 fields · component `AlmanacMonthB1`.

Note: The first section of the Month reading.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Painting of the month - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |   |
| Eyebrow: the date and the element of the month - derived.date - no axis | derived | Free |   |   |
| Eyebrow: the date and the element of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the element of the month's stem |
| Weighs to lifts thread: where the bead sits - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Weighs to lifts thread: the lift in words - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| Month reading: what leads the month - tpl_almanac · TEMPLATED · land - EVENT_KIND·GATE × 24 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY | a landing leads the period |
| Month reading: what leads the month - tpl_almanac · TEMPLATED · land.quiet - TEMPLATED × 1 | text.reading | Seeker, locked for Free |   | nothing leads the period |
| Month reading: what leads the month - tpl_almanac · ENERGY · month_portrait - FAMILY·ENERGY_STATE × 17 | text.reading | Seeker, locked for Free | NEW_AXIS, SPECIAL_FAMILY | planned (UX7 A): the two personal paragraphs Free is to read here. Not written |
| Advice line - tpl_almanac · TEMPLATED · rule - FAMILY·DIRECTION × 10 | text.reading | Free |   | the period's energy is one to grow or to release |
| Advice line - tpl_almanac · TEMPLATED · rule.even - TEMPLATED × 1 | text.reading | Free |   | the period's energy is held even |
| Advice line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | slot {fn}: the function of the period's energy |

Fixed, the same for every reader: 6 interface labels, 3 icons, 1 picture, 1 mark.

<a id="almanac-month-sits-work-energy"></a>

### `almanac.month.sits.work.energy` · The Almanac, month, the Advisor's workings (a page the door adds): energy

Reading page · Advisor · 9 fields · component `AlmanacMonthB1`.

Note: The first of three pages the Advisor door adds: the first box of Workings (AlmanacViews.jsx:379). One box a page (almanacDayB1.css:153).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Loudness ripples - metric.loudness.level - PERIOD × 3 | metric | Advisor | SPECIAL_FAMILY |   |
| Energy rows: element ink dots - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Energy rows: element ink dots - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Energy rows: grow or release arrow on each dot - icon.ar - DIRECTION × 2 | icon | Advisor |   |   |
| Energy rows: grow or release arrow on each dot - metric.role.pole - ELEMENT × 5 | metric | Advisor |   | which arrow: the role of that element in the reader's chart |
| Energy rows: element names - code.AlmanacViews.energy_row - POLE × 3 | text.template | Advisor |   |   |
| Energy rows: element names - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots: the element of the stem and of the branch |
| Energy rows: function and what the reader does with it - code.AlmanacViews.energy_row - POLE × 3 | text.template | Advisor |   |   |
| Energy rows: function and what the reader does with it - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Advisor |   | slot: the function the element is to the Day Master |
| Energy rows: function icon - icon.fn - FAMILY × 5 | icon | Advisor |   |   |
| Energy line of the month - tpl_almanac · ENERGY · month - FAMILY·ENERGY_STATE × 17 | text.reading | Advisor | NEW_AXIS, SPECIAL_FAMILY |   |
| Energy line of the month - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slot {el} |
| Ground line (the energy under it) - tpl_almanac · TEMPLATED · ground - GROUND × 5 | text.reading | Advisor | SPECIAL_FAMILY |   |
| Ground line (the energy under it) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots {g} and {e} |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 0 marks.

<a id="almanac-month-sits-work-five"></a>

### `almanac.month.sits.work.five` · The Almanac, month, the Advisor's workings (a page the door adds): five

Reading page · Advisor · 6 fields · component `AlmanacMonthB1`.

Note: The third page the Advisor door adds: the reader's five energies with what the month adds. On the month it also holds the box "What your birth season asks for".

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| Five energies: share of each element (dot size and percent) - metric.element_share.percent - ELEMENT × 5 | metric | Advisor | singleton |   |
| Five energies: share of each element (dot size and percent) - derived.percent_of_chart - no axis | derived | Advisor | singleton | the percent under each dot |
| Five energies: grow or release arrow - icon.ar - DIRECTION × 2 | icon | Advisor | singleton |   |
| Five energies: grow or release arrow - metric.role.pole - ELEMENT × 5 | metric | Advisor | singleton | which arrow |
| Five energies: plus on what the month adds - metric.period_mix.adds - ELEMENT × 5 | metric | Advisor |   |   |
| Birth season slots: the elements the season asks for - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Birth season slots: the elements the season asks for - metric.season_month.state - CHART × 1 | metric | Advisor |   | the wash of each slot: full when the month brings it, a quarter for a trace, empty for none |
| Birth season line - code.AlmanacViews.season_month_line - TEMPLATED × 1 | text.template | Advisor |   |   |
| Birth season line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots: the elements asked for |

Fixed, the same for every reader: 6 interface labels, 7 icons, 6 pictures, 0 marks.

<a id="almanac-month-sits-work-land"></a>

### `almanac.month.sits.work.land` · The Almanac, month, the Advisor's workings (a page the door adds): land

Reading page · Advisor · 8 fields · component `AlmanacMonthB1`.

Note: The second page the Advisor door adds: where the month lands on the four gates. The four gate names are always drawn in the same order, so they are labels here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Advisor |   |   |
| How often this lead comes round - code.almanac.RARITY - LEAD_KIND × 12 (11 to write) | text.vocab | Advisor | SPECIAL_FAMILY |   |
| Landing map: the lines to the gates the month touches - metric.period_landing.gates - GATE × 4 | metric | Advisor |   |   |
| Landing map: sign on each line - icon.sign - DAY_SIGN × 8 | icon | Advisor | SPECIAL_FAMILY |   |
| Landing map: ink dot of the month's branch element - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Landing map: ink dot of the month's branch element - icon.el - ELEMENT × 5 | icon | Advisor |   |   |
| Landing map: ink dot of each gate - image.dot_sign - ELEMENT × 5 | image | Advisor | singleton |   |
| Landing map: ink dot of each gate - icon.el - ELEMENT × 5 | icon | Advisor | singleton |   |
| Landing map: ink dot of each gate - derived.birth_chart - no axis | derived | Advisor | singleton | the branch of each gate |
| Landing map: the reader's age on the gate they live in - derived.age - no axis | derived | Advisor |   |   |
| Landing clause - code.almanacResolve.landing_clause - TEMPLATED × 1 | text.template | Advisor |   |   |
| Landing clause - code.almanacResolve.who - TEMPLATED × 1 | text.template | Advisor |   | slot: whose energy lands, by the period of the page |
| Landing clause - code.chaptersResolve.LAND_VERB - EVENT_KIND × 6 | text.vocab | Advisor | SPECIAL_FAMILY | the verb of the landing kind |
| Landing clause - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   | slots: the two elements |
| Landing clause - code.positions.GATES - GATE × 4 | text.vocab | Advisor |   | slots: the gate name and what the gate stands for |

Fixed, the same for every reader: 10 interface labels, 2 icons, 1 picture, 0 marks.

<a id="almanac-year"></a>

### `almanac.year` · The Almanac, year: the year switch and the three tiles

Catalogue page · Free, Seeker, Advisor · 16 fields · component `AlmanacYearB2`.

Note: A catalogue with no persistent chart data of the reader: every field is read for the picked year, so none is a singleton. The switch offers three years. A year with no written reading opens the page almanac.year.unwritten in this layout (ruling Q12 of 4 December). The older layouts are no longer reached. No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Year switch: year names - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Energy tile: scroll strip - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Energy tile: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Energy tile: ink dot of the year element - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Energy tile: ink dot of the year element - icon.el - ELEMENT × 5 | icon | Free |   | the element mark drawn over the dot |
| Energy tile: function line - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Energy tile: function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Energy tile: function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Energy tile: three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait names of the gods of the year stem and of the main hidden stem of the year branch |
| Energy tile: three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the third word: the function of the year stem |
| Energy tile: three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the words |
| Energy tile: lift bead - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Energy tile: lift word - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| Zodiac tile: painting of the year - image.year_sign - JIAZI × 60 | image | Free | NEW_AXIS, SPECIAL_FAMILY | when the year sign is painted |
| Zodiac tile: painting of the year - image.year_element - ELEMENT × 5 | image | Free |   | until then: the painting of the element of the year |
| Zodiac tile: the animal of the year - code.yearSign.YEAR_ANIMAL - ANIMAL × 12 | text.vocab | Free | SPECIAL_FAMILY |   |
| Zodiac tile: headline - tpl_year · title.animal - JIAZI × 60 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Zodiac tile: dates of the year - derived.date - no axis | derived | Free |   |   |
| Measures tile: part of life name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   |   |
| Measures tile: part of life mark - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Measures tile: weight stroke - metric.parts_of_life.level - DOMAIN × 8 | metric | Free |   |   |
| Measures tile: state word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Free | SPECIAL_FAMILY |   |

Fixed, the same for every reader: 15 interface labels, 3 icons, 1 picture, 2 marks.

<a id="almanac-year-unwritten"></a>

### `almanac.year.unwritten` · The Almanac, year: a year with no reading yet

Utility page · Free, Seeker, Advisor · 6 fields · component `AlmanacYearB2` · read from the component, not walked.

Note: Ruling Q12 of 4 December: a year with no reading opens in the new layout, on the year the reader picked, with its name, dates and sign and one line in place of the reading. The line names the year, so it is true on each of the three tabs. Read from code and from a walk with the clock set to 1 March 2027 and 1 August 2027 (work/10). No singleton on this page: the dev bar shows every field (ruling 36).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Year switch: year names - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Painting of the year - image.year_sign - JIAZI × 60 | image | Free | NEW_AXIS, SPECIAL_FAMILY | when the year sign is painted |
| Painting of the year - image.year_element - ELEMENT × 5 | image | Free |   | until then: the painting of the element of the year |
| Dates of the year - derived.date - no axis | derived | Free |   |   |
| Headline: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Ink dot of the year element - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Ink dot of the year element - icon.el - ELEMENT × 5 | icon | Free |   | the element mark drawn over the dot |
| Function line - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |

Fixed, the same for every reader: 7 interface labels, 2 icons, 1 picture, 0 marks.

<a id="almanac-year-energy-close"></a>

### `almanac.year.energy.close` · The Almanac, year, the year's energy: close

Reading page · Free, Seeker, Advisor · 4 fields · component `AlmanacYearB2`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Closing line - tpl_year · closing - POLE × 3, each year sign | text.reading | Free | SPECIAL_FAMILY | for this year and the year after |
| Closing line - tpl_year · lived.closing - POLE × 3, each year sign | text.reading | Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| Next row: headline of the zodiac reading - tpl_year · title.animal - JIAZI × 60 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 12 interface labels, 2 icons, 1 picture, 1 mark.

<a id="almanac-year-energy-open"></a>

### `almanac.year.energy.open` · The Almanac, year, the year's energy: open

Reading page · Free, Seeker, Advisor · 9 fields · component `AlmanacYearB2`.

Note: The contents page of the reading. Seeker and Advisor on the year before read the past tense units (prefix lived.).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Scroll strip - image.scroll_strip - STEM·ELEMENT × 50 | image | Free |   |   |
| Dates of the year - derived.date - no axis | derived | Free |   |   |
| Headline: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Ink dot of the year element - image.dot_sign - ELEMENT × 5 | image | Free |   |   |
| Ink dot of the year element - icon.el - ELEMENT × 5 | icon | Free |   | the element mark drawn over the dot |
| Function line - tpl_relation_row · pattern - TEMPLATED × 1 | text.template | Free |   |   |
| Function line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   |   |
| Function line - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   |   |
| Three keywords - FUNCTION_METRICS.bars - FUNCTION_MEASURE × 15 | text.vocab | Free |   | the first two words: the trait names of the gods of the year stem and of the main hidden stem of the year branch |
| Three keywords - code.k2.K2_FUNCTIONS - FAMILY × 5 | text.vocab | Free |   | the third word: the function of the year stem |
| Three keywords - metric.period_keywords.words - PERIOD × 3 | metric | Free | SPECIAL_FAMILY | the rule that picks the words |
| Contents: section titles under each part - tpl_year · title.mantra - TEMPLATED × 1 | text.vocab | Free |   |   |
| Contents: section titles under each part - tpl_year · title.feel - TEMPLATED × 1 | text.vocab | Free |   |   |
| Contents: section titles under each part - tpl_year · title.makeup - TEMPLATED × 1 | text.vocab | Free |   |   |
| Contents: section titles under each part - tpl_year · lived.title.mantra - TEMPLATED × 1 | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| Contents: section titles under each part - tpl_year · lived.title.feel - TEMPLATED × 1 | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| Contents: section titles under each part - tpl_year · title.react - YEAR_REACTION·FAMILY × 22 | text.vocab | Free | SPECIAL_FAMILY | Seeker and up |
| Contents: section titles under each part - tpl_year · lived.title.react - YEAR_REACTION·FAMILY × 22 (11 to write) | text.vocab | Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| Contents: section titles under each part - tpl_year · worldname - WORLD_YEAR × 9 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | Advisor |
| Contents: section titles under each part - tpl_year · lived.worldname - WORLD_YEAR × 9 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | Advisor, the year before |
| Contents: section titles under each part - tpl_year · hexname - HEXAGRAM × 64 | text.vocab | Free | SPECIAL_FAMILY | a reader with a birth hour |
| Contents: section titles under each part - tpl_year · title.hex - TEMPLATED × 1 | text.vocab | Free |   | Advisor with no birth hour |

Fixed, the same for every reader: 11 interface labels, 4 icons, 1 picture, 1 mark.

<a id="almanac-year-energy-portrait"></a>

### `almanac.year.energy.portrait` · The Almanac, year, the year's energy: portrait

Reading page · Free, Seeker, Advisor · 8 fields · component `AlmanacYearB2`.

Note: Free reads all three sections.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Section heading - tpl_year · title.mantra - TEMPLATED × 1 | text.vocab | Free |   |   |
| Section heading - tpl_year · title.feel - TEMPLATED × 1 | text.vocab | Free |   |   |
| Section heading - tpl_year · title.makeup - TEMPLATED × 1 | text.vocab | Free |   |   |
| Section heading - tpl_year · lived.title.mantra - TEMPLATED × 1 | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| Section heading - tpl_year · lived.title.feel - TEMPLATED × 1 | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| Line to keep - tpl_year · mantra - FAMILY·ENERGY_STATE × 17, each year sign | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | for this year and the year after |
| Line to keep - tpl_year · lived.mantra - FAMILY·ENERGY_STATE × 17, each year sign | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| Lift bead - metric.lift.step - TIME_SPAN × 5 | metric | Free | SPECIAL_FAMILY |   |
| Lift word - code.almanacResolve.LIFT_WORD - LIFT × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| How the year feels: paragraph - tpl_year · feel - FAMILY·ENERGY_STATE × 17, each year sign | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | for this year and the year after |
| How the year feels: paragraph - tpl_year · lived.feel - FAMILY·ENERGY_STATE × 17, each year sign | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| What you are made of: paragraph - tpl_year · makeup - FAMILY·ENERGY_STATE × 17, each year sign | text.template | Free | NEW_AXIS, SPECIAL_FAMILY | for this year and the year after |
| What you are made of: paragraph - tpl_year · lived.makeup - FAMILY·ENERGY_STATE × 17, each year sign | text.template | Free | NEW_AXIS, SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| What you are made of: paragraph - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | the slots {dm} and {top} |

Fixed, the same for every reader: 10 interface labels, 2 icons, 1 picture, 2 marks.

<a id="almanac-year-energy-reactions"></a>

### `almanac.year.energy.reactions` · The Almanac, year, the year's energy: reactions

Reading page · Free, Seeker, Advisor · 6 fields · component `AlmanacYearB2`.

Note: Free sees a lock heading, one line and one button here.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Reaction heading - tpl_year · title.react - YEAR_REACTION·FAMILY × 22 | text.vocab | Seeker, locked for Free | SPECIAL_FAMILY | for this year and the year after |
| Reaction heading - tpl_year · lived.title.react - YEAR_REACTION·FAMILY × 22 (11 to write) | text.vocab | Seeker, locked for Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor), where a past form is written |
| Reaction heading: classical name - code.yearReactions.REACTION_ID - YEAR_REACTION × 14 (13 to write) | text.vocab | Seeker | SPECIAL_FAMILY |   |
| Reaction paragraph - tpl_year · react - YEAR_REACTION·FAMILY·STRENGTH × 42 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY | for this year and the year after |
| Reaction paragraph - tpl_year · lived.react - YEAR_REACTION·FAMILY·STRENGTH × 42 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| Lock line: the whole year opens with Advisor - code.AlmanacYearB2.lock_whole_year - TEMPLATED × 1 | text.template | Seeker |   |   |
| Lock line: the whole year opens with Advisor - derived.year_name - JIAZI × 60 | derived | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 11 interface labels, 3 icons, 1 picture, 1 mark.

<a id="almanac-year-energy-signs"></a>

### `almanac.year.energy.signs` · The Almanac, year, the year's energy: signs

Reading page · Free, Seeker, Advisor · 13 fields · component `AlmanacYearB2`.

Note: Advisor reads both signs. Seeker sees one line, the own figure and a button. Free sees the own figure and a button. The year before shows the world’s sign only.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Sign box: hexagram figure - metric.year_hexagram.reader - HEXAGRAM × 64 | metric | Free | SPECIAL_FAMILY | the reader's own sign (needs the birth hour) |
| Sign box: hexagram figure - metric.year_hexagram.world - WORLD_YEAR × 9 | metric | Free | NEW_AXIS, SPECIAL_FAMILY | the world's sign |
| Sign box: caption - tpl_year · title.hex - TEMPLATED × 1 | text.vocab | Free |   | the reader’s own sign |
| Sign box: caption - tpl_year · title.world - TEMPLATED × 1 | text.vocab | Free |   | the world’s sign, its part named sign, Advisor |
| Sign box: sign name - tpl_year · hexname - HEXAGRAM × 64 | text.vocab | Free | SPECIAL_FAMILY | the reader’s own sign |
| Sign box: sign name - tpl_year · worldname - WORLD_YEAR × 9 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | the world’s sign, Advisor |
| Sign box: sign name - tpl_year · lived.worldname - WORLD_YEAR × 9 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | the world’s sign of the year before, Advisor |
| Sign box: Chinese name - code.heluo.GRID - HEXAGRAM × 64 | text.vocab | Free | SPECIAL_FAMILY |   |
| World’s sign: part heading - tpl_year · title.world - TEMPLATED × 1 | text.vocab | Advisor, locked for Seeker |   | for this year and the year after |
| World’s sign: part heading - tpl_year · lived.title.world - TEMPLATED × 1 | text.vocab | Advisor, locked for Seeker |   | for the year before, read in the past tense (Advisor), six of the ten parts |
| World’s sign: part paragraph - tpl_year · world - WORLD_YEAR × 9 | text.reading | Advisor, locked for Seeker | NEW_AXIS, SPECIAL_FAMILY | for this year and the year after |
| World’s sign: part paragraph - tpl_year · lived.world - WORLD_YEAR × 9 | text.reading | Advisor, locked for Seeker | NEW_AXIS, SPECIAL_FAMILY | for the year before, read in the past tense (Advisor) |
| Own sign: heading with no birth hour - tpl_year · title.hex - TEMPLATED × 1 | text.vocab | Advisor |   |   |
| Own sign: paragraphs - tpl_year · hex - HEXAGRAM × 64 | text.reading | Advisor, locked for Free and Seeker | SPECIAL_FAMILY |   |
| Own sign: paragraphs - tpl_year · hex.none - TEMPLATED × 1 | text.reading | Advisor, locked for Free and Seeker |   | the reader has no birth hour |
| Own sign: line heading - tpl_year · title.hexline - TEMPLATED × 1 | text.vocab | Advisor |   |   |
| Two signs teaser - tpl_year · tease - JIAZI × 60 | text.teaser | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |
| Next row: headline of the zodiac reading - tpl_year · title.animal - JIAZI × 60 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 12 interface labels, 3 icons, 1 picture, 1 mark.

<a id="almanac-year-measures-domain"></a>

### `almanac.year.measures.domain` · The Almanac, year, the measures: domain

Reading page · Seeker, Advisor · 9 fields · component `AlmanacYearB2`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Seeker |   |   |
| Part guide: parts of life - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   |   |
| Weight stroke of the part - metric.parts_of_life.level - DOMAIN × 8 | metric | Seeker |   |   |
| State word of the part - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Seeker | SPECIAL_FAMILY |   |
| Section heading - tpl_year · title.domain - DOMAIN × 8 (7 to write) | text.vocab | Seeker |   | a part of life the year god rules |
| Section heading - tpl_year · title.land - GATE × 4 | text.vocab | Seeker |   | a landing on a gate |
| Landing heading: classical name - code.almanac.BOND_KIND - EVENT_KIND × 6 | text.vocab | Seeker | SPECIAL_FAMILY |   |
| Part of life: paragraph - tpl_year · domain - GOD·DOMAIN × 30 | text.reading | Seeker |   | for this year and the year after |
| Part of life: paragraph - tpl_year · lived.domain - GOD·DOMAIN × 30 | text.reading | Seeker |   | for the year before, read in the past tense (Seeker and Advisor) |
| Landing: paragraph - tpl_year · land - EVENT_KIND·GATE × 24 | text.reading | Seeker | SPECIAL_FAMILY | for this year and the year after |
| Landing: paragraph - tpl_year · lived.land - EVENT_KIND·GATE × 24 | text.reading | Seeker | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 2 marks.

<a id="almanac-year-measures-open"></a>

### `almanac.year.measures.open` · The Almanac, year, the measures: open

Reading page · Free, Seeker, Advisor · 12 fields · component `AlmanacYearB2`.

Note: The six strokes are the contents of this reading. The headline has two fixed forms, for a year in progress and for a year lived.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Dates of the year - derived.date - no axis | derived | Free |   |   |
| Six strokes: part of life name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Free |   |   |
| Six strokes: part of life mark - icon.dom - DOMAIN × 8 | icon | Free |   |   |
| Six strokes: weight stroke - metric.parts_of_life.level - DOMAIN × 8 | metric | Free |   |   |
| Six strokes: state word - code.AlmanacViews.CUE - DOMAIN_STATE × 4 | text.vocab | Free | SPECIAL_FAMILY |   |
| Other parts list: part of life name - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   |   |
| Other parts list: part of life mark - icon.dom - DOMAIN × 8 | icon | Seeker |   |   |
| Quiet and also touched line - code.AlmanacViews.also_touched - TEMPLATED × 1 | text.template | Seeker |   | the year page holds its own copy of the two frames, Quiet first: AlmanacYearB2.jsx:315 |
| Quiet and also touched line - code.positions.DOMAIN_TAXONOMY - DOMAIN × 8 | text.vocab | Seeker |   |   |
| Teaser for the rest of the year - tpl_year · tease - JIAZI × 60 | text.teaser | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Lock line: the whole year opens with Advisor - code.AlmanacYearB2.lock_whole_year - TEMPLATED × 1 | text.template | Seeker |   |   |
| Lock line: the whole year opens with Advisor - derived.year_name - JIAZI × 60 | derived | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 9 interface labels, 4 icons, 1 picture, 2 marks.

<a id="almanac-year-zodiac-animal"></a>

### `almanac.year.zodiac.animal` · The Almanac, year, the zodiac: animal

Reading page · Free, Seeker, Advisor · 5 fields · component `AlmanacYearB2`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Section heading - tpl_year · title.animal - JIAZI × 60 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Section heading - tpl_year · title.seasons - TEMPLATED × 1 | text.vocab | Free |   |   |
| Section heading - tpl_year · lived.title.seasons - TEMPLATED × 1 | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| What the animal brings: paragraph - tpl_year · animal - LANDING × 25 (21 to write), each year sign | text.reading | Free | SPECIAL_FAMILY | for this year and the year after |
| What the animal brings: paragraph - tpl_year · lived.animal - LANDING × 25 (13 to write), each year sign | text.reading | Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| The seasons: paragraph - tpl_year · seasons - FAMILY·PERIOD·POLE × 13, each year sign | text.reading | Free | SPECIAL_FAMILY | for this year and the year after |
| The seasons: paragraph - tpl_year · lived.seasons - FAMILY·PERIOD·POLE × 13, each year sign | text.reading | Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |

Fixed, the same for every reader: 6 interface labels, 2 icons, 1 picture, 1 mark.

<a id="almanac-year-zodiac-months"></a>

### `almanac.year.zodiac.months` · The Almanac, year, the zodiac: months

Reading page · Advisor · 10 fields · component `AlmanacYearB2`.

Note: Advisor only, and only for this year: the month ribbon and the decade are engine marks with no written unit (REA_20 §7a).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Advisor | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Advisor |   |   |
| Month strip: ink dot of each month - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| Month strip: ink dot of each month - icon.el - ELEMENT × 5 | icon | Advisor |   | the element mark drawn over the dot |
| Month strip: month letter - derived.date - no axis | derived | Advisor |   |   |
| Month strip: sign of the month - icon.sign - DAY_SIGN × 8 | icon | Advisor | SPECIAL_FAMILY |   |
| Decade heading: year of the decade - metric.decade_strip.position - CHART × 1 | metric | Advisor |   |   |
| Decade beads - metric.decade_strip.position - CHART × 1 | metric | Advisor |   |   |
| What lies ahead: date - derived.date - no axis | derived | Advisor |   |   |
| What lies ahead: ink dot - image.dot_sign - ELEMENT × 5 | image | Advisor |   |   |
| What lies ahead: ink dot - icon.el - ELEMENT × 5 | icon | Advisor |   | the element mark drawn over the dot |
| What lies ahead: line - code.almanacResolve.ahead - TEMPLATED × 1 | text.template | Advisor |   |   |
| What lies ahead: line - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Advisor |   |   |
| What lies ahead: line - code.positions.GATES - GATE × 4 | text.vocab | Advisor |   |   |
| What lies ahead: line - derived.age - no axis | derived | Advisor |   |   |

Fixed, the same for every reader: 8 interface labels, 3 icons, 1 picture, 1 mark.

<a id="almanac-year-zodiac-open"></a>

### `almanac.year.zodiac.open` · The Almanac, year, the zodiac: open

Reading page · Free, Seeker, Advisor · 7 fields · component `AlmanacYearB2`.

Note: The contents page of the zodiac reading.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Painting of the year - image.year_sign - JIAZI × 60 | image | Free | NEW_AXIS, SPECIAL_FAMILY | when the year sign is painted |
| Painting of the year - image.year_element - ELEMENT × 5 | image | Free |   | until then: the painting of the element of the year |
| Dates of the year - derived.date - no axis | derived | Free |   |   |
| Headline: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Lunar year line - tpl_year · lunar - LUNAR_SIDE × 2 | text.template | Free | SPECIAL_FAMILY | for this year and the year after |
| Lunar year line - tpl_year · lived.lunar - LUNAR_SIDE × 2 | text.template | Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| Lunar year line - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Lunar year line - derived.date - no axis | derived | Free |   |   |
| Contents: section titles under each part - tpl_year · title.animal - JIAZI × 60 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Contents: section titles under each part - tpl_year · title.seasons - TEMPLATED × 1 | text.vocab | Free |   |   |
| Contents: section titles under each part - tpl_year · lived.title.seasons - TEMPLATED × 1 | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| Contents: section titles under each part - tpl_year · title.star - STAR × 19 (18 to write) | text.vocab | Free |   | Seeker and up |
| Contents: section titles under each part - tpl_year · lived.title.star - STAR × 19 (8 to write) | text.vocab | Free |   | for the year before, read in the past tense (Seeker and Advisor), where a past form is written |
| Contents: section titles under each part - tpl_year · title.meet - MEET_KIND × 4 | text.vocab | Free | SPECIAL_FAMILY | Seeker and up, a year with a rare meeting |
| Contents: section titles under each part - tpl_year · lived.title.meet - MEET_KIND × 4 | text.vocab | Free | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |

Fixed, the same for every reader: 13 interface labels, 4 icons, 1 picture, 1 mark.

<a id="almanac-year-zodiac-stars"></a>

### `almanac.year.zodiac.stars` · The Almanac, year, the zodiac: stars

Reading page · Free, Seeker, Advisor · 6 fields · component `AlmanacYearB2`.

Note: Free sees a lock heading, one line and one button. The lock line written for a lived year (AlmanacYearB2.jsx:270) can never show: Free reads this year only. The meetings section is the page almanac.year.zodiac.meetings (ruling 34).

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Free |   |   |
| Star heading - tpl_year · title.star - STAR × 19 (18 to write) | text.vocab | Seeker, locked for Free |   | for this year and the year after |
| Star heading - tpl_year · lived.title.star - STAR × 19 (8 to write) | text.vocab | Seeker, locked for Free |   | for the year before, read in the past tense (Seeker and Advisor), where a past form is written |
| Star heading: Chinese name - code.stars.STARS - STAR × 19 | text.vocab | Seeker |   |   |
| Star paragraph - tpl_year · star - STAR × 19 (18 to write) | text.reading | Seeker, locked for Free |   | for this year and the year after |
| Star paragraph - tpl_year · lived.star - STAR × 19 (18 to write) | text.reading | Seeker, locked for Free |   | for the year before, read in the past tense (Seeker and Advisor) |
| Lock line: the whole year opens with Advisor - code.AlmanacYearB2.lock_whole_year - TEMPLATED × 1 | text.template | Seeker |   |   |
| Lock line: the whole year opens with Advisor - derived.year_name - JIAZI × 60 | derived | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 11 interface labels, 3 icons, 1 picture, 1 mark.

<a id="almanac-year-zodiac-meetings"></a>

### `almanac.year.zodiac.meetings` · The Almanac, year, the zodiac: meetings

Reading page · Seeker, Advisor · 4 fields · component `AlmanacYearB2` · read from the component, not walked.

Note: Not met in the walk: read from the component (AlmanacYearB2.jsx:256). A section for each meeting of the year with the reader's own pillars, four kinds (engine/almanac/yearSign.js:53 to 56), laid out as a star page. Seeker and Advisor read it. Free has no such page.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Seeker |   |   |
| Meeting heading - tpl_year · title.meet - MEET_KIND × 4 | text.vocab | Seeker | SPECIAL_FAMILY | for this year and the year after |
| Meeting heading - tpl_year · lived.title.meet - MEET_KIND × 4 | text.vocab | Seeker | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |
| Meeting paragraph - tpl_year · meet - MEET_KIND × 4 | text.reading | Seeker | SPECIAL_FAMILY | for this year and the year after |
| Meeting paragraph - tpl_year · lived.meet - MEET_KIND × 4 | text.reading | Seeker | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |

Fixed, the same for every reader: 4 interface labels, 2 icons, 1 picture, 1 mark.

<a id="almanac-year-zodiac-turns"></a>

### `almanac.year.zodiac.turns` · The Almanac, year, the zodiac: turns

Reading page · Seeker, Advisor · 5 fields · component `AlmanacYearB2`.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: year name - derived.year_name - JIAZI × 60 | derived | Seeker | NEW_AXIS, SPECIAL_FAMILY |   |
| Page count and minutes - derived.reader_progress - no axis | derived | Seeker |   |   |
| Turning points heading - tpl_year · title.turn - TEMPLATED × 1 | text.vocab | Seeker |   | for this year and the year after |
| Turning points heading - tpl_year · lived.title.turn - TEMPLATED × 1 | text.vocab | Seeker |   | for the year before, read in the past tense (Seeker and Advisor) |
| Turning point: dates - derived.date - no axis | derived | Seeker |   |   |
| Turning point: line - tpl_year · turn - TURN_KIND·POLE × 9 | text.reading | Seeker | SPECIAL_FAMILY | for this year and the year after |
| Turning point: line - tpl_year · lived.turn - TURN_KIND·POLE × 9 | text.reading | Seeker | SPECIAL_FAMILY | for the year before, read in the past tense (Seeker and Advisor) |

Fixed, the same for every reader: 9 interface labels, 2 icons, 1 picture, 1 mark.

## Compatibility · 14 pages, 107 fields

<a id="compat-add-current"></a>

### `compat.add.current` · Adding a person: current

Flow page · Free, Seeker, Advisor · 9 fields · component `CompatFriendFlowB1`.

Note: Shown only when the gender step was answered "Prefer not to specify". The answer sets which way their life chapters run.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Painting: the element of their Day Master - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |
| Your seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free | singleton |
| Your seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Your seat: sign in words - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Their seat: name - derived.reader_input - no axis | derived | Free |   |
| Their seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| Their seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Their seat: birth date - derived.reader_input - no axis | derived | Free |   |
| Their seat: birth hour - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 11 interface labels, 2 icons, 1 picture, 1 mark.

<a id="compat-add-date"></a>

### `compat.add.date` · Adding a person: date

Flow page · Free, Seeker, Advisor · 5 fields · component `CompatFriendFlowB1`.

Note: The second step. Their sign takes its seat when the date is confirmed.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Your seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free | singleton |
| Your seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Your seat: sign in words - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Their seat: name - derived.reader_input - no axis | derived | Free |   |
| Date wheels: the day, month and year picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 14 interface labels, 3 icons, 2 pictures, 1 mark.

<a id="compat-add-gender"></a>

### `compat.add.gender` · Adding a person: gender

Flow page · Free, Seeker, Advisor · 9 fields · component `CompatFriendFlowB1`.

Note: The fourth step.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Painting: the element of their Day Master - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |
| Your seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free | singleton |
| Your seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Your seat: sign in words - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Their seat: name - derived.reader_input - no axis | derived | Free |   |
| Their seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| Their seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Their seat: birth date - derived.reader_input - no axis | derived | Free |   |
| Their seat: birth hour - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 10 interface labels, 2 icons, 1 picture, 1 mark.

<a id="compat-add-hour"></a>

### `compat.add.hour` · Adding a person: hour

Flow page · Free, Seeker, Advisor · 10 fields · component `CompatFriendFlowB1`.

Note: The third step.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Painting: the element of their Day Master - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |
| Your seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free | singleton |
| Your seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Your seat: sign in words - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Their seat: name - derived.reader_input - no axis | derived | Free |   |
| Their seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| Their seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Their seat: birth date - derived.reader_input - no axis | derived | Free |   |
| Their seat: birth hour - derived.reader_input - no axis | derived | Free |   |
| Hour wheel: the hour picked - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 9 interface labels, 3 icons, 1 picture, 1 mark.

<a id="compat-add-hourwindow"></a>

### `compat.add.hourwindow` · Adding a person: hourwindow

Flow page · Free, Seeker, Advisor · 9 fields · component `CompatFriendFlowB1`.

Note: Opened from the hour step by "I only know the general time": six parts of the day.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Painting: the element of their Day Master - image.energy_hero - ELEMENT·POLARITY × 10 | image | Free |   |
| Your seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free | singleton |
| Your seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Your seat: sign in words - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Their seat: name - derived.reader_input - no axis | derived | Free |   |
| Their seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| Their seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| Their seat: birth date - derived.reader_input - no axis | derived | Free |   |
| Their seat: birth hour - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 18 interface labels, 2 icons, 1 picture, 1 mark.

<a id="compat-add-leave"></a>

### `compat.add.leave` · Adding a person: the leave question

Flow page · Free, Seeker, Advisor · 0 fields · component `CompatFriendFlowB1`.

Note: The question asked when the reader leaves the flow part way. Nothing on it changes.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 4 interface labels, 0 icons, 0 pictures, 0 marks.

<a id="compat-add-name"></a>

### `compat.add.name` · Adding a person: name

Flow page · Free, Seeker, Advisor · 5 fields · component `CompatFriendFlowB1`.

Note: The first step. The other seat is empty: "Their sign", "comes with the date".

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Your seat: Day Master seal - image.stem_seal - STEM × 10 | image | Free | singleton |
| Your seat: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free | singleton |
| Your seat: sign in words - derived.dm_name - STEM × 10 | derived | Free | singleton |
| Their seat: name - derived.reader_input - no axis | derived | Free |   |
| Name field: what the reader typed - derived.reader_input - no axis | derived | Free |   |

Fixed, the same for every reader: 10 interface labels, 2 icons, 2 pictures, 1 mark.

<a id="compat-door"></a>

### `compat.door` · Compatibility: the door (empty, and with a person)

Catalogue page · Free, Seeker, Advisor · 9 fields · component `CompatB1`.

Note: A hub of tiles. Before anyone is added: the lede, and one tile with the reader's three seats as the hook. After: the person as a tile and a slim tile to add someone else. The three rite circles (我 彼 缘) are drawn only while the chart is not ready.

**Singletons: the reader's own persistent data (3 fields, 7 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Add tile: who the reader's chart looks for - tpl_type · circle - TEMPLATED × 1 | text.template | Free |   | the head form, or the balanced form for a chart that needs no element |
| Add tile: who the reader's chart looks for - STEM.archetype_name - STEM × 10 | text.vocab | Free |   | slots {Fuel} and {Bond} |
| Add tile: who the reader's chart looks for - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slot {El}: the element the chart needs |
| Circle seats: the Day Master seals - image.stem_seal - STEM × 10 | image | Free |   |   |
| Circle seats: the Day Master seals - derived.circle_seat - no axis | derived | Free |   | which stems sit in the Fuel, Bond and Mirror seats |
| Circle seats: the archetype names - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Circle seats: the archetype names - derived.circle_seat - no axis | derived | Free |   | which stems |

**Every other field (6 fields, 8 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Door headline - tpl_type · circle - TEMPLATED × 1 | text.teaser | Free |   | the cta form: "Who completes your chart?" |
| Person tile: their Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |   |
| Person tile: eyebrow (their name, their sign, their seat in the circle) - derived.reader_input - no axis | derived | Free |   | the name typed, or "Them" |
| Person tile: eyebrow (their name, their sign, their seat in the circle) - derived.dm_name - STEM × 10 | derived | Free |   | their Day Master as polarity and element (Yang Fire) |
| Person tile: eyebrow (their name, their sign, their seat in the circle) - derived.circle_seat - no axis | derived | Free |   | the ending "your Fuel", "your Bond" or "your Mirror", when their stem sits in the reader's circle |
| Person tile: their archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Person tile: the name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form |
| Person tile: the pair's number in the ring - metric.pair_ring.number - PAIR × 1 | metric | Free | SPECIAL_FAMILY |   |

Fixed, the same for every reader: 23 interface labels, 1 icon, 2 pictures, 0 marks.

<a id="compat-fit-open"></a>

### `compat.fit.open` · How you two fit: the opening page

Reading page · Free, Seeker, Advisor · 9 fields · component `CompatB1`.

Note: The first page of "How you two fit".

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form: the name of the bond |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Painting of the pair - image.compat - COMPAT_ART × 11 | image | Free | SPECIAL_FAMILY |   |
| Eyebrow: the two of you and the two elements - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.template | Free |   | the elements of the two Day Masters |
| Eyebrow: the two of you and the two elements - derived.reader_input - no axis | derived | Free |   | their name in lower case, or "them" |
| Name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form |
| Headline of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.reading | Free | SPECIAL_FAMILY | the headline form |
| Tie mark: how the two Day Masters stand - metric.pair_relation.tie - PAIR × 1 | metric | Free | SPECIAL_FAMILY |   |
| Tie mark: the two Day Master seals - image.stem_seal - STEM × 10 | image | Free |   |   |
| Tie mark: caption (the sign and the sentence) - code.CompatB1.TIE - PAIR_RELATION × 5 | text.vocab | Free | SPECIAL_FAMILY |   |

Fixed, the same for every reader: 3 interface labels, 2 icons, 1 picture, 0 marks.

<a id="compat-fit-reading"></a>

### `compat.fit.reading` · How you two fit: the reading

Reading page · Free, Seeker, Advisor · 5 fields · component `CompatB1`.

Note: The second page of "How you two fit". The door at its foot leads to the measures.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form: the name of the bond |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Teaser of the pair (Free) - tpl_compat · teaser - PAIR_RELATION × 5 | text.teaser | Free | SPECIAL_FAMILY |   |
| Teaser of the pair (Free) - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.vocab | Free |   | slots {You} and {They}: the two elements |
| The reading of the pair - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.reading | Seeker, locked for Free | SPECIAL_FAMILY | the reading form |
| Painting of the pair, at the foot - image.compat - COMPAT_ART × 11 | image | Free | SPECIAL_FAMILY |   |

Fixed, the same for every reader: 6 interface labels, 3 icons, 1 picture, 0 marks.

<a id="compat-meas-behind"></a>

### `compat.meas.behind` · How you two measure: behind these measures

Reading page · Free, Seeker, Advisor · 5 fields · component `CompatB1`.

Note: The closing page of the measures: the Advisor door "How each measure was read from your two charts" (a lock for Free and Seeker) and the Codex door, whose topic is fixed here. With the door open the page lists the facts under each measure name.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form: the name of the bond |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Painting of the pair, at the foot - image.compat - COMPAT_ART × 11 | image | Free | SPECIAL_FAMILY |   |
| Eyebrow of the facts: the two Day Master stems - derived.dm_name - STEM × 10 | derived | Advisor, locked for Free and Seeker |   |   |
| Facts each measure was read from - code.compatMetrics.facts - PAIR_MEASURE × 7 | text.template | Advisor, locked for Free and Seeker | NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN |   |
| Facts each measure was read from - code.compatMetrics.TIE_WORD - TIE × 7 | text.vocab | Advisor, locked for Free and Seeker | SPECIAL_FAMILY | slot: the tie between two branches |
| Facts each measure was read from - derived.percent_of_chart - no axis | derived | Advisor, locked for Free and Seeker |   | slot: the shares in the Who leads fact |

Fixed, the same for every reader: 16 interface labels, 5 icons, 1 picture, 0 marks.

<a id="compat-meas-measure"></a>

### `compat.meas.measure` · How you two measure: a measures page

Reading page · Free, Seeker, Advisor · 8 fields · component `CompatB1`.

Note: One block a measure: its name, where the two stand, its mark and one line.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form: the name of the bond |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Measure: name - code.compatMetrics.labels - PAIR_MEASURE × 7 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: icon - icon.cm - PAIR_MEASURE × 7 | icon | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: where the two stand, in words - code.MetricBars.stand_words - LEVEL × 5 | text.template | Free | SPECIAL_FAMILY | a level: "{level} of 5" |
| Measure: where the two stand, in words - code.CompatB1.WHERE - THREAD_STAND × 5 | text.vocab | Free | SPECIAL_FAMILY | a thread: You, clearly to Them, clearly |
| Measure: level stroke - metric.pair_measure.level - PAIR_MEASURE × 7 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: bead on the thread between You and Them - metric.pair_measure.level - PAIR_MEASURE × 7 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Measure: its line - code.compatMetrics.facts - PAIR_MEASURE × 7 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY, COUNT_UNPROVEN | today: the first fact of the measure that speaks of the two lives and not of the system (plainFact, CompatB1.jsx:90). A level only |
| Measure: its line - MEASURES.pair_line - PAIR_MEASURE·BAND × 21 | text.reading | Free | NEW_AXIS, SPECIAL_FAMILY | planned (CBR-1 A): a line of its own for each band of each measure and each stand of a thread, 21 units. Not written |

Fixed, the same for every reader: 7 interface labels, 2 icons, 1 picture, 2 marks.

<a id="compat-meas-open"></a>

### `compat.meas.open` · How you two measure: the opening page

Reading page · Free, Seeker, Advisor · 6 fields · component `CompatB1`.

Note: The opening of "How you two measure": the seven marks in one box. The note "Read without the Hour, since one birth hour is not known." is drawn when either hour is unknown.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Back row: the name of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form: the name of the bond |
| Reader progress (page k of n, minutes) - derived.reader_progress - no axis | derived | Free |   |   |
| Eyebrow: the two of you and the two elements - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.template | Free |   | the elements of the two Day Masters |
| Eyebrow: the two of you and the two elements - derived.reader_input - no axis | derived | Free |   | their name in lower case, or "them" |
| Headline of the measures - code.CompatB1.measuresHead - TEMPLATED × 1 | text.template | Free |   |   |
| Headline of the measures - code.compatMetrics.labels - PAIR_MEASURE × 7 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | slots: the measure that runs highest and the one that runs lowest |
| Panel: level stroke of each of the five measures - metric.pair_measure.level - PAIR_MEASURE × 7 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Panel: bead on each of the two threads - metric.pair_measure.level - PAIR_MEASURE × 7 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 10 interface labels, 7 icons, 1 picture, 1 mark.

<a id="compat-reveal"></a>

### `compat.reveal` · Compatibility: the reveal (the two tiles)

Catalogue page · Free, Seeker, Advisor · 18 fields · component `CompatB1`.

Note: A catalogue: the two seats and the number, the name of the bond, then two tiles.

**Singletons: the reader's own persistent data (3 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| You: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| You: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |
| You: sign in words - derived.dm_name - STEM × 10 | derived | Free |   |

**Every other field (15 fields, 16 rows).**

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| The pair's number in the ring - metric.pair_ring.number - PAIR × 1 | metric | Free | SPECIAL_FAMILY |   |
| Them: name - derived.reader_input - no axis | derived | Free |   |   |
| Them: Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |   |
| Them: archetype name - STEM.archetype_name - STEM × 10 | text.vocab | Free |   |   |
| Them: sign in words - derived.dm_name - STEM × 10 | derived | Free |   |   |
| Bond: the two elements - code.archetypeSchema.ELEMENTS - ELEMENT × 5 | text.template | Free |   | the elements of the two Day Masters |
| Bond: name - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.vocab | Free | SPECIAL_FAMILY | the archetype form |
| Tile "How you two fit": painting of the pair - image.compat - COMPAT_ART × 11 | image | Free | SPECIAL_FAMILY |   |
| Tile "How you two fit": headline of the bond - tpl_compat · pairs - ELEMENT_PAIR_UNORDERED × 15 | text.teaser | Free | SPECIAL_FAMILY | the headline form |
| Tile "How you two fit": tie mark: how the two Day Masters stand - metric.pair_relation.tie - PAIR × 1 | metric | Free | SPECIAL_FAMILY |   |
| Tile "How you two fit": tie mark: the two Day Master seals - image.stem_seal - STEM × 10 | image | Free |   |   |
| Tile "How you two fit": tie mark: caption (the sign and the sentence) - code.CompatB1.TIE - PAIR_RELATION × 5 | text.vocab | Free | SPECIAL_FAMILY |   |
| Tile "How you two measure": headline - code.CompatB1.measuresHead - TEMPLATED × 1 | text.template | Free |   |   |
| Tile "How you two measure": headline - code.compatMetrics.labels - PAIR_MEASURE × 7 | text.vocab | Free | NEW_AXIS, SPECIAL_FAMILY | slots: the measure that runs highest and the one that runs lowest |
| Tile "How you two measure": level stroke of each of the five measures - metric.pair_measure.level - PAIR_MEASURE × 7 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |
| Tile "How you two measure": bead on each of the two threads - metric.pair_measure.level - PAIR_MEASURE × 7 | metric | Free | NEW_AXIS, SPECIAL_FAMILY |   |

Fixed, the same for every reader: 11 interface labels, 7 icons, 1 picture, 1 mark.

## Profile · 7 pages, 30 fields

<a id="profile"></a>

### `profile` · Profile and settings

Utility page · Free, Seeker, Advisor · 5 fields · component `ProfileScreen` · read from the component, not walked.

Note: The plan pill changes with the tier only (TIER_LABELS and TIER_PRICES, infra/pricing.js:10): a label. The three notices show by what the reader entered (no hour, an hour window, no confirmed place): labels. The Dev reset button shows on the dev build only.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Birth data: date, time and true solar time - derived.reader_input - no axis | derived | Free | singleton |   |
| Birth data: date, time and true solar time - derived.true_solar_time - no axis | derived | Free | singleton | the True solar cell, when the place is known and off the standard meridian |
| Birth data: location - derived.reader_input - no axis | derived | Free | singleton |   |
| Birth data: energy current - code.ProfileScreen.energy_current - POLARITY × 2 | text.vocab | Free | singleton |   |
| Daily reading: delivery time - derived.reader_input - no axis | derived | Free |   |   |
| Signed in line: the account email - derived.account_email - no axis | derived | Free |   |   |

Fixed, the same for every reader: 38 interface labels, 2 icons, 1 picture, 0 marks.

<a id="profile-auth"></a>

### `profile.auth` · Sign in or create an account

Utility page · Free, Seeker, Advisor · 1 field · component `AuthModal` · read from the component, not walked.

Note: A sheet of interface labels in six views: create account, sign in, confirm your email, forgot your password, check your email, and the two purchase forms. Nothing varies by the chart.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Email in the confirm and reset lines - derived.account_email - no axis | derived | Free |   |

Fixed, the same for every reader: 28 interface labels, 2 icons, 0 pictures, 0 marks.

<a id="profile-chart"></a>

### `profile.chart` · The birth chart (four pillars)

Reading page · Free, Seeker, Advisor · 11 fields · component `ReadingPillarChartScreen`.

Note: The seven seats: GOD_POSITION 70. The page is the index of the seats. Their full readings are not opened from here. The foot line What's a pillar? opens the Codex at its entry What is BaZi? (ReadingPillarChartCard.jsx:118, App.jsx openCodexAt). The Codex's Back returns to this page.

| Field - Var - Axis × Count | Type | From | Marks | When |
|---|---|---|---|---|
| Four pillars: stem and branch characters - derived.birth_chart - no axis | derived | Free | singleton |   |
| Four pillars: element mark of each character - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Four pillars: hidden stems - derived.birth_chart - no axis | derived | Free | singleton |   |
| Four pillars: element mark of each hidden stem - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Seat row: seat in Chinese - POSITION.slot_zh - POSITION × 7 | text.vocab | Free | singleton |   |
| Seat row: seat name - POSITION.term - GOD·POSITION × 70 | text.vocab | Free | singleton |   |
| Seat row: seat name - GOD.persona_name - GOD × 10 | text.vocab | Free | singleton | the persona name the code joins in |
| Seat row: seat name - code.positions.GATES - GATE × 4 | text.vocab | Free | singleton | the gate name the code joins in |
| Seat row: seat name in Chinese - POSITION.term_zh - GOD·POSITION × 70 | text.vocab | Free | singleton |   |
| Seat row: parts of life the seat rules - POSITION.domains - GOD·POSITION × 70 | text.vocab | Free | singleton |   |
| Energy map: five shares - metric.element_share.percent - ELEMENT × 5 | metric | Free | singleton |   |
| Energy map: five shares - derived.percent_of_chart - no axis | derived | Free | singleton |   |
| Energy map: element mark of each share - icon.el - ELEMENT × 5 | icon | Free | singleton |   |
| Hour chip - tpl_hour_chip · pattern - TEMPLATED × 1 | text.template | Free |   |   |

Fixed, the same for every reader: 16 interface labels, 1 icon, 1 picture, 0 marks.

<a id="profile-hour-intro"></a>

### `profile.hour.intro` · Finding your hour: intro

Flow page · Free, Seeker, Advisor · 4 fields · component `ChartResonanceScreen`.

Note: Four fields of the hour finder's own words (code.ChartResonanceScreen.intro, B26 G4). Back is an interface label.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Eyebrow - code.ChartResonanceScreen.intro - TEMPLATED × 1 | text.template | Free |   |
| Title - code.ChartResonanceScreen.intro - TEMPLATED × 1 | text.template | Free |   |
| Opening paragraph - code.ChartResonanceScreen.intro - TEMPLATED × 1 | text.template | Free |   |
| Begin button - code.ChartResonanceScreen.intro - TEMPLATED × 1 | text.template | Free |   |

Fixed, the same for every reader: 1 interface label, 1 icon, 0 pictures, 0 marks.

<a id="profile-hour-question"></a>

### `profile.hour.question` · Finding your hour: question

Flow page · Free, Seeker, Advisor · 3 fields · component `ChartResonanceScreen`.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Question - code.ChartResonanceScreen.ROUNDS - TEMPLATED × 1 | text.vocab | Free |   |
| Answer options - code.ChartResonanceScreen.ROUNDS - TEMPLATED × 1 | text.vocab | Free |   |
| Round count - code.ChartResonanceScreen.intro - TEMPLATED × 1 | text.template | Free |   |

Fixed, the same for every reader: 1 interface label, 1 icon, 0 pictures, 0 marks.

<a id="profile-hour-result"></a>

### `profile.hour.result` · Finding your hour: result

Flow page · Free, Seeker, Advisor · 6 fields · component `ChartResonanceScreen`.

Note: Ruling 25: the eight fields the census read as labels are data. The result ranges over BRANCH 12.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Found hour: branch character - code.ChartResonanceScreen.HOURS - BRANCH × 12 | text.vocab | Free |   |
| Found hour: clock window - code.ChartResonanceScreen.HOURS - BRANCH × 12 | text.vocab | Free |   |
| Found hour: clock window - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 | text.template | Free |   |
| Confidence line - code.ChartResonanceScreen.confNote - TEMPLATED × 1 | text.reading | Free |   |
| Runner chips - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 | text.template | Free |   |
| Runner chips - code.ChartResonanceScreen.HOURS - BRANCH × 12 | text.vocab | Free |   |
| Add this hour button - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 | text.template | Free |   |
| Eyebrow - code.ChartResonanceScreen.result_templates - TEMPLATED × 1 | text.template | Free |   |

Fixed, the same for every reader: 1 interface label, 1 icon, 0 pictures, 0 marks.

<a id="profile-recovery"></a>

### `profile.recovery` · The password recovery sheet (from code, not walked)

Utility page · Free, Seeker, Advisor · 0 fields · component `PasswordRecoveryModal` · read from the component, not walked.

Note: Not walked: read from the component. No data field. Every string is an interface label.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 9 interface labels, 0 icons, 0 pictures, 0 marks.

## Upgrade · 3 pages, 7 fields

<a id="upgrade-ceremony"></a>

### `upgrade.ceremony` · The purchase ceremony (from code, not walked)

Art page · Free, Seeker, Advisor · 2 fields · component `CeremonyScreen` · read from the component, not walked.

Note: Not walked: it plays once after a purchase. Read from the component. The census missed its button and its hint, added here as labels.

**Singletons: the reader's own persistent data (2 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| Screen wash: colour of the Day Master element - derived.element_colour - ELEMENT × 5 | derived | Free |   |

Fixed, the same for every reader: 3 interface labels, 0 icons, 0 pictures, 0 marks.

<a id="upgrade-sheet"></a>

### `upgrade.sheet` · The upgrade sheet

Utility page · Free, Seeker, Advisor · 2 fields · component `UpgradeModalHost`.

Note: The heading is what the reader tapped to get here, a fixed string that each lock passes to openUpgrade. The three plan cards and their lists are fixed. The button of each card changes with the tier only. So the sheet holds two data items: the tick colour and, once, the email of the account.

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Feature ticks: colour of the Day Master element - derived.element_colour - ELEMENT × 5 | derived | Free | singleton |
| Resume card: the account email - derived.account_email - no axis | derived | Free |   |

Fixed, the same for every reader: 39 interface labels, 1 icon, 0 pictures, 0 marks.

<a id="upgrade-welcome"></a>

### `upgrade.welcome` · The returning Seeker welcome (plays after a purchase)

Art page · Free, Seeker, Advisor · 3 fields · component `WelcomeToSeekerScreen`.

Note: An art page. Its singletons are the seal and the name.

**Singletons: the reader's own persistent data (3 fields).**

| Field - Var - Axis × Count | Type | From | Marks |
|---|---|---|---|
| Day Master seal - image.stem_seal - STEM × 10 | image | Free |   |
| Welcome line: Day Master name - STEM.archetype_name - STEM × 10 | text.template | Free |   |
| Screen wash: colour of the Day Master element - derived.element_colour - ELEMENT × 5 | derived | Free |   |

Fixed, the same for every reader: 7 interface labels, 0 icons, 0 pictures, 0 marks.

## App shell · 2 pages, 0 fields

<a id="app-error"></a>

### `app.error` · The error screen (from code, not walked)

Utility page · Free, Seeker, Advisor · 0 fields · component `ErrorBoundary` · read from the component, not walked.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 4 interface labels, 0 icons, 0 pictures, 0 marks.

<a id="app-tabbar"></a>

### `app.tabbar` · The tab bar

Utility page · Free, Seeker, Advisor · 0 fields · component `ReadingTabBar` · a bar over other pages, never the page on screen.

No data field: every item on this page is fixed.

Fixed, the same for every reader: 0 interface labels, 5 icons, 0 pictures, 0 marks.
