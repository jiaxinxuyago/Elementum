# The data variable map: the full report

2026-12-04, 21:20 UTC. Written by the director of the Beta 1 design pass for the owner. Every number here was read from the source or from a checker's file.

## 1. What you have

| What you asked for | Where it is | Verdict of the final check |
|---|---|---|
| 1. A full map of every UI field, with the axis family catalogue | Source: `Reading/Database/datamap/` (four JSON files). Document: `Reading/Documents/REA_03_Reading_Generation_Schema.md` and `REA_03A_Data_Variable_Map_Pages.md`. Workbook: `Reading/Database/REA_03_generation_schema.xlsx` | Met |
| 2. The dev bar's Schema tab on the dev link, for every page | dev.elementum.life, dev bar, Schema | Met |
| 3. The axis and variable folders brought up to the new layout | `Reading/Database/templates/by_axis/json/_AXES.md`, a card in every axis folder, `_NEW_AXES/`, `by_variable/` | Partly met: sorted and labelled, not tidied |
| 4. One large obsolete section | `obsolete.json`, and the Obsolete block of REA_03 | Met |
| 5. New fields recorded on each template | 311 by-variable records, a map block in the 91 older ones, the axis cards | Met |
| 6. The classes, axes and counts of the new variables | `axes.json`, block M3 of REA_03 | Met, with notes |

The map: 133 axis families, 359 variables and 14 lookup keys, 135 pages, 1,045 UI fields with 1,609 bindings, 265 obsolete rows. Variables by type: written text 293 (reading 138, vocabulary 84, templates 68, teasers 3), metrics 26, derived facts 17, pictures 13, icons 10.

JSON is the source. One tool writes everything else from it: `npm run datamap` in `Elementum_App`. Its check runs inside `npm run check`, so the document, the workbook and the dev bar cannot drift from the source without the check going red.

## 2. The flags you asked to be told of

### New axes: 101 of the 133 have no folder and no name in the taxonomy document

The reason is one finding: the `TEMPLATED` folder and the code have held this content without ever naming the class it is keyed by.

**11 have content still to write.** This is the work to plan.

| Axis | Count | What waits |
|---|---|---|
| FUNCTION_MEASURE_BAND | 75 | The line for each level of a function measure (CBR-1 A). 75 units, the retired drafts to revive |
| GOD_DOMAIN_PERIOD_SIDE | 60 | The month's fuller line for a part of life (CBR-2 A). 60 units |
| PAIR_MEASURE_BAND | 21 | The line for each level of a pair measure. 21 units |
| FAMILY_ENERGY_STATE | 17 | The Free portrait of a day and of a month (UX7 A). 34 units each |
| DAY_MEASURE_BAND | 15 | The line for each level of a day measure. 30 units |
| DOMAIN_MEASURE_BAND | 9 | The line for each level of a domain measure. 9 units |
| PAIR_MEASURE, DAY_MEASURE, DOMAIN_MEASURE | 7, 5, 3 | One ask line a measure. 15 units |
| JIAZI | 60 | The year sign: one sign and one lived form each year |
| WORLD_YEAR | 9 | The world's sign, entered by hand, ends in 2032 |

Also planned on an axis that exists: the 50 leads for an energy the chart holds thin or absent (CBR-3 A).

**76 are written and drawn, and need only a name and a home.** Nothing to write. They are listed in `_AXES.md` section 2 with where each lives today. No home is proposed for any of them yet: that is the open part of deliverable 3.

**14 are parts of a compound or sets of outcomes.** A name in the catalogue is all they need.

### Fields that home to a special family: 218

A special family is keyed by something other than one chart's standing class: the calendar (a year or day sign), two charts at once (compatibility), or an outcome the engine works out (a measure's level, a period's state). 67 axes are of this kind. The fields are listed by family in REA_03, block M1 part 4, and in the dev bar's Flags view.

### The other flags

- Text a reader sees that lives in code: 88 variables, drawn by 311 fields. The rule since 29 November is that every line comes from the station. The map records where each must go. It moves none.
- Written content with no page in the new design: 63 rows, the seat readings among them.
- Counts not proven: 2 (142 day sentences and 53 pair sentences, taken from the audit).

## 3. The scale of the content

- Text keyed by a class of the chart: 8,334 units needed, 8,006 written, 328 to write. All 328 are lines your rulings already ordered.
- Each year sign: 92 units for the year in progress and 92 for its lived form.
- Written and dormant: 420 units behind a fallback that cannot fire today.
- Retired in the station: 120 sets. Written and unreachable by any chart: 321 units.

