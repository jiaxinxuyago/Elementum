# The data variable map: flags for the owner

Date 2026-12-04. Made by `work/2/merge/write_docs.py` from `work/2/datamap/`. The validator `work/2/validate.py` passes on the map these lists are made from.

The map holds 133 axes, 358 variables, 135 pages and 1,042 fields. 101 axes are new: 11 have content still to write, 76 are written and need only a name and a home, and 14 are parts or sets of outcomes. 217 fields home to a special family.

Read in this order: section 1 is the work to plan. Sections 2 and 3 need a name and a home and no writing. Section 4 lists the fields whose home is not a plain archetype family. Section 5 holds the other flags. Section 6 is every judgement call, with the choice not taken.

## 1. New axes with content still to write

A ruling asks for content keyed by each of these classes and it is not all written. Units missing are counted on the variables that wait. A line written again for each year sign is counted as the need of one sign.

### `GOD_DOMAIN_PERIOD_SIDE` × 60  (also a special family)

- Name: God by part of life, helping or heavy. Kind: compound.
- Members: GOD_DOMAIN × PERIOD_SIDE
- Basis: A god's period (a decade, a month, a day) read for one part of life it rules, as a period the chart welcomes or one that weighs on it.
- Why special: One of its parts is computed for the period (PERIOD_SIDE).
- Written today: 2 of its 3 variables are whole: `GOD.decade_lines`, `tpl_almanac · GOD · favours`.
- Missing: `tpl_almanac · GOD · month_line` (planned, CBR-2 A), GOD·DOMAIN·PERIOD_SIDE × 60: 60 of 60 units missing. Fields: almanac.month.lands.domains · Part of life: what the month favours

### `FAMILY_ENERGY_STATE` × 17  (also a special family)

- Name: Function by the state of its energy. Kind: computed.
- Members: FAMILY × ENERGY_STATE, less the cells cut
- Basis: A period's energy read by the function it is to the Day Master and by its state. The Day Master's own element takes its own three states, and the other four take the rest.
- Why special: Keyed by a computed state of a period (ENERGY_STATE).
- Written today: 10 of its 12 variables are whole: `tpl_almanac · ENERGY · day`, `tpl_almanac · ENERGY · month`, `tpl_almanac · ENERGY · year`, `tpl_chapters · ENERGY · year`, `tpl_year · feel`, `tpl_year · lived.feel`, `tpl_year · lived.makeup`, `tpl_year · lived.mantra` and 2 more.
- Missing: `tpl_almanac · ENERGY · day_portrait` (planned, UX7 A), FAMILY·ENERGY_STATE × 17: 34 of 34 units missing. Fields: almanac.day.sits.open · Day reading: what leads the day
- Missing: `tpl_almanac · ENERGY · month_portrait` (planned, UX7 A), FAMILY·ENERGY_STATE × 17: 34 of 34 units missing. Fields: almanac.month.sits.open · Month reading: what leads the month

### `DAY_MEASURE` × 5  (also a special family)

- Name: The five day measures. Kind: primitive.
- Members: drive, mood, stamina, closeness, mind
- Basis: Five measures of a day for this chart: Drive, Mood, Stamina, Intimacy, and the thread Instinct against Intellect. Read from the day's gods, its 十二长生 stage and its landings.
- Why special: A measure of a day against the chart, not a standing class of the chart.
- Written today: 4 of its 5 variables are whole: `metric.day_measure.level`, `icon.dm-measure`, `code.dayMetrics.facts`, `code.dayMetrics.labels`.
- Missing: `MEASURES.day_ask` (planned, CBR-1 A), DAY_MEASURE × 5: 5 of 5 units missing. No field yet: CBR-1 A: 5 ask lines. No slot is built on the day condition pages. It has no page until one is.

### `PAIR_MEASURE` × 7  (also a special family)

- Name: The seven pair measures. Kind: pair.
- Members: chemistry, comfort, trust, growth, lasting, gives, leads
- Basis: Seven measures of two charts together: Chemistry, Comfort, Trust, Growth, Lasting, and the threads Who gives and Who leads.
- Why special: Its home is two charts at once.
- Written today: 4 of its 5 variables are whole: `metric.pair_measure.level`, `icon.cm`, `code.compatMetrics.facts`, `code.compatMetrics.labels`.
- Missing: `MEASURES.pair_ask` (planned, CBR-1 A), PAIR_MEASURE × 7: 7 of 7 units missing. No field yet: CBR-1 A: 7 ask lines. No slot is built on the pair measure pages. It has no page until one is.

### `DOMAIN_MEASURE` × 3  (also a special family)

- Name: The three measures of a part of life. Kind: primitive.
- Members: weight, year, effort
- Basis: Three measures of one part of life: its weight (how many seats rule it), this year, and how it comes (the share of its seats held by energies to grow).
- Why special: Read from a function body, and one member is a reading of the year in progress.
- Written today: 1 of its 2 variables are whole: `metric.domain_measure.level`.
- Missing: `MEASURES.domain_ask` (planned, CBR-1 A), DOMAIN_MEASURE × 3: 3 of 3 units missing. Fields: guidance.domain.open · Measure ask line (planned)

### `FUNCTION_MEASURE_BAND` × 75  (also a special family)

- Name: Function measure by band (and side, for a trait). Kind: computed.
- Members: FUNCTION_MEASURE × LEVEL_BAND × DIRECTION, less the cells cut
- Basis: The grain of a written line for a function measure: a trait by its band and by whether the energy is one to grow or to release, a style thread by its three stands.
- Why special: Keyed by a computed outcome (ruling 9).
- Written today: 0 of its 1 variables are whole.
- Missing: `MEASURES.function_line` (planned, CBR-1 A), FUNCTION_MEASURE·BAND × 75: 75 of 75 units missing. Fields: reading.energy.fn.measures · Measure: the line for your level (planned)

### `DAY_MEASURE_BAND` × 15  (also a special family)

- Name: Day measure by band. Kind: computed.
- Members: drive=Drive_low, drive=Drive_mid, drive=Drive_high, mood=Mood_low, mood=Mood_mid, mood=Mood_high, stamina=Stamina_low, stamina=Stamina_mid, stamina=Stamina_high, closeness=Intimacy_low, closeness=Intimacy_mid, closeness=Intimacy_high, mind=Instinct vs Intellect_low, mind=Instinct vs Intellect_mid, mind=Instinct vs Intellect_high
- Basis: The grain of a written line for a day measure: four level measures by low, middle, high, and the thread by its three stands.
- Why special: Keyed by a computed outcome of a day (ruling 9).
- Written today: 0 of its 1 variables are whole.
- Missing: `MEASURES.day_line` (planned, CBR-1 A), DAY_MEASURE·BAND × 15: 30 of 30 units missing. Fields: almanac.day.cond.measures · Measure: its line (Drive), Measure: its line (Stamina, Intimacy, Instinct vs Intellect)

### `PAIR_MEASURE_BAND` × 21  (also a special family)

- Name: Pair measure by band. Kind: pair.
- Members: chemistry=Chemistry_low, chemistry=Chemistry_mid, chemistry=Chemistry_high, comfort=Comfort_low, comfort=Comfort_mid, comfort=Comfort_high, trust=Trust_low, trust=Trust_mid, trust=Trust_high, growth=Growth_low, growth=Growth_mid, growth=Growth_high, lasting=Lasting_low, lasting=Lasting_mid, lasting=Lasting_high, gives=Who gives_low, gives=Who gives_mid, gives=Who gives_high, leads=Who leads_low, leads=Who leads_mid, leads=Who leads_high
- Basis: The grain of a written line for a pair measure: five level measures by low, middle, high, and two threads by their three stands.
- Why special: Keyed by a computed outcome of two charts (rulings 8 and 9).
- Written today: 0 of its 1 variables are whole.
- Missing: `MEASURES.pair_line` (planned, CBR-1 A), PAIR_MEASURE·BAND × 21: 21 of 21 units missing. Fields: compat.meas.measure · Measure: its line

### `DOMAIN_MEASURE_BAND` × 9  (also a special family)

- Name: Domain measure by band. Kind: computed.
- Members: weight=Weight_low, weight=Weight_mid, weight=Weight_high, year=This year_low, year=This year_mid, year=This year_high, effort=How it comes_low, effort=How it comes_mid, effort=How it comes_high
- Basis: The grain of a written line for a measure of a part of life: three measures by three bands.
- Why special: Keyed by a computed outcome (ruling 9).
- Written today: 0 of its 1 variables are whole.
- Missing: `MEASURES.domain_line` (planned, CBR-1 A), DOMAIN_MEASURE·BAND × 9: 9 of 9 units missing. Fields: guidance.domain.open · Measure line (planned)

### `JIAZI` × 60  (also a special family)

- Name: The sixty signs. Kind: calendar.
- Members: no list constant in code. The count is lcm(10, 12) = 60. VARY_CARDINALITY.annualPillar = 60. tpl_year holds written units for these year signs: (丁未, 丙午, 乙巳)
- Basis: 六十甲子: stems and branches step together, so a year, a month, a day or an hour carries one of sixty signs. The year reading is written once a year sign.
- Why special: A calendar class, not a chart class: one sign is due each year, and three are written (乙巳 lived, 丙午, 丁未). Due next (ruling 37): by 4 February 2027 the Fire Horse year 丙午 in its lived form and the Fire Goat painting. By 1 July 2027 the Earth Monkey year 戊申, which the year switch offers from that day. Until each is written a Seeker or Advisor who picks that year meets the older year layout.
- Written today: 14 of its 17 variables are whole: `tpl_year · animal`, `tpl_year · closing`, `tpl_year · feel`, `tpl_year · lived.animal`, `tpl_year · lived.closing`, `tpl_year · lived.feel`, `tpl_year · lived.makeup`, `tpl_year · lived.mantra` and 6 more.
- Missing: `tpl_year · tease` (partial, ruling 24), JIAZI × 60: 4 of 120 written. One sign is due a year. Fields: almanac.year.energy.signs · Two signs teaser / almanac.year.measures.open · Teaser for the rest of the year
- Missing: `tpl_year · title.animal` (partial, ruling 24), JIAZI × 60: 3 of 60 written. One sign is due a year. Fields: almanac.year · Zodiac tile: headline / almanac.year.energy.close · Next row: headline of the zodiac reading / almanac.year.energy.signs · Next row: headline of the zodiac reading / almanac.year.zodiac.animal · Section heading / almanac.year.zodiac.open · Contents: section titles under each part
- Missing: `image.year_sign` (partial, ASR-3 A), JIAZI × 60: 1 of 60 written. One sign is due a year. Fields: almanac.hub · Year tile: painting / almanac.year · Zodiac tile: painting of the year / almanac.year.zodiac.open · Painting of the year
- Written again each year sign: 12 variables, 92 units for a sign in progress and 92 for its lived form. Signs written today: 丙午, 丁未 for the year in progress or ahead. Due next: By 4 February 2027 the lived form of 丙午 and the Fire Goat painting. By 1 July 2027 the year after, 戊申 (rulings 24 and 37).

