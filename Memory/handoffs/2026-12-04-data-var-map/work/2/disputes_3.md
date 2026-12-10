# 2P3 disputes and notes for the merge

Builder 3: the Almanac hub, day and month, and compatibility. Each case gives the proof in code and says how the field was bound. Code paths are under `Elementum_App/src/`.

## A. Disputes with the base (`work/2/base`)

### A1. `tpl_almanac · TEMPLATED · head` is two variables under one id
- Base: one variable, axis `PERIOD_LEAD` × 37, units 49.
- Code: `headline()` in `components/dashboard/almanac/almanacResolve.js`:47 to 57 reads two units and joins them with ", and". The first is `head.energy.{function}.{grow|release|even}` (line 49), keyed by the function of the period's energy and what the reader does with it: `FAMILY_PERIOD_POLE` × 13 (15 written). The second is keyed by the lead: `head.land.{kind}.{gate}` 24, `head.mark.{mark}` 5, `head.star.{star}` 5, `head.return`, `head.turned`, `head.void` (lines 52 to 56): 37 written, and a quiet period has none.
- Station count, `TEMPLATED/tpl_almanac.json`: head.energy 15, head.land 24, head.mark 5, head.star 5, head.return 1, head.turned 1, head.void 1.
- Bound: every headline field lists the base id twice, once with `axis: FAMILY_PERIOD_POLE` (`part`: first half) and once with `PERIOD_LEAD` (`part`: second half), and the element name as the `{el}` slot. 7 fields on 5 pages (the hub, the day and month catalogues, the days to plan around of the day and of the month).
- Asked of 2A: split the id in two (`... head.energy` on FAMILY_PERIOD_POLE and `... head.lead` on PERIOD_LEAD), or keep one id and accept two axes on the field. As it stands the display reads "Headline, PERIOD_LEAD × 37" and hides the 13.

### A2. `tpl_almanac · TEMPLATED · pillar` on `LEAD_KIND` × 12
- Base: axis LEAD_KIND × 12, units 2.
- Code: `landing()` in almanacResolve.js:96 reads `pillar.return` or `pillar.turned` only. The other ten leads read other variables (`land`, `mark`, `STAR · day`). So the ten are not cells the engine cannot reach. They belong to other variables.
- Bound: as the base has it (LEAD_KIND × 12), with `when: the reader's own day returns or turns over`.
- Asked of 2A: the four lead bodies of a day (`land` with land.void and land.quiet, `mark`, `pillar`, `STAR · day`) are one slot keyed by the lead, the mirror of the headline's second half. Either give `pillar` a set of 2 (return 伏吟, turned 反吟), or say in its note that the count to write is 2.

### A3. `metric.pair_ring.number` on `PAIR_MEASURE` × 7
- Base: axis PAIR_MEASURE × 7, units 1.
- Code: `ringNumber()` in `engine/compatMetrics.js`:172 gives one number a pair, from the five level measures. Nothing about it has seven variants.
- Bound: as the base has it. A judgement call for the director: `TEMPLATED` × 1 with the range as the outcome reads truer, the way `metric.condition.band` is held.

### A4. Sources the base names too narrowly (no change of axis or count)
- `code.MetricBars.stand_words`: the same sentence is written twice more, in `components/dashboard/almanac/AlmanacDayB1.jsx`:194 (`stand`) and `components/dashboard/tabs/CompatB1.jsx`:72 (`stand`, with WHERE for a thread). Three copies of one pattern.
- `code.compatMetrics.TIE_WORD`: `engine/dayMetrics.js`:65 holds its own table of the same seven ties in another form (binds, joins, clashes, punishes, harms, repeats, matches). The day facts read that one.
- `tpl_type · circle`: its `cta` form "Who completes your chart?" is also written as a literal in `CompatB1.jsx`:206, the headline of the compatibility door. The field carries NOT_IN_STATION for that reason (the case of ruling 21). The base variable does not.
- `code.positions.GATES`: the landing map prints the four gate names in a fixed order (AlmanacViews.jsx:136), so they are labels there. The landing clause is where the Almanac draws a gate name by the chart.

## B. Disputes with another builder's `vars_needed`

### B1. `code.AlmanacViews.CUE` (builder 4): axis TEMPLATED × 1
- Code: `CUE = { quiet, open, tested, mixed }` in AlmanacViews.jsx:171. A page prints `CUE[r.dir]`, and `r.dir` is set for each part of life by `readPeriod` (`engine/almanac/index.js`:230): quiet at level 0, open when the sum is above zero, tested when below, mixed when zero.
- So it is a name out of a set of four, picked by a computed state. Builder 3 reuses the id and binds its fields with `axis: DOMAIN_STATE`, count 4. The axis is proposed in `vars_needed_3.json` under `axes_needed` (NEW_AXIS, SPECIAL_FAMILY: computed from a period against the chart).
- Asked of 2A: add `DOMAIN_STATE` × 4 to `axes.json` and move the variable to it. It also suits the direction part of `metric.parts_of_life.level`.

### B2. Three copies of one frame, three ids
- "Also touched: ... Quiet: ..." is written in AlmanacViews.jsx:348 (the day), AlmanacMonthB1.jsx:141 (the month) and AlmanacYearB2.jsx:315 (the year). Builder 3 holds the first two as `code.AlmanacViews.also_touched`. Builder 4 holds the third as `code.AlmanacYearB2.rest_line`. One variable would do.
- The verb of a landing: `code.almanacResolve.landing_clause` (builder 3, VERB in almanacResolve.js:32, lower case) and `code.chaptersResolve.LAND_VERB` (builder 2, upper case) are two tables of the same six verbs.

