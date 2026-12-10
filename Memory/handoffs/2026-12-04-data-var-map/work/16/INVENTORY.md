# F12 inventory: the seven-section Day Master page against the six-page guided reading

Base: origin/main 2407d89 (7 December). Chart used to read both: an invented chart, 11 March 1987 14:00 (己, Underfueled).

- The seven-section page: `DayMasterPage`, `Elementum_App/src/components/journey/MergedViews.jsx:107-200`, mounted at `JourneyStage.jsx:985-1001` (screen `daymaster`, LeafReader id `daymaster`, units `.dmp-sec`). Door: the name on the catalogue, `V5Views.jsx:75` (`.v5-iddoor`, `onFirstReading`), wired at `JourneyStage.jsx:927` to `goScreen('daymaster')`. Map pages `reading.daymaster.{head,sign,claims,five,run,edge,type}`.
- The six-page reading: `RunSequence`, `Elementum_App/src/components/journey/RunSequence.jsx:90-241`, mounted at `JourneyStage.jsx:1013-1021` under `V5_LIVE && DP2` (screen `run`, LeafReader id `run`, units `.dmr-page`). Door: the seal in the wheel, `JourneyStage.jsx:656` and `:661` (`goScreen('run')`). Map pages `reading.dm.{who,core,run,condition,energies}`. On elementum.life (DP2 off) the seal opens `RunPage` instead, the name is plain text (`V5Views.jsx:74` draws it as a door under DP2 only), and the Archetype chip (`TypeChips`, `MergedViews.jsx:83`, wired to the same `onFirstReading`) opens the seven-section page.

Status words: **same** (the six-page reading shows the same words or the same data), **partly**, **not at all**.

## Section 1 · head (`.dmp-head`, MergedViews.jsx:119-127, map `reading.daymaster.head`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Day Master plate | `plateOf(stem)`, MergedViews.jsx:120 (`image.stem_medallion`) | Not this picture. p1 opens with the Day Master painting (`dmArt(stem,1)`, RunSequence.jsx:127) and p3 sets the seal over the dial (RunSequence.jsx:163) | partly (same stem, other art) |
| Label "Your Day Master" and the name | MergedViews.jsx:121-122 (`STEM.archetype_name`) | p1 `paper-ey` and `paper-h`, RunSequence.jsx:129-130 | same |
| Taichi mark and element line | MergedViews.jsx:123, `STEM_LADDER[stem].element_line` (`STEM.ladder` row element_line), fallback `m.stemLit` | p1 prints "己 Yin Earth" built in JSX (RunSequence.jsx:131). The rest of the line ("the field that turns what it holds into growth") and the taichi mark are not shown | partly |
| Recognition line | MergedViews.jsx:124, `STEM.ladder` row recognition | p2 only in its fallback branch, when the stem's baseline nature equals the band's nature (RunSequence.jsx:152-155) | partly (some charts) |
| Manifesto | MergedViews.jsx:125, `m.manifesto` (`STEM.manifesto`) | nowhere | not at all |
| Foot line: what a Day Master is | MergedViews.jsx:126, `LADDER.naming_footnote` (`tpl_ladder · naming_footnote`) | nowhere | not at all |

## Section 2 · the sign (`.dmp-signcard`, MergedViews.jsx:128-135, map `reading.daymaster.sign`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Sign painting | `dmArt(stem,1)`, MergedViews.jsx:129 (`image.dm_painting`) | p1 `paper-art`, RunSequence.jsx:127 | same |
| Core energy dot and "{El} · your core energy" | MergedViews.jsx:131 (`image.dot_sign`, `icon.el`, `code.archetypeSchema.ELEMENTS`) | p2 dot, name, 汉字 and the eyebrow "{Name} · its core energy", RunSequence.jsx:141-144 | same data, other label |
| Label "The sign" | MergedViews.jsx:132, fixed | none | label only |
| What the core element is | MergedViews.jsx:133, `LADDER.element_heading[coreEl]` (`tpl_ladder · element_heading`) | nowhere | not at all |
| Overview, with taichi marks | MergedViews.jsx:134, `STEM_CARD_DATA[stem].identity.overview` (`STEM.dm_overview`), `WithTaichi` | p1 `paper-p`, RunSequence.jsx:135, same words, no marks | same words (marks not shown) |

