# day_measures  ·  DAY_MEASURE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S6. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin. The ask lines are not written yet: each waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.

| | |
|---|---|
| **axis** | DAY_MEASURE |
| **key** | day_measures |
| **construct** | The five day measures: Day measure ask line (what the measure measures) (MEASURES.day_ask). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · facts and labels moved from code (B26 S6), still shown from code until their screen batch. The ask lines: PLANNED, no words yet, never shown |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q32, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S6) |

## Reading words (editable)

| Key | Words |
|---|---|
| `facts.drive.stage` | Your {element} is {stage_en} on today's branch ({stage}) |
| `facts.drive.lift_grows` | Today's energies are ones your chart grows on |
| `facts.drive.lift_weighs` | Today's energies are ones your chart is weighed by |
| `facts.drive.lift_even` | Today's energies sit even with your chart |
| `facts.drive.day_clash` | Today's branch clashes your Day branch |
| `facts.drive.void` | The day falls in your Void |
| `facts.mood.god` | Today's stem is {god_en} to you ({god}) |
| `facts.mood.tie_day` | Today's branch {tie} your Day branch |
| `facts.mood.tie_month` | Today's branch {tie} your Month branch |
| `facts.mood.stem_pairs` | Today's stem pairs with your Day stem ({stem}{dm}) |
| `facts.mood.stem_clashes` | Today's stem clashes your Day stem ({stem}{dm}) |
| `facts.mood.noble` | A Noble star arrives |
| `facts.stamina.tie_day` | Today's branch {tie} your Day branch |
| `facts.stamina.tie_month` | Today's branch {tie} your Month branch |
| `facts.stamina.day_calm` | Nothing strikes your Day branch, the seat of the body |
| `facts.stamina.god_rests` | Today's stem is {god_en} to you ({god}), which rests a chart that runs {condition} |
| `facts.stamina.god_draws` | Today's stem is {god_en} to you ({god}), which draws on a chart that runs {condition} |
| `facts.stamina.god_leaves` | Today's stem is {god_en} to you ({god}), which leaves alone a chart that runs {condition} |
| `facts.stamina.stage` | Your {element} is {stage_en} on today's branch ({stage}) |
| `facts.stamina.virtue` | A Virtue star arrives |
| `facts.closeness.tie_day` | Today's branch {tie} your Day branch |
| `facts.closeness.day_alone` | Today's branch leaves your Day branch, the partner's seat, alone |
| `facts.closeness.stem_pairs` | Today's stem pairs with your Day stem ({stem}{dm}) |
| `facts.closeness.peach` | Your Peach Blossom branch arrives |
| `facts.closeness.phoenix` | The Red Phoenix star arrives |
| `facts.closeness.god` | Today's stem is {god_en} to you ({god}) |
| `facts.mind.god_measured` | Today's stem is {god_en} to you ({god}), one of the measured gods |
| `facts.mind.god_quick` | Today's stem is {god_en} to you ({god}), one of the quick gods |
| `facts.mind.under_measured` | The stems inside today's branch are measured ones |
| `facts.mind.under_quick` | The stems inside today's branch are quick ones |
| `facts.mind.under_mixed` | The stems inside today's branch are mixed |
| `facts.mind.lean_measured` | Your own chart leans to the measured gods |
| `facts.mind.lean_quick` | Your own chart leans to the quick gods |
| `facts.mind.scholar` | The Scholar star arrives |
| `labels.drive.label` | Drive |
| `labels.mood.label` | Mood |
| `labels.stamina.label` | Stamina |
| `labels.closeness.label` | Intimacy |
| `labels.mind.label` | Instinct vs Intellect |
| `labels.mind.ends[0]` | Instinct |
| `labels.mind.ends[1]` | Intellect |
| `ask.drive` · to write |  |
| `ask.mood` · to write |  |
| `ask.stamina` · to write |  |
| `ask.closeness` · to write |  |
| `ask.mind` · to write |  |

## To write (5 empty marked rows, never shown to a reader)

Read-only list. 5 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `drive` | MEASURES.day_ask | drive | empty |  |
| `mood` | MEASURES.day_ask | mood | empty |  |
| `stamina` | MEASURES.day_ask | stamina | empty |  |
| `closeness` | MEASURES.day_ask | closeness | empty |  |
| `mind` | MEASURES.day_ask | mind | empty |  |
