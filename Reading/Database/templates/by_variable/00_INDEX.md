# By-variable index: every variable of the data variable map

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

The map holds 374 variables. 62 sit in a pivot file the twin tool writes from the station (105 pivot files, one a station key). Each of those files carries a block "In the data variable map". The other 312 have a record file written from the map: the map's record, the fields that draw it and one row for each member of its axis.

The columns "Variable" and "Axis and count" give `[Var] - [AXIS] × [Count]`. Each file lists the fields that draw the variable, as `[UI Field] - [Var] - [AXIS] × [Count]`.

## Teaser text: `text.teaser` (3)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `ELEMENT_PAIR.cta_verdict` | Energy tile teaser | ELEMENT·PAIR × 25 | 25 | 25 | 0 | live |   | [md](md/cta_verdict.md) · [json](json/cta_verdict.json) | station pivot with a map block |
| `tpl_compat · teaser` | Pair teaser | PAIR_RELATION × 5 | 5 | 5 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_compat.teaser.md) · [json](json/tpl_compat.teaser.json) | map record with station text |
| `tpl_year · tease` | Year teaser for the next tier | JIAZI × 60 | 120 | 4 | 2 due each year (2 years written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.tease.md) · [json](json/tpl_year.tease.json) | map record with station text |

## Reading text: `text.reading` (138)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `CONDITION.defline` | Condition definition line | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/defline.md) · [json](json/defline.json) | station pivot with a map block |
| `CONDITION.reading` | Condition reading (how the Day Master runs) | CONDITION × 3 | 55 | 55 | 0 | live | AXIS_CHANGED | [md](md/reading.md) · [json](json/reading.json) | station pivot with a map block |
| `CONDITION.run_short` | Run line, short | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/run_short.md) · [json](json/run_short.json) | station pivot with a map block |
| `CONDITION.appr_tail` | Remedy tail line | REMEDY × 2 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/appr_tail.md) · [json](json/appr_tail.json) | station pivot with a map block |
| `ELEMENT_GOD.fn_reading` | Function reading of a god (define line and the three-angle ledger) | ELEMENT·GOD·DIRECTION × 100 | 1,300 | 1,300 | 0 | live |   | [md](md/fn_reading.md) · [json](json/fn_reading.json) | station pivot with a map block |
| `ELEMENT_GOD.edge` | The edge of a god (lead, three parts of life, measure) | ELEMENT·GOD × 50 | 250 | 250 | 0 | live |   | [md](md/edge.md) · [json](json/edge.json) | station pivot with a map block |
| `ELEMENT_PAIR.mechanism` | How the energy acts on the Day Master (mechanism) | ELEMENT·PAIR × 25 | 100 | 100 | 0 | live |   | [md](md/mechanism.md) · [json](json/mechanism.json) | station pivot with a map block |
| `ELEMENT_PAIR.function` | What the energy is for (function definition and advice) | ELEMENT·PAIR × 25 | 175 | 175 | 0 | live |   | [md](md/function.md) · [json](json/function.json) | station pivot with a map block |
| `ELEMENT_PAIR.carry` | Carry line (the state of an energy and its step) | ELEMENT·PAIR·CARRY_STATE × 115 | 230 | 230 | 0 | live | SPECIAL_FAMILY | [md](md/carry.md) · [json](json/carry.json) | station pivot with a map block |
| `ELEMENT_PAIR.carry_yin` | Carry line, the yin Day Master's own wording | ELEMENT·PAIR·CARRY_STATE × 115 (8 to write) | 16 | 16 | 0 | live | SPECIAL_FAMILY | [md](md/carry_yin.md) · [json](json/carry_yin.json) | station pivot with a map block |
| `ELEMENT_PAIR.mechanism_yin` | Mechanism, the yin Day Master's own wording | ELEMENT·PAIR × 25 (19 to write) | 46 | 46 | 0 | live |   | [md](md/mechanism_yin.md) · [json](json/mechanism_yin.json) | station pivot with a map block |
| `ELEMENT_PAIR.head` | Energy headline | ELEMENT·PAIR × 25 | 25 | 25 | 0 | live |   | [md](md/head.md) · [json](json/head.json) | station pivot with a map block |
| `ELEMENT_PAIR.head_yin` | Energy headline, yin Day Master | ELEMENT·PAIR × 25 | 25 | 25 | 0 | live |   | [md](md/head_yin.md) · [json](json/head_yin.json) | station pivot with a map block |
| `ELEMENT_PAIR.story` | Energy story | ELEMENT·PAIR × 25 | 25 | 25 | 0 | live |   | [md](md/story.md) · [json](json/story.json) | station pivot with a map block |
| `ELEMENT_PAIR.story_yin` | Energy story, yin Day Master | ELEMENT·PAIR × 25 | 25 | 25 | 0 | live |   | [md](md/story_yin.md) · [json](json/story_yin.json) | station pivot with a map block |
| `GOD.decade_lines` | Decade line of a god for a part of life | GOD·DOMAIN·PERIOD_SIDE × 60 | 120 | 120 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/decade_lines.md) · [json](json/decade_lines.json) | station pivot with a map block |
| `POSITION.domain_climb` | Seat reading for a part of life (headline, recognition, lived, ahead, past) | GOD·POSITION·DOMAIN × 160 | 620 | 620 | 0 | live |   | [md](md/domain_climb.md) · [json](json/domain_climb.json) | station pivot with a map block |
| `STEM.manifesto` | Day Master manifesto | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/manifesto.md) · [json](json/manifesto.json) | station pivot with a map block |
| `STEM.inscription` | Day Master inscription | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/inscription.md) · [json](json/inscription.json) | station pivot with a map block |
| `STEM.dm_claims` | Two claims of the Day Master | STEM × 10 | 20 | 20 | 0 | live |   | [md](md/dm_claims.md) · [json](json/dm_claims.json) | station pivot with a map block |
| `STEM.dm_mechanism` | Day Master mechanism line | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/dm_mechanism.md) · [json](json/dm_mechanism.json) | station pivot with a map block |
| `STEM.gifts` | Gift pool of the Day Master (seven gifts, a phrase and a description each) | STEM × 10 | 140 | 140 | 0 | live |   | [md](md/gifts.md) · [json](json/gifts.json) | station pivot with a map block |
| `STEM.shadows` | Shadow pool of the Day Master (seven shadows, a phrase and a description each) | STEM × 10 | 140 | 140 | 0 | live |   | [md](md/shadows.md) · [json](json/shadows.json) | station pivot with a map block |
| `STEM.yourNature_desc` | Your nature, the Day Master baseline | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/yourNature_desc.md) · [json](json/yourNature_desc.json) | station pivot with a map block |
| `STEM.dm_overview` | Day Master overview (the sign) | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/dm_overview.md) · [json](json/dm_overview.json) | station pivot with a map block |
| `STEM.ladder` | The Day Master's own rows of the explanation ladder | STEM × 10 | 63 | 63 | 0 | live |   | [md](md/ladder.md) · [json](json/ladder.json) | station pivot with a map block |
| `STEM_BAND.yourNature_desc` | Your nature, by condition | STEM·BAND × 30 | 30 | 30 | 0 | live |   | [md](md/yourNature_desc.md) · [json](json/yourNature_desc.json) | station pivot with a map block |
| `TG_PATTERN.fused_line` | Pairing line, fused with a seat reading | TG_PAIRING × 9 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/fused_line.md) · [json](json/fused_line.json) | station pivot with a map block |
| `TG_PATTERN.domain_lines` | Pairing line for a part of life | TG_PAIRING·DOMAIN × 18 | 18 | 18 | 0 | live |   | [md](md/domain_lines.md) · [json](json/domain_lines.json) | station pivot with a map block |
| `tpl_almanac · ENERGY · day` | Day energy line | FAMILY·ENERGY_STATE × 17 | 34 | 34 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.ENERGY.day.md) · [json](json/tpl_almanac.ENERGY.day.json) | map record with station text |
| `tpl_almanac · ENERGY · month` | Month energy line | FAMILY·ENERGY_STATE × 17 | 34 | 34 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.ENERGY.month.md) · [json](json/tpl_almanac.ENERGY.month.json) | map record with station text |
| `tpl_almanac · ENERGY · year` | Year energy line (Almanac copy) | FAMILY·ENERGY_STATE × 17 | 17 | 17 | 0 | dormant | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.ENERGY.year.md) · [json](json/tpl_almanac.ENERGY.year.json) | map record with station text |
| `tpl_almanac · GOD · favours` | Part-of-life pair for a day and a month (lean into, ease over) | GOD·DOMAIN·PERIOD_SIDE × 60 | 120 | 120 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.GOD.favours.md) · [json](json/tpl_almanac.GOD.favours.json) | map record with station text |
| `tpl_almanac · STAR · day` | Star day line | STAR_DAY × 8 (5 to write) | 5 | 5 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.STAR.day.md) · [json](json/tpl_almanac.STAR.day.json) | map record with station text |
| `tpl_almanac · TEMPLATED · echo` | Echo line (the month presses the same gate) | GATE × 4 | 4 | 4 | 0 | live |   | [md](md/tpl_almanac.TEMPLATED.echo.md) · [json](json/tpl_almanac.TEMPLATED.echo.json) | map record with station text |
| `tpl_almanac · TEMPLATED · favours_land` | Part-of-life pair turned by a landing | EVENT_KIND·GATE × 24 | 24 | 24 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.favours_land.md) · [json](json/tpl_almanac.TEMPLATED.favours_land.json) | map record with station text |
| `tpl_almanac · TEMPLATED · ground` | Ground line of a period | GROUND × 5 | 5 | 5 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.ground.md) · [json](json/tpl_almanac.TEMPLATED.ground.json) | map record with station text |
| `tpl_almanac · TEMPLATED · head.energy` | Period headline, first half: the energy | FAMILY·PERIOD·POLE × 13 | 13 | 13 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.head.energy.md) · [json](json/tpl_almanac.TEMPLATED.head.energy.json) | map record with station text |
| `tpl_almanac · TEMPLATED · head.lead` | Period headline, second half: what leads | PERIOD_LEAD × 37 (36 to write) | 36 | 36 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.head.lead.md) · [json](json/tpl_almanac.TEMPLATED.head.lead.json) | map record with station text |
| `tpl_almanac · TEMPLATED · land` | Landing line for a day and a month | EVENT_KIND·GATE × 24 | 44 | 44 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.land.md) · [json](json/tpl_almanac.TEMPLATED.land.json) | map record with station text |
| `tpl_almanac · TEMPLATED · land.void` | Reading of a Void day | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_almanac.TEMPLATED.land.void.md) · [json](json/tpl_almanac.TEMPLATED.land.void.json) | map record with station text |
| `tpl_almanac · TEMPLATED · land.quiet` | Reading of a quiet period | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_almanac.TEMPLATED.land.quiet.md) · [json](json/tpl_almanac.TEMPLATED.land.quiet.json) | map record with station text |
| `tpl_almanac · TEMPLATED · mark` | Mark line (a new month, year, birthday, gate) | MARK × 5 (4 to write) | 4 | 4 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.mark.md) · [json](json/tpl_almanac.TEMPLATED.mark.json) | map record with station text |
| `tpl_almanac · TEMPLATED · pillar` | Pillar day line (your day returns, your day turns over) | PILLAR_ECHO × 2 | 2 | 2 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.TEMPLATED.pillar.md) · [json](json/tpl_almanac.TEMPLATED.pillar.json) | map record with station text |
| `tpl_almanac · TEMPLATED · rule` | Rule line of a period (how to use the energy) | FAMILY·DIRECTION × 10 | 10 | 10 | 0 | live |   | [md](md/tpl_almanac.TEMPLATED.rule.md) · [json](json/tpl_almanac.TEMPLATED.rule.json) | map record with station text |
| `tpl_almanac · TEMPLATED · rule.even` | Advice line of a period whose energy is held even | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_almanac.TEMPLATED.rule.even.md) · [json](json/tpl_almanac.TEMPLATED.rule.even.json) | map record with station text |
| `tpl_chapters · ENERGY · chapter` | Life chapter energy line | FAMILY·GATE·DIRECTION × 40 | 110 | 110 | 0 | live |   | [md](md/tpl_chapters.ENERGY.chapter.md) · [json](json/tpl_chapters.ENERGY.chapter.json) | map record with station text |
| `tpl_chapters · ENERGY · chapter_domain` | Life chapter line for a part of life | FAMILY·DOMAIN·DIRECTION × 80 | 80 | 80 | 0 | live |   | [md](md/tpl_chapters.ENERGY.chapter_domain.md) · [json](json/tpl_chapters.ENERGY.chapter_domain.json) | map record with station text |
| `tpl_chapters · ENERGY · chapter_manual` | Life chapter manual line (the chapter you are in) | FAMILY·DIRECTION × 10 | 10 | 10 | 0 | live |   | [md](md/tpl_chapters.ENERGY.chapter_manual.md) · [json](json/tpl_chapters.ENERGY.chapter_manual.json) | map record with station text |
| `tpl_chapters · ENERGY · decade` | Decade line | FAMILY·DIRECTION × 10 | 130 | 130 | 0 | live |   | [md](md/tpl_chapters.ENERGY.decade.md) · [json](json/tpl_chapters.ENERGY.decade.json) | map record with station text |
| `tpl_chapters · ENERGY · favours` | Part-of-life pair for a decade | FAMILY·DOMAIN·DIRECTION × 80 (70 to write) | 70 | 70 | 0 | live |   | [md](md/tpl_chapters.ENERGY.favours.md) · [json](json/tpl_chapters.ENERGY.favours.json) | map record with station text |
| `tpl_chapters · ENERGY · year` | Year energy line | FAMILY·ENERGY_STATE × 17 | 68 | 68 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_chapters.ENERGY.year.md) · [json](json/tpl_chapters.ENERGY.year.json) | map record with station text |
| `tpl_chapters · TEMPLATED · land` | Year landing line (Life Chapters and the Almanac year) | EVENT_KIND·GATE × 24 | 61 | 61 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_chapters.TEMPLATED.land.md) · [json](json/tpl_chapters.TEMPLATED.land.json) | map record with station text |
| `tpl_chapters · TEMPLATED · ground` | Ground line of a chapter or a decade | GROUND·DIRECTION × 10 | 43 | 43 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_chapters.TEMPLATED.ground.md) · [json](json/tpl_chapters.TEMPLATED.ground.json) | map record with station text |
| `tpl_compat · pairs` | Pair reading (archetype, headline, reading) | ELEMENT_PAIR_UNORDERED × 15 | 45 | 45 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_compat.pairs.md) · [json](json/tpl_compat.pairs.json) | map record with station text |
| `tpl_depth · GOD · missing` | Missing god line | GOD × 10 | 10 | 10 | 0 | live |   | [md](md/tpl_depth.GOD.missing.md) · [json](json/tpl_depth.GOD.missing.json) | map record with station text |
| `tpl_depth · GOD · season_need` | Season need line (the god your season asks for) | GOD·SHOWN × 30 | 30 | 30 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_depth.GOD.season_need.md) · [json](json/tpl_depth.GOD.season_need.json) | map record with station text |
| `tpl_depth · GOD · seen` | Seen and unseen line of a god | GOD·SEEN_KIND × 20 | 20 | 20 | 0 | live |   | [md](md/tpl_depth.GOD.seen.md) · [json](json/tpl_depth.GOD.seen.json) | map record with station text |
| `tpl_depth · GOD · year_domain` | Year line of a god for a part of life | GOD·DOMAIN × 30 | 30 | 30 | 0 | live |   | [md](md/tpl_depth.GOD.year_domain.md) · [json](json/tpl_depth.GOD.year_domain.json) | map record with station text |
| `tpl_depth · SEASON · reading` | Season reading (調候) | STEM·MONTH × 120 | 120 | 120 | 0 | live |   | [md](md/tpl_depth.SEASON.reading.md) · [json](json/tpl_depth.SEASON.reading.json) | map record with station text |
| `tpl_depth · STRUCTURE · reading` | Structure reading (格局) | STRUCTURE × 11 | 11 | 11 | 0 | live |   | [md](md/tpl_depth.STRUCTURE.reading.md) · [json](json/tpl_depth.STRUCTURE.reading.json) | map record with station text |
| `tpl_depth · STRUCTURE · status` | Structure state note (formed, strained, broken, and why) | STRUCTURE_STATE × 87 | 86 | 86 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_depth.STRUCTURE.status.md) · [json](json/tpl_depth.STRUCTURE.status.json) | map record with station text |
| `tpl_depth · TEMPLATED · bond` | Bond line between gates | BOND·GATE_SET × 41 | 97 | 97 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_depth.TEMPLATED.bond.md) · [json](json/tpl_depth.TEMPLATED.bond.json) | map record with station text |
| `tpl_depth · TEMPLATED · bond.none_hard` | Blueprint line when no hard bond sits between the gates | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TEMPLATED.bond.none_hard.md) · [json](json/tpl_depth.TEMPLATED.bond.none_hard.json) | map record with station text |
| `tpl_depth · TEMPLATED · bridge` | Bridge line (the season warns against what the structure is built on) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TEMPLATED.bridge.md) · [json](json/tpl_depth.TEMPLATED.bridge.json) | map record with station text |
| `tpl_depth · TEMPLATED · seat` | Heavy decade bow (a seat line gives way to the decade) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TEMPLATED.seat.md) · [json](json/tpl_depth.TEMPLATED.seat.json) | map record with station text |
| `tpl_depth · TEMPLATED · seen` | Seen and unseen closing line | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TEMPLATED.seen.md) · [json](json/tpl_depth.TEMPLATED.seen.json) | map record with station text |
| `tpl_depth · TEMPLATED · year_bond` | Year landing line (Blueprint copy) | EVENT_KIND·GATE × 24 | 6 | 6 | 0 | dormant | SPECIAL_FAMILY | [md](md/tpl_depth.TEMPLATED.year_bond.md) · [json](json/tpl_depth.TEMPLATED.year_bond.json) | map record with station text |
| `tpl_depth · TG_PATTERN · blueprint_line` | Pairing line of the Blueprint | TG_PAIRING × 9 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TG_PATTERN.blueprint_line.md) · [json](json/tpl_depth.TG_PATTERN.blueprint_line.json) | map record with station text |
| `tpl_domains · domain_gaps` | Gap line (a gate with no seat for a part of life) | DOMAIN·GATE × 21 | 21 | 21 | 0 | live |   | [md](md/tpl_domains.domain_gaps.md) · [json](json/tpl_domains.domain_gaps.json) | map record with station text |
| `tpl_domains · domain_unruled` | Unruled part of life | DOMAIN × 8 (5 to write) | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_domains.domain_unruled.md) · [json](json/tpl_domains.domain_unruled.json) | map record with station text |
| `tpl_domains · domain_unruled_headline` | Unruled part of life, headline | DOMAIN × 8 (5 to write) | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_domains.domain_unruled_headline.md) · [json](json/tpl_domains.domain_unruled_headline.json) | map record with station text |
| `tpl_domains · domain_waiting` | Part of life still waiting | DOMAIN × 8 (7 to write) | 7 | 7 | 0 | live | AXIS_CHANGED | [md](md/tpl_domains.domain_waiting.md) · [json](json/tpl_domains.domain_waiting.json) | map record with station text |
| `tpl_domains · domain_waiting_headline` | Part of life still waiting, headline | DOMAIN × 8 (7 to write) | 7 | 7 | 0 | live | AXIS_CHANGED | [md](md/tpl_domains.domain_waiting_headline.md) · [json](json/tpl_domains.domain_waiting_headline.json) | map record with station text |
| `tpl_domains · domain_note` | Closing note of a part of life | DOMAIN × 8 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/tpl_domains.domain_note.md) · [json](json/tpl_domains.domain_note.json) | map record with station text |
| `tpl_ladder · naming_footnote` | ladder: naming footnote | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.naming_footnote.md) · [json](json/tpl_ladder.naming_footnote.json) | map record with station text |
| `tpl_ladder · model_heading` | ladder: model heading | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.model_heading.md) · [json](json/tpl_ladder.model_heading.json) | map record with station text |
| `tpl_ladder · model_close` | ladder: model close | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.model_close.md) · [json](json/tpl_ladder.model_close.json) | map record with station text |
| `tpl_ladder · nature_pair` | Nature of a pair of elements | ELEMENT_PAIR_OTHER × 20 | 20 | 20 | 0 | live |   | [md](md/tpl_ladder.nature_pair.md) · [json](json/tpl_ladder.nature_pair.json) | map record with station text |
| `tpl_ladder · in_you` | In you (a function at an amount) | FAMILY·VOLUME × 25 | 25 | 25 | 0 | live |   | [md](md/tpl_ladder.in_you.md) · [json](json/tpl_ladder.in_you.json) | map record with station text |
| `tpl_ladder · notice` | You might notice | FAMILY·LEVEL_BAND × 15 | 15 | 15 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_ladder.notice.md) · [json](json/tpl_ladder.notice.json) | map record with station text |
| `tpl_ladder · try` | Try (the step for an energy) | FAMILY·POLE × 15 | 15 | 15 | 0 | live |   | [md](md/tpl_ladder.try.md) · [json](json/tpl_ladder.try.json) | map record with station text |
| `tpl_ladder · condition` | Condition block of the ladder (heading, body, step) | CONDITION × 3 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.condition.md) · [json](json/tpl_ladder.condition.json) | map record with station text |
| `tpl_ladder · circle_close` | ladder: circle close | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.circle_close.md) · [json](json/tpl_ladder.circle_close.json) | map record with station text |
| `tpl_ladder · bridge` | Bridging line | BRIDGE × 2 | 2 | 2 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_ladder.bridge.md) · [json](json/tpl_ladder.bridge.json) | map record with station text |
| `tpl_ladder · try_bridged` | Try, bridged (amount and step pull apart) | FAMILY·BRIDGE × 10 | 10 | 10 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_ladder.try_bridged.md) · [json](json/tpl_ladder.try_bridged.json) | map record with station text |
| `tpl_now_line · fn_clause` | Now line clause (what a function does for this condition) | CONDITION·FAMILY × 12 | 12 | 12 | 0 | live |   | [md](md/tpl_now_line.fn_clause.md) · [json](json/tpl_now_line.fn_clause.json) | map record with station text |
| `tpl_now_line · core` | Now line of the core | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/tpl_now_line.core.md) · [json](json/tpl_now_line.core.json) | map record with station text |
| `tpl_now_line · volume_clause` | Now line clause (the amount) | VOLUME × 5 | 5 | 5 | 0 | live |   | [md](md/tpl_now_line.volume_clause.md) · [json](json/tpl_now_line.volume_clause.json) | map record with station text |
| `tpl_stars · STAR · arriving` | Arriving star reading (with a decade, with a year) | STAR × 19 (18 to write) | 54 | 54 | 0 | live |   | [md](md/tpl_stars.STAR.arriving.md) · [json](json/tpl_stars.STAR.arriving.json) | map record with station text |
| `tpl_stars · STAR · line` | Star line (in the chart, and arriving) | STAR × 19 | 37 | 37 | 0 | live |   | [md](md/tpl_stars.STAR.line.md) · [json](json/tpl_stars.STAR.line.json) | map record with station text |
| `tpl_stars · STAR · reading` | Star reading at a gate | STAR·GATE × 68 | 172 | 172 | 0 | live |   | [md](md/tpl_stars.STAR.reading.md) · [json](json/tpl_stars.STAR.reading.json) | map record with station text |
| `tpl_stars · TEMPLATED · star_void` | Empty Seat note beside a star | STAR_KIND × 2 | 4 | 4 | 0 | live |   | [md](md/tpl_stars.TEMPLATED.star_void.md) · [json](json/tpl_stars.TEMPLATED.star_void.json) | map record with station text |
| `tpl_stars · TEMPLATED · star_void.own` | Empty Seat note on the Empty Seat's own card | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/tpl_stars.TEMPLATED.star_void.own.md) · [json](json/tpl_stars.TEMPLATED.star_void.own.json) | map record with station text |
| `tpl_year · animal` | Year animal reading | LANDING × 25 (21 to write), each year sign | 25 | 42 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 25 to write) | live | SPECIAL_FAMILY | [md](md/tpl_year.animal.md) · [json](json/tpl_year.animal.json) | map record with station text |
| `tpl_year · closing` | Year closing line | POLE × 3, each year sign | 3 | 6 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 3 to write) | live | SPECIAL_FAMILY | [md](md/tpl_year.closing.md) · [json](json/tpl_year.closing.json) | map record with station text |
| `tpl_year · domain` | Year line of a god for a part of life | GOD·DOMAIN × 30 | 30 | 30 | 0 | live |   | [md](md/tpl_year.domain.md) · [json](json/tpl_year.domain.json) | map record with station text |
| `tpl_year · feel` | How the year feels | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 34 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 17 to write) | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.feel.md) · [json](json/tpl_year.feel.json) | map record with station text |
| `tpl_year · hex` | Your own sign for the year (hexagram and line) | HEXAGRAM × 64 | 448 | 448 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.hex.md) · [json](json/tpl_year.hex.json) | map record with station text |
| `tpl_year · hex.none` | Own sign: the line for a reader with no birth hour | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.hex.none.md) · [json](json/tpl_year.hex.none.json) | map record with station text |
| `tpl_year · land` | Year landing reading | EVENT_KIND·GATE × 24 | 24 | 24 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.land.md) · [json](json/tpl_year.land.json) | map record with station text |
| `tpl_year · lived.animal` | Year animal reading, lived form | LANDING × 25 (13 to write), each year sign | 25 | 13 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 25 to write) | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.animal.md) · [json](json/tpl_year.lived.animal.json) | map record with station text |
| `tpl_year · lived.closing` | Year closing line, lived form | POLE × 3, each year sign | 3 | 3 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 3 to write) | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.closing.md) · [json](json/tpl_year.lived.closing.json) | map record with station text |
| `tpl_year · lived.domain` | Year line of a god for a part of life, lived form | GOD·DOMAIN × 30 | 30 | 30 | 0 | live |   | [md](md/tpl_year.lived.domain.md) · [json](json/tpl_year.lived.domain.json) | map record with station text |
| `tpl_year · lived.feel` | How the year felt, lived form | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 17 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 17 to write) | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.lived.feel.md) · [json](json/tpl_year.lived.feel.json) | map record with station text |
| `tpl_year · lived.land` | Year landing reading, lived form | EVENT_KIND·GATE × 24 | 24 | 24 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.land.md) · [json](json/tpl_year.lived.land.json) | map record with station text |
| `tpl_year · lived.mantra` | Year mantra, lived form | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 17 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 17 to write) | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.lived.mantra.md) · [json](json/tpl_year.lived.mantra.json) | map record with station text |
| `tpl_year · lived.meet` | Rare meeting reading, lived form | MEET_KIND × 4 | 4 | 4 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.meet.md) · [json](json/tpl_year.lived.meet.json) | map record with station text |
| `tpl_year · lived.react` | Year reaction reading, lived form | YEAR_REACTION·FAMILY·STRENGTH × 42 | 42 | 42 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.react.md) · [json](json/tpl_year.lived.react.json) | map record with station text |
| `tpl_year · lived.seasons` | The seasons of the year, lived form | FAMILY·PERIOD·POLE × 13, each year sign | 13 | 13 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 13 to write) | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.seasons.md) · [json](json/tpl_year.lived.seasons.json) | map record with station text |
| `tpl_year · lived.star` | Arriving star reading, lived form | STAR × 19 (18 to write) | 18 | 18 | 0 | live |   | [md](md/tpl_year.lived.star.md) · [json](json/tpl_year.lived.star.json) | map record with station text |
| `tpl_year · lived.turn` | Turning month line, lived form | TURN_KIND·POLE × 9 | 9 | 9 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.turn.md) · [json](json/tpl_year.lived.turn.json) | map record with station text |
| `tpl_year · lived.world` | The world's sign for the year, lived form | WORLD_YEAR × 9 | 90 | 10 | 10 due each year (1 year written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.lived.world.md) · [json](json/tpl_year.lived.world.json) | map record with station text |
| `tpl_year · mantra` | Year mantra | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 34 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 17 to write) | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.mantra.md) · [json](json/tpl_year.mantra.json) | map record with station text |
| `tpl_year · meet` | Rare meeting reading | MEET_KIND × 4 | 4 | 4 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.meet.md) · [json](json/tpl_year.meet.json) | map record with station text |
| `tpl_year · react` | Year reaction reading | YEAR_REACTION·FAMILY·STRENGTH × 42 | 42 | 42 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.react.md) · [json](json/tpl_year.react.json) | map record with station text |
| `tpl_year · seasons` | The seasons of the year | FAMILY·PERIOD·POLE × 13, each year sign | 13 | 26 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 13 to write) | live | SPECIAL_FAMILY | [md](md/tpl_year.seasons.md) · [json](json/tpl_year.seasons.json) | map record with station text |
| `tpl_year · star` | Arriving star reading for the year | STAR × 19 (18 to write) | 18 | 18 | 0 | live |   | [md](md/tpl_year.star.md) · [json](json/tpl_year.star.json) | map record with station text |
| `tpl_year · turn` | Turning month line | TURN_KIND·POLE × 9 | 9 | 9 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.turn.md) · [json](json/tpl_year.turn.json) | map record with station text |
| `tpl_year · world` | The world's sign for the year, in ten parts | WORLD_YEAR × 9 | 90 | 20 | 10 due each year (2 years written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.world.md) · [json](json/tpl_year.world.json) | map record with station text |
| `MEASURES.function_line` | Function measure line (a line for each band of a measure) | FUNCTION_MEASURE·BAND × 75 | 75 | 0 | 75 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/function_line.md) · [json](json/function_line.json) | station pivot with a map block |
| `MEASURES.day_line` | Day measure line (a line for each band, in two alternates) | DAY_MEASURE·BAND × 15 | 30 | 0 | 30 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/MEASURES.day_line.md) · [json](json/MEASURES.day_line.json) | map record |
| `MEASURES.pair_line` | Pair measure line (a line for each band or stand) | PAIR_MEASURE·BAND × 21 | 21 | 0 | 21 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/MEASURES.pair_line.md) · [json](json/MEASURES.pair_line.json) | map record |
| `MEASURES.domain_line` | Domain measure line (a line for each band) | DOMAIN_MEASURE·BAND × 9 | 9 | 0 | 9 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/MEASURES.domain_line.md) · [json](json/MEASURES.domain_line.json) | map record |
| `MEASURES.day_ask` | Day measure ask line (what the measure measures) | DAY_MEASURE × 5 | 5 | 0 | 5 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/MEASURES.day_ask.md) · [json](json/MEASURES.day_ask.json) | map record |
| `MEASURES.pair_ask` | Pair measure ask line (what the measure measures) | PAIR_MEASURE × 7 | 7 | 0 | 7 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/MEASURES.pair_ask.md) · [json](json/MEASURES.pair_ask.json) | map record |
| `MEASURES.domain_ask` | Domain measure ask line (what the measure measures) | DOMAIN_MEASURE × 3 | 3 | 0 | 3 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/MEASURES.domain_ask.md) · [json](json/MEASURES.domain_ask.json) | map record |
| `tpl_almanac · GOD · month_line` | Month line for a part of life (the fuller line) | GOD·DOMAIN·PERIOD_SIDE × 60 | 60 | 0 | 60 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.GOD.month_line.md) · [json](json/tpl_almanac.GOD.month_line.json) | map record |
| `ELEMENT_GOD.edge_latent` | Edge lead for an energy to grow that the chart holds thin or absent | ELEMENT·GOD × 50 | 50 | 0 | 50 | planned |   | [md](md/edge_latent.md) · [json](json/edge_latent.json) | station pivot with a map block |
| `tpl_almanac · ENERGY · day_portrait` | Free portrait of a day (two paragraphs) | FAMILY·ENERGY_STATE × 17 | 34 | 0 | 34 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.ENERGY.day_portrait.md) · [json](json/tpl_almanac.ENERGY.day_portrait.json) | map record |
| `tpl_almanac · ENERGY · month_portrait` | Free portrait of a month (two paragraphs) | FAMILY·ENERGY_STATE × 17 | 34 | 0 | 34 | planned | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_almanac.ENERGY.month_portrait.md) · [json](json/tpl_almanac.ENERGY.month_portrait.json) | map record |
| `code.CodexScreen.ENTRIES` | Codex entry (title, sign, body) | CODEX_ENTRY × 8 | 40 | 40 | 0 | live | SPECIAL_FAMILY | [md](md/code.CodexScreen.ENTRIES.md) · [json](json/code.CodexScreen.ENTRIES.json) | map record |
| `code.journeyData.words_sheet` | The words on this page (the words sheet of the Reading tab) | TEMPLATED × 1 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/code.journeyData.words_sheet.md) · [json](json/code.journeyData.words_sheet.json) | map record with station text |
| `code.dailyGuidance.RELATIONS` | Daily guidance lines sent to the Mentor | FAMILY × 5 | 45 | 45 | 0 | live | AXIS_CHANGED | [md](md/day_relation.md) · [json](json/day_relation.json) | station pivot with a map block |
| `code.facesContent.PERSONA_READING` | Persona reading sent to the Mentor | GOD × 10 | 50 | 50 | 0 | live |   | [md](md/persona_reading.md) · [json](json/persona_reading.json) | station pivot with a map block |
| `code.archetypeSource.STEM_CARD_DATA.elementIntro` | Element intro of the Day Master sent to the Mentor | STEM × 10 | 20 | 20 | 0 | live |   | [md](md/element_intro.md) · [json](json/element_intro.json) | station pivot with a map block |
| `code.AlmanacDayB1.void_line` | Void day line | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.AlmanacDayB1.void_line.md) · [json](json/code.AlmanacDayB1.void_line.json) | map record with station text |
| `code.ChartResonanceScreen.confNote` | How sure the hour finder is (three lines) | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.ChartResonanceScreen.confNote.md) · [json](json/code.ChartResonanceScreen.confNote.json) | map record with station text |

