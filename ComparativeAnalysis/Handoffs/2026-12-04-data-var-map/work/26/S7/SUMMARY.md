# B26 S7 summary: 00_ station files, part 2

Builder of batch S7, 8 December 2026. Worktree `scratchpad/wtS7`, built on the round 3 stack head 1482a04d (round 3 is not on main yet: origin/main is 434b3ee6, notes only past the stack's base). Three local commits, not pushed:

- caa32a16: the map tools take a member a record names beside its axis (`members_beside_axis`).
- 29473758: the station words, the map records, the generated files.
- 1ab5853a: one sentence in `Reading/Database/datamap/README.md` for the new record field.

Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

## What is done

10 of 10 variables have their words in a station file beside the card of their class (owner Q34), and their map record switched from code to the station. 125 units, each read from the app code by its syntax tree (`scripts/codeRead.mjs`, `scripts/spec.mjs`), never typed. `scripts/write-station.mjs` wrote the files, `scripts/switch-records.mjs` the records, `scripts/build.sh` runs the whole batch from the tools commit.

| Variable | Station file · key | Units (forms) |
|---|---|---|
| code.chartDepth.STRUCTURE_NAME | 00_NAMED/STRUCTURE/structures.json · name | 22 (zh, en) |
| code.positions.GATES | 00_NAMED/GATE/gates.json · gate | 40 (name, chapter, chapter_short, chapter_word, life, life_draft, age_span, age_span_dash, age_span_worded, age_span_head) |
| code.MergedViews.pillOf | 00_NAMED/POLE/poles.json · pill | 6 (word, button) |
| code.AlmanacViews.energy_row | poles.json · energy_row | 5 (a phrase a pole, and row.over, row.under) |
| code.positions.DOMAIN_TAXONOMY | 00_NAMED/DOMAIN/domains.json · name | 8 |
| code.domainsResolve.OWN | domains.json · own | 8 |
| code.depthResolve.statusLabel | 00_NAMED/STRUCTURE_STATUS/structure_status.json · label | 3 |
| code.depthResolve.need_label | 00_NAMED/SHOWN/shown.json · need_label | 14 (word and figure a state, rank × 5, absent × 2, frame). 13 in reach, 1 out of reach |
| code.depthResolve.bond_label | 00_NAMED/BOND/bonds.json · label | 13 (verb and line a kind, trio for a punishment) |
| code.BlueprintFigures.TIE_ZH | bonds.json · sign_zh | 6 |

- Station files: 7 new. Each key has a `$provenance` row (batch B26 S7) with the code lines, each fill-in and the glue the code keeps. Members are the axis members as `axes.json` spells them (正官, year, grow, Wealth, formed, shown, bind), so no alias and no `axes.json` change.
- Q35: structure keys, gate keys, pole keys, domain names as keys and bond kinds stay in the engine and the resolvers. The station holds the printed words.
- The md twins (by the twin tool): 7 new. 125 words read-only with the lock reason. Twins 268 to 275, editable words 7,819 as before.
- Records: source is the station, `source.also` lists 87 code places (file:line, the name on that line where there is one, each checked), `NOT_IN_STATION` off, `lock_base` 125 words (`lockBase.mjs --write`). Each note says the app still reads code until its screen batch.
- Content file: 8,528 units of 272 variables (the stack: 8,403 of 262). `out_of_reach` 229 (the stack's 228 and the one word below).

## Counts that changed, each a spelling the code types

- GATES: forms 10, units 40 (the map: 4 and 16). The chapter name is typed in three spellings (The Early Chapter, Early Chapter, Early), the ages in four, and the part of life in two tables. `life_draft` is `depthResolve.js:54 GATE_LIFE`, read only by the draft line of a bond with no written unit: two of its words equal the engine's, two are its own.
- pillOf: forms 2, units 6. `pillOf(row, it)` adds " it" on a button (Grow it, Release it, and Keep stays Keep).
- energy_row: units 5. Three phrases, one a pole, and the two heads of the row ("{el}, over {gel}", "{gel} underneath").
- need_label: forms 2, units 13, and 1 written out of reach (the map: 10). The label and the season figure each type their own state words (rooted reads "inside a branch, not on show" in the label and "inside" under the seal). The frame of the label is a unit.
- bond_label: forms 3, units 13 of 18 (the map: 6). A verb and a line for each kind, and a second line for a punishment of three branches.
- TIE_ZH: units 6 (the map: 4 signs). Each of the six kinds holds its sign, as the code table does.

## A rule added to the map tools: members beside the axis

Two variables hold lines a reader reaches that no member of their axis keys: the rank words, the absent lines and the frame of `need_label` (SHOWN has shown, rooted, hidden), and the two heads of `energy_row` (POLE). The template tool gave such a line the state out of reach ("no reader reaches it"), which is false for them, or no member at all, which the content tool refuses.

- The record names each such member and why under `members_beside_axis`. A line whose key starts with that word is a pointer on that member, in reach, and the rest of its key is its form (`unit('code.depthResolve.need_label', 'rank', 'first')`).
- `tools/datamap/templates.mjs` (17 lines) and `load.mjs` (10 lines: the field's shape, no word may be a member of the axis, units above the product allowed with it). The template header names the members and counts their lines.
- On the round 3 stack the rule alone writes 0 (`tools-proof/prove-tools.out.txt`, part 0). S8 made no tool change, so the two batches merge with no tool conflict.
- Guards (part G): a word that is an axis member fails the map, an empty list fails the map, and with the list taken off the 14 lines have no member and the content check fails.

## Proof

`scripts/proof.mjs` (out `scripts/proof.out.txt`), exit 0 on 1ab5853a against base 1482a04d. The code side is taken by a route of its own, not by `spec.mjs`:

- 129 table checks: exported tables imported, other tables evaluated from their exact source text.
- 76,064 checks on lines the code built:
  - `pillOf` run from its source for every pole, alone and on a button.
  - The energy row: the exact JSX of the two rows of AlmanacViews.jsx (the energy card and the Workings), loaded by Vite and rendered by React, 2,250 rows.
  - `resolveBlueprint` on 6,000 invented charts: the structure name and title (11 of 11 structures), the status word (3 of 3), 10,345 labels of a season need, 13,455 labels of a bond (136 punishments of three branches, 14 of them over four gates).
  - `SeasonFigure` and `GatesFigure` of BlueprintFigures.jsx rendered by React: 1,500 season figures (rank, state word or absent line under each seal), 3,454 tie signs.
- 67 of the 67 units that a line is built from were met by a run. 58 are held by a table alone (the gate words but the name, the domain words, and the two below).
- The file holds exactly these 125 units of the 10 variables. The base's 262 variables (8,403 units) are unchanged, `out_of_reach` of the base equal.
- `tools-proof/planted-break.out.txt`: two units changed by hand in the content file make the proof fail (139 problems).
- `scripts/hand-kept.mjs` (out `hand-kept.out.txt`): exactly the 10 records of `variables.json` differ from the base, and each of the 75 files changed is a station file of S7, the tool rule, the README or a file a tool writes.

Found by the proof, and kept:

- A punishment of three branches can join four gates ("Hour, Month, Day and Year punish each other"). The `trio` frame holds: `{middle}` takes one or two gates.
- The rank word "need" (a fourth first-rank need) can never be met: no cell of the season table asks for more than three. It is in the station, and the map names it out of reach (`written_unreachable_cells`).
- The verb of a self-punishment (Repeats) is in no label. Only the draft line of a bond reads it.

## Every code place, searched

`scripts/scan-places.mjs` (out `scan-places.out.txt`) searches every src line for each word and sets the hits against `source.also`, as the round 3 check asks. Exit 0: 35 lines outside `source.also`, each with its reason (a key, another variable, a comment), 0 not expected. What it changed:

- pillOf: the role words are typed on 48 lines of 10 files (the map knew 4 lines). All are listed.
- GATES: `depthResolve.js:54` (life_draft), and the regular expression `/Early|Rising|Home|Late/` at GuidanceHub.jsx:40 and ChaptersViews.jsx:145 and 208.
- DOMAIN_TAXONOMY: EnergyJourney.jsx:137 `ALL`, a third list of the eight names, which a page prints from.

## Every mode of every tool that writes these files

`scripts/tools-proof/prove-tools.sh` (out `prove-tools.out.txt`) and `prove-generators.sh` (out `prove-generators.out.txt`), on scratch worktrees of caa32a16 and 1ab5853a:

- A. These leave the 7 station files byte for byte the same: the twin tool (default, `--restore`), the map tool (default, `--check`), the content tool (default, `--check`), the sync (`--dry`, `--check`, default), `lockBase.mjs --check`.
- B. A locked word edited in the md (a gate name, a rank word beside the axis): the sync refuses and names it. The station and the content file are unchanged.
- C. A locked word edited in the JSON by hand (the trio line): the content tool refuses, and its `--check` and the sync `--check` fail.
- D. Lock taken off two variables, as a screen batch will. md edits synced: exactly the three words change (a rank word, an absent line, a domain phrase), the old words go to `__ore` with `$provenance`, every other key is kept, the content file follows.
- E. A clash stops the sync. `--keep md` and `--keep json` each change only their word. The other 5 files are unchanged.
- F. The recount: no warning, the two retired sets claimed by their obsolete rows.
- The six generators, dm-pools, push-copy, the export check and `members.mjs`: 31 runs, each from the committed tree, the 7 files the same after each. No generator reads or writes these files.
- Not run: `export-reading-templates.mjs --harvest` (forbidden).

## Gates (1ab5853a)

- The four map steps: map exit 0, twins exit 0, map again wrote 0, `--check` exit 0. No recount warning.
- `build-reading-content.mjs --check`: current. `lockBase.mjs --check`: 918 words as moved. The sync check: 275 twins agree.
- `npm run check`: exit 0. eslint 0 errors and 91 warnings (`logs/npm-check.log`).
- `npm run build`: exit 0. The live dist is byte for byte main's 434b3ee6 (`logs/dist-compare.out.txt`, `logs/dist-diff.txt` empty, 334 files). No DevBar, data-devbar, dataVarMap or reading-content in it.

## For the J batches: words found only in code that the map never counted

- `components/journey/DomainsViews.jsx:24, 61` KEY: "childhood", "working prime", "home years", "late life" under the gates of a domain page.
- `components/journey/BlueprintFigures.jsx:24` CAP: "Year", "Month", "Day", "Hour" under the gates figure (lines 81, 89, 99).
- `components/journey/BlueprintFigures.jsx:26` TIE_WORD: the verbs in the title of a tie (S6 listed it too).
- `components/journey/BlueprintFigures.jsx:102, 104`: the row labels "in plain view" and "inside" of the gates figure.
- `components/reading/depthResolve.js:333`: the draft line of a bond, "Your {Gate} {verb} your {Gate}, and {life} and {life} move together." It reads BOND_LABEL and life_draft.
- `components/reading/depthResolve.js:330, 331` and `domainsResolve.js:190`: the gate with no "Gate" (Year, Month) is made by cutting " Gate" off the name. `chaptersResolve.js:105` builds the chapter with "The" in front of chapter_short.
- `content/positions.js:13` GATE_ZH: 年柱, 月柱, 日柱, 时柱. Exported, read by no file.
- `components/reading/ReadingDayMasterCard.jsx:27, 28`: the titles "Release these" and "Grow these".
- `components/journey/EnergyJourney.jsx:325`: "Your chart asks", the label of the thread whose ends are Release and Grow.
- `engine/calculator.js:689 to 692` PATTERNS: the names of three older patterns (one of them 正官格) with English names and descriptions of their own. Not a copy of the structure names.
- `components/journey/journeyData.js:223`: "Keep", the remedy verb of the Balanced condition, in a table of its own. Not listed as a place of the role word.
- `components/journey/journeyData.js:855, 857` (characterLine): "Keep the mix.", the line of an energy when the chart is balanced. It is not the keep word of the pill and is counted nowhere. Added after the round 4 check (should fix 1), which also moved lines 853, 854, 859 and 860 ("Release it.", "Grow it.") into `source.also` of `code.MergedViews.pillOf`.
- `components/reading/depthResolve.js:339`: the article and the " · " of the Blueprint title. Added after the round 4 check (its notes).

## Not done, or weak

- Round 3 has not landed on main. When it does: rebase, keep main's side of every generated file, run `scripts/steps.sh`, then `proof.mjs <root> origin/main`, `scan-places.mjs`, `hand-kept.mjs` and the dist compare.
- The tool rule is a change outside the brief's files (two map tool files and one README sentence). It was needed: without it 10 units of 2 variables have no truthful address.
- The copy check reads the places built by expressions (the labels, the JSX rows) as "cannot verify". It names them and does not fail. The lock holds them.
- The frames still take values the code computes, with glue it keeps: the gate with no "Gate", the lower case of the bond verb, the capital at the start of a label, " · " between the function and the phrase of the energy row. Each is named in its `$provenance` row.
- The by_variable page of a variable lists the members of its axis. The members beside the axis show in its Notes row and in the md twin, not as rows.
- Domain names are keys in hundreds of lines (RULING, the SIX of the month and year pages). Only the three lists a page prints from are in `source.also`.
- The dev build (VITE_DEVTOOLS) was not compared. No app file changed but the content file and the dev map copy.
