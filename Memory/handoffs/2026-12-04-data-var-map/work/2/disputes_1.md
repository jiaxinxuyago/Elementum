# 2P1 disputes and notes for the merge

Builder 2P1, pages `firstrun.*`, `revelation.*`, `reading.*`, `app.*`. Each case gives the code proof and says how the field is bound in `pages_1.json`. Paths are under `Elementum_App/src/`.

## A. Where the base or the census differs from the code

1. **The caption of the relation mark is not station text.** `work/1a/QA2.md` note 1 says the caption "Water feeds you" / "You feed Fire" is the element name and the relation label of `tpl_cycle_line · relation_labels`. The code reads no table there. `components/journey/EnergyJourney.jsx`:193 builds it in JSX: `You ${feeds ? 'feed' : 'shape'} ${EL_NAME[b]}` or `${EL_NAME[a]} ${feeds ? 'feeds' : 'shapes'} you`, and line 209 prints it after 生 or 克. The core form (lines 186 to 190) prints 主 and "your own energy". Bound to a new code variable `code.EnergyJourney.RelationMark` (text.template, FAMILY × 5, NOT_IN_STATION) on `reading.energy`, `reading.energy.own.nature` and `reading.sheet`. `tpl_cycle_line · relation_labels` is bound only where the code reads it: the wheel's relation label (`merged.rows[el].relLabel`, `journeyData.js`:971) on `reading.catalogue` and `reading.sheet`.

2. **"Body and Mind" in the run gauge is not `CONDITION.reading`.** The census gave `reading.dm.run` ord 18 the source `CONDITION.reading` (part grow). `components/journey/RunSequence.jsx`:105 joins the function names of the chart's own elements (`names(adds)`, `names(outs)`), so the order follows the chart ("Mind and Body" is also seen, ord 17). The two strings are equal by chance. Bound to the function name `code.k2.K2_FUNCTIONS`. The parts grow and release of `CONDITION.reading` are drawn on `reading.dm.energies` as the heading (`RunSequence.jsx`:223 and :234).

3. **`tpl_relation_row · pattern`: the lines the base cites are not the ones the new design draws.** The base gives `JourneyStage.jsx`:560 and :1198. Line 560 sits in `heroThumbFor`, drawn by the older energy page and the dot card. Line 1198 is the title handed to the card reader, which does not print it. The sentence "{Element} is your {Function}." is written in JSX five more times, and these are what the new design shows: `LadderViews.jsx`:125 (`revelation.story.energy`), `RunSequence.jsx`:69 (`reading.dm.energies`), `EnergyJourney.jsx`:252 (`reading.energy`), `FunctionReading.jsx`:37 (`reading.energy.fn.open`), `MergedViews.jsx`:382 (`reading.sheet`). All five are bound to `tpl_relation_row · pattern` (ruling 21). Builder 2P4 coined `code.AlmanacYearB2.function_line` for the same sentence on the year page. One id would serve both.

4. **`ELEMENT_GOD.adj_chips` is written twice and the page reads the other copy.** `journeyData.js`:505 replaces the chips with the ledger words of `ELEMENT_GOD.fn_reading` whenever the god's cell holds a ledger (`if (r.fnRows) r.adj = r.fnRows.map((row) => row.word)`). By script over the 50 station files: all 100 cells (cell by pole) hold a ledger, and in all 100 the three words of `adj_chips` equal the first three ledger words. So the three words on `revelation.story.energy`, `reading.energy` and `reading.energy.fn.*` come from `fn_reading`, and `adj_chips` is a fallback that does not fire. The fields list `ELEMENT_GOD.fn_reading` first, then `ELEMENT_GOD.adj_chips`, then `GOD.adj_catalyst` and `GOD.adj_friction`, each with its `when`. The base holds `adj_chips` as live and drawn. It is live only as a copy that must stay in step with the ledger.

5. **The Day Master names on the welcome screen are a code copy.** `components/onboarding/WelcomeScreen.jsx`:19 `WELCOME_PLATES` types the ten names again. It does not read `STEM_CARD_DATA`. The field is bound to `STEM.archetype_name`, with the copy named in its note. A change of a name in the station will not reach the welcome screen.

6. **The wheel's painted dots are an embedded copy.** `components/journey/journey.css`:71 sets the plate of each wheel node as a data URI, one an element (`.jny .node.n-{element}`). The fields are bound to `image.dot_sign` (ELEMENT × 5). If the dots are painted again the copy in the stylesheet must be made again.

7. **Element names: the table my pages read.** I reuse `code.archetypeSchema.ELEMENTS`, coined by builder 2P2, for the name of an element. Every page of my area prints `r.name`, which is `EL_NAME[e.el]` from `components/journey/journeyData.js`:28 (set at line 398). The words are the same five. The merge should record `journeyData.js · EL_NAME` as a second source of that variable. The element's character is a new variable, `code.journeyData.EL_HZ`.