## Vocabulary: `text.vocab` (93)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `CONDITION.term` | Condition name | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/term.md) · [json](json/term.json) | station pivot with a map block |
| `CONDITION.fold_verdict` | Condition fold label | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/fold_verdict.md) · [json](json/fold_verdict.json) | station pivot with a map block |
| `ELEMENT_GOD.adj_chips` | Three trait chips of a god | ELEMENT·GOD·DIRECTION × 100 | 300 | 300 | 0 | dormant |   | [md](md/adj_chips.md) · [json](json/adj_chips.json) | station pivot with a map block |
| `FUNCTION_METRICS.bars` | The measures of a function (name, ask line, persona, ends) | FUNCTION_MEASURE × 15 | 50 | 50 | 0 | live |   | [md](md/bars.md) · [json](json/bars.json) | station pivot with a map block |
| `code.EnergyJourney.chart_asks` | Label of the thread of grow and release (Your chart asks) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.EnergyJourney.chart_asks.md) · [json](json/code.EnergyJourney.chart_asks.json) | map record with station text |
| `GOD.persona_name` | Persona name of a god | GOD × 10 | 10 | 10 | 0 | live |   | [md](md/persona_name.md) · [json](json/persona_name.json) | station pivot with a map block |
| `GOD.adj_catalyst` | Three trait words of a god, to grow (fallback) | GOD × 10 | 30 | 30 | 0 | dormant |   | [md](md/adj_catalyst.md) · [json](json/adj_catalyst.json) | station pivot with a map block |
| `GOD.adj_friction` | Three trait words of a god, to release (fallback) | GOD × 10 | 30 | 30 | 0 | dormant |   | [md](md/adj_friction.md) · [json](json/adj_friction.json) | station pivot with a map block |
| `POSITION.term` | Seat name (the god at the gate) | GOD·POSITION × 70 | 70 | 70 | 0 | live | AXIS_CHANGED | [md](md/term.md) · [json](json/term.json) | station pivot with a map block |
| `POSITION.term_zh` | Seat name in Chinese | GOD·POSITION × 70 | 70 | 70 | 0 | live | AXIS_CHANGED | [md](md/term_zh.md) · [json](json/term_zh.json) | station pivot with a map block |
| `POSITION.slot_zh` | Seat in Chinese (年干 and the like) | POSITION × 7 | 70 | 70 | 0 | live |   | [md](md/slot_zh.md) · [json](json/slot_zh.json) | station pivot with a map block |
| `POSITION.domains` | The parts of life a seat rules | GOD·POSITION × 70 | 160 | 160 | 0 | live | AXIS_CHANGED | [md](md/domains.md) · [json](json/domains.json) | station pivot with a map block |
| `STEM.archetype_name` | Day Master archetype name | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/archetype_name.md) · [json](json/archetype_name.json) | station pivot with a map block |
| `STEM.stem_keywords` | Three keywords of the Day Master | STEM × 10 | 30 | 30 | 0 | live |   | [md](md/stem_keywords.md) · [json](json/stem_keywords.json) | station pivot with a map block |
| `TG_PATTERN.name_zh` | Pairing name in Chinese | TG_PAIRING × 9 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/name_zh.md) · [json](json/name_zh.json) | station pivot with a map block |
| `TG_PATTERN.name_en` | Pairing name | TG_PAIRING × 9 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/name_en.md) · [json](json/name_en.json) | station pivot with a map block |
| `REMEDY.term` | Remedy name (Channel, Refill) | REMEDY × 2 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/term.md) · [json](json/term.json) | station pivot with a map block |
| `tpl_cycle_line · relation_labels` | Relation label (what an element is to you) | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_cycle_line.relation_labels.md) · [json](json/tpl_cycle_line.relation_labels.json) | map record with station text |
| `tpl_ladder · element_heading` | Element heading | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/tpl_ladder.element_heading.md) · [json](json/tpl_ladder.element_heading.json) | map record with station text |
| `tpl_ladder · function_plain` | Function in plain words | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.function_plain.md) · [json](json/tpl_ladder.function_plain.json) | map record with station text |
| `tpl_ladder · function_short` | Function, short | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.function_short.md) · [json](json/tpl_ladder.function_short.json) | map record with station text |
| `tpl_ladder · mode_plain` | Mode in plain words | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.mode_plain.md) · [json](json/tpl_ladder.mode_plain.json) | map record with station text |
| `tpl_ladder · need_phrase` | Need phrase | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.need_phrase.md) · [json](json/tpl_ladder.need_phrase.json) | map record with station text |
| `tpl_relation_row · aria_tail` | What the label of a relation row adds after the sentence (. Open its page, . Read what it means in you) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/tpl_relation_row.aria_tail.md) · [json](json/tpl_relation_row.aria_tail.json) | map record with station text |
| `tpl_type · mode` | Mode of the type line | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/tpl_type.mode.md) · [json](json/tpl_type.mode.json) | map record with station text |
| `tpl_year · hexname` | Name of your own sign | HEXAGRAM × 64 | 64 | 64 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.hexname.md) · [json](json/tpl_year.hexname.json) | map record with station text |
| `tpl_year · lived.title.feel` | Title: feel, lived form | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.lived.title.feel.md) · [json](json/tpl_year.lived.title.feel.json) | map record with station text |
| `tpl_year · lived.title.mantra` | Title: mantra, lived form | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.lived.title.mantra.md) · [json](json/tpl_year.lived.title.mantra.json) | map record with station text |
| `tpl_year · lived.title.meet` | Title of a meeting section, lived form | MEET_KIND × 4 | 4 | 4 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.title.meet.md) · [json](json/tpl_year.lived.title.meet.json) | map record with station text |
| `tpl_year · lived.title.react` | Title of a reaction section, lived form | YEAR_REACTION·FAMILY × 22 (11 to write) | 11 | 11 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.title.react.md) · [json](json/tpl_year.lived.title.react.json) | map record with station text |
| `tpl_year · lived.title.seasons` | Title: seasons, lived form | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.lived.title.seasons.md) · [json](json/tpl_year.lived.title.seasons.json) | map record with station text |
| `tpl_year · lived.title.star` | Title of a star section, lived form | STAR × 19 (8 to write) | 8 | 8 | 0 | live |   | [md](md/tpl_year.lived.title.star.md) · [json](json/tpl_year.lived.title.star.json) | map record with station text |
| `tpl_year · lived.title.turn` | Title: turn, lived form | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.lived.title.turn.md) · [json](json/tpl_year.lived.title.turn.json) | map record with station text |
| `tpl_year · lived.title.world` | Titles of the world's sign, lived form | TEMPLATED × 1 | 6 | 6 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.lived.title.world.md) · [json](json/tpl_year.lived.title.world.json) | map record with station text |
| `tpl_year · lived.worldname` | Name of the world's sign, lived form | WORLD_YEAR × 9 | 9 | 1 | 1 due each year (1 year written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.lived.worldname.md) · [json](json/tpl_year.lived.worldname.json) | map record with station text |
| `tpl_year · title.animal` | Title of the animal section | JIAZI × 60 | 60 | 3 | 1 due each year (3 years written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.title.animal.md) · [json](json/tpl_year.title.animal.json) | map record with station text |
| `tpl_year · title.domain` | Title of a part-of-life section | DOMAIN × 8 (7 to write) | 7 | 7 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.domain.md) · [json](json/tpl_year.title.domain.json) | map record with station text |
| `tpl_year · title.feel` | Title: feel | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.feel.md) · [json](json/tpl_year.title.feel.json) | map record with station text |
| `tpl_year · title.hex` | Title: hex | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.hex.md) · [json](json/tpl_year.title.hex.json) | map record with station text |
| `tpl_year · title.hexline` | Title: hexline | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.hexline.md) · [json](json/tpl_year.title.hexline.json) | map record with station text |
| `tpl_year · title.land` | Title of a landing section | GATE × 4 | 4 | 4 | 0 | live |   | [md](md/tpl_year.title.land.md) · [json](json/tpl_year.title.land.json) | map record with station text |
| `tpl_year · title.makeup` | Title: makeup | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.makeup.md) · [json](json/tpl_year.title.makeup.json) | map record with station text |
| `tpl_year · title.mantra` | Title: mantra | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.mantra.md) · [json](json/tpl_year.title.mantra.json) | map record with station text |
| `tpl_year · title.meet` | Title of a meeting section | MEET_KIND × 4 | 4 | 4 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.title.meet.md) · [json](json/tpl_year.title.meet.json) | map record with station text |
| `tpl_year · title.react` | Title of a reaction section | YEAR_REACTION·FAMILY × 22 | 22 | 22 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.title.react.md) · [json](json/tpl_year.title.react.json) | map record with station text |
| `tpl_year · title.seasons` | Title: seasons | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.seasons.md) · [json](json/tpl_year.title.seasons.json) | map record with station text |
| `tpl_year · title.star` | Title of a star section | STAR × 19 (18 to write) | 18 | 18 | 0 | live |   | [md](md/tpl_year.title.star.md) · [json](json/tpl_year.title.star.json) | map record with station text |
| `tpl_year · title.turn` | Title: turn | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.turn.md) · [json](json/tpl_year.title.turn.json) | map record with station text |
| `tpl_year · title.world` | Titles of the ten parts of the world's sign | TEMPLATED × 1 | 10 | 10 | 0 | live | AXIS_CHANGED | [md](md/tpl_year.title.world.md) · [json](json/tpl_year.title.world.json) | map record with station text |
| `tpl_year · worldname` | Name of the world's sign | WORLD_YEAR × 9 | 9 | 2 | 1 due each year (2 years written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.worldname.md) · [json](json/tpl_year.worldname.json) | map record with station text |
| `code.BlueprintFigures.row_label` | Labels of the two rows of the gates figure (in plain view, inside) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/code.BlueprintFigures.row_label.md) · [json](json/code.BlueprintFigures.row_label.json) | map record with station text |
| `code.BlueprintFigures.CAP` | Caption of each gate on the gates figure (Year, Month, Day, Hour) | GATE × 4 | 4 | 4 | 0 | live |   | [md](md/code.BlueprintFigures.CAP.md) · [json](json/code.BlueprintFigures.CAP.json) | map record |
| `code.depthResolve.GLOSS` | Short gloss of a god, printed inside reading lines | GOD × 10 | 10 | 10 | 0 | dormant |   | [md](md/gloss.md) · [json](json/gloss.json) | station pivot with a map block |
| `code.depthResolve.STAR_GLOSS` | Short gloss of a star, used in draft lines | STAR × 19 | 19 | 19 | 0 | dormant |   | [md](md/code.depthResolve.STAR_GLOSS.md) · [json](json/code.depthResolve.STAR_GLOSS.json) | map record |
| `code.dayMetrics.STAGE_EN` | English word of a life stage, printed in the facts of a day measure | LIFE_STAGE × 12 | 12 | 12 | 0 | live |   | [md](md/code.dayMetrics.STAGE_EN.md) · [json](json/code.dayMetrics.STAGE_EN.json) | map record |
| `code.CompatB1.WHERE` | The word of a thread stand (You, clearly to Them, clearly) | THREAD_STAND × 5 | 5 | 5 | 0 | live | SPECIAL_FAMILY | [md](md/code.CompatB1.WHERE.md) · [json](json/code.CompatB1.WHERE.json) | map record |
| `code.almanacResolve.LIFT_WORD` | The word of a lift step (Weighs on you to Lifts you) | LIFT × 5 | 5 | 5 | 0 | live | SPECIAL_FAMILY | [md](md/code.almanacResolve.LIFT_WORD.md) · [json](json/code.almanacResolve.LIFT_WORD.json) | map record |
| `code.compatMetrics.TIE_WORD` | The word of a tie between two branches (word), and its verb (verb) | TIE × 7 | 14 | 14 | 0 | live | SPECIAL_FAMILY | [md](md/code.compatMetrics.TIE_WORD.md) · [json](json/code.compatMetrics.TIE_WORD.json) | map record |
| `code.chartDepth.STRUCTURE_NAME` | Name of a structure (Chinese and English) | STRUCTURE × 11 | 22 | 22 | 0 | live |   | [md](md/code.chartDepth.STRUCTURE_NAME.md) · [json](json/code.chartDepth.STRUCTURE_NAME.json) | map record |
| `code.stars.STARS` | Name of a star (Chinese and English) | STAR × 19 | 38 | 38 | 0 | live |   | [md](md/code.stars.STARS.md) · [json](json/code.stars.STARS.json) | map record |
| `code.positions.GATES` | Words of a gate: its name, the name of its chapter, its part of life and its ages, in every spelling the app prints | GATE × 4 | 40 | 40 | 0 | live |   | [md](md/code.positions.GATES.md) · [json](json/code.positions.GATES.json) | map record |
| `code.DomainsViews.life_key` | The stretch of life of each gate under the older life line (childhood, working prime, home years, late life) | GATE × 4 | 4 | 4 | 0 | dormant |   | [md](md/code.DomainsViews.life_key.md) · [json](json/code.DomainsViews.life_key.json) | map record |
| `code.k2.K2_FUNCTIONS` | Function name (Body, Mind, Expression, Action, Order) | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/function_label.md) · [json](json/function_label.json) | station pivot with a map block |
| `code.MergedViews.pillOf` | Role word of an energy (Grow, Release, Keep), alone and on a button | POLE × 3 | 6 | 6 | 0 | live |   | [md](md/code.MergedViews.pillOf.md) · [json](json/code.MergedViews.pillOf.json) | map record |
| `code.journeyData.keep_line` | Line of an energy on a Balanced chart (Keep the mix.) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.journeyData.keep_line.md) · [json](json/code.journeyData.keep_line.json) | map record with station text |
| `code.journeyData.EL_HZ` | Element character (木, 火, 土, 金, 水) | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/han.md) · [json](json/han.json) | station pivot with a map block |
| `code.archetypeSchema.ELEMENTS` | Name of an element (Wood, Fire, Earth, Metal, Water) | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/name.md) · [json](json/name.json) | station pivot with a map block |
| `code.positions.DOMAIN_TAXONOMY` | Name of a part of life (Wealth, Health, Career, Love, Family, Social, Mind, Growth) | DOMAIN × 8 | 8 | 8 | 0 | live | AXIS_CHANGED | [md](md/code.positions.DOMAIN_TAXONOMY.md) · [json](json/code.positions.DOMAIN_TAXONOMY.json) | map record |
| `code.depthResolve.statusLabel` | Status word of a structure (Formed. Formed, under strain. Broken.) | STRUCTURE_STATUS × 3 | 3 | 3 | 0 | live |   | [md](md/code.depthResolve.statusLabel.md) · [json](json/code.depthResolve.statusLabel.json) | map record |
| `code.BlueprintFigures.TIE_ZH` | Sign of a tie on the gates figure (合, 冲, 刑, 害) | BOND × 6 | 6 | 6 | 0 | live |   | [md](md/code.BlueprintFigures.TIE_ZH.md) · [json](json/code.BlueprintFigures.TIE_ZH.json) | map record |
| `code.BlueprintFigures.TIE_WORD` | Verb of a tie on the ties figure (binds, joins, clashes, punishes, harms, repeats) | BOND × 6 | 6 | 6 | 0 | live |   | [md](md/code.BlueprintFigures.TIE_WORD.md) · [json](json/code.BlueprintFigures.TIE_WORD.json) | map record |
| `code.chaptersResolve.FN_WORD` | A function in a few plain words (your own energy, thinking and support, ...) | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/fn_word.md) · [json](json/fn_word.json) | station pivot with a map block |
| `code.chaptersResolve.LAND_VERB` | Verb of a year's landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats) | EVENT_KIND × 6 | 6 | 6 | 0 | live | SPECIAL_FAMILY | [md](md/code.chaptersResolve.LAND_VERB.md) · [json](json/code.chaptersResolve.LAND_VERB.json) | map record |
| `code.DepthViews.NUMW` | The number word of a count of seats (No, One to Ten) | TEMPLATED × 1 | 11 | 11 | 0 | live | AXIS_CHANGED | [md](md/code.DepthViews.NUMW.md) · [json](json/code.DepthViews.NUMW.json) | map record with station text |
| `code.domainsResolve.OWN` | A part of life in the reader's words (your money, your work, your body, ...) | DOMAIN × 8 | 8 | 8 | 0 | live | AXIS_CHANGED | [md](md/code.domainsResolve.OWN.md) · [json](json/code.domainsResolve.OWN.json) | map record |
| `code.DepthViews.stars_seeker_lock` | Seeker lock lines of the stars (the page, a guest card) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/code.DepthViews.stars_seeker_lock.md) · [json](json/code.DepthViews.stars_seeker_lock.json) | map record with station text |
| `code.dailyGuidance.ELEMENT_HOURS` | Best hours of a day by its element, sent to the Mentor | ELEMENT × 5 | 30 | 30 | 0 | live |   | [md](md/best_hours.md) · [json](json/best_hours.json) | station pivot with a map block |
| `code.depthResolve.FAMILY_NOUN` | What an element is to the reader, as a noun phrase (what you earn, what you think, your own strength, what you make, what you answer to) | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/family_noun.md) · [json](json/family_noun.json) | station pivot with a map block |
| `code.depthResolve.shareWords` | A share of the chart in words (nearly half, more than half, two thirds, three quarters) | TEMPLATED × 1 | 4 | 4 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.shareWords.md) · [json](json/code.depthResolve.shareWords.json) | map record with station text |
| `code.depthResolve.WHEN` | When the decades bring what protects a structure (this decade, your next decade, a later decade, ...) | TEMPLATED × 1 | 7 | 7 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.WHEN.md) · [json](json/code.depthResolve.WHEN.json) | map record with station text |
| `code.dayMetrics.labels` | Name of a day measure (Drive, Mood, Stamina, Intimacy, Instinct vs Intellect) and the two ends of the thread | DAY_MEASURE × 5 | 7 | 7 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/code.dayMetrics.labels.md) · [json](json/code.dayMetrics.labels.json) | map record |
| `code.compatMetrics.labels` | Name of a pair measure (Chemistry, Comfort, Trust, Growth, Lasting, Who gives, Who leads) and the two ends of a thread | PAIR_MEASURE × 7 | 11 | 11 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/code.compatMetrics.labels.md) · [json](json/code.compatMetrics.labels.json) | map record |
| `code.almanac.RARITY` | How often a lead comes round (every 12 days, once a year, once in 12 years) | LEAD_KIND × 12 (11 to write) | 23 | 23 | 0 | live | SPECIAL_FAMILY | [md](md/code.almanac.RARITY.md) · [json](json/code.almanac.RARITY.json) | map record |
| `code.AlmanacViews.CODEX_NOTE` | Topic line of the Codex door behind a reading | CODEX_ENTRY × 8 (3 to write) | 7 | 7 | 0 | live | SPECIAL_FAMILY | [md](md/code.AlmanacViews.CODEX_NOTE.md) · [json](json/code.AlmanacViews.CODEX_NOTE.json) | map record |
| `code.CompatB1.TIE` | The tie between two Day Masters in words and as a sign (You feed them 生, They shape you 克, You match 比) | PAIR_RELATION × 5 | 10 | 10 | 0 | live | SPECIAL_FAMILY | [md](md/code.CompatB1.TIE.md) · [json](json/code.CompatB1.TIE.json) | map record |
| `code.yearSign.YEAR_ANIMAL` | Name of the year animal (Rat to Pig) | ANIMAL × 12 | 15 | 15 | 0 | live | SPECIAL_FAMILY | [md](md/code.yearSign.YEAR_ANIMAL.md) · [json](json/code.yearSign.YEAR_ANIMAL.json) | map record |
| `code.AlmanacViews.CUE` | Word of a part of life in a period (Quiet, Open, Tested, Mixed) | DOMAIN_STATE × 4 | 8 | 8 | 0 | live | SPECIAL_FAMILY | [md](md/code.AlmanacViews.CUE.md) · [json](json/code.AlmanacViews.CUE.json) | map record |
| `code.yearReactions.REACTION_ID` | Classical name of a year reaction, printed small beside its heading (食神制杀) | YEAR_REACTION × 14 (13 to write) | 13 | 13 | 0 | live | SPECIAL_FAMILY | [md](md/code.yearReactions.REACTION_ID.md) · [json](json/code.yearReactions.REACTION_ID.json) | map record |
| `code.almanac.BOND_KIND` | Classical name of a landing, printed small beside its heading (六冲, 半合) | EVENT_KIND × 6 | 8 | 8 | 0 | live | SPECIAL_FAMILY | [md](md/code.almanac.BOND_KIND.md) · [json](json/code.almanac.BOND_KIND.json) | map record |
| `code.heluo.GRID` | Chinese name of a hexagram (同人, 大过) | HEXAGRAM × 64 | 64 | 64 | 0 | live | SPECIAL_FAMILY | [md](md/code.heluo.GRID.md) · [json](json/code.heluo.GRID.json) | map record |
| `code.ProfileScreen.energy_current` | Energy current of the Day Master (Inward / Yin, Forward / Yang) | POLARITY × 2 | 2 | 2 | 0 | live |   | [md](md/code.ProfileScreen.energy_current.md) · [json](json/code.ProfileScreen.energy_current.json) | map record |
| `code.ChartResonanceScreen.HOURS` | The twelve branch hours of the hour finder (sign, animal, clock window) | BRANCH × 12 | 36 | 36 | 0 | live |   | [md](md/code.ChartResonanceScreen.HOURS.md) · [json](json/code.ChartResonanceScreen.HOURS.json) | map record |
| `code.ChartResonanceScreen.ROUNDS` | The three questions of the hour finder and their four answers each | TEMPLATED × 1 | 15 | 15 | 0 | live | AXIS_CHANGED | [md](md/code.ChartResonanceScreen.ROUNDS.md) · [json](json/code.ChartResonanceScreen.ROUNDS.json) | map record with station text |

