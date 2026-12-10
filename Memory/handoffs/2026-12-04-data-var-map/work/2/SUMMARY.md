# Phase 2: the merged map

Date 2026-12-04. Built by `work/2/merge.py` from the base (`work/2/base/`), the four page builders and the decisions in `work/2/merge/decisions.json`. `work/2/validate.py` passes. Nothing outside `work/2/` was written. The four source files are in `work/2/datamap/`.

## Totals

- Axes: 133. By kind: computed 46, primitive 37, compound 29, calendar 8, pair 7, form 5, alternate 1. By status: live 122, obsolete 11. New axes 101: to write 11, to home 76, part only 14.
- Variables: 358, and 14 keys. By status: live 331, planned 11, dormant 9, partial 7. 26 carry to_write (ruling 57) and 46 carry units_reason.
- Pages: 135. By area: almanac 36, guidance 28, reading 25, compat 14, firstrun 12, profile 7, revelation 6, upgrade 3, codex 2, app 2. By kind: reading 90, flow 20, catalogue 11, utility 8, art 6. 7 were read from code and not walked.
- Fields: 1,042, with 1,600 bindings to variables. By type: text.vocab 212, derived 208, text.reading 154, image 144, text.template 125, icon 95, metric 85, text.teaser 19. Singleton 239, shown whole 9.
- Obsolete rows: 265. retired_ore 120, written_no_page 63, icon_unused 30, old_design_only 20, axis_obsolete 12, held_empty 8, image_unused 8, parked_by_ruling 4.
- The census: 3,359 raw fields, all traced (`work/2/trace.json`): field 1,679, fixed 1,460, obsolete 220. 140 pages and 4 obsolete pages: 134 are pages of the map, 9 are rows of the obsolete list (3 legacy pages, the 5 fallback ids of the older year page and almanac.year.old), 1 is folded (almanac.day.sits.days into almanac.day.sits.week). One page of the map is not in the census: almanac.year.zodiac.meetings (ruling 34).

## Variables by type and status, units

Units of chart classes are what must exist once. A line written again for each year sign, and a variable keyed by the calendar alone (JIAZI, WORLD_YEAR), is counted apart as the need of one year. Dormant variables are written and cannot show: nobody writes for them.

| Type | Variables | Live | Partial | Planned | Dormant | Units (chart classes) | Written | Missing | Dormant units | Need of one year | Written over the years written |
|---|---|---|---|---|---|---|---|---|---|---|---|
| text.reading | 137 | 122 | 2 | 11 | 2 | 6,440 | 6,112 | 328 | 23 | 170 | 235 |
| text.vocab | 84 | 76 | 3 | 0 | 5 | 1,051 | 1,051 | 0 | 389 | 3 | 6 |
| text.template | 68 | 66 | 0 | 0 | 2 | 383 | 383 | 0 | 8 | 34 | 51 |
| text.teaser | 3 | 2 | 1 | 0 | 0 | 30 | 30 | 0 | 0 | 2 | 4 |
| icon | 10 | 10 | 0 | 0 | 0 | 50 | 50 | 0 | 0 | 0 | 0 |
| image | 13 | 12 | 1 | 0 | 0 | 161 | 161 | 0 | 0 | 1 | 1 |
| metric | 26 | 26 | 0 | 0 | 0 | 480 | 0 | 0 | 0 | 0 | 0 |
| derived | 17 | 17 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| all | 358 | 331 | 7 | 11 | 9 | 8,595 | 7,787 | 328 | 420 | 210 | 297 |

Planned and not written: 11 variables, 328 units. CBR-1 A: MEASURES.function_line 75. CBR-1 A: MEASURES.day_line 30. CBR-1 A: MEASURES.pair_line 21. CBR-1 A: MEASURES.domain_line 9. CBR-1 A: MEASURES.day_ask 5. CBR-1 A: MEASURES.pair_ask 7. CBR-1 A: MEASURES.domain_ask 3. CBR-2 A: tpl_almanac · GOD · month_line 60. CBR-3 A: ELEMENT_GOD.edge_latent 50. UX7 A: tpl_almanac · ENERGY · day_portrait 34. UX7 A: tpl_almanac · ENERGY · month_portrait 34.
Partial: 7 variables, all keyed by the calendar alone (the year sign's title, tease and painting, the world's sign). tpl_year · lived.world 10 of 90. tpl_year · lived.worldname 1 of 9. tpl_year · tease 4 of 120. tpl_year · title.animal 3 of 60. tpl_year · world 20 of 90. tpl_year · worldname 2 of 9. image.year_sign 1 of 60.
Each year sign: 12 variables carry per JIAZI. A sign in progress needs 92 of their units and its lived form 92. Due by 4 February 2027: the lived form of the Fire Horse year and the Fire Goat painting. Due by 1 July 2027: the Earth Monkey year (ruling 37).

