# pair_measures  ·  PAIR_MEASURE archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S6. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin. The ask lines are not written yet: each waits as an empty marked slot under __to_write (owner Q32). Write a line into candidates, then take its row away.

| | |
|---|---|
| **axis** | PAIR_MEASURE |
| **key** | pair_measures |
| **construct** | The seven pair measures: Pair measure ask line (what the measure measures) (MEASURES.pair_ask). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · facts and labels moved from code (B26 S6), still shown from code until their screen batch. The ask lines: PLANNED, no words yet, never shown |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q32, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S6) |

## Reading words (editable)

| Key | Words |
|---|---|
| `facts.chemistry.stems_pair` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your Day stems pair ({your_stem}{their_stem}) |
| `facts.chemistry.element_checks` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | One element checks the other |
| `facts.chemistry.polarity_opposite` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your polarities are opposite |
| `facts.chemistry.peach` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | A Peach Blossom branch sits between you |
| `facts.chemistry.same_sign` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | You are the same sign |
| `facts.comfort.same_element` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | You are the same element |
| `facts.comfort.element_feeds` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | One element feeds the other |
| `facts.comfort.element_checks` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | One element checks the other |
| `facts.comfort.tie_year` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your Year branches {tie} |
| `facts.comfort.same_polarity` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | You share a polarity |
| `facts.trust.tie_day` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your Day branches {tie} |
| `facts.trust.day_alone` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your Day branches leave each other alone |
| `facts.trust.stems_pair` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your Day stems pair |
| `facts.trust.carries` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Each chart carries what the other grows on |
| `facts.growth.carries` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Each chart carries what the other grows on |
| `facts.growth.carries_some` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Each chart carries some of what the other grows on |
| `facts.growth.carries_little` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Neither chart carries much of what the other grows on |
| `facts.growth.tie_month` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your Month branches {tie} |
| `facts.growth.element_feeds` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | One element feeds the other |
| `facts.lasting.joins_one` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | {Number} of your {seats} seats joins |
| `facts.lasting.joins_many` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | {Number} of your {seats} seats join |
| `facts.lasting.clashes_one` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | {Number} of your {seats} seats clashes |
| `facts.lasting.clashes_many` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | {Number} of your {seats} seats clash |
| `facts.lasting.seats_alone` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your seats leave each other alone |
| `facts.lasting.more_even_both` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Together your charts are more even than either alone |
| `facts.lasting.more_even_one` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Together your charts are more even than one of them alone |
| `facts.lasting.lean_same` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Together your charts lean the same way |
| `facts.gives.even` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Each chart carries about as much for the other |
| `facts.gives.you_carry` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your chart carries more of what theirs grows on |
| `facts.gives.they_carry` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Their chart carries more of what yours grows on |
| `facts.leads.you_check` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your element checks theirs |
| `facts.leads.they_check` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Their element checks yours |
| `facts.leads.fuel` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Your own element and the one that feeds it are {your_share} percent of your chart and {their_share} percent of theirs |
| `facts.leads.you_yang` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | You are the yang sign, they are the yin |
| `facts.leads.they_yang` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | They are the yang sign, you are the yin |
| `labels.chemistry.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Chemistry |
| `labels.comfort.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Comfort |
| `labels.trust.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Trust |
| `labels.growth.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Growth |
| `labels.lasting.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Lasting |
| `labels.gives.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Who gives |
| `labels.gives.ends[0]` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | You |
| `labels.gives.ends[1]` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Them |
| `labels.leads.label` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Who leads |
| `labels.leads.ends[0]` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | You |
| `labels.leads.ends[1]` · read-only: still shown from Elementum_App/src/engine/compatMetrics.js, editable once its screen reads the content file | Them |
| `chemistry` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `comfort` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `trust` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `growth` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `lasting` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `gives` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |
| `leads` · read-only | (to write, MEASURES.pair_ask: the station holds no line of its kind to take a key from, so where the line goes waits for a ruling) |

## To write (7 empty marked rows, never shown to a reader)

Read-only list. 0 of these rows can be written now: each is a row marked "to write" in the table above, at the key its line will have. Type the line there and sync. The others wait for a place in the station, and the table says why.

Empty marked slots (owner Q32, 7 December 2026): one row for each unit the data variable map counts that this station file does not hold yet, in the shape of an empty slot of the map's placeholder template. Never shown to a reader: no generator, no content file and no screen reads this area. To write one, put the line in candidates where its variable lives, then take the row away. Year lines carry the sign due next only (owner Q36): the other signs are not due yet, as the map's templates say.

| Slot | Variable | Member | State | Why |
|---|---|---|---|---|
| `chemistry` | MEASURES.pair_ask | chemistry | empty |  |
| `comfort` | MEASURES.pair_ask | comfort | empty |  |
| `trust` | MEASURES.pair_ask | trust | empty |  |
| `growth` | MEASURES.pair_ask | growth | empty |  |
| `lasting` | MEASURES.pair_ask | lasting | empty |  |
| `gives` | MEASURES.pair_ask | gives | empty |  |
| `leads` | MEASURES.pair_ask | leads | empty |  |