## Sentence patterns: `text.template` (74)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `CONDITION.run_line` | Run line (how you are running) | CONDITION × 3 | 3 | 3 | 0 | dormant | AXIS_CHANGED | [md](md/run_line.md) · [json](json/run_line.json) | station pivot with a map block |
| `CONDITION.run_headline` | Run headline | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/run_headline.md) · [json](json/run_headline.json) | station pivot with a map block |
| `tpl_almanac · PUSH · clash` | Push line, a clash day | GATE × 4 | 4 | 4 | 0 | live |   | [md](md/tpl_almanac.PUSH.clash.md) · [json](json/tpl_almanac.PUSH.clash.json) | map record with station text |
| `tpl_almanac · PUSH · mark` | Push line, a mark day | MARK × 5 | 5 | 5 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_almanac.PUSH.mark.md) · [json](json/tpl_almanac.PUSH.mark.json) | map record with station text |
| `tpl_almanac · PUSH · punish` | Push line, a punish day | GATE × 4 | 4 | 4 | 0 | live |   | [md](md/tpl_almanac.PUSH.punish.md) · [json](json/tpl_almanac.PUSH.punish.json) | map record with station text |
| `tpl_almanac · PUSH · return` | Push line, your day returns | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_almanac.PUSH.return.md) · [json](json/tpl_almanac.PUSH.return.json) | map record with station text |
| `tpl_almanac · PUSH · turned` | Push line, your day turns over | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_almanac.PUSH.turned.md) · [json](json/tpl_almanac.PUSH.turned.json) | map record with station text |
| `tpl_codex_tests · score` | codex tests: score | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_codex_tests.score.md) · [json](json/tpl_codex_tests.score.json) | map record with station text |
| `tpl_codex_tests · reason` | Strength score reason | STRENGTH_TEST_OUTCOME × 4 | 4 | 4 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_codex_tests.reason.md) · [json](json/tpl_codex_tests.reason.json) | map record with station text |
| `tpl_codex_tests · season` | Season test line (得令) | TEST_RESULT × 3 | 3 | 3 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_codex_tests.season.md) · [json](json/tpl_codex_tests.season.json) | map record with station text |
| `tpl_codex_tests · root` | Root test line (得地) | TEST_RESULT × 3 (2 to write) | 2 | 2 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_codex_tests.root.md) · [json](json/tpl_codex_tests.root.json) | map record with station text |
| `tpl_codex_tests · allies` | Allies test line (得势) | TEST_RESULT × 3 (2 to write) | 2 | 2 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_codex_tests.allies.md) · [json](json/tpl_codex_tests.allies.json) | map record with station text |
| `code.journeyData.REL_HEAD_FALLBACK` | Headline pattern of an energy, used where a pair has no headline | FAMILY × 5 | 5 | 5 | 0 | dormant | AXIS_CHANGED | [md](md/rel_head_fallback.md) · [json](json/rel_head_fallback.json) | station pivot with a map block |
| `tpl_depth · TEMPLATED · rescue` | What protects the structure | FAMILY × 5 (4 to write) | 12 | 12 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TEMPLATED.rescue.md) · [json](json/tpl_depth.TEMPLATED.rescue.json) | map record with station text |
| `tpl_depth · TEMPLATED · strongest` | Strongest energies line (one element, or two) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/tpl_depth.TEMPLATED.strongest.md) · [json](json/tpl_depth.TEMPLATED.strongest.json) | map record with station text |
| `tpl_depth · TEMPLATED · structure_rule` | Why this structure (the rule that named it) | STRUCTURE_RULE × 9 | 9 | 9 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_depth.TEMPLATED.structure_rule.md) · [json](json/tpl_depth.TEMPLATED.structure_rule.json) | map record with station text |
| `tpl_hour_chip · pattern` | Hour chip line (cast without your hour) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_hour_chip.pattern.md) · [json](json/tpl_hour_chip.pattern.json) | map record with station text |
| `tpl_ladder · need_pattern` | ladder: need pattern | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_ladder.need_pattern.md) · [json](json/tpl_ladder.need_pattern.json) | map record with station text |
| `tpl_relation_row · pattern` | Relation sentence (an element is your function) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_relation_row.pattern.md) · [json](json/tpl_relation_row.pattern.json) | map record with station text |
| `tpl_rx_ribbon · pattern` | rx ribbon: pattern | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_rx_ribbon.pattern.md) · [json](json/tpl_rx_ribbon.pattern.json) | map record with station text |
| `tpl_rx_ribbon · clauses` | rx ribbon: clauses | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/tpl_rx_ribbon.clauses.md) · [json](json/tpl_rx_ribbon.clauses.json) | map record with station text |
| `tpl_type · name` | type: name | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_type.name.md) · [json](json/tpl_type.name.json) | map record with station text |
| `tpl_type · pattern` | type: pattern | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/tpl_type.pattern.md) · [json](json/tpl_type.pattern.json) | map record with station text |
| `tpl_type · needs` | Needs clause of the type line | NEED_STATE × 7 | 7 | 7 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_type.needs.md) · [json](json/tpl_type.needs.json) | map record with station text |
| `tpl_type · circle` | type: circle | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/tpl_type.circle.md) · [json](json/tpl_type.circle.json) | map record with station text |
| `tpl_year · lived.lunar` | Lunar year line, lived form | LUNAR_SIDE × 2 | 2 | 2 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lived.lunar.md) · [json](json/tpl_year.lived.lunar.json) | map record with station text |
| `tpl_year · lived.makeup` | The year against your makeup, lived form | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 17 over 1 year sign | one sign a year (1 of 60 written. 丙午 is due next: 17 to write) | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.lived.makeup.md) · [json](json/tpl_year.lived.makeup.json) | map record with station text |
| `tpl_year · lunar` | Lunar year line (立春 and the Lunar New Year) | LUNAR_SIDE × 2 | 2 | 2 | 0 | live | SPECIAL_FAMILY | [md](md/tpl_year.lunar.md) · [json](json/tpl_year.lunar.json) | map record with station text |
| `tpl_year · makeup` | The year against your makeup | FAMILY·ENERGY_STATE × 17, each year sign | 17 | 34 over 2 year signs | one sign a year (2 of 60 written. 戊申 is due next: 17 to write) | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/tpl_year.makeup.md) · [json](json/tpl_year.makeup.json) | map record with station text |
| `code.dayMetrics.facts` | The facts behind a day measure (Advisor) | DAY_MEASURE × 5 | 34 | 34 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/code.dayMetrics.facts.md) · [json](json/code.dayMetrics.facts.json) | map record |
| `code.compatMetrics.facts` | The facts behind a pair measure | PAIR_MEASURE × 7 | 43 | 43 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/code.compatMetrics.facts.md) · [json](json/code.compatMetrics.facts.json) | map record |
| `code.MetricBars.stand_words` | The stand of a measure in words (N of 5, Leans X, Between the two) | LEVEL × 5 | 16 | 16 | 0 | live | SPECIAL_FAMILY | [md](md/code.MetricBars.stand_words.md) · [json](json/code.MetricBars.stand_words.json) | map record |
| `code.depthResolve.blueprint_title` | Title of the Blueprint: the structure's name with its article and its Chinese name | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.blueprint_title.md) · [json](json/code.depthResolve.blueprint_title.json) | map record with station text |
| `code.depthResolve.stars_claim` | Claim line of the Stars page | TEMPLATED × 1 | 4 | 4 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.stars_claim.md) · [json](json/code.depthResolve.stars_claim.json) | map record with station text |
| `code.chaptersResolve.claim` | Claim line of Life Chapters | TEMPLATED × 1 | 4 | 4 | 0 | live | AXIS_CHANGED | [md](md/code.chaptersResolve.claim.md) · [json](json/code.chaptersResolve.claim.json) | map record with station text |
| `code.RunSequence.body_mind_line` | Codex line: which element is your Body and which is your Mind | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.RunSequence.body_mind_line.md) · [json](json/code.RunSequence.body_mind_line.json) | map record with station text |
| `code.DomainsViews.claim` | Claim line of the Domains reading (which parts of life carry the most weight) | TEMPLATED × 1 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/code.DomainsViews.claim.md) · [json](json/code.DomainsViews.claim.json) | map record with station text |
| `code.EnergyJourney.RelationMark` | Caption of the relation mark (You feed Fire, Water feeds you, You shape Earth, Metal shapes you) | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/relation_mark.md) · [json](json/relation_mark.json) | station pivot with a map block |
| `code.EnergyJourney.relation_words` | The relation mark between two energies that are not the core, and the label of the core mark | TEMPLATED × 1 | 4 | 4 | 0 | live | AXIS_CHANGED | [md](md/code.EnergyJourney.relation_words.md) · [json](json/code.EnergyJourney.relation_words.json) | map record with station text |
| `code.journeyData.mechTitle` | Heading of the mechanism (Why Wood is your Mind, or The energy that is you) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/code.journeyData.mechTitle.md) · [json](json/code.journeyData.mechTitle.json) | map record with station text |
| `code.V5Views.AcrossChart` | When an energy comes and returns: the note lines of the across-your-chart box | TEMPLATED × 1 | 13 | 13 | 0 | live | AXIS_CHANGED | [md](md/code.V5Views.AcrossChart.md) · [json](json/code.V5Views.AcrossChart.json) | map record with station text |
| `code.depthResolve.rescue_label` | Label over the line on what protects a structure | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.rescue_label.md) · [json](json/code.depthResolve.rescue_label.json) | map record with station text |
| `code.depthResolve.missing_label` | Label over a missing god line | TEMPLATED × 1 | 7 | 7 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.missing_label.md) · [json](json/code.depthResolve.missing_label.json) | map record with station text |
| `code.depthResolve.need_label` | Label of a season need: the state word in the label and under the stem seal, the rank words, the lines of a stem the chart does not hold, and the frame of the label | SHOWN × 3 | 13 | 13 | 0 | live | SPECIAL_FAMILY | [md](md/code.depthResolve.need_label.md) · [json](json/code.depthResolve.need_label.json) | map record |
| `code.depthResolve.bond_label` | Label of a bond between gates | BOND × 6 | 13 | 13 | 0 | live |   | [md](md/code.depthResolve.bond_label.md) · [json](json/code.depthResolve.bond_label.json) | map record |
| `code.chaptersResolve.decade_label` | Label of a decade (its energy, ages and first year) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/code.chaptersResolve.decade_label.md) · [json](json/code.chaptersResolve.decade_label.json) | map record with station text |
| `code.ChaptersViews.year_head` | Head of a year card ("{year}, a {element} year") and its new decade line | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.ChaptersViews.year_head.md) · [json](json/code.ChaptersViews.year_head.json) | map record with station text |
| `code.ChaptersViews.years_lock` | Lock line of the years of a decade | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.ChaptersViews.years_lock.md) · [json](json/code.ChaptersViews.years_lock.json) | map record with station text |
| `code.chaptersResolve.land_label` | Landing label of a year card ({verb} your {gate}) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.chaptersResolve.land_label.md) · [json](json/code.chaptersResolve.land_label.json) | map record with station text |
| `code.chaptersResolve.brings` | Which decade brings the energy the chart seeks | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.chaptersResolve.brings.md) · [json](json/code.chaptersResolve.brings.json) | map record with station text |
| `code.depthResolve.domain_intro` | Intro of a domain page: how many seats rule it and where they sit | TEMPLATED × 1 | 9 | 9 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.domain_intro.md) · [json](json/code.depthResolve.domain_intro.json) | map record with station text |
| `code.DepthViews.seatHead` | Heading over the seats of a domain | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.DepthViews.seatHead.md) · [json](json/code.DepthViews.seatHead.json) | map record with station text |
| `code.depthResolve.seat_meta` | Line under a seat's name: its chapter, ages and tense | TEMPLATED × 1 | 6 | 6 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.seat_meta.md) · [json](json/code.depthResolve.seat_meta.json) | map record with station text |
| `code.depthResolve.gap_label` | Label of a gap row: the reader's chapter holds no seat for this domain | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.gap_label.md) · [json](json/code.depthResolve.gap_label.json) | map record with station text |
| `code.depthResolve.period_label` | Heading of a decade or a year on a domain's Advisor tabs | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.period_label.md) · [json](json/code.depthResolve.period_label.json) | map record with station text |
| `code.domainsResolve.notes` | Closing notes of a domain page | TEMPLATED × 1 | 6 | 6 | 0 | live | AXIS_CHANGED | [md](md/code.domainsResolve.notes.md) · [json](json/code.domainsResolve.notes.json) | map record with station text |
| `code.DepthViews.domain_frames` | Lines of a domain page that carry the domain's name (eyebrow, door, lock lines, empty tab lines) | TEMPLATED × 1 | 11 | 11 | 0 | live | AXIS_CHANGED | [md](md/code.DepthViews.domain_frames.md) · [json](json/code.DepthViews.domain_frames.json) | map record with station text |
| `code.JourneyStage.v5Next` | Next reading line for Life Chapters: You are in your {chapter} | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.JourneyStage.v5Next.md) · [json](json/code.JourneyStage.v5Next.json) | map record with station text |
| `code.JourneyStage.decade_clause` | The decade after the chapter ( · a Fire decade) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.JourneyStage.decade_clause.md) · [json](json/code.JourneyStage.decade_clause.json) | map record with station text |
| `code.depthResolve.star_where` | Where a star sits or when it comes (under its name) | TEMPLATED × 1 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/code.depthResolve.star_where.md) · [json](json/code.depthResolve.star_where.json) | map record with station text |
| `code.DepthViews.stars_years_lock` | Lock line of the guests the years bring | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.DepthViews.stars_years_lock.md) · [json](json/code.DepthViews.stars_years_lock.json) | map record with station text |
| `code.CodexScreen.ref` | Codex entry: the line "In your chart" | CODEX_ENTRY × 8 (7 to write) | 12 | 12 | 0 | live | SPECIAL_FAMILY | [md](md/code.CodexScreen.ref.md) · [json](json/code.CodexScreen.ref.json) | map record |
| `code.AlmanacDayB1.condition_head` | Headline of the day condition (which measure runs highest and which lowest) | TEMPLATED × 1 | 2 | 2 | 0 | live | AXIS_CHANGED | [md](md/code.AlmanacDayB1.condition_head.md) · [json](json/code.AlmanacDayB1.condition_head.json) | map record with station text |
| `code.CompatB1.measuresHead` | Headline of the pair measures (who gives, who leads, which measure runs highest) | TEMPLATED × 1 | 8 | 8 | 0 | live | AXIS_CHANGED | [md](md/code.CompatB1.measuresHead.md) · [json](json/code.CompatB1.measuresHead.json) | map record with station text |
| `code.almanacResolve.landing_clause` | Landing clause of a period (the sentence frame) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.almanacResolve.landing_clause.md) · [json](json/code.almanacResolve.landing_clause.json) | map record with station text |
| `code.almanacResolve.who` | Whose energy lands (The day's, The month's, The year's) | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.almanacResolve.who.md) · [json](json/code.almanacResolve.who.json) | map record with station text |
| `code.AlmanacViews.energy_row` | Energy row of a period (the element, the element under it, the function, and what the reader does with it) | POLE × 3 | 5 | 5 | 0 | live |   | [md](md/code.AlmanacViews.energy_row.md) · [json](json/code.AlmanacViews.energy_row.json) | map record |
| `code.AlmanacViews.also_touched` | The line that names the other parts of life (Also touched, Quiet) | TEMPLATED × 1 | 6 | 6 | 0 | live | AXIS_CHANGED | [md](md/code.AlmanacViews.also_touched.md) · [json](json/code.AlmanacViews.also_touched.json) | map record with station text |
| `code.AlmanacMonthB1.landHead` | Headline of where the month lands (the one or two parts of life that carry the most weight) | TEMPLATED × 1 | 4 | 4 | 0 | live | AXIS_CHANGED | [md](md/code.AlmanacMonthB1.landHead.md) · [json](json/code.AlmanacMonthB1.landHead.json) | map record with station text |
| `code.AlmanacViews.season_month_line` | Birth season line of a month (which elements the season asks for, and whether the month brings them) | TEMPLATED × 1 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/code.AlmanacViews.season_month_line.md) · [json](json/code.AlmanacViews.season_month_line.json) | map record with station text |
| `code.almanacResolve.ahead` | What lies ahead in the decade box (a new year, a gate that opens, a new decade) | TEMPLATED × 1 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/code.almanacResolve.ahead.md) · [json](json/code.almanacResolve.ahead.json) | map record with station text |
| `code.AlmanacYearB2.lock_whole_year` | Lock line with the year name (the whole year opens with Advisor) | TEMPLATED × 1 | 1 | 1 | 0 | live | AXIS_CHANGED | [md](md/code.AlmanacYearB2.lock_whole_year.md) · [json](json/code.AlmanacYearB2.lock_whole_year.json) | map record with station text |
| `code.ChartResonanceScreen.intro` | The hour finder's own words (its opening page, and the count over each question) | TEMPLATED × 1 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/code.ChartResonanceScreen.intro.md) · [json](json/code.ChartResonanceScreen.intro.json) | map record with station text |
| `code.ChartResonanceScreen.result_templates` | Result page patterns of the hour finder (the eyebrow, the title of the found hour, the runner chip, the add button) | TEMPLATED × 1 | 4 | 4 | 0 | live | AXIS_CHANGED | [md](md/code.ChartResonanceScreen.result_templates.md) · [json](json/code.ChartResonanceScreen.result_templates.json) | map record with station text |