### `WORLD_YEAR` × 9  (also a special family)

- Name: The years with a world hexagram. Kind: calendar.
- Members: 2024, 2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032
- Basis: The world's hexagram for a year, entered by hand for 2024 to 2032. One a year.
- Why special: A calendar class that grows: one entry a year, nine entered.
- Written today: 1 of its 5 variables are whole: `metric.year_hexagram.world`.
- Missing: `tpl_year · lived.world` (partial, ruling 24), WORLD_YEAR × 9: 10 of 90 written. One entry is due a year. Fields: almanac.year.energy.signs · World’s sign: part paragraph
- Missing: `tpl_year · lived.worldname` (partial, ruling 24), WORLD_YEAR × 9: 1 of 9 written. One entry is due a year. Fields: almanac.year.energy.open · Contents: section titles under each part / almanac.year.energy.signs · Sign box: sign name
- Missing: `tpl_year · world` (partial, ruling 24), WORLD_YEAR × 9: 20 of 90 written. One entry is due a year. Fields: almanac.year.energy.signs · World’s sign: part paragraph
- Missing: `tpl_year · worldname` (partial, ruling 24), WORLD_YEAR × 9: 2 of 9 written. One entry is due a year. Fields: almanac.year.energy.open · Contents: section titles under each part / almanac.year.energy.signs · Sign box: sign name

Units to write on chart classes, all planned variables: 328. The year sign classes add the need of one sign a year (see `SUMMARY.md`).

## 2. New axes that are written and need only a name and a home

Each class below has variables keyed by it and nothing waits to be written. The content lives inside a `TEMPLATED` file or in code, or is a mark the engine works out. (S) marks a special family.

Five compounds are new by ruling 55: their content is written and drawn, and it sits today inside the folder of a coarser class, so none has a home of its own. `ELEMENT_GOD_DIRECTION` × 100 is held in the folder `ELEMENT_GOD`. `ELEMENT_PAIR_CARRY_STATE` × 115 is held in the folder `ELEMENT_PAIR`. `GOD_DOMAIN_PERIOD_SIDE` × 60 is held in the folder `GOD` (it is in section 1, since a planned line is keyed by it). `GOD_POSITION_DOMAIN` × 160 is held in the folder `POSITION`. `TG_PAIRING_DOMAIN` × 18 is held in the folder `TG_PATTERN`.