8. **Two measure families the inventory missed.**
   - `metric.intake_spend.percent`: the two brush marks "Takes in" and "Spends" on `reading.dm.run`. `RunSequence.jsx`:101 to 104 sums the shares of the elements whose function is Body or Mind against the other three, and lines 165 and 166 draw each sum out of 100.
   - `metric.relation.family`: the relation mark of an energy and the Day Master (the seal and the energy's dot, set apart for feeds, overlapped for shapes, the seal alone for the core). `journeyData.js`:603 to 607 works the edge, `EnergyJourney.jsx`:183 draws it. One mark an energy (ELEMENT × 5), outcome FAMILY × 5.

9. **`icon.inline-el` is not picked by the chart.** The base names it "First run element sign". `components/onboarding/OnboardingSteps.jsx`:281 to 288 is a fixed table of six hour windows, each with an element, and line 321 draws `ElementSign` for each tile. Every reader sees the same six tiles. It is bound as a field on `firstrun.step4a` so the family keeps a page, and its note says it is fixed.

10. **Code text that waits behind written station text.** `journeyData.js`:948 `REL_HEAD_FALLBACK` holds five headline patterns used only where a pair has no headline. All 25 pairs have `head` and `head_yin`, so none shows. `journeyData.js`:1059 reads a stem cell `energy_faces`, which is empty in every stem file. Neither is bound. Both are noted on the fields that would show them.

11. **`STEM.yourNature_desc` and `STEM_BAND.yourNature_desc`: who reads which.** `reading.daymaster.claims` reads the stem baseline (`JourneyStage.jsx`:995, `STEM_CARD_DATA[stem].yourNature.desc`). `reading.dm.condition` reads the line by condition (`runNature`, `JourneyStage.jsx`:620), and `reading.dm.core` shows the baseline under "Its character" only when the two differ (`RunSequence.jsx`:152).

## B. Census rows whose class was wrong in my area

- LABEL rows that are data: the hour wheel of `firstrun.step4` (ord 8), the delivery time of `firstrun.step7a` (ords 4 and 8), the page count line of every reader page of `reading.daymaster.*` and `reading.dm.*`, the role pills "Grow it", "Release it", "Keep" on `reading.daymaster.five`, `reading.energy`, `reading.energy.fn.remedy`, `reading.energy.fn.where` and `reading.sheet` (they follow the energy's role, `MergedViews.jsx`:227).
- A FIXED row that is a variable family: the five turning element signs of `firstrun.loading` (ord 2) are `icon.el`, all five drawn for every reader.
- Rows the matcher split or matched by chance: the ends of a style thread ("Focused" given `STEM.stem_keywords`) are `FUNCTION_METRICS.bars`. The ask line "How much a rival sharpens you" given `tpl_almanac` is `FUNCTION_METRICS.bars` (QA2 note 1). The face chips "Overprepared" are `STEM.shadows` (QA2 note 2).
- `div.mg-dbar` on `revelation.story.model` and `svg.wm-zones` on `reading.catalogue` carry a measure name taken from a nearby label (QA2 note 6). They are the dominance bar and the release and grow zones.

## C. Judgement calls for the director

1. **Relation caption and relation mark: FAMILY, not PAIR_RELATION.** The five ties of an energy to the Day Master (own, feeds you, shapes you, you feed, you shape) are the class FAMILY seen from the Day Master (ruling 3). PAIR_RELATION × 5 is the same five ties between two Day Masters (builder 2P3 uses it for the pair). I kept FAMILY for one chart and left PAIR_RELATION to two charts.
2. **Chart-level measures sit on TEMPLATED × 1**, as the base files the condition and the strength score. `metric.intake_spend.percent` follows that, with two forms.
3. **What the reader types is a field.** The pickers of the first run and the city search are bound to `derived.reader_input` and `derived.place_search` (NONE, 0). They are the source of the chart, not an archetype.
4. **Carousels are fields.** The ten plates and names of `firstrun.welcome` and the five signs of `firstrun.loading` show the whole set to every reader. They are bound so each variable lists the page, and each note says the chart does not pick them.
5. **Type as used.** The headline and nature line of an energy are `text.teaser` on the tile (`reading.energy`) and the sheet, and `text.reading` on their page (`reading.energy.own.nature`). The three words are `text.vocab` though their home, `ELEMENT_GOD.fn_reading`, is a reading.
6. **Singleton** is set on the reader's own identity wherever it is drawn: the Day Master name, seal, plate, paintings and stem line, the taichi mark, the condition and its dial, the wheel and its nodes, the dominance bar, each energy's ink dot, share, role pill and relation mark, the type name. It is set on reading pages too, so the dev bar can use one rule.
7. **A page note.** Each page of `reading.daymaster.*` and `reading.dm.*` carries a `note` key after `fixed`, with the overlap between the two Day Master readings. The shape in `02_PHASE2.md` has no page note. The merge can keep or move it.
8. **The older year page.** `02_PHASE2.md` section 3 gives 2P1 the row of `almanac.year.old`. My task message names the three `legacy.*` pages only, and builder 2P4 wrote `obsolete_pages_4.json`. `obsolete_pages.json` holds the three.

## D. Planned content bound to a slot

- `MEASURES.function_line` (CBR-1 A, 75 units) on `reading.energy.fn.measures`, field "Measure: the line for your level (planned)". No element draws it today (`MetricBars.jsx`:53). The slot is each measure row.
- `ELEMENT_GOD.edge_latent` (CBR-3 A, 50 units) on `reading.energy.fn.where`, field "Where it runs: lead line", as the second variable. Today a thin energy to grow shows the written lead and an absent one shows no edge (`journeyData.js`:713).