## Metrics: `metric` (26)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `metric.function_measure.level` | Function measure: the level mark of a trait and the thread mark of a style | FUNCTION_MEASURE × 15 | 15 | computed |   | live |   | [md](md/metric.function_measure.level.md) · [json](json/metric.function_measure.level.json) | map record |
| `metric.day_measure.level` | Day measure: the level mark and the thread mark | DAY_MEASURE × 5 | 5 | computed |   | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/metric.day_measure.level.md) · [json](json/metric.day_measure.level.json) | map record |
| `metric.pair_measure.level` | Pair measure: the level mark and the thread mark | PAIR_MEASURE × 7 | 7 | computed |   | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/metric.pair_measure.level.md) · [json](json/metric.pair_measure.level.json) | map record |
| `metric.domain_measure.level` | Domain measure: weight, this year, how it comes | DOMAIN_MEASURE × 3 | 3 | computed |   | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/metric.domain_measure.level.md) · [json](json/metric.domain_measure.level.json) | map record |
| `metric.pair_ring.number` | The pair's number in the ring | PAIR × 1 | 1 | computed |   | live | SPECIAL_FAMILY | [md](md/metric.pair_ring.number.md) · [json](json/metric.pair_ring.number.json) | map record |
| `metric.element_share.percent` | Element shares (the five percents of the wheel) | ELEMENT × 5 | 5 | computed |   | live |   | [md](md/metric.element_share.percent.md) · [json](json/metric.element_share.percent.json) | map record |
| `metric.volume.band` | Amount band of an energy | ELEMENT × 5 | 5 | computed |   | live |   | [md](md/metric.volume.band.md) · [json](json/metric.volume.band.json) | map record |
| `metric.role.pole` | Role of an energy (grow, release, keep) | ELEMENT × 5 | 5 | computed |   | live |   | [md](md/metric.role.pole.md) · [json](json/metric.role.pole.json) | map record |
| `metric.condition.band` | The condition of the chart | CHART × 1 | 1 | computed |   | live |   | [md](md/metric.condition.band.md) · [json](json/metric.condition.band.json) | map record |
| `metric.dm_strength.score` | The Day Master's strength score | CHART × 1 | 1 | computed |   | live |   | [md](md/metric.dm_strength.score.md) · [json](json/metric.dm_strength.score.json) | map record |
| `metric.lift.step` | The lift of a span of time | TIME_SPAN × 5 | 5 | computed |   | live | SPECIAL_FAMILY | [md](md/metric.lift.step.md) · [json](json/metric.lift.step.json) | map record |
| `metric.loudness.level` | Loudness of a period | PERIOD × 3 | 3 | computed |   | live | SPECIAL_FAMILY | [md](md/metric.loudness.level.md) · [json](json/metric.loudness.level.json) | map record |
| `metric.parts_of_life.level` | The eight parts of life of a period | DOMAIN × 8 | 8 | computed |   | live | AXIS_CHANGED | [md](md/metric.parts_of_life.level.md) · [json](json/metric.parts_of_life.level.json) | map record |
| `metric.period_keywords.words` | The keywords of a day, a month, a year | PERIOD × 3 | 3 | computed |   | live | SPECIAL_FAMILY | [md](md/metric.period_keywords.words.md) · [json](json/metric.period_keywords.words.json) | map record |
| `metric.star_count.number` | The count of stars in the chart | CHART × 1 | 1 | computed |   | live |   | [md](md/metric.star_count.number.md) · [json](json/metric.star_count.number.json) | map record |
| `metric.decade_strip.position` | The decade strip (the decades, and the year of the decade) | CHART × 1 | 1 | computed |   | live |   | [md](md/metric.decade_strip.position.md) · [json](json/metric.decade_strip.position.json) | map record |
| `metric.blueprint_figures.marks` | The Blueprint's figures (gates and bonds, share, season asks, seek and ease) | CHART × 1 | 1 | computed |   | live |   | [md](md/metric.blueprint_figures.marks.md) · [json](json/metric.blueprint_figures.marks.json) | map record |
| `metric.year_hexagram.reader` | The reader's own sign of the year: a hexagram with one line marked | HEXAGRAM × 64 | 384 | computed |   | live | SPECIAL_FAMILY | [md](md/metric.year_hexagram.reader.md) · [json](json/metric.year_hexagram.reader.json) | map record |
| `metric.year_hexagram.world` | The world's sign of the year: a hexagram | WORLD_YEAR × 9 | 9 | computed |   | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/metric.year_hexagram.world.md) · [json](json/metric.year_hexagram.world.json) | map record |
| `metric.intake_spend.percent` | What adds to you and what spends you: two percents of the chart | CHART × 1 | 2 | computed |   | live |   | [md](md/metric.intake_spend.percent.md) · [json](json/metric.intake_spend.percent.json) | map record |
| `metric.relation.family` | Relation mark: how an energy stands to the Day Master (own, feeds you, shapes you, you feed, you shape) | ELEMENT × 5 | 5 | computed |   | live |   | [md](md/metric.relation.family.md) · [json](json/metric.relation.family.json) | map record |
| `metric.chapter_board.weight` | Where a chapter lands: the weight of each part of life | DOMAIN × 8 | 8 | computed |   | live | AXIS_CHANGED | [md](md/metric.chapter_board.weight.md) · [json](json/metric.chapter_board.weight.json) | map record |
| `metric.period_landing.gates` | Where a period lands on the four gates (a line and a sign to each gate it touches) | GATE × 4 | 4 | computed |   | live |   | [md](md/metric.period_landing.gates.md) · [json](json/metric.period_landing.gates.json) | map record |
| `metric.period_mix.adds` | What a period adds to the five energies (a plus on each element its sign carries) | ELEMENT × 5 | 5 | computed |   | live |   | [md](md/metric.period_mix.adds.md) · [json](json/metric.period_mix.adds.json) | map record |
| `metric.season_month.state` | Whether a month brings what the birth season asks for (met, a trace, none) | CHART × 1 | 1 | computed |   | live |   | [md](md/metric.season_month.state.md) · [json](json/metric.season_month.state.json) | map record |
| `metric.pair_relation.tie` | The tie between two Day Masters, drawn as a mark (one sign bleeds into the other, cuts a crescent from it, or the two stand side by side) | PAIR × 1 | 1 | computed |   | live | SPECIAL_FAMILY | [md](md/metric.pair_relation.tie.md) · [json](json/metric.pair_relation.tie.json) | map record |