| Axis | Count | Kind | Variables | Folder that holds it today | Where the content lives | Pages |
|---|---|---|---|---|---|---|
| `POLARITY` | 2 | primitive | 2 | none | icon drawn inside a component, code components/dashboard/tabs/ProfileScreen.jsx | 6: revelation.naming, reading.daymaster.edge and more |
| `BRANCH` | 12 | primitive | 1 | none | code components/dashboard/ChartResonanceScreen.jsx | 1: profile.hour.result |
| `POLE` | 3 | primitive | 4 | none | station TEMPLATED/tpl_year.json, code components/journey/MergedViews.jsx, code components/dashboard/almanac/AlmanacViews.jsx | 9: almanac.year.energy.close, reading.catalogue and more |
| `DIRECTION` | 2 | primitive | 1 | none | icon icons/readingIcons.js | 18: reading.catalogue, reading.daymaster.five and more |
| `VOLUME` | 5 | primitive | 1 | none | station TEMPLATED/tpl_now_line.json | 1: reading.dm.energies |
| `GATE` | 4 | primitive | 7 | none | station TEMPLATED/tpl_almanac.json, station TEMPLATED/tpl_year.json, asset /concept-arts/sections/chapter_{gate}.png and 2 more | 21: almanac.day.sits.open, almanac.year.measures.domain and more |
| `DOMAIN` | 8 | primitive | 11 | none | station TEMPLATED/tpl_domains.json, station TEMPLATED/tpl_year.json, code engine/almanac/index.js and 5 more | 21: guidance.domain.how, guidance.domain.open and more |
| `STAR` | 19 | primitive | 8 | none | station TEMPLATED/tpl_stars.json, station TEMPLATED/tpl_year.json, code components/reading/depthResolve.js and 1 more | 8: guidance.stars.guests, guidance.stars.years and more |
| `STAR_KIND` | 2 | primitive | 1 | none | station TEMPLATED/tpl_stars.json | 1: guidance.stars.guests |
| `STAR_FAMILY` (S) | 8 | primitive | 1 | none | asset /concept-arts/sections/star_{family}.png | 2: guidance.hub, guidance.stars.guests |
| `STRUCTURE` | 11 | primitive | 2 | none | station TEMPLATED/tpl_depth.json, code engine/depth/chartDepth.js | 4: guidance.blueprint.open, guidance.hub and more |
| `STRUCTURE_STATUS` | 3 | primitive | 1 | none | code components/reading/depthResolve.js | 1: guidance.blueprint.structure |
| `BOND` | 6 | primitive | 2 | none | code components/reading/depthResolve.js, code components/journey/BlueprintFigures.jsx | 1: guidance.blueprint.pairings |
| `LIFE_STAGE` | 12 | primitive | 1 | none | code engine/dayMetrics.js | 2: almanac.day.cond.why.1, almanac.day.cond.why.2 |
| `HEXAGRAM` (S) | 64 | computed | 4 | none | station TEMPLATED/tpl_year.json, code engine/almanac/heluo.js | 2: almanac.year.energy.signs, almanac.year.energy.open |
| `ELEMENT_PAIR_OTHER` | 20 | compound | 1 | none | station TEMPLATED/tpl_ladder.json | 3: reading.daymaster.five, reading.energy and more |
| `ELEMENT_GOD_DIRECTION` | 100 | compound | 2 | ELEMENT_GOD | station ELEMENT_GOD/*.json | 4: revelation.story.energy, reading.energy and more |
| `ELEMENT_PAIR_CARRY_STATE` (S) | 115 | compound | 2 | ELEMENT_PAIR | station ELEMENT_PAIR/*.json | 1: reading.energy.fn.remedy |
| `STEM_ELEMENT` | 50 | compound | 1 | none | asset /concept-arts/pairs/strip_{py}_{el}.png | 11: revelation.story.energy, reading.daymaster.five and more |
| `ELEMENT_POLARITY` | 10 | compound | 1 | none | asset /concept-arts/energy/hero_{el}_{yang|yin}.png | 6: almanac.hub, almanac.month.sits.open and more |
| `STEM_MONTH` | 120 | compound | 2 | none | station TEMPLATED/tpl_depth.json, code engine/depth/season.js | 1: guidance.blueprint.season |
| `GOD_DOMAIN` | 30 | compound | 3 | none | station TEMPLATED/tpl_depth.json, station TEMPLATED/tpl_year.json | 2: guidance.domain.year, almanac.year.measures.domain |
| `GOD_POSITION_DOMAIN` | 160 | compound | 1 | POSITION | station POSITION/*.json | 4: guidance.domain.how, guidance.domain.open and more |
| `TG_PAIRING_DOMAIN` | 18 | compound | 1 | TG_PATTERN | station TG_PATTERN/*.json | 1: guidance.domain.how |
| `STAR_GATE` | 68 | compound | 1 | none | station TEMPLATED/tpl_stars.json | 1: guidance.stars.guests |
| `GOD_SHOWN` (S) | 30 | compound | 1 | none | station TEMPLATED/tpl_depth.json | 1: guidance.blueprint.season |
| `GOD_SEEN_KIND` | 20 | compound | 1 | none | station TEMPLATED/tpl_depth.json | 2: guidance.blueprint.seen, guidance.blueprint.unseen |
| `DOMAIN_GATE` | 21 | compound | 1 | none | station TEMPLATED/tpl_domains.json | 1: guidance.domain.seats |
| `FAMILY_VOLUME` | 25 | compound | 1 | none | station TEMPLATED/tpl_ladder.json | 2: reading.daymaster.five, reading.energy.own.hold |
| `FAMILY_LEVEL_BAND` (S) | 15 | compound | 1 | none | station TEMPLATED/tpl_ladder.json | 2: reading.daymaster.five, reading.energy.own.hold |
| `FAMILY_POLE` | 15 | compound | 1 | none | station TEMPLATED/tpl_ladder.json | 6: revelation.story.rx, reading.daymaster.five and more |
| `FAMILY_BRIDGE` (S) | 10 | compound | 1 | none | station TEMPLATED/tpl_ladder.json | 6: revelation.story.rx, reading.daymaster.five and more |
| `FAMILY_DIRECTION` | 10 | compound | 3 | none | station TEMPLATED/tpl_almanac.json, station TEMPLATED/tpl_chapters.json | 7: almanac.day.sits.open, almanac.month.sits.open and more |
| `FAMILY_GATE_DIRECTION` | 40 | compound | 1 | none | station TEMPLATED/tpl_chapters.json | 3: guidance.chapters.board, guidance.chapters.chapter and more |
| `FAMILY_DOMAIN_DIRECTION` | 80 | compound | 2 | none | station TEMPLATED/tpl_chapters.json | 4: guidance.chapters.board, guidance.chapters.decade and more |
| `CONDITION_FAMILY` | 12 | compound | 1 | none | station TEMPLATED/tpl_now_line.json | 1: reading.dm.energies |
| `LEVEL` (S) | 5 | computed | 1 | none | code components/journey/MetricBars.jsx | 3: reading.energy.fn.measures, almanac.day.cond.measures and more |
| `THREAD_STAND` (S) | 5 | computed | 1 | none | code components/dashboard/tabs/CompatB1.jsx | 1: compat.meas.measure |
| `LIFT` (S) | 5 | computed | 1 | none | code components/dashboard/almanac/almanacResolve.js | 7: guidance.chapters.chapter, almanac.day and more |
| `FAMILY_PERIOD_POLE` (S) | 13 | computed | 3 | none | station TEMPLATED/tpl_almanac.json, station TEMPLATED/tpl_year.json | 6: almanac.day, almanac.day.sits.week and more |
| `GROUND` (S) | 5 | computed | 1 | none | station TEMPLATED/tpl_almanac.json | 2: almanac.day.sits.work.energy, almanac.month.sits.work.energy |
| `GROUND_DIRECTION` (S) | 10 | computed | 1 | none | station TEMPLATED/tpl_chapters.json | 3: guidance.chapters.board, guidance.chapters.chapter and more |
| `NEED_STATE` (S) | 7 | computed | 1 | none | station TEMPLATED/tpl_type.json | 2: reading.catalogue, reading.daymaster.type |
| `BRIDGE` (S) | 2 | computed | 1 | none | station TEMPLATED/tpl_ladder.json | 5: revelation.story.rx, reading.daymaster.five and more |
| `STRENGTH_TEST_OUTCOME` (S) | 4 | computed | 1 | none | station TEMPLATED/tpl_codex_tests.json | 1: reading.dm.run |
| `TEST_RESULT` (S) | 3 | computed | 3 | none | station TEMPLATED/tpl_codex_tests.json | 1: reading.dm.run |
| `STRUCTURE_RULE` (S) | 9 | computed | 1 | none | station TEMPLATED/tpl_depth.json | 1: guidance.blueprint.structure |
| `STRUCTURE_STATE` (S) | 87 | computed | 1 | none | station TEMPLATED/tpl_depth.json | 1: guidance.blueprint.structure |
| `SHOWN` (S) | 3 | computed | 1 | none | code components/reading/depthResolve.js | 1: guidance.blueprint.season |
| `BOND_GATE_SET` (S) | 41 | computed | 1 | none | station TEMPLATED/tpl_depth.json | 1: guidance.blueprint.pairings |
| `YEAR_REACTION` (S) | 14 | computed | 1 | none | code engine/almanac/yearReactions.js | 1: almanac.year.energy.reactions |
| `YEAR_REACTION_FAMILY` (S) | 22 | computed | 2 | none | station TEMPLATED/tpl_year.json | 2: almanac.year.energy.open, almanac.year.energy.reactions |
| `YEAR_REACTION_FAMILY_STRENGTH` (S) | 42 | computed | 2 | none | station TEMPLATED/tpl_year.json | 1: almanac.year.energy.reactions |
| `MEET_KIND` (S) | 4 | computed | 4 | none | station TEMPLATED/tpl_year.json | 2: almanac.year.zodiac.meetings, almanac.year.zodiac.open |
| `TURN_KIND_POLE` (S) | 9 | computed | 2 | none | station TEMPLATED/tpl_year.json | 1: almanac.year.zodiac.turns |
| `DOMAIN_STATE` (S) | 4 | computed | 1 | none | code components/dashboard/almanac/AlmanacViews.jsx | 8: guidance.domain.open, almanac.day.sits.lands and more |
| `EVENT_KIND` (S) | 6 | computed | 2 | none | code components/reading/chaptersResolve.js, code engine/almanac/index.js | 5: guidance.chapters.decade, guidance.chapters.years and more |
| `EVENT_KIND_GATE` (S) | 24 | computed | 6 | none | station TEMPLATED/tpl_almanac.json, station TEMPLATED/tpl_chapters.json, station TEMPLATED/tpl_depth.json and 1 more | 10: almanac.day.cond.measures, almanac.day.sits.lands and more |
| `LANDING` (S) | 25 | computed | 2 | none | station TEMPLATED/tpl_year.json | 1: almanac.year.zodiac.animal |
| `LEAD_KIND` (S) | 12 | computed | 1 | none | code engine/almanac/index.js | 2: almanac.day.sits.work.land, almanac.month.sits.work.land |
| `PILLAR_ECHO` (S) | 2 | computed | 1 | none | station TEMPLATED/tpl_almanac.json | 2: almanac.day, almanac.day.sits.open |
| `PERIOD_LEAD` (S) | 37 | computed | 1 | none | station TEMPLATED/tpl_almanac.json | 5: almanac.day, almanac.day.sits.week and more |
| `MARK` (S) | 5 | computed | 2 | none | station TEMPLATED/tpl_almanac.json | 2: almanac.day, almanac.day.sits.open |
| `STAR_DAY` (S) | 8 | computed | 1 | none | station TEMPLATED/tpl_almanac.json | 2: almanac.day, almanac.day.sits.open |
| `DAY_SIGN` (S) | 8 | computed | 1 | none | icon icons/readingIcons.js | 4: almanac.day.sits.week, almanac.day.sits.work.land and more |
| `TIE` (S) | 7 | pair | 1 | none | code engine/compatMetrics.js | 3: almanac.day.cond.why.1, almanac.day.cond.why.2 and more |
| `ANIMAL` (S) | 12 | calendar | 1 | none | code engine/almanac/yearSign.js | 1: almanac.year |
| `PERIOD` (S) | 3 | calendar | 2 | none | code engine/almanac/index.js, code engine/functionMetrics.js | 7: almanac.day.sits.work.energy, almanac.month.sits.work.energy and more |
| `TIME_SPAN` (S) | 5 | calendar | 1 | none | code engine/almanac/index.js | 13: guidance.chapters.board, guidance.chapters.chapter and more |
| `LUNAR_SIDE` (S) | 2 | calendar | 2 | none | station TEMPLATED/tpl_year.json | 1: almanac.year.zodiac.open |
| `ELEMENT_PAIR_UNORDERED` (S) | 15 | pair | 1 | none | station TEMPLATED/tpl_compat.json | 7: compat.door, compat.fit.open and more |
| `PAIR_RELATION` (S) | 5 | pair | 2 | none | station TEMPLATED/tpl_compat.json, code components/dashboard/tabs/CompatB1.jsx | 3: compat.fit.reading, compat.fit.open and more |
| `COMPAT_ART` (S) | 11 | pair | 1 | none | asset /concept-arts/sections/compat_{a}_{b}.png | 4: compat.fit.open, compat.fit.reading and more |
| `CHART` | 1 | primitive | 7 | none | code engine/energyRoles.js, code engine/calculator.js, code engine/depth/stars.js and 4 more | 14: revelation.story.cond, reading.dm.run and more |
| `PAIR` (S) | 1 | pair | 2 | none | code engine/compatMetrics.js, code engine/compatibility.js | 3: compat.door, compat.reveal and more |
| `CODEX_ENTRY` (S) | 8 | primitive | 3 | none | code components/dashboard/CodexScreen.jsx, code components/dashboard/almanac/AlmanacViews.jsx | 4: codex.entry, codex.hub and more |

## 3. Parts and sets

No variable is keyed by these alone. Each is a part of a compound or a set of outcomes a metric shows. They need a name in the axis catalogue and nothing else.

- `STRENGTH` × 2: Strong or weak. Part of YEAR_REACTION_FAMILY_STRENGTH.
- `ROLE` × 5: The role of an energy. A set of outcomes.
- `TRIGRAM` × 8: The eight trigrams. A set of outcomes.
- `LEVEL_BAND` × 3 (S): Low, middle, high. Part of FAMILY_LEVEL_BAND, FUNCTION_MEASURE_BAND, DAY_MEASURE_BAND, PAIR_MEASURE_BAND, DOMAIN_MEASURE_BAND.
- `ENERGY_STATE` × 7 (S): The state of a period's energy. Part of FAMILY_ENERGY_STATE.
- `PERIOD_SIDE` × 2 (S): A period that helps or weighs. Part of GOD_DOMAIN_PERIOD_SIDE.
- `CARRY_STATE` × 8 (S): The carry states of an energy. Part of ELEMENT_PAIR_CARRY_STATE.
- `BREAKER` × 16 (S): What breaks or strains a structure. Part of STRUCTURE_STATE.
- `BREAKER_DETAIL` × 12 (S): The path that formed a structure. Part of STRUCTURE_STATE.
- `SEEN_KIND` × 2 (S): Seen plainly or carried inside. Part of GOD_SEEN_KIND.
- `GATE_SET` × 11 (S): The gates a bond joins. Part of BOND_GATE_SET.
- `TURN_KIND` × 3 (S): The three turning months of a year. Part of TURN_KIND_POLE.
- `SOLAR_TERM` × 12 (S): The twelve month-opening terms. A set of outcomes.
- `STAR_ARRIVAL_PERIOD` × 2 (S): A star that arrives with a decade or a year. A set of outcomes.

## 4. Fields that home to a special family

217 fields draw a variable whose home is not a plain archetype family: a class of the calendar, of two charts at once, or an outcome the engine works out. The table groups them by family with the reason. The appendix at the end of this file lists every field, page by page.

| Family | Count | Kind | Fields | Pages | Why it is special |
|---|---|---|---|---|---|
| **Keyed by the calendar** | | | | | |
| `JIAZI` | 60 | calendar | 33 | 16 | A calendar class, not a chart class: one sign is due each year, and three are written (乙巳 lived, 丙午, 丁未). Due next (ruling 37): by 4 February 2027 the Fire Horse year 丙午 in its lived form and the Fire Goat painting. By 1 July 2027 the Earth Monkey year 戊申, which the year switch offers from that day. Until each is written a Seeker or Advisor who picks that year meets the older year layout. |
| `ANIMAL` | 12 | calendar | 1 | 1 | A calendar sign of the year, not of the chart. |
| `WORLD_YEAR` | 9 | calendar | 4 | 2 | A calendar class that grows: one entry a year, nine entered. |
| `PERIOD` | 3 | calendar | 9 | 7 | A calendar horizon, not a chart class. Where one archetype is written for a day and for a month, it is a form. |
| `TIME_SPAN` | 5 | calendar | 18 | 13 | A span of the calendar set against the chart, not a chart class. Nothing is written for it: the lift is a metric. |
| `LUNAR_SIDE` | 2 | calendar | 1 | 1 | A calendar fact of the year. |
| **Keyed by two charts at once** | | | | | |
| `TIE` | 7 | pair | 3 | 3 | Its home is two charts at once. |
| `PAIR_MEASURE` | 7 | pair | 12 | 4 | Its home is two charts at once. |
| `PAIR_MEASURE_BAND` | 21 | pair | 1 | 1 | Keyed by a computed outcome of two charts (rulings 8 and 9). |
| `ELEMENT_PAIR_UNORDERED` | 15 | pair | 11 | 7 | Its home is two charts at once (ruling 8). |
| `PAIR_RELATION` | 5 | pair | 3 | 3 | Its home is two charts at once (ruling 8). |
| `COMPAT_ART` | 11 | pair | 4 | 4 | Its home is two charts at once (ruling 8). |
| `PAIR` | 1 | pair | 4 | 3 | Its home is two charts at once (rulings 8 and 46). |
| **Keyed by an outcome the engine works out** | | | | | |
| `HEXAGRAM` | 64 | computed | 5 | 2 | Keyed by an outcome the engine works out from the chart and the year, not by a standing class of the chart. |
| `LEVEL` | 5 | computed | 3 | 3 | A computed outcome: the level a measure takes for this chart, this day or this pair. |
| `THREAD_STAND` | 5 | computed | 1 | 1 | A computed outcome: where a thread measure stands. |
| `LIFT` | 5 | computed | 7 | 7 | A computed outcome of a period read against the chart. |
| `FAMILY_ENERGY_STATE` | 17 | computed | 10 | 8 | Keyed by a computed state of a period (ENERGY_STATE). |
| `FAMILY_PERIOD_POLE` | 13 | computed | 8 | 6 | Computed for a period, not a standing class of the chart. |
| `GROUND` | 5 | computed | 2 | 2 | Computed from a period's own stem and branch. |
| `GROUND_DIRECTION` | 10 | computed | 3 | 3 | One of its parts is computed (GROUND). |
| `NEED_STATE` | 7 | computed | 2 | 2 | A computed state (ruling 23). |
| `BRIDGE` | 2 | computed | 5 | 5 | A computed case (ruling 23). |
| `STRENGTH_TEST_OUTCOME` | 4 | computed | 1 | 1 | A computed outcome (ruling 23). |
| `TEST_RESULT` | 3 | computed | 1 | 1 | A computed outcome (ruling 23). |
| `STRUCTURE_RULE` | 9 | computed | 1 | 1 | A computed outcome of the structure rule. |
| `STRUCTURE_STATE` | 87 | computed | 1 | 1 | Keyed by a computed outcome of the structure rules. |
| `SHOWN` | 3 | computed | 2 | 1 | A computed state. |
| `BOND_GATE_SET` | 41 | computed | 1 | 1 | One of its parts is computed (GATE_SET). |
| `YEAR_REACTION` | 14 | computed | 1 | 1 | Computed from the year's stem against the chart. |
| `YEAR_REACTION_FAMILY` | 22 | computed | 2 | 2 | Computed from the year against the chart. |
| `YEAR_REACTION_FAMILY_STRENGTH` | 42 | computed | 1 | 1 | Computed from the year against the chart. |
| `MEET_KIND` | 4 | computed | 3 | 2 | Computed from the year's sign against the chart. |
| `TURN_KIND_POLE` | 9 | computed | 1 | 1 | Computed for a year. |
| `DOMAIN_STATE` | 4 | computed | 8 | 8 | Computed from a period against the chart. |
| `EVENT_KIND` | 6 | computed | 5 | 5 | Computed from a period's branch against the chart. |
| `EVENT_KIND_GATE` | 24 | computed | 10 | 10 | Computed from a period against the chart. |
| `LANDING` | 25 | computed | 1 | 1 | Computed from a period against the chart. |
| `LEAD_KIND` | 12 | computed | 2 | 2 | Computed from a period against the chart. |
| `PILLAR_ECHO` | 2 | computed | 2 | 2 | Computed from a day against the chart. |
| `PERIOD_LEAD` | 37 | computed | 7 | 5 | Computed from a day against the chart. |
| `MARK` | 5 | computed | 2 | 2 | A calendar event of one reader. |
| `STAR_DAY` | 8 | computed | 2 | 2 | Computed from a day against the chart. |
| `DAY_SIGN` | 8 | computed | 4 | 4 | Keyed by a day's computed lead. |
| `FUNCTION_MEASURE_BAND` | 75 | computed | 1 | 1 | Keyed by a computed outcome (ruling 9). |
| `DAY_MEASURE_BAND` | 15 | computed | 2 | 1 | Keyed by a computed outcome of a day (ruling 9). |
| `DOMAIN_MEASURE_BAND` | 9 | computed | 1 | 1 | Keyed by a computed outcome (ruling 9). |
| **Other** | | | | | |
| `STAR_FAMILY` | 8 | primitive | 2 | 2 | Its true home is a judgement call: the grouping was made for the paintings, and a star reads by STAR in every text. |
| `ELEMENT_PAIR_CARRY_STATE` | 115 | compound | 1 | 1 | One of its parts is a computed state (CARRY_STATE). |
| `GOD_DOMAIN_PERIOD_SIDE` | 60 | compound | 4 | 4 | One of its parts is computed for the period (PERIOD_SIDE). |
| `GOD_SHOWN` | 30 | compound | 1 | 1 | One of its parts is a computed state (SHOWN). |
| `FAMILY_LEVEL_BAND` | 15 | compound | 2 | 2 | One of its parts is a computed outcome (LEVEL_BAND). |
| `FAMILY_BRIDGE` | 10 | compound | 6 | 6 | One of its parts is a computed case (BRIDGE). |
| `DAY_MEASURE` | 5 | primitive | 13 | 5 | A measure of a day against the chart, not a standing class of the chart. |
| `DOMAIN_MEASURE` | 3 | primitive | 4 | 1 | Read from a function body, and one member is a reading of the year in progress. |
| `CODEX_ENTRY` | 8 | primitive | 10 | 4 | A fixed list of entries that can grow, not a class of archetypes. |

## 5. The other flags

### AXIS_CHANGED

An axis whose count or name in the older map (REA_01, REA_03, the contract file) differs from what the code does. The flag sits on the axis and on its variables. Fields do not carry it.

- `FAMILY` × 5 (live): REA_01 names the five as Core, Root, Drive, Voice, Duty and calls the class retired from live surfaces. The code keys them five ways (K2_FUNCTIONS, FAMILY_FN, RELATION_LABELS, FN_OF_FAMILY, the chartDepth FAMILY map) and every page of the new design draws them as the five functions. Variables: 14.
- `CONDITION` × 3 (live): REA_01 and REA_03 give CONDITION ×3 (+2). The code has two classes, CONDITION 3 and REMEDY 2, and the folder CONDITION holds both (ruling 2). Variables: 10.
- `REMEDY` × 2 (live): REA_01 and REA_03 give the two remedies as (+2) under CONDITION. The code has them as a class of their own (journeyData.js APPROACH), and the map records REMEDY as its own axis (ruling 2). Variables: 2.
- `DOMAIN` × 8 (live): The contract file gives lifeDomain 4 and the Self-Report has its own 5. The engine and every live page use these 8 (ruling D). Variables: 11.
- `TG_PAIRING` × 9 (live): REA_01 and the folder call it TG·PATTERN ×9. The contract file gives tgPattern ×5, which is a different and obsolete class (CHART_PATTERN). The map names this one TG_PAIRING (ruling D). Variables: 4.
- `GOD_POSITION` × 70 (live): REA_03 section 1 gives POSITION ×7. The folder POSITION holds 70 files, god by seat. The map names the compound GOD_POSITION and keeps POSITION for the seven seats (ruling 1). Variables: 3.
- `TEMPLATED` × 1 (live): REA_01 gives TEMPLATED ×21 and REA_03 section 2.3 about 41. The folder holds 34 files and 181 templates and unit families, and _ORDER.json lists 29 of the 34. Variables: 75.
- `STEM_BAND_PATTERN` × 150 (obsolete): REA_01 and REA_03 still name STEM·BAND·PATTERN ×150. The folder is held and empty, no pattern grain is left in code and nothing reads it (ruling 13). Variables: 0.
- `CHART_PATTERN` × 5 (obsolete): The contract file calls it tgPattern ×5. No content is keyed by it. It is not TG_PAIRING. Variables: 0.
- `SCHEMA_LIFE_DOMAIN` × 4 (obsolete): The contract file gives lifeDomain 4. The engine has DOMAIN 8. Variables: 0.

### NO_DOOR

78 rows of the obsolete list are written content that no page of the new design opens. By status: written_no_page 63, old_design_only 14, parked_by_ruling 1. No variable of the map carries this flag. The rows are in `datamap/obsolete.json`.

The largest, by units: `code.archetypeSource.STEM_CARD_DATA` 307, `code.archetypeSource.TG_CARD_DATA` 247, `POSITION.domain_readings` 160, `ELEMENT_GOD.k2_domain_readings` 150, `POSITION.defline` 70, `POSITION.reading` 70, `POSITION.teaser` 70, `POSITION.relations` 70, `POSITION.turn_catalyst` 70, `POSITION.turn_friction` 70, `POSITION.shadow_line` 70, `POSITION.health_line` 70.

### NOT_IN_STATION

88 variables are text a reader sees (or the Mentor is sent) that lives in code and has no station file, or whose station twin no code reads. 1,067 units. The rule since 2026-11-29 is that every line a reader sees comes from the station. This task records where each lives and moves nothing.

| Variable | Axis × count | Units | Status | Code home | Pages |
|---|---|---|---|---|---|
| `POSITION.term` | GOD·POSITION × 70 | 70 | live | content/positions.js | 4 |
| `POSITION.term_zh` | GOD·POSITION × 70 | 70 | live | content/positions.js | 1 |
| `POSITION.slot_zh` | POSITION × 7 | 7 | live | content/positions.js | 1 |
| `code.journeyData.REL_HEAD_FALLBACK` | FAMILY × 5 | 5 | dormant | components/journey/journeyData.js | 0 |
| `tpl_hour_chip · pattern` | TEMPLATED × 1 | 1 | live | components/reading/ReadingPillarChartCard.jsx | 1 |
| `tpl_relation_row · pattern` | TEMPLATED × 1 | 1 | live | components/journey/LadderViews.jsx (and 5 more) | 7 |
| `code.CodexScreen.ENTRIES` | CODEX_ENTRY × 8 | 40 | live | components/dashboard/CodexScreen.jsx | 2 |
| `code.journeyData.words_sheet` | TEMPLATED × 1 | 8 | live | components/journey/journeyData.js | 1 |
| `code.depthResolve.GLOSS` | GOD × 10 | 10 | dormant | components/reading/depthResolve.js | 0 |
| `code.depthResolve.STAR_GLOSS` | STAR × 19 | 19 | dormant | components/reading/depthResolve.js | 0 |
| `code.dayMetrics.STAGE_EN` | LIFE_STAGE × 12 | 12 | live | engine/dayMetrics.js | 2 |
| `code.dayMetrics.facts` | DAY_MEASURE × 5 | 142 | live | engine/dayMetrics.js | 2 |
| `code.compatMetrics.facts` | PAIR_MEASURE × 7 | 53 | live | engine/compatMetrics.js | 2 |
| `code.CompatB1.WHERE` | THREAD_STAND × 5 | 5 | live | components/dashboard/tabs/CompatB1.jsx | 1 |
| `code.almanacResolve.LIFT_WORD` | LIFT × 5 | 5 | live | components/dashboard/almanac/almanacResolve.js (and 1 more) | 7 |
| `code.compatMetrics.TIE_WORD` | TIE × 7 | 7 | live | engine/compatMetrics.js (and 1 more) | 3 |
| `code.MetricBars.stand_words` | LEVEL × 5 | 5 | live | components/journey/MetricBars.jsx (and 2 more) | 3 |
| `code.chartDepth.STRUCTURE_NAME` | STRUCTURE × 11 | 22 | live | engine/depth/chartDepth.js | 4 |
| `code.stars.STARS` | STAR × 19 | 38 | live | engine/depth/stars.js | 7 |
| `code.positions.GATES` | GATE × 4 | 16 | live | content/positions.js (and 7 more) | 19 |
| `code.depthResolve.stars_claim` | TEMPLATED × 1 | 1 | live | components/reading/depthResolve.js | 6 |
| `code.chaptersResolve.claim` | TEMPLATED × 1 | 1 | live | components/reading/chaptersResolve.js | 1 |
| `code.dailyGuidance.RELATIONS` | FAMILY × 5 | 40 | live | content/dailyGuidance.js | 1 |
| `code.facesContent.PERSONA_READING` | GOD × 10 | 50 | live | content/reading/facesContent.js | 1 |
| `code.archetypeSource.STEM_CARD_DATA.elementIntro` | STEM × 10 | 20 | live | content/archetypeSource.js | 1 |
| `code.k2.K2_FUNCTIONS` | FAMILY × 5 | 5 | live | content/k2.js (and 1 more) | 29 |
| `code.MergedViews.pillOf` | POLE × 3 | 3 | live | components/journey/MergedViews.jsx (and 2 more) | 6 |
| `code.journeyData.EL_HZ` | ELEMENT × 5 | 5 | live | components/journey/journeyData.js (and 2 more) | 2 |
| `code.RunSequence.body_mind_line` | TEMPLATED × 1 | 1 | live | components/journey/RunSequence.jsx | 1 |
| `code.DomainsViews.claim` | TEMPLATED × 1 | 1 | live | components/journey/DomainsViews.jsx (and 3 more) | 2 |
| `code.EnergyJourney.RelationMark` | FAMILY × 5 | 5 | live | components/journey/EnergyJourney.jsx | 3 |
| `code.journeyData.mechTitle` | TEMPLATED × 1 | 2 | live | components/journey/journeyData.js | 1 |
| `code.V5Views.AcrossChart` | TEMPLATED × 1 | 3 | live | components/journey/V5Views.jsx | 1 |
| `code.archetypeSchema.ELEMENTS` | ELEMENT × 5 | 5 | live | contract/archetypeSchema.js (and 2 more) | 61 |
| `code.positions.DOMAIN_TAXONOMY` | DOMAIN × 8 | 8 | live | content/positions.js (and 1 more) | 17 |
| `code.depthResolve.statusLabel` | STRUCTURE_STATUS × 3 | 3 | live | components/reading/depthResolve.js | 1 |
| `code.depthResolve.rescue_label` | TEMPLATED × 1 | 1 | live | components/reading/depthResolve.js | 1 |
| `code.depthResolve.missing_label` | TEMPLATED × 1 | 7 | live | components/reading/depthResolve.js | 1 |
| `code.depthResolve.need_label` | SHOWN × 3 | 10 | live | components/reading/depthResolve.js | 1 |
| `code.depthResolve.bond_label` | BOND × 6 | 6 | live | components/reading/depthResolve.js | 1 |
| `code.BlueprintFigures.TIE_ZH` | BOND × 6 | 4 | live | components/journey/BlueprintFigures.jsx | 1 |
| `code.chaptersResolve.FN_WORD` | FAMILY × 5 | 5 | live | components/reading/chaptersResolve.js | 1 |
| `code.chaptersResolve.decade_label` | TEMPLATED × 1 | 1 | live | components/reading/chaptersResolve.js | 4 |
| `code.ChaptersViews.year_head` | TEMPLATED × 1 | 2 | live | components/journey/ChaptersViews.jsx | 2 |
| `code.ChaptersViews.years_lock` | TEMPLATED × 1 | 1 | live | components/journey/ChaptersViews.jsx | 3 |
| `code.chaptersResolve.LAND_VERB` | EVENT_KIND × 6 | 6 | live | components/reading/chaptersResolve.js (and 1 more) | 4 |
| `code.chaptersResolve.brings` | TEMPLATED × 1 | 3 | live | components/reading/chaptersResolve.js | 2 |
| `code.depthResolve.domain_intro` | TEMPLATED × 1 | 3 | live | components/reading/depthResolve.js | 1 |
| `code.DepthViews.seatHead` | TEMPLATED × 1 | 3 | live | components/journey/DepthViews.jsx | 3 |
| `code.depthResolve.seat_meta` | TEMPLATED × 1 | 1 | live | components/reading/depthResolve.js | 3 |
| `code.depthResolve.gap_label` | TEMPLATED × 1 | 1 | live | components/reading/depthResolve.js | 2 |
| `code.depthResolve.period_label` | TEMPLATED × 1 | 2 | live | components/reading/depthResolve.js | 2 |
| `code.domainsResolve.notes` | TEMPLATED × 1 | 6 | live | components/reading/domainsResolve.js | 3 |
| `code.domainsResolve.OWN` | DOMAIN × 8 | 8 | live | components/reading/domainsResolve.js | 3 |
| `code.DepthViews.domain_frames` | TEMPLATED × 1 | 9 | live | components/journey/DepthViews.jsx | 7 |
| `code.JourneyStage.v5Next` | TEMPLATED × 1 | 1 | live | components/journey/JourneyStage.jsx | 2 |
| `code.depthResolve.star_where` | TEMPLATED × 1 | 2 | live | components/reading/depthResolve.js | 1 |
| `code.DepthViews.stars_years_lock` | TEMPLATED × 1 | 1 | live | components/journey/DepthViews.jsx | 1 |
| `code.dailyGuidance.ELEMENT_HOURS` | ELEMENT × 5 | 30 | live | content/dailyGuidance.js | 1 |
| `code.CodexScreen.ref` | CODEX_ENTRY × 8 (7 to write) | 7 | live | components/dashboard/CodexScreen.jsx | 2 |
| `code.depthResolve.FAMILY_NOUN` | FAMILY × 5 | 5 | live | components/reading/depthResolve.js | 1 |
| `code.depthResolve.shareWords` | TEMPLATED × 1 | 4 | live | components/reading/depthResolve.js | 1 |
| `code.depthResolve.WHEN` | TEMPLATED × 1 | 7 | live | components/reading/depthResolve.js | 1 |
| `code.dayMetrics.labels` | DAY_MEASURE × 5 | 7 | live | engine/dayMetrics.js | 3 |
| `code.compatMetrics.labels` | PAIR_MEASURE × 7 | 9 | live | engine/compatMetrics.js | 3 |
| `code.almanac.RARITY` | LEAD_KIND × 12 (11 to write) | 27 | live | engine/almanac/index.js | 2 |
| `code.AlmanacViews.CODEX_NOTE` | CODEX_ENTRY × 8 (4 to write) | 4 | live | components/dashboard/almanac/AlmanacViews.jsx | 2 |
| `code.CompatB1.TIE` | PAIR_RELATION × 5 | 10 | live | components/dashboard/tabs/CompatB1.jsx | 2 |
| `code.AlmanacDayB1.condition_head` | TEMPLATED × 1 | 2 | live | components/dashboard/almanac/AlmanacDayB1.jsx | 2 |
| `code.CompatB1.measuresHead` | TEMPLATED × 1 | 6 | live | components/dashboard/tabs/CompatB1.jsx | 2 |
| `code.almanacResolve.landing_clause` | TEMPLATED × 1 | 1 | live | components/dashboard/almanac/almanacResolve.js | 2 |
| `code.AlmanacViews.energy_row` | POLE × 3 | 3 | live | components/dashboard/almanac/AlmanacViews.jsx | 2 |
| `code.AlmanacViews.also_touched` | TEMPLATED × 1 | 3 | live | components/dashboard/almanac/AlmanacViews.jsx (and 2 more) | 3 |
| `code.AlmanacMonthB1.landHead` | TEMPLATED × 1 | 3 | live | components/dashboard/almanac/AlmanacMonthB1.jsx | 2 |
| `code.AlmanacViews.season_month_line` | TEMPLATED × 1 | 3 | live | components/dashboard/almanac/AlmanacViews.jsx | 1 |
| `code.AlmanacDayB1.void_line` | TEMPLATED × 1 | 1 | live | components/dashboard/almanac/AlmanacDayB1.jsx | 1 |
| `code.yearSign.YEAR_ANIMAL` | ANIMAL × 12 | 12 | live | engine/almanac/yearSign.js (and 1 more) | 1 |
| `code.AlmanacViews.CUE` | DOMAIN_STATE × 4 | 4 | live | components/dashboard/almanac/AlmanacViews.jsx (and 1 more) | 8 |
| `code.yearReactions.REACTION_ID` | YEAR_REACTION × 14 (13 to write) | 13 | live | engine/almanac/yearReactions.js | 1 |
| `code.almanac.BOND_KIND` | EVENT_KIND × 6 | 8 | live | engine/almanac/index.js | 1 |
| `code.heluo.GRID` | HEXAGRAM × 64 | 64 | live | engine/almanac/heluo.js | 1 |
| `code.almanacResolve.ahead` | TEMPLATED × 1 | 3 | live | components/dashboard/almanac/almanacResolve.js | 1 |
| `code.AlmanacYearB2.lock_whole_year` | TEMPLATED × 1 | 1 | live | components/dashboard/almanac/AlmanacYearB2.jsx | 3 |
| `code.ProfileScreen.energy_current` | POLARITY × 2 | 2 | live | components/dashboard/tabs/ProfileScreen.jsx | 1 |
| `code.ChartResonanceScreen.HOURS` | BRANCH × 12 | 36 | live | components/dashboard/ChartResonanceScreen.jsx | 1 |
| `code.ChartResonanceScreen.ROUNDS` | TEMPLATED × 1 | 15 | live | components/dashboard/ChartResonanceScreen.jsx | 1 |
| `code.ChartResonanceScreen.confNote` | TEMPLATED × 1 | 3 | live | components/dashboard/ChartResonanceScreen.jsx | 1 |
| `code.ChartResonanceScreen.result_templates` | TEMPLATED × 1 | 2 | live | components/dashboard/ChartResonanceScreen.jsx | 1 |

### COUNT_UNPROVEN

No axis carries it: every count of an axis is proven from the code or by a run of the engine. 2 variables carry it for their units:

- `code.dayMetrics.facts`: The 142 sentences are the audit's count, not recounted.
- `code.compatMetrics.facts`: The 53 sentences are the audit's count, not recounted.

### Written for fewer members than the axis holds (to_write)

26 variables are read for fewer members than their axis holds, and nothing else is keyed by the rest (ruling 57). The count stays the count of the axis, and every display adds the number to write. This is not a flag and not a gap: the units of each are right.

| Variable | Shown as | Units | Members left out |
|---|---|---|---|
| `ELEMENT_PAIR.carry_yin` | ELEMENT·PAIR·CARRY_STATE × 115 (8 to write) | 16 | A sparse override (ruling 4): 8 cells can be read, written only where the yin Day Master reads differently. |
| `ELEMENT_PAIR.mechanism_yin` | ELEMENT·PAIR × 25 (19 to write) | 46 | A sparse override (ruling 4): written in 19 of the 25 pair files, where the yin Day Master reads differently. |
| `tpl_almanac · STAR · day` | STAR_DAY × 8 (5 to write) | 5 | Left out: 空亡 (it reads the Void line, tpl_almanac · TEMPLATED · land.void), and 文昌 and 红鸾, which score under the lead line and never lead a day. |
| `tpl_almanac · TEMPLATED · head.lead` | PERIOD_LEAD × 37 (36 to write) | 36 | Left out: quiet. A quiet period has no second half. |
| `tpl_almanac · TEMPLATED · mark` | MARK × 5 (4 to write) | 4 | Left out: decade. A new decade falls on the birthday and the birthday mark leads. |
| `tpl_chapters · ENERGY · favours` | FAMILY·DOMAIN·DIRECTION × 80 (70 to write) | 70 | Left out: the ten Love cells. No god rules Love and a decade has no gate. |
| `tpl_codex_tests · root` | TEST_RESULT × 3 (2 to write) | 2 | Left out: pass_same. The root test is passed or failed. |
| `tpl_codex_tests · allies` | TEST_RESULT × 3 (2 to write) | 2 | Left out: pass_same. The allies test is passed or failed. |
| `tpl_depth · TEMPLATED · rescue` | FAMILY × 5 (4 to write) | 12 | Left out: Body. Four functions can protect a structure (officer, output, seal, wealth). |
| `tpl_domains · domain_unruled` | DOMAIN × 8 (5 to write) | 5 | Left out: Career, Family and Love, which always have a seat. |
| `tpl_domains · domain_unruled_headline` | DOMAIN × 8 (5 to write) | 5 | Left out: Career, Family and Love, which always have a seat. |
| `tpl_domains · domain_waiting` | DOMAIN × 8 (7 to write) | 7 | Left out: one part of life. Seven are written. |
| `tpl_domains · domain_waiting_headline` | DOMAIN × 8 (7 to write) | 7 | Left out: one part of life. Seven are written. |
| `tpl_stars · STAR · arriving` | STAR × 19 (18 to write) | 54 | Left out: 魁罡, which is read from the day pillar and never arrives. |
| `tpl_year · animal` | LANDING × 25 (21 to write), each year sign | 25 | The reach of one sign: 21 of the 25 landings for 丙午 and for 丁未. A repeat never leads a year. The reach differs by sign, 13 to 21. |
| `tpl_year · lived.animal` | LANDING × 25 (13 to write), each year sign | 25 | The reach of one sign: 13 of the 25 landings for 乙巳. In a Snake year a bind and a harm are always outranked by a punish, and a repeat never leads. |
| `tpl_year · lived.star` | STAR × 19 (18 to write) | 18 | Left out: 魁罡, which never arrives with a year. |
| `tpl_year · lived.title.react` | YEAR_REACTION·FAMILY × 22 (11 to write) | 11 | A sparse override: 11 titles have a lived form of their own. The other 11 share the title of the year in progress. |
| `tpl_year · lived.title.star` | STAR × 19 (8 to write) | 8 | A sparse override: 8 titles that can show have a lived form of their own. The others share the title of the year in progress. |
| `tpl_year · star` | STAR × 19 (18 to write) | 18 | Left out: 魁罡, which never arrives with a year. |
| `tpl_year · title.domain` | DOMAIN × 8 (7 to write) | 7 | Left out: Love. No god rules it. |
| `tpl_year · title.star` | STAR × 19 (18 to write) | 18 | Left out: 魁罡, which never arrives with a year. |
| `code.CodexScreen.ref` | CODEX_ENTRY × 8 (7 to write) | 7 | Left out: the Void entry, which has no line. |
| `code.almanac.RARITY` | LEAD_KIND × 12 (11 to write) | 27 | Left out: quiet. A quiet period has no phrase. |
| `code.AlmanacViews.CODEX_NOTE` | CODEX_ENTRY × 8 (4 to write) | 4 | Left out: four entries no Almanac page names. Four are named here. |
| `code.yearReactions.REACTION_ID` | YEAR_REACTION × 14 (13 to write) | 13 | Left out: feeds_heavy, the year that feeds an energy already too strong. It has no classical name. |

## 6. Judgement calls

49 choices between two reasonable homes. Each row gives the choice the map holds, the choice not taken, and the reason.

1. **The Free portrait of a day and of a month (UX7 A).** Taken: FAMILY·ENERGY_STATE × 17 with two paragraphs, 34 units each, after the year's Free portrait. Not taken: another grain, for the owner to name. Reason: The owner ruling gives no axis. This is the director's proposal (ruling 30) and nothing is written until the owner confirms it. (base, ruling 30)
2. **A line written again for each year sign.** Taken: the axis is the chart class and the variable carries per JIAZI (FAMILY·ENERGY_STATE × 17, each year sign). Not taken: a compound with the year sign (JIAZI·FAMILY·ENERGY_STATE × 1,020). Reason: A year sign is the calendar, not a chart archetype. One sign is due a year, so the count to plan is the need of one sign. (base, ruling 26)
3. **The structure of the Blueprint.** Taken: STRUCTURE_STATE × 87, the states the engine met. Not taken: STRUCTURE × 11 with the status as a form of 3. Reason: A breaker fixes the status, so the two do not multiply. The engine asks for 86 notes and all are written. (base, ruling 27)
4. **Condition and remedy.** Taken: two axes, CONDITION × 3 and REMEDY × 2, with REMEDY.term beside CONDITION.term. Not taken: one CONDITION of 5. Reason: The code has two classes (ruling 2). The station folder CONDITION holds both. (base)
5. **The side of an energy (grow or release).** Taken: a part of the axis: ELEMENT·GOD·DIRECTION × 100, and DIRECTION × 2 beside POLE × 3. Not taken: ELEMENT·GOD × 50 with two forms. Reason: The side is a fact of the chart (喜忌), not a moment or a tier. Where nothing is written for an energy held even the set of two is named DIRECTION (ruling 28). (base)
6. **GOD.decade_lines.** Taken: GOD·DOMAIN·PERIOD_SIDE × 60, written lived and ahead. Not taken: its parts kept apart (DOMAIN × 7, three a god, by PERIOD_SIDE × 2). Reason: One compound shows the 60 archetypes that each need a line. (base, ruling F)
7. **The energy of a period by function.** Taken: FAMILY·ENERGY_STATE × 17. Not taken: 19, as the station writes. Reason: The engine never makes Mind or Order even. The two written cells are named as unreachable. (base)
8. **Day, month and year, tier, and the ten parts of the world's sign.** Taken: forms of one variant. Not taken: axes multiplied into the count. Reason: A form is a moment or a depth of the same archetype (ruling A). (base)
9. **The push lines.** Taken: live variables with surface push and no page. Not taken: the obsolete list. Reason: The push worker reads them. They are live content (ruling 53). (base)
10. **Which axes are a special family.** Taken: every computed, calendar and pair axis, and a compound with such a part. Not taken: only the axes a ruling names. Reason: The brief defines a special family by its home. ANIMAL, YEAR_REACTION and HEXAGRAM fit the definition though the rulings call them new only. (base)
11. **The tie of an energy to the Day Master.** Taken: FAMILY × 5. Not taken: PAIR_RELATION × 5. Reason: The five ties inside one chart are the five functions seen from the Day Master. PAIR_RELATION is kept for two Day Masters (ruling 40). (2P1)
12. **A measure of the whole chart.** Taken: CHART × 1 with its outcomes named. Not taken: TEMPLATED × 1. Reason: TEMPLATED is for text written once. A dial or a score has one value a reader and nothing to write (ruling 41). Seven metrics sit on it. (2P1, ruling 41)
13. **What the reader types or picks.** Taken: a field, bound to a derived fact on NONE × 0. Not taken: left out of the map. Reason: It is the source of the chart and it is on the page. (2P1)
14. **A set shown whole to every reader.** Taken: a field with all_shown: true (9 fields). Not taken: the fixed list of the page. Reason: The variable then lists the page and its count shows in the map (ruling 42). (2P1, 2P2)
15. **Type as used on a field.** Taken: a headline is text.teaser on a tile and text.reading on its page, and the three keywords are text.vocab though their home is a reading. Not taken: the type of the variable everywhere. Reason: The shape allows a field its own type. (2P1)
16. **Singleton on reading pages.** Taken: set wherever the reader's own identity is drawn. Not taken: set on catalogue and art pages only. Reason: The dev bar can then use one rule (ruling 43). (2P1, 2P2, 2P4)
17. **A line that carries the page's own part of life (Read Career).** Taken: a text.template field with the slot named. Not taken: a fixed label with {domain}. Reason: Ruling 53. (2P2)
18. **Slot words held in code (shareWords, WHEN, the Blueprint label frames).** Taken: TEMPLATED × 1 with the phrases as forms. Not taken: a computed axis for each. Reason: They are small sets of phrases picked by a count or a tense, not classes of archetypes. (2P2)
19. **Planned measure lines with no slot built.** Taken: MEASURES.domain_line and domain_ask are bound to two fields of guidance.domain.open. MEASURES.day_ask and pair_ask have no page. Not taken: all with no page. Reason: A domain measure row has a place for the line. The day and pair pages have none (ruling 49). (2P2, 2P3)
20. **One page template, many blocks.** Taken: the eight guidance.chapters templates share their blocks, each listing what the walk met. Not taken: one template a block. Reason: The reader lays blocks into pages by the height of the screen. (2P2)
21. **The reader's own day returning or turned over.** Taken: PILLAR_ECHO × 2. Not taken: LEAD_KIND × 12 with 2 units. Reason: A count is what must be written (ruling 45). (2P3, ruling 45)
22. **The pair's number in the ring.** Taken: PAIR × 1. Not taken: PAIR_MEASURE × 7. Reason: One number a pair (ruling 46). (2P3, ruling 46)
23. **A picture or a dot picked by the element of a day, a month or a decade.** Taken: its plain family, not a special family. Not taken: a special family, keyed by the calendar. Reason: Nothing new must be made for the calendar (ruling 49). The same reason takes the special flag off three period metrics. (2P3, ruling 49)
24. **The other person of a pair.** Taken: the same STEM × 10 variables as the reader's own, not singletons. Not taken: variables of their own. Reason: The same ten seals and names (ruling 49). (2P3)
25. **The three seats of the compatibility door (Fuel, Bond, Mirror).** Taken: labels, with the stems that sit there a derived fact. Not taken: a class of 3. Reason: No content is keyed by the seat. (2P3)
26. **The confidence line of the hour finder.** Taken: TEMPLATED × 1 in three forms. Not taken: a computed axis of three. Reason: The outcome is a fact of three answers, not of the chart (ruling 35). (2P4)
27. **The questions of the hour finder.** Taken: a variable, TEMPLATED × 1 with 15 units, held in code. Not taken: labels. Reason: A reader sees it and it is reading content in code (ruling 12). (2P4)
28. **A colour picked by the Day Master's element.** Taken: recorded as derived.element_colour, ELEMENT × 5. Not taken: left out as a style token. Reason: It is what changes with the chart on two art pages. (2P4)
29. **The name of a year.** Taken: derived.year_name on JIAZI × 60. Not taken: two vocabularies joined on the field. Reason: Sixty names can show. (2P4)
30. **The year's sign figure.** Taken: two metrics: the reader's own on HEXAGRAM × 64 with six lines, the world's on WORLD_YEAR × 9. Not taken: one metric on JIAZI. Reason: Two figures with two sources (ruling 32). (2P4, ruling 32)
31. **The meetings of a year.** Taken: a page template of its own, almanac.year.zodiac.meetings, read from code. Not taken: two fields on the stars page. Reason: It has its own part of the reader (ruling 34). (2P4, ruling 34)
32. **A unit family with two key shapes.** Taken: two variables. Seven families are split: head, land, rule, bond, star_void, hex and the year sign figure. Not taken: one variable with the shapes in its notes. Reason: One variable, one axis (ruling 44). The lines for a Void day, a quiet period, an even energy, no hard bond, the reader's own Empty Seat and no birth hour sit on TEMPLATED × 1, as lines written once. (merge, ruling 44)
33. **The lines for a Void day and a quiet period.** Taken: two variables on TEMPLATED × 1. Not taken: one variable on a set of two. Reason: Each is one line written once. The ruling names a set only for the two pillar days. (merge)
34. **The star day line (tpl_almanac · STAR · day).** Taken: STAR_DAY × 8 with to_write 5 and the three left out named. Not taken: a new set of the five stars that can lead a day. Reason: Ruling 57: the count stays the axis count and the display adds (5 to write). 空亡 reads the Void line, and 文昌 and 红鸾 score under the lead line and never lead a day. (merge, ruling 57)
35. **The advice line of a period.** Taken: FAMILY·DIRECTION × 10, and one line for an even energy apart. Not taken: FAMILY·PERIOD_POLE × 13 with 11 units. Reason: Ten lines are written by function and side, and one line serves every even energy (rulings 44 and 45). (merge)
36. **The grow and release arrows.** Taken: DIRECTION × 2. Not taken: POLE × 3 with 2 units. Reason: An energy held even draws no arrow (rulings 28 and 45). (merge)
37. **CONDITION.run_line, which no field draws.** Taken: dormant. Not taken: the obsolete list, written with no page. Reason: Its only reader is the older first reading, which the code keeps as the fallback of the ladder reading and which cannot mount today (ruling 51). The owner may prefer to retire it with the older reading. (merge)
38. **CONDITION.remedy.** Taken: a key. Not taken: written with no page. Reason: The field holds the id of the remedy a condition takes. No code prints it (ruling 15). (merge)
39. **REMEDY.defline and GOD.keyword.** Taken: the obsolete list, written with no page. Not taken: live variables, as the base had them. Reason: No code reads the Channel and Refill definition lines. The only reader of the ten god keywords is the older domains section of an energy, which no door opens. The base listed both as read. (merge)
40. **The library tiles.** Taken: four fixed pictures. The variable image.library_tile is retired. Not taken: a variable on ELEMENT × 5 with a pool of 74 files. Reason: No page of the new design picks a tile by the element. (merge)
41. **The keywords of a period.** Taken: PERIOD × 3. Not taken: TEMPLATED × 1 or CHART × 1. Reason: One set of words for a day, a month and a year, as the loudness of a period. (merge)
42. **The season slots of a month (metric.season_month.state).** Taken: CHART × 1. Not taken: PERIOD × 3. Reason: The slots are the chart's season asks. Only the month page draws them. (merge)
43. **The landing clause of a period.** Taken: a sentence frame on TEMPLATED × 1 with the six verbs as code.chaptersResolve.LAND_VERB. Not taken: one variable on EVENT_KIND × 6. Reason: The six verbs are one set of words typed twice (ruling 48). (merge)
44. **CHART and PAIR as new axes.** Taken: flagged NEW_AXIS in the tier to_home. Not taken: not flagged, as TEMPLATED. Reason: Neither has a folder or a name in REA_01. Nothing is written for either: every variable on them is a metric. (merge)
45. **Units of a derived fact.** Taken: 0. Not taken: the count of the set it ranges over. Reason: It is worked out and never written. (merge)
46. **The alternates of MEASURES.day_line.** Taken: DAY_MEASURE_BAND × 15 with 2 alternates, 30 units. Not taken: 15 units, one line a band. Reason: Ruling 9 does not ask for alternates. The total of CBR-1 A (150 units) only holds with them, and a daily reader should not meet the same line each day. (base, QA N11)
47. **GOD_DOMAIN_PERIOD_SIDE among the five compounds of ruling 55.** Taken: NEW_AXIS in the tier to_write. Not taken: to_home, as ruling 55 says of all five. Reason: The rule of ruling 29 gives to_write: the month's fuller parts-of-life line (CBR-2 A, 60 units) is planned on this class and not written. The other four are to_home. (merge)
48. **FUNCTION_MEASURE.** Taken: not a new axis: the folder FUNCTION_METRICS is its home. Not taken: NEW_AXIS, as the five compounds. Reason: The folder holds the fifteen measures under another name. Ruling 55 names five compounds and not this one. (QA S3, merge)
49. **A sparse override and to_write.** Taken: to_write is the number of cells written today (carry_yin 8, mechanism_yin 19, the lived titles 11 and 8). Not taken: no to_write, since any cell may gain an override. Reason: The count shown should not read as 115 or 25 lines to write. An override is written only where the reading differs (ruling 4). (merge, ruling 57)

## Appendix: the fields of each special family, page by page

### `JIAZI` × 60: 33 fields on 16 pages

- almanac.day.cond.why.1: Eyebrow: the sign of the day
- almanac.hub: Year tile: painting
- almanac.year: Year switch: year names, Energy tile: year name, Zodiac tile: painting of the year, Zodiac tile: headline
- almanac.year.energy.close: Back row: year name, Closing line, Next row: headline of the zodiac reading
- almanac.year.energy.open: Back row: year name, Headline: year name
- almanac.year.energy.portrait: Back row: year name
- almanac.year.energy.reactions: Back row: year name, Lock line: the whole year opens with Advisor
- almanac.year.energy.signs: Back row: year name, Two signs teaser, Next row: headline of the zodiac reading
- almanac.year.measures.domain: Back row: year name
- almanac.year.measures.open: Back row: year name, Teaser for the rest of the year, Lock line: the whole year opens with Advisor
- almanac.year.zodiac.animal: Back row: year name, Section heading
- almanac.year.zodiac.months: Back row: year name
- almanac.year.zodiac.open: Back row: year name, Painting of the year, Headline: year name, Lunar year line, Contents: section titles under each part
- almanac.year.zodiac.stars: Back row: year name, Lock line: the whole year opens with Advisor
- almanac.year.zodiac.meetings: Back row: year name
- almanac.year.zodiac.turns: Back row: year name

### `ANIMAL` × 12: 1 field on 1 page

- almanac.year: Zodiac tile: the animal of the year

### `WORLD_YEAR` × 9: 4 fields on 2 pages

- almanac.year.energy.open: Contents: section titles under each part
- almanac.year.energy.signs: Sign box: hexagram figure, Sign box: sign name, World’s sign: part paragraph

### `PERIOD` × 3: 9 fields on 7 pages

- almanac.day: Header: three keywords
- almanac.day.sits.work.energy: Loudness ripples
- almanac.hub: Day tile: three keywords, Month tile: three keywords, Year tile: three keywords
- almanac.month: Header: three keywords
- almanac.month.sits.work.energy: Loudness ripples
- almanac.year: Energy tile: three keywords
- almanac.year.energy.open: Three keywords

### `TIME_SPAN` × 5: 18 fields on 13 pages

- guidance.chapters.board: Years of this decade: lift arrows, Decade lift arrows
- guidance.chapters.chapter: Chapter lift: arrows and word, Decade lift arrows
- guidance.chapters.decade: Year card: lift arrows, Years of this decade: lift arrows, Decade lift arrows
- guidance.chapters.gap: Decade lift arrows
- guidance.chapters.open: Age line: lift arrows of each decade
- guidance.chapters.sections: Years of this decade: lift arrows
- guidance.chapters.years: Year card: lift arrows, Years of this decade: lift arrows
- almanac.day: Tile "How it sits with you": bead on the weighs to lifts thread
- almanac.day.sits.open: Weighs to lifts thread: where the bead sits
- almanac.month: Tile "How it sits with you": bead on the weighs to lifts thread
- almanac.month.sits.open: Weighs to lifts thread: where the bead sits
- almanac.year: Energy tile: lift bead
- almanac.year.energy.portrait: Lift bead

### `LUNAR_SIDE` × 2: 1 field on 1 page

- almanac.year.zodiac.open: Lunar year line

### `TIE` × 7: 3 fields on 3 pages

- almanac.day.cond.why.1: Facts each measure was read from
- almanac.day.cond.why.2: Facts each measure was read from
- compat.meas.behind: Facts each measure was read from

### `PAIR_MEASURE` × 7: 12 fields on 4 pages

- compat.meas.behind: Facts each measure was read from
- compat.meas.measure: Measure: name, Measure: icon, Measure: level stroke, Measure: bead on the thread between You and Them, Measure: its line
- compat.meas.open: Headline of the measures, Panel: level stroke of each of the five measures, Panel: bead on each of the two threads
- compat.reveal: Tile "How you two measure": headline, Tile "How you two measure": level stroke of each of the five measures, Tile "How you two measure": bead on each of the two threads

### `PAIR_MEASURE_BAND` × 21: 1 field on 1 page

- compat.meas.measure: Measure: its line

### `ELEMENT_PAIR_UNORDERED` × 15: 11 fields on 7 pages

- compat.door: Person tile: the name of the bond
- compat.fit.open: Back row: the name of the bond, Name of the bond, Headline of the bond
- compat.fit.reading: Back row: the name of the bond, The reading of the pair
- compat.meas.behind: Back row: the name of the bond
- compat.meas.measure: Back row: the name of the bond
- compat.meas.open: Back row: the name of the bond
- compat.reveal: Bond: name, Tile "How you two fit": headline of the bond

### `PAIR_RELATION` × 5: 3 fields on 3 pages

- compat.fit.open: Tie mark: caption (the sign and the sentence)
- compat.fit.reading: Teaser of the pair (Free)
- compat.reveal: Tile "How you two fit": tie mark: caption (the sign and the sentence)

### `COMPAT_ART` × 11: 4 fields on 4 pages

- compat.fit.open: Painting of the pair
- compat.fit.reading: Painting of the pair, at the foot
- compat.meas.behind: Painting of the pair, at the foot
- compat.reveal: Tile "How you two fit": painting of the pair

### `PAIR` × 1: 4 fields on 3 pages

- compat.door: Person tile: the pair's number in the ring
- compat.fit.open: Tie mark: how the two Day Masters stand
- compat.reveal: The pair's number in the ring, Tile "How you two fit": tie mark: how the two Day Masters stand

### `HEXAGRAM` × 64: 5 fields on 2 pages

- almanac.year.energy.open: Contents: section titles under each part
- almanac.year.energy.signs: Sign box: hexagram figure, Sign box: sign name, Sign box: Chinese name, Own sign: paragraphs

### `LEVEL` × 5: 3 fields on 3 pages

- reading.energy.fn.measures: Measure: where you stand, in words
- almanac.day.cond.measures: Measure: where it stands, in words
- compat.meas.measure: Measure: where the two stand, in words

### `THREAD_STAND` × 5: 1 field on 1 page

- compat.meas.measure: Measure: where the two stand, in words

### `LIFT` × 5: 7 fields on 7 pages

- guidance.chapters.chapter: Chapter lift: arrows and word
- almanac.day: Tile "How it sits with you": the lift in words
- almanac.day.sits.open: Weighs to lifts thread: the lift in words
- almanac.month: Tile "How it sits with you": the lift in words
- almanac.month.sits.open: Weighs to lifts thread: the lift in words
- almanac.year: Energy tile: lift word
- almanac.year.energy.portrait: Lift word

### `FAMILY_ENERGY_STATE` × 17: 10 fields on 8 pages

- guidance.chapters.decade: Year card: energy line
- guidance.chapters.years: Year card: energy line
- almanac.day.cond.measures: Measure: its line (Drive)
- almanac.day.sits.open: Day reading: what leads the day
- almanac.day.sits.work.energy: Energy line of the day
- almanac.month.sits.open: Month reading: what leads the month
- almanac.month.sits.work.energy: Energy line of the month
- almanac.year.energy.portrait: Line to keep, How the year feels: paragraph, What you are made of: paragraph

### `FAMILY_PERIOD_POLE` × 13: 8 fields on 6 pages

- almanac.day: Header: headline
- almanac.day.sits.week: Days to plan around: headline of the day
- almanac.hub: Day tile: headline, Month tile: headline, Year tile: headline
- almanac.month: Header: headline
- almanac.month.sits.behind: Days to plan around this month: headline of the day
- almanac.year.zodiac.animal: The seasons: paragraph

### `GROUND` × 5: 2 fields on 2 pages

- almanac.day.sits.work.energy: Ground line (the energy under it)
- almanac.month.sits.work.energy: Ground line (the energy under it)

### `GROUND_DIRECTION` × 10: 3 fields on 3 pages

- guidance.chapters.board: Chapter ground line
- guidance.chapters.chapter: Chapter ground line
- guidance.chapters.decade: Decade ground line

### `NEED_STATE` × 7: 2 fields on 2 pages

- reading.catalogue: Type line
- reading.daymaster.type: Type line (a Balanced chart)

### `BRIDGE` × 2: 5 fields on 5 pages

- revelation.story.rx: Start here: the step
- reading.daymaster.five: Energy row: try line
- reading.daymaster.type: Start here: the step
- reading.energy.fn.remedy: To try
- reading.energy.fn.where: To try

### `STRENGTH_TEST_OUTCOME` × 4: 1 field on 1 page

- reading.dm.run: Codex: score line

### `TEST_RESULT` × 3: 1 field on 1 page

- reading.dm.run: Codex: test row, the line

### `STRUCTURE_RULE` × 9: 1 field on 1 page

- guidance.blueprint.structure: Why this structure

### `STRUCTURE_STATE` × 87: 1 field on 1 page

- guidance.blueprint.structure: Structure state

### `SHOWN` × 3: 2 fields on 1 page

- guidance.blueprint.season: Season need: label, Season figure: rank and state under each seal

### `BOND_GATE_SET` × 41: 1 field on 1 page

- guidance.blueprint.pairings: Bond: line

### `YEAR_REACTION` × 14: 1 field on 1 page

- almanac.year.energy.reactions: Reaction heading: classical name

### `YEAR_REACTION_FAMILY` × 22: 2 fields on 2 pages

- almanac.year.energy.open: Contents: section titles under each part
- almanac.year.energy.reactions: Reaction heading

### `YEAR_REACTION_FAMILY_STRENGTH` × 42: 1 field on 1 page

- almanac.year.energy.reactions: Reaction paragraph

### `MEET_KIND` × 4: 3 fields on 2 pages

- almanac.year.zodiac.open: Contents: section titles under each part
- almanac.year.zodiac.meetings: Meeting heading, Meeting paragraph

### `TURN_KIND_POLE` × 9: 1 field on 1 page

- almanac.year.zodiac.turns: Turning point: line

### `DOMAIN_STATE` × 4: 8 fields on 8 pages

- guidance.domain.open: Measures: This year cue
- almanac.day.sits.lands: Top two parts of life: cue word
- almanac.month: Tile "Where it lands": cue word
- almanac.month.lands.domains: Part of life: cue word
- almanac.month.lands.open: Six parts of life: cue word
- almanac.year: Measures tile: state word
- almanac.year.measures.domain: State word of the part
- almanac.year.measures.open: Six strokes: state word

### `EVENT_KIND` × 6: 5 fields on 5 pages

- guidance.chapters.decade: Year card: landing label
- guidance.chapters.years: Year card: landing label
- almanac.day.sits.work.land: Landing clause
- almanac.month.sits.work.land: Landing clause
- almanac.year.measures.domain: Landing heading: classical name

### `EVENT_KIND_GATE` × 24: 10 fields on 10 pages

- guidance.chapters.decade: Year card: landing line
- guidance.chapters.years: Year card: landing line
- almanac.day: Tile "How it sits with you": first sentence of the reading
- almanac.day.cond.measures: Measure: its line (Stamina, Intimacy, Instinct vs Intellect)
- almanac.day.sits.lands: Top two parts of life: what the day favours
- almanac.day.sits.open: Day reading: what leads the day
- almanac.month: Tile "How it sits with you": first sentence of the reading
- almanac.month.lands.domains: Part of life: what the month favours
- almanac.month.sits.open: Month reading: what leads the month
- almanac.year.measures.domain: Landing: paragraph

### `LANDING` × 25: 1 field on 1 page

- almanac.year.zodiac.animal: What the animal brings: paragraph

### `LEAD_KIND` × 12: 2 fields on 2 pages

- almanac.day.sits.work.land: How often this lead comes round
- almanac.month.sits.work.land: How often this lead comes round

### `PILLAR_ECHO` × 2: 2 fields on 2 pages

- almanac.day: Tile "How it sits with you": first sentence of the reading
- almanac.day.sits.open: Day reading: what leads the day

### `PERIOD_LEAD` × 37: 7 fields on 5 pages

- almanac.day: Header: headline
- almanac.day.sits.week: Days to plan around: headline of the day
- almanac.hub: Day tile: headline, Month tile: headline, Year tile: headline
- almanac.month: Header: headline
- almanac.month.sits.behind: Days to plan around this month: headline of the day

### `MARK` × 5: 2 fields on 2 pages

- almanac.day: Tile "How it sits with you": first sentence of the reading
- almanac.day.sits.open: Day reading: what leads the day

### `STAR_DAY` × 8: 2 fields on 2 pages

- almanac.day: Tile "How it sits with you": first sentence of the reading
- almanac.day.sits.open: Day reading: what leads the day

### `DAY_SIGN` × 8: 4 fields on 4 pages

- almanac.day.sits.week: Week: sign of each day's lead
- almanac.day.sits.work.land: Landing map: sign on each line
- almanac.month.sits.work.land: Landing map: sign on each line
- almanac.year.zodiac.months: Month strip: sign of the month

### `FUNCTION_MEASURE_BAND` × 75: 1 field on 1 page

- reading.energy.fn.measures: Measure: the line for your level (planned)

### `DAY_MEASURE_BAND` × 15: 2 fields on 1 page

- almanac.day.cond.measures: Measure: its line (Drive), Measure: its line (Stamina, Intimacy, Instinct vs Intellect)

### `DOMAIN_MEASURE_BAND` × 9: 1 field on 1 page

- guidance.domain.open: Measure line (planned)

### `STAR_FAMILY` × 8: 2 fields on 2 pages

- guidance.hub: Scene painting
- guidance.stars.guests: Star family painting

### `ELEMENT_PAIR_CARRY_STATE` × 115: 1 field on 1 page

- reading.energy.fn.remedy: State line

### `GOD_DOMAIN_PERIOD_SIDE` × 60: 4 fields on 4 pages

- guidance.domain.decade: Decade line
- almanac.day.cond.measures: Measure: its line (Stamina, Intimacy, Instinct vs Intellect)
- almanac.day.sits.lands: Top two parts of life: what the day favours
- almanac.month.lands.domains: Part of life: what the month favours

### `GOD_SHOWN` × 30: 1 field on 1 page

- guidance.blueprint.season: Season need: line

### `FAMILY_LEVEL_BAND` × 15: 2 fields on 2 pages

- reading.daymaster.five: Energy row: You might notice
- reading.energy.own.hold: You might notice

### `FAMILY_BRIDGE` × 10: 6 fields on 6 pages

- revelation.story.rx: Start here: the step
- reading.daymaster.five: Energy row: try line
- reading.daymaster.type: Start here: the step
- reading.energy: Function tile: teaser line
- reading.energy.fn.remedy: To try
- reading.energy.fn.where: To try

### `DAY_MEASURE` × 5: 13 fields on 5 pages

- almanac.day: Tile "Your condition": headline, Tile "Your condition": level stroke of each measure, Tile "Your condition": bead on the Instinct to Intellect thread
- almanac.day.cond.measures: Measure: name, Measure: icon, Measure: where it stands, in words, Measure: level stroke, Measure: bead on the Instinct to Intellect thread
- almanac.day.cond.open: Headline of the condition, Panel: level stroke of each measure, Panel: bead on the Instinct to Intellect thread
- almanac.day.cond.why.1: Facts each measure was read from
- almanac.day.cond.why.2: Facts each measure was read from

### `DOMAIN_MEASURE` × 3: 4 fields on 1 page

- guidance.domain.open: Measures: Weight and This year level marks, Measures: Weight cue, Measures: How it comes thread, Measure ask line (planned)

### `CODEX_ENTRY` × 8: 10 fields on 4 pages

- codex.entry: Entry title and sign, Entry definition, Entry explanation, In your chart line
- codex.hub: Entry title and sign, Entry definition, Entry explanation, In your chart line
- almanac.day.sits.behind: Codex door: the topic it names
- almanac.month.sits.behind: Codex door: the topic it names