## C. Where the census is wrong in this area, and how each row was bound

1. The period headline, 9 slots (QA2 note 1): rows marked `ELEMENT_PAIR.head`, `ELEMENT_PAIR.head_yin` and CODE-BUILT are the same slot as the `tpl_almanac.TEMPLATED:head` row. Folded into one field a slot.
2. "Also touched: Growth. Quiet: ..." rows marked `tpl_year.title.domain` on `almanac.day.sits.lands` and `almanac.month.lands.domains`: the code frame of B2.
3. `span.sg > svg` on `almanac.day.sits.week` and `span.al-landsign > svg` on the two landing pages are recorded as marks. They are the icon `sign-{kind}` (`Sign`, AlmanacViews.jsx:51): bound to `icon.sign`.
4. `span.ink-count` on `almanac.hub` is the year of the decade, k of 10 (AlmanacHubB1.jsx:69), not a count of seats or stars: bound to `metric.decade_strip.position`.
5. LABEL rows that are data, beyond the 38 of QA2 note 3:
   - `almanac.month.sits.work.land` "once a year": the rarity of the lead (`m.rarity`), one of seven phrases.
   - `almanac.month.sits.behind` "Clashes and combinations" under the Codex door: one of two topics, by whether the month lands on a gate (AlmanacMonthB1.jsx:113).
   - `almanac.day.sits.open` "A Void day: what starts today arrives late or light.": drawn only on a Void day. A reading line written in JSX (AlmanacDayB1.jsx:251), NOT_IN_STATION.
   - `almanac.*.sits.work.five` "+": drawn only beside an element the period adds to.
   - The reader progress line ("3 of 5 · 2 min") on 17 page ids where the walk met one length only.
   - `compat.add.name` the value of the name field, `compat.add.date` and `compat.add.hour` the wheel values, `compat.add.hour` and `compat.add.hourwindow` "Hour not known", `compat.add.hourwindow` the name over the seat: what the reader typed or picked.
   - `compat.reveal` "Them" over the second seat: the name typed, or "Them".
6. Rows that vary in the census and are labels in truth: the weekday letters of the week ribbon, the four gate names of the landing map, "Growth" among the pair measure names (matched to a part of life by chance), "Fuel" and "bring what you lack" on the door (absent for a chart that needs no element), the page hint "Tap to go on".
7. "Drive" on `almanac.day.cond.measures` is marked `FAMILY.relation_noun`. It is the day measure's name (`engine/dayMetrics.js`:153).
8. The word "Mind" (QA2 note 5): a function in the keywords and the energy rows, a part of life in the month bars and parts. Folded into its sibling row each time.
9. `tiers` of two sections. The census has `almanac.day.sits.behind` at Free and Advisor and `almanac.day.cond.behind` at Free only, because at the other tiers the section shares a page. Both sections are drawn at every tier (AlmanacDayB1.jsx:286 and 322). The page records say free, seeker, advisor, and the rows the census filed under the neighbour page are traced to the section's own page (`at` in the trace).
10. `almanac.day.sits.days` is folded into `almanac.day.sits.week` (QA2 note 10). It has no page record. `pages_3.json` lists it under `folded_pages`, and its 15 raw rows are traced with `at: almanac.day.sits.week`.
11. `almanac.month.sits.behind` holds two sections: "Days to plan around this month" (Seeker and Advisor) and the closing doors. The first has no page id of its own in the census. Both are bound on that id.
12. Not in the census: the "Continue reading" row at the foot of the hub (ContinueCard, V5Reader.jsx:172, drawn when a reading is in progress), and the button "Back to today" on the day catalogue when another date is open. Both are in the page notes and labels, with no raw row.

## D. Planned content and where it is bound

- `tpl_almanac · ENERGY · day_portrait` and `month_portrait` (UX7 A): on "Day reading: what leads the day" (`almanac.day.sits.open`) and "Month reading: what leads the month" (`almanac.month.sits.open`). On the month, Free reads no words there today, only the thread and the advice.
- `tpl_almanac · GOD · month_line` (CBR-2 A): on "Part of life: what the month favours" (`almanac.month.lands.domains`). The slot `r.line` is built (AlmanacMonthB1.jsx:138).
- `MEASURES.day_line` (CBR-1 A): on the two line fields of `almanac.day.cond.measures`. Today a measure borrows a line of the day (AlmanacDayB1.jsx:301): Drive the energy line, Stamina, Intimacy and Instinct vs Intellect the pair of Health, Love and Mind. Mood has none.
- `MEASURES.pair_line` (CBR-1 A): on "Measure: its line" of `compat.meas.measure`. Today a level shows its first plain fact (CompatB1.jsx:90) and a thread shows nothing.
- `MEASURES.day_ask` and `MEASURES.pair_ask`: no slot is built on the day condition pages or the pair measure pages. Not bound.

## E. Judgement calls the director may want to see

- A picture or a dot picked by the element of a day, a month or a decade (the ink dots, the period paintings, the strip of the day) is bound to its plain family (ELEMENT, ELEMENT·POLARITY, STEM·ELEMENT) and not flagged SPECIAL_FAMILY: nothing new must be made for the calendar. The note of each field says the pick is by the period's sign.
- The other person's seal, archetype name and sign in words are bound to the same STEM × 10 variables as the reader's own, with `singleton: false`. Only the reader's own seat is a singleton.
- The reader progress line is a field on every reader page (`derived.reader_progress`), as builder 2 holds it.
- A seat label on the door (Fuel, Bond, Mirror) is a label. Which stems sit there is `derived.circle_seat`, on NONE × 0. If the director wants the three seats as a class, it is a set of 3.