## Icons: `icon` (10)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `icon.el` | Element mark | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/icon.el.md) · [json](json/icon.el.json) | map record |
| `icon.fn` | Function mark | FAMILY × 5 | 5 | 5 | 0 | live | AXIS_CHANGED | [md](md/icon.fn.md) · [json](json/icon.fn.json) | map record |
| `icon.dom` | Part-of-life mark | DOMAIN × 8 | 8 | 8 | 0 | live | AXIS_CHANGED | [md](md/icon.dom.md) · [json](json/icon.dom.json) | map record |
| `icon.dm-measure` | Day measure mark | DAY_MEASURE × 5 | 5 | 5 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/icon.dm-measure.md) · [json](json/icon.dm-measure.json) | map record |
| `icon.cm` | Pair measure mark | PAIR_MEASURE × 7 | 7 | 7 | 0 | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/icon.cm.md) · [json](json/icon.cm.json) | map record |
| `icon.ic-condition` | Condition mark | CONDITION × 3 | 3 | 3 | 0 | live | AXIS_CHANGED | [md](md/icon.ic-condition.md) · [json](json/icon.ic-condition.json) | map record |
| `icon.ar` | Grow and release arrow | DIRECTION × 2 | 2 | 2 | 0 | live |   | [md](md/icon.ar.md) · [json](json/icon.ar.json) | map record |
| `icon.sign` | Day sign | DAY_SIGN × 8 | 8 | 8 | 0 | live | SPECIAL_FAMILY | [md](md/icon.sign.md) · [json](json/icon.sign.json) | map record |
| `icon.inline-el` | First run element sign (drawn inline) | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/icon.inline-el.md) · [json](json/icon.inline-el.json) | map record |
| `icon.inline-yy` | Taichi mark (drawn inline) | POLARITY × 2 | 2 | 2 | 0 | live |   | [md](md/icon.inline-yy.md) · [json](json/icon.inline-yy.json) | map record |