## Section 3 · your nature (MergedViews.jsx:136-147, map `reading.daymaster.claims`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Nature painting | `dmArt(stem,2)`, MergedViews.jsx:141 (`image.dm_painting`, the second) | nowhere | not at all (art) |
| Inscription | MergedViews.jsx:142, `identity.inscription` (`STEM.inscription`) | p1 `paper-lead`, RunSequence.jsx:136 | same |
| Your nature (the stem's baseline) | MergedViews.jsx:143, `yourNature.desc` (`STEM.yourNature_desc`) | p2 "Its character" when it differs from the band's nature (RunSequence.jsx:152), else p4 prints the same text as the band's nature (RunSequence.jsx:205) | same |
| As line | MergedViews.jsx:145, `STEM.ladder` row as_line | nowhere | not at all |
| You might notice: behaviour and the three claims | MergedViews.jsx:116 and :145, `STEM.ladder` row behaviour, `DM_READING[stem].claims` (`STEM.dm_claims`) | p2 fallback branch only (RunSequence.jsx:153-155) | partly (some charts) |
| Contrast line | MergedViews.jsx:146, `STEM.ladder` row contrast | nowhere | not at all |

## Section 4 · through your five energies (MergedViews.jsx:149-169, map `reading.daymaster.five`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Lead line | MergedViews.jsx:151, `LADDER.model_heading` (`tpl_ladder · model_heading`) | nowhere | not at all |
| Five rows: dot, "{El}, your {Fn}", share, strip painting | MergedViews.jsx:155-159 | p5 and p6 list the energies to grow and to release with dot, "{El} is your {Fn}", share (RunSequence.jsx:63-77). The strip painting is on each energy's own page | partly |
| Rungs: nature, function in plain words, In you, You might notice, pill and try | MergedViews.jsx:160-164 (`tpl_ladder · nature_pair`, `function_plain`, `in_you`, `notice`, `try`, `STEM.ladder` self_nature) | not in the reading. Each row of p5 and p6 opens the energy's page, which draws the same five rungs (`EnergyRungs`, JourneyStage.jsx:1067, MergedViews.jsx:235). The core's nature rung is on p2 (`energyNature`, RunSequence.jsx:147) | partly (one tap away) |

## Section 5 · how you run (MergedViews.jsx:170-176, map `reading.daymaster.run`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Heading | `LADDER.condition[cond].heading` (`tpl_ladder · condition`) | p3 headline `g.runHeadline` (`CONDITION.run_headline`), the same claim in other words ("You run Underfueled: more goes out of you than comes in." against "You run Underfueled: your Earth spends more than it takes in.") | partly |
| Body | `LADDER.condition[cond].body` | p4 says the same in other words (the band's nature, gifts and costs, `CONDITION.reading`) | partly |
| Try this | `LADDER.condition[cond].try` | p4 "What helps" (`CONDITION.reading` helps) is the general rule. This one step is not shown | not at all |
| Door "How am I running?" | MergedViews.jsx:175 | it is the door to this reading | moot |

## Section 6 · how your edge is built (MergedViews.jsx:177-179, map `reading.daymaster.edge`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Edge line, with taichi marks | `DM_READING[stem].edge` (`STEM.dm_mechanism`) | nowhere | not at all |
| Edge painting | `dmArt(stem,3)` (`image.dm_painting`, the third) | nowhere | not at all (art) |

## Section 7 · your type (MergedViews.jsx:180-197, map `reading.daymaster.type`)

| Block | Source | Six-page reading | Status |
|---|---|---|---|
| Stage painting | `dmStage(stem)` (`image.dm_stage`) | p4 lays the same painting faint under the foot (`dmr-ground`, RunSequence.jsx:203) | same art |
| "Your type · {name}" | `t.name` (`tpl_type · name`) | nowhere | not at all |
| Mode line | `LADDER.mode_plain[fn]` (`tpl_ladder · mode_plain`) | nowhere | not at all |
| Need line | `LADDER.need_pattern` with `need_phrase` | p5 start line `g.start` ("Start with Fire, your Mind.", `tpl_rx_ribbon · clauses`) names the same energy in other words | partly |
| Start here: the step | `ladderTry(need.fn,'catalyst',volume)` (`tpl_ladder · try`) | not in the reading. The same step is on the needed energy's own page (rung 5) | partly (one tap away) |
| Circle: two plates, circle head and close | `t.circle.fuel`, `t.circle.head` (`tpl_type · circle`), `LADDER.circle_close` | nowhere (the catalogue's circle tile shows the plates) | not at all |
| A Balanced chart: the type line | `TypeLine`, `g.type.line` (`tpl_type · pattern`) | nowhere in the reading (the catalogue shows it) | not at all |
| Doors: "Who completes your chart?" and "Replay your first reading" | MergedViews.jsx:193-194 (`tpl_type · circle` cta) | nowhere | not at all |

## Common to every card
| Block | Six-page reading | Status |
|---|---|---|
| Stage painting as the page ground (`dmp-stage`, JourneyStage.jsx:989) | p4 only | partly |
| Back row "YOUR READING · YOUR DAY MASTER" | "YOUR READING · {NAME}" (JourneyStage.jsx:1010) | same place, other words |
| Reader progress | same reader | same |

## What only the seven-section page shows (the fold list)
1. element line (the words after "Yin Earth"), 2. manifesto, 3. foot line, 4. recognition (where p2 does not show it), 5. what the core element is, 6. as line, 7. You might notice (where p2 does not show it), 8. contrast, 9. nature painting, 10. five-energy lead line and rungs, 11. condition heading, body and try, 12. edge line and painting, 13. the type card and its two doors, 14. the plate and the taichi marks.
What became of each is in SUMMARY.md and FOLD.md.
