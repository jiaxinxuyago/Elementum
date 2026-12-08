# B26 S6 summary: 00_ station files, part 1

Builder of batch S6, 8 December 2026. Worktree `scratchpad/wtS6`, rebased on origin/main 06e8d10a (main moved by notes only since 3937b929). Two local commits, not pushed:

- 43b958e6: the station words, the map records, the card shape in the map tools.
- 27f5be7a: the recount reads the retired sets of a station file beside a card.

Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

## What is done

14 of 14 variables have their words in a station file beside the card of their class (owner Q34), and their map record switched from code to the station. 244 units, each read from the app code by its syntax tree (`scripts/codeRead.mjs`, `scripts/spec.mjs`), never typed. `scripts/write-station.mjs` wrote the files, `scripts/switch-records.mjs` the records.

| Variable | Station file · key | Units (forms) |
|---|---|---|
| code.CodexScreen.ENTRIES | 00_NAMED/CODEX_ENTRY/codex.json · entries | 40 (title, hanzi, def, body.1, body.2) |
| code.CodexScreen.ref | codex.json · ref | 10 (a line, or band and no_band, dominant and no_dominant, many and one) |
| code.AlmanacViews.CODEX_NOTE | codex.json · almanac_note | 4 |
| code.depthResolve.STAR_GLOSS | 00_NAMED/STAR/stars.json · gloss | 19 |
| code.stars.STARS | stars.json · name | 38 (en, zh) |
| code.dayMetrics.STAGE_EN | 00_NAMED/LIFE_STAGE/life_stages.json · name_en | 12 |
| code.dayMetrics.facts | 00_NEW_AXES/1_TO_WRITE/DAY_MEASURE/day_measures.json · facts | 34 frames |
| code.dayMetrics.labels | day_measures.json · labels | 7 (label, ends.1, ends.2) |
| code.compatMetrics.facts | 00_NEW_AXES/1_TO_WRITE/PAIR_MEASURE/pair_measures.json · facts | 35 frames |
| code.compatMetrics.labels | pair_measures.json · labels | 11 (label, ends.1, ends.2) |
| code.CompatB1.WHERE | 00_NAMED/THREAD_STAND/thread_stands.json · where | 5 |
| code.almanacResolve.LIFT_WORD | 00_NAMED/LIFT/lifts.json · word | 5 |
| code.compatMetrics.TIE_WORD | 00_NAMED/TIE/ties.json · tie | 14 (word, verb) |
| code.MetricBars.stand_words | 00_NAMED/LEVEL/levels.json · stand | 10 (trait, style) |

- Station files: 7 new, 2 changed (day and pair measures take their words beside `__to_write`, whose rows of MEASURES.day_ask and pair_ask are unchanged). Each key has a `$provenance` row (batch B26 S6) with the code lines, each fill-in and the glue the code keeps. Members are the axis members as `axes.json` spells them ("Weighs on you", "What is BaZi?", 长生, tianyi), so no alias and no `axes.json` change.
- Q35: stars, stages, ties and measure keys stay in the engine. The station holds the printed words.
- The md twins (by the twin tool): 7 new, 2 written again. 244 words read-only with the lock reason.
- Records: source is the station, `source.also` lists 47 code places (file:line, the name on that line where there is one, each checked), `NOT_IN_STATION` off, `lock_base` 244 words (`lockBase.mjs --write`). Each note says the app still reads code until its screen batch.

## Counts that changed

- ref: forms 2, units 10 (the code chooses between typed phrases: a form each, as S3 did).
- TIE_WORD: forms 2, units 14. The verbs of `dayMetrics.js:65` are its second form.
- stand_words: forms 2, units 10 (a level measure and a thread differ by member).
- facts: the frames, not the sentences (PLAN S6). Day 34 frames, forms 8. Pair 35 frames, forms 8. `COUNT_UNPROVEN` off, with `units_reason`.
- compatMetrics.labels: units 11, not 9. Each thread (gives, leads) has its own ends You and Them in the engine.
- dayMetrics.labels and compatMetrics.labels: source kind engine to station.

## The map tools read a station file beside a card

No variable on main had its source in a 00_ folder. `recount.mjs` skipped those folders and its path grammar took only `<FOLDER>/<file>.json`. Now:

- A station file beside a card (`00_.../<AXIS>/<file>.json`, key `candidates.<name>`) is the shape `card`, read as a TEMPLATED template is read: lines, claims, the count, unclaimed keys, and its `__ore` sets (`<folder>/*.json · __ore.<set>`, the form the sync writes).
- `templates.mjs` names its slots by key.
- On main's source the map tool wrote 0 with the change. The content tool needed no change.
- S7 and S8 use the same shape.

## Proof

`scripts/proof.mjs` (out `scripts/proof.out.txt`), exit 0 on 27f5be7a. The code side is taken by a route of its own (exported tables imported, other tables evaluated from their exact source text, sentences made by running the code):