## Pictures: `image` (13)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `image.dm_painting` | Day Master painting (three a Day Master) | STEM × 10 | 30 | 30 | 0 | live |   | [md](md/image.dm_painting.md) · [json](json/image.dm_painting.json) | map record |
| `image.dm_stage` | Day Master stage | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/image.dm_stage.md) · [json](json/image.dm_stage.json) | map record |
| `image.stem_seal` | Stem seal | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/image.stem_seal.md) · [json](json/image.stem_seal.json) | map record |
| `image.stem_medallion` | Day Master medallion | STEM × 10 | 10 | 10 | 0 | live |   | [md](md/image.stem_medallion.md) · [json](json/image.stem_medallion.json) | map record |
| `image.scroll_strip` | Scroll strip (a Day Master with an energy) | STEM·ELEMENT × 50 | 50 | 50 | 0 | live |   | [md](md/image.scroll_strip.md) · [json](json/image.scroll_strip.json) | map record |
| `image.energy_hero` | Energy hero painting | ELEMENT·POLARITY × 10 | 10 | 10 | 0 | live |   | [md](md/image.energy_hero.md) · [json](json/image.energy_hero.json) | map record |
| `image.domain` | Part-of-life painting | DOMAIN × 8 | 8 | 8 | 0 | live | AXIS_CHANGED | [md](md/image.domain.md) · [json](json/image.domain.json) | map record |
| `image.star_family` | Star family painting | STAR_FAMILY × 8 | 8 | 8 | 0 | live | SPECIAL_FAMILY | [md](md/image.star_family.md) · [json](json/image.star_family.json) | map record |
| `image.life_chapter` | Life chapter painting | GATE × 4 | 4 | 4 | 0 | live |   | [md](md/image.life_chapter.md) · [json](json/image.life_chapter.json) | map record |
| `image.compat` | Pair painting of the compatibility reading | COMPAT_ART × 11 | 11 | 11 | 0 | live | SPECIAL_FAMILY | [md](md/image.compat.md) · [json](json/image.compat.json) | map record |
| `image.year_element` | Year element painting | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/image.year_element.md) · [json](json/image.year_element.json) | map record |
| `image.year_sign` | Year sign painting | JIAZI × 60 | 60 | 1 | 1 due each year (1 year written) | partial | NEW_AXIS, SPECIAL_FAMILY | [md](md/image.year_sign.md) · [json](json/image.year_sign.json) | map record |
| `image.dot_sign` | Ink dot of an element | ELEMENT × 5 | 5 | 5 | 0 | live |   | [md](md/image.dot_sign.md) · [json](json/image.dot_sign.json) | map record |