Counts were proven by running the engine over 42,600 charts in full and 337,129 for chart-only counts. A standing test proves 118 of the 133 axis counts against the engine's own lists on every `npm run check`.

## 4. Each phase

| Phase | Started | Let go on | Second-agent check |
|---|---|---|---|
| 1 Census of fields, inventory of the variable base | 06:27 | 09:58 | Census: failed, then passed. Inventory: failed twice, then a narrow fail on two fields that I carried into Phase 2 by ruling |
| 2 Every field gets its variable, type, axis and count | 09:58 | 11:44 | Failed on 7 tier fields and 68 page signals, then passed |
| 3 The generator, REA_03, the workbook | 11:44 | 12:46 | Passed, then confirmed after eight should-fix items |
| 4 The database folders | 11:44 | 12:58 | Failed on 2 blockers, then passed |
| 5 The dev bar | 11:44 | 20:39 | Failed three times (3, 2, then 1 blocker). I cured the last myself and the final check confirmed it on the live link |
| 6 The final check | 20:40 | 21:15 | Pass with notes, no blocker |

Times are UTC on 4 December. The Fable usage limit stopped the work from 14:35 to 17:43.

## 5. What is not done, and what is weak

1. **The written counts are a snapshot of midday 4 December.** Content sessions wrote 64 more lines that evening. I added the one new family they created. Five other variables are behind and are listed in `datamap/README.md`. No tool recounts. This is the first thing I would build next.
2. **Deliverable 3 is sorted, not tidied.** 76 axes wait for a home. Eight stale things in `Reading/Database/` are listed in its README and untouched.
3. **328 units to write is partly my proposal.** 68 are the Free portraits at a grain I proposed (17 cells, two paragraphs). 30 are day measure lines in two alternates where your ruling asks for one.
4. **Seven pages were read from code, never walked:** the paid ceremony, password recovery, the sign-in sheet, the error screen, the meetings page of a year, and the profile and the Mentor in part.
5. **The schema sweep is not in `npm run check`.** It needs a running server. A class renamed in the app can blind the tab on one page until someone runs it.
6. **Eight live counts rest on one-off engine runs** and are not re-proven by the standing test.
7. **Three outputs count one flag in three units.** Special-family fields read 218 in REA_03 (fields), 278 in the workbook (bindings), 256 in the dev bar (field and family pairs). Each is right for its unit. None says which unit.
8. **REA_03 opens with history.** The first number is on line 83. It is 389 KB against a limit of 450.
9. **The handoff folders are still in `ComparativeAnalysis/Handoffs/`.** I said I would move the three active ones to `Memory/handoffs/` after this task. Not done: the map's documents cite the path.
10. **My own mistakes, each recovered.** A rebase stashed the working tree under a running dev server and cut one sweep run. I ran the twin tool after the map tool had refused an edit, which deleted the map's generated views until the next run. I headed one status with a time ten minutes wrong.

## 6. Found on the way, none fixed

46 rows in `Reading/Database/datamap/FOUND_ON_THE_WAY.md`. The ones a reader can meet:

- From 4 February 2027 the year switch drops a Seeker or Advisor onto the older year layout: the Fire Horse year has no lived form. The Earth Monkey year is due by 1 July 2027, the Fire Goat painting by 4 February.
- The hour finder names the reader's hour by an animal ("The Snake Hour"). The year reading's rule is that an animal names the year, never the reader.
- The upgrade sheet and the welcome screen promise the Energy Manual and the Elemental Draw, which have no door.
- "What's a pillar? → Codex" under the birth chart has no tap handler.
- The profile shows Beijing when no place was picked.
- 21 pieces of text are typed in two or more files (the ten Day Master names in three places, the function names, the lift words).

## 7. Waiting on you

- The grain of the Free day and month portraits (my proposal: 17 cells, two paragraphs).
- A home for the 76 written axes: a folder each, or a row in REA_01 and stay where they are.
- The eight stale items in `Reading/Database/README.md`.
- 49 judgement calls in `Reading/Database/datamap/JUDGEMENT_CALLS.md`, each with the choice not taken.
- From before this task: ENG1-LIVE, the BaZi reader's name, the word on release, the housekeeping session's 11 items (`Memory/handoffs/_HOUSEKEEPING_2026-12-04.md`: 783 files and 20.45 MB deleted, 49 moved).