## Flags

- On axes: NEW_AXIS 101, SPECIAL_FAMILY 67, AXIS_CHANGED 10.
- On variables: NEW_AXIS 187, AXIS_CHANGED 119, SPECIAL_FAMILY 116, NOT_IN_STATION 88, COUNT_UNPROVEN 2.
- On fields: NEW_AXIS 443, NOT_IN_STATION 308, SPECIAL_FAMILY 217, COUNT_UNPROVEN 4.
- NO_DOOR sits on 78 rows of the obsolete list and on no variable. COUNT_UNPROVEN is left on 2 variables (the sentence counts of the day and pair measure facts) and on no axis.
- The lists are in `FLAGS.md`. The defects and copies met on the way are in `FOUND_ON_THE_WAY.md`.

## What the merge changed against the base

- Variables: 266 in the base, 358 now. 88 were proposed by the page builders and 2 of them were folded into a base variable. 7 base variables were split, which made 10 new ids and dropped 2 old ones. 2 were added by the merge. 3 went to the obsolete list and 1 to the keys.
- Splits (rulings 32 and 44): `tpl_almanac · TEMPLATED · head` into `tpl_almanac · TEMPLATED · head.energy`, `tpl_almanac · TEMPLATED · head.lead`. `tpl_almanac · TEMPLATED · land` into `tpl_almanac · TEMPLATED · land`, `tpl_almanac · TEMPLATED · land.void`, `tpl_almanac · TEMPLATED · land.quiet`. `tpl_almanac · TEMPLATED · rule` into `tpl_almanac · TEMPLATED · rule`, `tpl_almanac · TEMPLATED · rule.even`. `tpl_depth · TEMPLATED · bond` into `tpl_depth · TEMPLATED · bond`, `tpl_depth · TEMPLATED · bond.none_hard`. `tpl_stars · TEMPLATED · star_void` into `tpl_stars · TEMPLATED · star_void`, `tpl_stars · TEMPLATED · star_void.own`. `tpl_year · hex` into `tpl_year · hex`, `tpl_year · hex.none`. `metric.year_sign.figure` into `metric.year_hexagram.reader`, `metric.year_hexagram.world`.
- Folds (rulings 48 and 50): `code.ChaptersViews.AGE_SPAN` into `code.positions.GATES`. `code.AlmanacYearB2.function_line` into `tpl_relation_row · pattern`. No other twin id was found: the proposals were compared by source file, by axis and by words. Where the same words are typed in two or more files the map holds one variable with every home in `source.also` (20 variables).
- Renames: no variable id was renamed. Two ids left by a split (`tpl_almanac · TEMPLATED · head`, `metric.year_sign.figure`), and `work/2/remap.json` maps each old id to the new.
- Axes: 130 in the base, 133 now. Added: CHART × 1 (ruling 41), PAIR × 1 (46), TIME_SPAN × 5 (52), PILLAR_ECHO × 2 (45), DOMAIN_STATE × 4 (47). The alias rows BAND and PAIRING_RULE left the list and sit under their axis (ruling 60). Five compounds held inside a coarser folder became new axes (ruling 55). Eight new axes moved from part only to home, because code text is keyed by them alone (ruling 31 and the proposals): BRANCH, DIRECTION, STRUCTURE_STATUS, BOND, SHOWN, YEAR_REACTION, EVENT_KIND, ANIMAL.
- Axis moves of a variable: `tpl_almanac · TEMPLATED · rule` FAMILY_PERIOD_POLE × 13 to FAMILY_DIRECTION × 10. `code.almanacResolve.landing_clause` EVENT_KIND × 6 to TEMPLATED × 1. `icon.ar` POLE × 3 to DIRECTION × 2. `tpl_almanac · TEMPLATED · pillar` LEAD_KIND × 12 to PILLAR_ECHO × 2. `metric.lift.step` PERIOD × 3 to TIME_SPAN × 5. `metric.pair_ring.number` PAIR_MEASURE × 7 to PAIR × 1. `metric.pair_relation.tie` TEMPLATED × 1 to PAIR × 1. `metric.condition.band` TEMPLATED × 1 to CHART × 1. `metric.dm_strength.score` TEMPLATED × 1 to CHART × 1. `metric.intake_spend.percent` TEMPLATED × 1 to CHART × 1. `metric.star_count.number` TEMPLATED × 1 to CHART × 1. `metric.decade_strip.position` TEMPLATED × 1 to CHART × 1. `metric.blueprint_figures.marks` TEMPLATED × 1 to CHART × 1. `metric.season_month.state` TEMPLATED × 1 to CHART × 1. `metric.period_keywords.words` TEMPLATED × 1 to PERIOD × 3.
- Counts: `code.CodexScreen.ENTRIES` 24 to 40 units (five parts an entry). `code.positions.GATES` 12 to 16 (the age span is a fourth form). Two derived facts were set to 0 units.
- Sources: `POSITION.term`, `POSITION.term_zh` and `POSITION.slot_zh` are built in code and their station keys are unread twins (ruling 33). `tpl_relation_row · pattern` cites the six files the new design draws.
- Dormant (ruling 51): `GOD.adj_catalyst`, `GOD.adj_friction`, `ELEMENT_GOD.adj_chips`, `code.depthResolve.GLOSS`, `code.depthResolve.STAR_GLOSS`, `code.journeyData.REL_HEAD_FALLBACK`, `tpl_almanac · ENERGY · year`, `tpl_depth · TEMPLATED · year_bond`, `CONDITION.run_line`. 6 bindings to a dormant variable were taken off their fields and named in the field note.
- Fields: 25 bindings were moved by a split, 8 by a fold, 3 were added, 4 twin bindings were joined. Every binding now takes its axis and count from its variable. The page `almanac.year.zodiac.meetings` was added with two fields lifted from the stars page. 9 fields carry all_shown.
- Flags were worked out again by script: an axis flag goes to every variable keyed by it and every field that draws it. The flag reasons the builders wrote into field notes were taken off the notes and written as `flag_note`.