## Derived facts: `derived` (17)

| Variable | Name | Axis and count | Units | Written | Missing | Status | Flags | File | Kind of file |
|---|---|---|---|---|---|---|---|---|---|
| `derived.birth_chart` | The birth chart (four pillars, their gods and hidden stems) | no axis | 0 | worked out |   | live |   | [md](md/derived.birth_chart.md) · [json](json/derived.birth_chart.json) | map record |
| `derived.reader_input` | What the reader typed or picked (birth year, month, day, hour, city, delivery time) | no axis | 0 | worked out |   | live |   | [md](md/derived.reader_input.md) · [json](json/derived.reader_input.json) | map record |
| `derived.place_search` | City matches from the place search (name, region and country) | no axis | 0 | worked out |   | live |   | [md](md/derived.place_search.md) · [json](json/derived.place_search.json) | map record |
| `derived.percent_of_chart` | An element's share of the chart, written as a percent | no axis | 0 | worked out |   | live |   | [md](md/derived.percent_of_chart.md) · [json](json/derived.percent_of_chart.json) | map record |
| `derived.dm_name` | The Day Master's stem, as its character or as polarity and element (庚, Yang Metal) | STEM × 10 | 0 | worked out |   | live |   | [md](md/derived.dm_name.md) · [json](json/derived.dm_name.json) | map record |
| `derived.dm_strength_tests` | The three strength tests of the chart: passed or not, and the points of each | no axis | 0 | worked out |   | live |   | [md](md/derived.dm_strength_tests.md) · [json](json/derived.dm_strength_tests.json) | map record |
| `derived.reader_progress` | Reader progress: page k of n and the minutes of reading | no axis | 0 | worked out |   | live |   | [md](md/derived.reader_progress.md) · [json](json/derived.reader_progress.json) | map record |
| `derived.season_cell` | Name of the season cell (the lunar month and the Day Master stem, as the classic names it) | STEM·MONTH × 120 | 0 | worked out |   | live |   | [md](md/derived.season_cell.md) · [json](json/derived.season_cell.json) | map record |
| `derived.age` | An age: the reader's age today, and the ages a decade covers | no axis | 0 | worked out |   | live |   | [md](md/derived.age.md) · [json](json/derived.age.json) | map record |
| `derived.date` | A calendar year or a date worked from the chart or the clock | no axis | 0 | worked out |   | live |   | [md](md/derived.date.md) · [json](json/derived.date.json) | map record |
| `derived.mentor_reply` | The Mentor's answer, written by the model when the reader asks | no axis | 0 | worked out |   | live |   | [md](md/derived.mentor_reply.md) · [json](json/derived.mentor_reply.json) | map record |
| `derived.pillar_sign` | The sign of a pillar, of the chart or of a date (its stem and branch) | JIAZI × 60 | 0 | worked out |   | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/derived.pillar_sign.md) · [json](json/derived.pillar_sign.json) | map record |
| `derived.circle_seat` | The reader's circle: the stems that fuel, bond with and mirror the Day Master, and the seat another person takes in it | no axis | 0 | worked out |   | live |   | [md](md/derived.circle_seat.md) · [json](json/derived.circle_seat.json) | map record |
| `derived.year_name` | Name of a year by its sign (The Fire Horse year, Fire Horse) | JIAZI × 60 | 0 | worked out |   | live | NEW_AXIS, SPECIAL_FAMILY | [md](md/derived.year_name.md) · [json](json/derived.year_name.json) | map record |
| `derived.true_solar_time` | True solar time of the birth (the clock hour moved by the longitude) | no axis | 0 | worked out |   | live |   | [md](md/derived.true_solar_time.md) · [json](json/derived.true_solar_time.json) | map record |
| `derived.account_email` | The email of the account, or the one just typed into the sign-in sheet | no axis | 0 | worked out |   | live |   | [md](md/derived.account_email.md) · [json](json/derived.account_email.json) | map record |
| `derived.element_colour` | The colour of an element, used as a wash or a tick colour | ELEMENT × 5 | 0 | worked out |   | live |   | [md](md/derived.element_colour.md) · [json](json/derived.element_colour.json) | map record |