- 155 table units equal the code tables.
- Day facts: 2,160 runs of `dayMetrics` on 240 invented charts, 254 distinct sentences. Each equals a frame of its member filled with values from a closed list. 34 of 34 frames met.
- Pair facts: 2,400 runs of `compatMetrics`, 1,905 distinct sentences. 35 of 35 frames met.
- Codex ref: 7,680 runs of the code's own `ref()`, with variants that remove the band, the dominant element and patterns. 10 of 10 forms met. The Void entry gives no line and has no unit.
- Stand line: the expressions of MetricBars.jsx:67, AlmanacDayB1.jsx:194 and CompatB1.jsx:72, run for every level, kind and pair of ends: 60 of 60 equal.
- The file holds exactly these 244 units of the 14 variables. Main's 226 variables (7,880 units) are unchanged, `out_of_reach` equal. Now 8,124 units of 240 variables.
- `scripts/tools-proof/planted-break.out.txt`: two units changed by hand in the content file make the proof fail (372 problems).

## Every mode of every tool that writes these files

`scripts/tools-proof/prove-tools.sh` (out `prove-tools.out.txt`), on a scratch worktree of 48bfb8d0, the tree of 27f5be7a before its rebase onto notes:

- A. These leave the 9 station files byte for byte the same: the twin tool (default, `--restore`), the map tool (default, `--check`), the content tool (default, `--check`), the sync (`--dry`, `--check`, default), `lockBase.mjs --check`.
- B. A locked word edited in the md (lifts.md, day_measures.md): the sync refuses and names it. The station and the content file are unchanged.
- C. A locked word edited in the JSON by hand (codex.json): the content tool refuses, and its `--check` and the sync `--check` fail.
- D. Lock taken off two variables, as a screen batch will. md edits synced: exactly the two words change, the old words go to `__ore` with `$provenance`. `__to_write` (5 rows), `labels` and every other key are kept. The content file follows.
- E. A clash stops the sync. `--keep md` and `--keep json` each change only their word. The other 7 files are unchanged.
- F. The sync's retired set is claimed by its obsolete row. A planted set in a card file is warned.
- Not run: `export-reading-templates.mjs --harvest` (forbidden). No generator (`build-*-content.mjs`) reads or writes these files.

## Gates (27f5be7a)

- The four map steps: map exit 0, twins exit 0, map again wrote 0, `--check` exit 0.
- Recount: no warning.
- `build-reading-content.mjs --check`: current.
- `lockBase.mjs --check`: 514 words as moved.
- `npm run check`: exit 0. eslint 0 errors and 91 warnings. The sync check: 266 twins agree (`logs/npm-check.log`).
- `npm run build`: exit 0. The live dist is byte for byte main's (`logs/dist-diff.txt` empty, nothing imports the content file yet). It has no DevBar, data-devbar or dataVarMap.

## For the J batches: words found only in code that the map never counted

- `components/dashboard/almanac/AlmanacViews.jsx:369`: the CODEX_NOTE fallback "How a chart is read".
- `components/journey/MetricBars.jsx:18, 22, 36`: aria-labels "{label}: step {n} of 5" and "{label}: level {n} of 5".
- `components/journey/JourneyStage.jsx:1375, 1417` and `DepthViews.jsx:223`: aria-labels "level {n} of 5" and "Weight: level {n} of 5".
- `components/journey/BlueprintFigures.jsx:26` TIE_WORD: the verbs of a bond kind on the gates figure (title), keyed by bond kind (frame, selfpunish), not TIE.
- `engine/compatMetrics.js:135` NUM and nSeats: the number words that fill {Number} and {seats} of the lasting frames.
- `components/dashboard/CodexScreen.jsx:52, 121`: "Yin" and "Yang", the value of {polarity}.
- `components/dashboard/almanac/AlmanacDayB1.jsx:333`: the Codex door note "The ten gods". The station holds four door notes (`code.AlmanacViews.CODEX_NOTE`). This fifth one is typed at the door and counted nowhere. (Added by the R3 mend, from the check: 25check/CHECK.md, should fix 2.)
- The door label "The terms, in the Codex": `components/dashboard/almanac/AlmanacViews.jsx:369` and `:572`, `components/dashboard/almanac/AlmanacYearB2.jsx:146`, `components/dashboard/almanac/AlmanacDayB1.jsx:333`, `components/dashboard/tabs/CompatB1.jsx:342`, `components/journey/DepthViews.jsx:59`. (Added by the R3 mend, from the check: 25check/CHECK.md, should fix 2.)
- `components/journey/MetricBars.jsx:62, 66`: "HOW YOUR {FN} MEASURES" (62) and the " or " that joins the two ends of a thread (66). (Added by the R3 mend, from the check: 25check/CHECK.md, should fix 2.)

## Not done, or weak

- L0 has not landed. After it lands: rebase, keep main's side of every generated file, rerun the twin tool, the four map steps, `build-reading-content.mjs` and `--check`, then `scripts/proof.mjs` and the dist compare.
- S4 and S5 are built beside S6 and not on main. No tool file is shared: S4 changed `load.mjs` and `build-almanac-content.mjs`, and S6 changed `recount.mjs` and `templates.mjs`. The merge needs only the generated files rebuilt.
- The copy check reads most of the 47 places as "cannot verify" (frames built by expressions, no table field path). It names them and does not fail. The lock holds them.
- The fill-ins of the frames still take values the code computes, with glue it keeps (NUM words, " · " and ", " joins, Yin and Yang). Each is named in its `$provenance` row.
- The by_variable record of the 14 lists each member and its state, not its words. `stationViews.mjs` shows station rows only for TEMPLATED files. The words show in the md twin beside the card.