## Variables with no field

Fifteen variables of the base are drawn by no field. Each was checked against its reader in the code before it was settled.

- Retired to the obsolete list: `REMEDY.defline` (written_no_page, NO_DOOR: no code reads the two remedy lines), `GOD.keyword` (written_no_page, NO_DOOR: its only reader is the older domains section of an energy, the obsolete page legacy.energy.domains) and `image.library_tile` (image_unused: four files are fixed pictures, no page picks a tile by the element).
- Moved to the keys: `CONDITION.remedy` (it holds the id of the remedy a condition takes).
- Dormant: `CONDITION.run_line`, `tpl_almanac · ENERGY · year`, `tpl_depth · TEMPLATED · year_bond`, `code.depthResolve.GLOSS`.
- Kept with a surface and no page: the five push lines of `tpl_almanac`. Kept planned with no page: `MEASURES.day_ask`, `MEASURES.pair_ask`.
- No field was found missing on a page of the map, so no field was added for them.

## After the Phase 2 check

The check (`QA.md`) found no wrong variable, axis, count or status. Its two blockers, nine should-fix items and the notes are applied through `decisions.json`, with rulings 54 to 61 and the five points of `DIRECTOR_NOTES.md`.

- B1: on `guidance.mentor` the reader's messages are from Free, and the Mentor's answers are locked for Free and Seeker. B2: five fields on `guidance.chapters.sections`, `guidance.chapters.years` and `almanac.year.zodiac.meetings` take the lowest tier of their page. The tiers of `app.error` were empty and are now all three.
- Tiers are true to the page (ruling 54): 135 fields lost from locked_for a tier their page does not list.
- S2: `tpl_chapters · ENERGY · decade` has 9 forms and 2 alternates, `tpl_chapters · TEMPLATED · land` 3 forms and 2 alternates. Every variable was tested for a and b keys counted as forms: no other has the fault. Five code variables whose units stood above the product with one form were given their forms.
- to_write (ruling 57): 26 variables, found by script from the units, the reach of one sign and the station keys. `tpl_year · lived.animal` reads 13 of 25 for a Snake year: that is its reach, not a gap.
- Types and flags sit on each binding (the director's notes 1 and 2). A field keeps the union of the flags without AXIS_CHANGED, and the type of its first binding. Four question lines of add-a-person moved to `fixed.labels` with `{name}` (ruling 59), so the map has 1,042 fields.
- A variable carries `shown_as`, the one display form: `STAR_DAY × 8 (5 to write)`, `FAMILY·ENERGY_STATE × 17, each year sign`, and `no axis` for a derived number or date (the director's note 3).
- Eight obsolete rows that hold no text have the status held_empty (ruling 58). PERIOD_SIDE has its true basis (ruling 56).
- `validate.py` now tests: units_reason, the product of a compound, the tiers of a field and of a page, the type of a field and of each binding, one signal test a page, a fixed trace row in a list that holds something, NEW_AXIS from the disk and REA_01, SPECIAL_FAMILY on every variable of a computed, calendar or pair axis, the order of the census, and that the place an obsolete row names exists.

## The page signal

Every page has a `signal` with the key `test`, copied from `work/2/qa/signals_fix.json` (ruling 61). Phase 5 builds the page finder from `test` alone. Its keys: `hash`, `screen`, `reader`, `visible`, `absent`, `text`, `no_text`, `guide`, `no_guide`, `tab`, `no_tab`. The older keys (`route`, `screen`, `reader`, `selector`, `text`, `how`) stay as the builders wrote them, in one form. The route is null on the 26 pages of Domains, Life Chapters, Stars and the Blueprint, the 13 year pages inside a reader carry their reader id, and `app.tabbar` carries `overlay: true`: it is a bar, not a page. 125 of the 127 signals the check could walk hold on their own page and on no other. `codex.hub` and `codex.entry` are one screen. Not tested, since no walk reaches them: `profile.recovery`, `upgrade.ceremony`, `upgrade.welcome`, `app.error`.

Three things Phase 5 must know (from `QA.md`, S1):

- "On screen" must leave out an inactive journey screen (`.jscreen:not(.active)`) and a card the reader has turned off (`[data-lf-off]`). Every page of a reader is in the DOM at once.
- The readers of Life Chapters, Domains, Stars, the Blueprint and the Almanac pack blocks onto pages by the height of the screen. A block (a decade, the board, the year cards) can land on a page beside another. The page templates follow the census order of precedence (gap, then chapter head, board, decade, years, sections), and the tests write that order as `absent` lists. The finder should be ready to show the fields of a second block on the same page.
- The chosen tab of a domain page (`.dpp-tab.on`) sits on the opening page, which is turned off on later pages. Read it from the DOM, seen or not.

## Not settled

- The grain of the Free portrait of a day and of a month (UX7 A) is the director's proposal: 34 units each, for the owner to confirm (ruling 30).
- `CONDITION.run_line` is held dormant. The owner may prefer to retire it: its reader is the older first reading, kept as a fallback that cannot mount.
- GOD_DOMAIN_PERIOD_SIDE is new by ruling 55 and its tier is to_write, not to_home as the ruling says of all five: the planned month line (CBR-2 A, 60 units) is keyed by it, and the rule of ruling 29 decides the tier.
- FUNCTION_MEASURE × 15 is not flagged new: its folder FUNCTION_METRICS is taken as its home. The check notes it as the same case as the five compounds, and ruling 55 does not name it.
- The sentence counts of the measure facts (142 for a day, 53 for a pair) are the audit's and carry COUNT_UNPROVEN.
- One structure state the code allows was not met in 337,129 charts, and 23 written units were not met in 51,000 (`base/counts.md` section 12).
- Four signal tests repeat the text signal of the map and were not walked: `profile.recovery`, `upgrade.ceremony`, `upgrade.welcome`, `app.error`.
- The page `almanac.year.zodiac.meetings` and the 6 pages the census marks from_code were read from the component, not walked.
- 49 judgement calls are listed in `FLAGS.md` section 6, each with the choice not taken.