## Station pivots with no live variable (46)

The twin tool writes a pivot for every station key. These keys hold no live variable of the map: each is obsolete or a key that steers a lookup. The block in the file says which.

| Station key | In the map as | File |
|---|---|---|
| `charge` | obsolete (written_no_page) | [md](md/charge.md) · [json](json/charge.json) |
| `cond_tail` | obsolete (written_no_page) | [md](md/cond_tail.md) · [json](json/cond_tail.json) |
| `definition_line` | obsolete (old_design_only) | [md](md/definition_line.md) · [json](json/definition_line.json) |
| `dm_element` | a key, not content | [md](md/dm_element.md) · [json](json/dm_element.json) |
| `domain_readings` | obsolete (written_no_page) | [md](md/domain_readings.md) · [json](json/domain_readings.json) |
| `door_note` | a key, not content | [md](md/door_note.md) · [json](json/door_note.json) |
| `element_note` | obsolete (written_no_page) | [md](md/element_note.md) · [json](json/element_note.json) |
| `energy_faces` | obsolete (held_empty) | [md](md/energy_faces.md) · [json](json/energy_faces.json) |
| `energy_tile_hook` | obsolete (written_no_page) | [md](md/energy_tile_hook.md) · [json](json/energy_tile_hook.json) |
| `energy_tile_tag` | obsolete (written_no_page) | [md](md/energy_tile_tag.md) · [json](json/energy_tile_tag.json) |
| `face_kw` | obsolete (written_no_page) | [md](md/face_kw.md) · [json](json/face_kw.json) |
| `face_teaser` | obsolete (old_design_only) | [md](md/face_teaser.md) · [json](json/face_teaser.json) |
| `family_brief` | obsolete (written_no_page) | [md](md/family_brief.md) · [json](json/family_brief.json) |
| `family_clause` | obsolete (written_no_page) | [md](md/family_clause.md) · [json](json/family_clause.json) |
| `family_element` | obsolete (written_no_page) | [md](md/family_element.md) · [json](json/family_element.json) |
| `family_key` | a key, not content | [md](md/family_key.md) · [json](json/family_key.json) |
| `family_line` | obsolete (written_no_page) | [md](md/family_line.md) · [json](json/family_line.json) |
| `gate` | a key, not content | [md](md/gate.md) · [json](json/gate.json) |
| `gods` | a key, not content | [md](md/gods.md) · [json](json/gods.json) |
| `health_line` | obsolete (written_no_page) | [md](md/health_line.md) · [json](json/health_line.json) |
| `k2_card` | obsolete (held_empty) | [md](md/k2_card.md) · [json](json/k2_card.json) |
| `k2_domain_readings` | obsolete (old_design_only) | [md](md/k2_domain_readings.md) · [json](json/k2_domain_readings.json) |
| `k2_functional` | obsolete (old_design_only) | [md](md/k2_functional.md) · [json](json/k2_functional.json) |
| `k2_overview` | obsolete (written_no_page) | [md](md/k2_overview.md) · [json](json/k2_overview.json) |
| `keyword` | obsolete (written_no_page) | [md](md/keyword.md) · [json](json/keyword.json) |
| `kind` | a key, not content | [md](md/kind.md) · [json](json/kind.json) |
| `life_chapter` | obsolete (held_empty) | [md](md/life_chapter.md) · [json](json/life_chapter.json) |
| `line` | obsolete (written_no_page) | [md](md/line.md) · [json](json/line.json) |
| `pinyin_display` | obsolete (written_no_page) | [md](md/pinyin_display.md) · [json](json/pinyin_display.json) |
| `pole_catalyst` | obsolete (old_design_only) | [md](md/pole_catalyst.md) · [json](json/pole_catalyst.json) |
| `pole_friction` | obsolete (written_no_page) | [md](md/pole_friction.md) · [json](json/pole_friction.json) |
| `relation_noun` | obsolete (written_no_page) | [md](md/relation_noun.md) · [json](json/relation_noun.json) |
| `relations` | obsolete (written_no_page) | [md](md/relations.md) · [json](json/relations.json) |
| `remedy` | a key, not content | [md](md/remedy.md) · [json](json/remedy.json) |
| `ruling_domains` | a key, not content | [md](md/ruling_domains.md) · [json](json/ruling_domains.json) |
| `shadow_line` | obsolete (written_no_page) | [md](md/shadow_line.md) · [json](json/shadow_line.json) |
| `shadow_noun` | obsolete (written_no_page) | [md](md/shadow_noun.md) · [json](json/shadow_noun.json) |
| `slot_kind` | a key, not content | [md](md/slot_kind.md) · [json](json/slot_kind.json) |
| `structural_interaction` | obsolete (written_no_page) | [md](md/structural_interaction.md) · [json](json/structural_interaction.json) |
| `target_domains` | a key, not content | [md](md/target_domains.md) · [json](json/target_domains.json) |
| `teaser` | obsolete (written_no_page) | [md](md/teaser.md) · [json](json/teaser.json) |
| `trigger_gods` | a key, not content | [md](md/trigger_gods.md) · [json](json/trigger_gods.json) |
| `turn_catalyst` | obsolete (written_no_page) | [md](md/turn_catalyst.md) · [json](json/turn_catalyst.json) |
| `turn_friction` | obsolete (written_no_page) | [md](md/turn_friction.md) · [json](json/turn_friction.json) |
| `who` | obsolete (held_empty) | [md](md/who.md) · [json](json/who.json) |
| `zh` | obsolete (written_no_page) | [md](md/zh.md) · [json](json/zh.json) |

## Keys (14): not content

A station field that only steers a lookup. Nobody writes content for it.

| Key | Axis | Files | What it steers |
|---|---|---|---|
| `CONDITION.kind` | `REMEDY` | 2 | marks a remedy term apart from a condition |
| `ELEMENT_GOD.dm_element` | `ELEMENT_GOD` | 50 | the Day Master element a cell belongs to (a derivation aid, K2 lookup) |
| `FAMILY.family_key` | `FAMILY` | 5 | the code key of a family (self, wealth, officer and so on) |
| `FUNCTION_METRICS.function` | `FAMILY` | 5 | the function a measure file belongs to |
| `FUNCTION_METRICS.gods` | `FAMILY` | 5 | the two gods of a function: engine/functionMetrics.js |
| `GOD.ruling_domains` | `GOD` | 10 | the three parts of life a god rules: engine/almanac/index.js RULING and k2.js GOD_RULING_DOMAINS steer every domain lookup |
| `POSITION.gate` | `GOD_POSITION` | 70 | the gate of the seat (year, month, day, hour): positionsResolve.js groups seats by it |
| `POSITION.slot_kind` | `GOD_POSITION` | 70 | stem or branch: positions.js SLOTS |
| `STEM.door_note` | `STEM` | 10 | a note on the element behind each door of the gift pool. No file prints it: journeyData.js:1052 to 1056 reads gifts and shadows only (QA2 B5) |
| `TG_PATTERN.trigger_gods` | `TG_PAIRING` | 9 | the gods whose meeting makes the pairing: engine/depth/pairings.js tests them |
| `TG_PATTERN.target_domains` | `TG_PAIRING` | 9 | the parts of life a pairing line is filed under: domainsResolve.js |
| `tpl_cycle_line.feeds` | `ELEMENT` | 1 | cycles.js FEEDS: which element an element feeds. journeyData.js:604 and EnergyJourney.jsx:155 use it to pick the relation, never to print |
| `tpl_cycle_line.tames` | `ELEMENT` | 1 | cycles.js TAMES: which element an element checks. journeyData.js:606 and EnergyJourney.jsx:154 use it to pick the relation, never to print |
| `CONDITION.remedy` | `CONDITION` | 3 | which remedy a condition takes |

## Obsolete variables

No file is written for an obsolete variable. The 274 obsolete rows are in `Reading/Database/datamap/obsolete.json` and in the obsolete block of REA_03. Each axis card lists the ones of its class under "Obsolete here".
