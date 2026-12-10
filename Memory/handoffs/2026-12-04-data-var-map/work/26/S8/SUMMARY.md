# B26 S8 summary: 00_ station files, part 3

Builder of batch S8, 8 December 2026. Worktree `scratchpad/wtS8`, built on 1482a04d (the round 3 stack head, as the round 4 note says). Three local commits, not pushed:

- 2b415d32: the nine station files, the ten records, the generated files.
- de63bfd5: six more code places under the energy current record.
- 3a444ec0: the coordinator's ruling on engine keys. 13 places leave `source.also` for the record's own field `engine_keys`.

Ledger: `PROGRESS.md`. Scripts: `scripts/`. Logs: `logs/`.

## What is done

10 of 10 variables have their words in a station file beside the card of their class (owner Q34), and their map record switched from code to the station. 182 units, each read from the app code by its syntax tree (`scripts/codeRead.mjs`, `scripts/spec.mjs`), never typed. `scripts/write-station.mjs` wrote the files, `scripts/switch-records.mjs` the records. No app file and no tool changed.

| Variable | Station file · key | Units (forms) |
|---|---|---|
| code.chaptersResolve.LAND_VERB | 00_NAMED/EVENT_KIND/event_kinds.json · land_verb | 6 |
| code.almanac.BOND_KIND | event_kinds.json · sign_zh | 8 (the form is the bond name) |
| code.almanac.RARITY | 00_NAMED/LEAD_KIND/lead_kinds.json · rarity | 27 (day, month, year, and exact.month, exact.year under punish) |
| code.CompatB1.TIE | 00_NAMED/PAIR_RELATION/pair_relations.json · tie | 10 (said, sign) |
| code.yearSign.YEAR_ANIMAL | 00_NAMED/ANIMAL/animals.json · name | 12 |
| code.AlmanacViews.CUE | 00_NAMED/DOMAIN_STATE/domain_states.json · cue | 4 |
| code.yearReactions.REACTION_ID | 00_NAMED/YEAR_REACTION/year_reactions.json · name_zh | 13 |
| code.heluo.GRID | 00_NAMED/HEXAGRAM/hexagrams.json · name_zh | 64 |
| code.ProfileScreen.energy_current | 00_NAMED/POLARITY/polarities.json · energy_current | 2 |
| code.ChartResonanceScreen.HOURS | 00_NAMED/BRANCH/branches.json · hour | 36 (sign, animal, window) |

- Station files: 9 new, none changed. Each key has a `$provenance` row (batch B26 S8) with the code lines and a note on what the code keeps. Members are the axis members as `axes.json` spells them, so no alias and no `axes.json` change.
- The md twins (by the twin tool): 9 new. 182 words read-only with the lock reason.
- Records: source is the station, `NOT_IN_STATION` off, `lock_base` 182 words (`lockBase.mjs --write`), each note says the app still reads code until its screen batch. No count changed: `count`, `forms`, `units`, `written` and `cells_with_no_line` are the map's own. `code.almanac.RARITY` goes from source kind engine to station.
- `source.also` lists 45 code places, each a file and line, with the name on the line where there is one. The proof checks every one on its line.
- `engine_keys` lists 13 more on two records, in the same form (next section). The proof checks those too.

## Engine keys are off the lock (coordinator's ruling, 8 December)

A place where a name is only an identifier of the engine (a table keyed by it, a test on the type of a bond) is not a copy of a display word (owner Q35), and must not hold the lock. Such a place sits under `engine_keys` on the record, not under `source.also`.

- `code.almanac.BOND_KIND`: 12 places under `engine_keys`. The 11 the ruling names (chaptersResolve.js:31, 32, depthResolve.js:55, 188, 193, 197, 330, 335, season.js:41, index.js:188, 223), and `engine/almanac/index.js:41` BOND_KIND, which is the same kind: a table keyed by the names, never printed. 8 places stay under `source.also`, the strings a page prints today: the type branchBonds gives a bond (chartDepth.js:205 to 209, 215, 216) and 伏吟 at index.js:196.
- `code.yearReactions.REACTION_ID`: 1 place under `engine_keys`, `engine/almanac/yearReactions.js:37` REACTION_ID, the table keyed by the thirteen names. It is the same kind. 12 places stay under `source.also`: TABLE and its nine rows, and the two pushes, whose names the year page prints.
- The other eight records hold no place of that kind. Their listed places are tables of printed words (GRID and WORLD hold the names as values, HOURS and YEAR_ANIMAL print their values).
- No tool needed a change. The lock (`shownFromCode` in load.mjs) and the copy check (`codeCopies.mjs`) read `source.also` only, and the map loader takes the new field as it is. The proof asks the loader: the lock of each record waits on the files of `source.also` and on no other.
- The md rows of sign_zh now name two files (chartDepth.js, index.js), no longer five.

## How each variable is addressed (for the R, E and J batches)

Q35: where a word is also a key of the engine, the station holds the word and the engine keeps the key.

- LAND_VERB: `unit(v, kind)`. `almanacResolve.js:32` VERB holds the same six verbs with a small first letter: the reader lowers the word (proved for all six).
- BOND_KIND: `unit(v, kind, b.type)`. The form is the name the engine gives the bond, and the word is that name as printed. frame holds 半合 and 三合, punish holds 刑 and 伏吟, the other four hold one name.
- RARITY: `unit(v, lead.kind, period)`. When the lead is the exact return of a pillar (type 伏吟, led as a punish), a month and a year read `unit(v, 'punish', 'exact.month')` and `exact.year` (RARITY_EXACT). A quiet period has no unit.
- TIE: `unit(v, relation, 'said')` and `'sign'`. `left` and `verb` of the code table draw the mark and stay in code.
- YEAR_ANIMAL: `unit(v, animal)`. The member is the animal, and the engine keeps the branch of the year as its key.
- REACTION_ID: `unit(v, id)`, the id as `REACTION_ID` gives it for the name. feeds_heavy has no name and no unit.
- GRID: `unit(v, String(number))`, the King Wen number.
- energy_current: `unit(v, 'yin')` or `'yang'`.
- HOURS: `unit(v, branch, 'sign' | 'animal' | 'window')`.

## Proof

`scripts/proof.mjs` (out `scripts/proof.out.txt`), exit 0 on 3a444ec0. The code side is taken by a route of its own, not the one that wrote the station: exported tables are imported, other tables are evaluated from their exact source text, and the engine is run.

- 179 comparisons with the code tables, every member and form.
- The engine on 208 invented charts (never the birth the rules name): 40,768 readings of a day, a month or a year (`readPeriod`), 3,328 year signs (`yearSign`), 64 figures (`hexOf`). 130,738 words given by the engine, each equal to the unit at its address.
  - Landings: 77,055 bonds. Units met 8 of 8. The exact return is led as punish 伏吟.
  - Rarity: 37,378 phrases, 807 of them from an exact return. Units met 23 of 27. The other four (repeat and void of a month and of a year) are in the code table and never lead a month or a year. They equal the table.
  - Animals 12 of 12, reaction names 13 of 13 (7,713 names), hexagram names 64 of 64.
- The file holds exactly these 182 units of the 10 variables. The base's 262 variables (8,403 units) are unchanged, and so are main's 226 (7,880). `out_of_reach` equal. Now 8,585 units of 272 variables.
- Under `Elementum_App` only `src/content/reading-content.json` and `src/components/dev/dataVarMap.generated.json` differ from the base.
- The ten records: 45 places under `source.also` and 13 under `engine_keys` each name a line that holds a word of the variable, and the name given. None is under both. No other record changed.
- `scripts/tools-proof/planted-break.out.txt`: two units changed by hand in the content file make the proof fail (231 problems).

## Every code place, searched two ways

- `scripts/scan-copies.mjs` (out `scan-copies.out.txt`): every string, template text, JSX text and table key of the app source that is exactly one of the words, by the syntax tree.
- `scripts/places.mjs` (out `places.out.txt`), after the method of the round 3 check: every source line searched for the words. 45 lines hold a word and are not listed. Each was read: reading sentences of other variables (k2.js, tgPatterns.js, mergedReading.js), tables of other variables (the hour finder's animals, TG_PATTERN names, the structure rules of chartDepth.js, BREAKER in depthResolve.js, the patterns of calculator.js, which are not printed), one comment.
- Found that way and added in de63bfd5: the two words of the energy current are typed again as the labels of the two choices of the current (`OnboardingSteps.jsx:923, 924`, `CompatFriendSteps.jsx:260, 261`, `CompatFriendB1.jsx:267, 268`). The map counts those as fixed labels of their pages.

## Every mode of every tool that writes station files

`scripts/tools-proof/prove-tools.sh` (out `prove-tools.out.txt`), on a scratch worktree of 3a444ec0:

- A. These leave the 9 station files byte for byte the same: the twin tool (default, `--restore`), the map tool (default, `--check`), the content tool (default, `--check`), the sync (`--dry`, `--check`, default, `--no-code`), `lockBase.mjs --check`, `members.mjs` (default, `--write`).
- A2. 30 runs, each from the committed tree: every mode of the almanac, chapters, depth, domains, stars and year tools (default, `--check`, `--adopt`, `--all`, `--fix`, `--polish`, `--retire`, `--why`, `--gate`), dm-pools, push-copy and the export check. 30 of 30 leave the 9 files the same. The almanac `--adopt` writes `TEMPLATED/tpl_almanac.json` from its handoff, as it does on the base (S4's file).
- B. A locked word edited in the md (event_kinds.md, hexagrams.md, lead_kinds.md): the sync refuses and names it, the twin tool keeps the typed words, the station and the content file are unchanged.
- C. A locked word changed, removed or renamed in the JSON by hand: the content tool refuses and its `--check` fails. The content file is unchanged each time.
- D. Lock taken off two variables, as a screen batch will. md edits synced: exactly the two words change, the old words go to `__ore` with `$provenance`, `land_verb` and every other key are kept. The content file follows.
- E. A clash stops the sync. `--keep md` and `--keep json` each change only their word. The other 7 files are unchanged.
- F. After the sync the map check passes, the recount gives no warning, the two retired sets are claimed by obsolete rows.
- Not run: `export-reading-templates.mjs --harvest` (forbidden). By its code it deletes the whole `by_axis/json` tree, these files included.

## Gates (3a444ec0)

- The four map steps: map exit 0, twins exit 0, map again wrote 0, `--check` exit 0 (`logs/gates-keys.log`).
- `build-reading-content.mjs --check`: current, the content file byte for byte as in 2b415d32. `lockBase.mjs --check`: 975 words as moved. `sync-md-to-station.mjs --check`: exit 0, 277 twins agree. No recount warning.
- `npm run check`: exit 0, the tree clean after it. eslint 0 errors and 91 warnings (`logs/npm-check.log`. The runs on the two earlier commits are beside it, both exit 0).
- `npm run build`: exit 0 (`logs/build.log`). The live dist is byte for byte main's: 334 files, `diff -rq` empty (`logs/dist-diff.txt`), the two sha lists equal. Main's dist was built by me from origin/main 77a37b64 (`logs/build-main.log`), and main holds notes only since. No DevBar, data-devbar or dataVarMap in the dist.
- The dev build (VITE_DEVTOOLS=1) of 3a444ec0 against the same build of the base 1482a04d, both built by me (`scripts/dev-dist-compare.mjs`, out `logs/dev-dist-compare.txt`): 338 files each. 336 are the same once each hashed chunk name is read without its hash (25 chunks change their name only, because they import a renamed chunk). 2 differ, as round 2's check found:
  - the dev map data: 10 of 359 records (the ten of S8) and the flag totals.
  - `sw.js`: the revision of index.html in its cache list. The rest of the file is the same by its syntax tree, with the list sorted and the minifier's short local names read by their order.

## For the J batches: words found only in code that the map never counted

Not moved. Each with its file and line.

- `components/dashboard/almanac/almanacResolve.js:33` LAND_PHRASE: six phrases by landing kind (is shaken, grinds, wears thin, draws closer, gathers strength, echoes itself), set into the draft headline `your {gate name} {phrase}` at `:52` when the `head.land` unit is missing. The map holds no variable for it.
- `components/reading/chaptersResolve.js:203`: the word "your" between the verb and the gate name of the landing label.
- The aria-labels around the cue word: `{domain}: {cue}, weight {n} of 3` (`AlmanacViews.jsx:187, 346`, `AlmanacMonthB1.jsx:51, 135`, `AlmanacYearB2.jsx:67` with the tail ". Read it"), `{cue}, weight {n} of 3` (`AlmanacYearB2.jsx:53`), `This year: {cue}, weight {n} of 3` (`components/journey/DepthViews.jsx:224`).
- `AlmanacViews.jsx:214`: the draft row `{domain} · {cue in lower case}` with "pair to write", on the dev site only.
- The frames around the animal: `The {animal}` (`AlmanacYearB2.jsx:176, 180, 238`, the title of the zodiac tile when `title.animal` has no unit), `The {element} {animal} year` (`yearResolve.js:73, 78`, `AlmanacYearB2.jsx:344`), "The reading for the {element} {animal} year is being written." (`AlmanacYearB2.jsx:346`).
- `components/dashboard/ChartResonanceScreen.jsx:161`: on the live build the runner chip reads `also resonant · {branch} {animal}`. S5's frame `result.runner` names its second fill {hour}, which holds with DP2 on. `:148` "The {animal} Hour" is in S5's list.
- For J4, by the coordinator's ruling: the two words of `code.ProfileScreen.energy_current` typed again as the labels of the two choices of the current. J4 switches these three screens with ProfileScreen.jsx, and the lock stays until then. They are under `source.also` of the record.
  - `components/onboarding/OnboardingSteps.jsx:923` "Forward / Yang", `:924` "Inward / Yin".
  - `components/dashboard/CompatFriendSteps.jsx:260` "Forward / Yang", `:261` "Inward / Yin".
  - `components/dashboard/CompatFriendB1.jsx:267` "Forward / Yang", `:268` "Inward / Yin".
  - PLAN.md lists none of the three files under J4 today. Its app file list needs them.
- The small labels beside those choice labels ("↑ Outward", "↓ Receptive" in the two Steps files, "Outward", "Receptive" in CompatFriendB1.jsx): fixed labels of their pages.

## Not done, or weak

- Round 3 is not on main (origin/main 25dfc116 holds notes only past 77a37b64, the commit I built main from). When it lands: rebase, keep main's side of every generated file, run `scripts/switch-records.mjs` only if `variables.json` conflicts in my ten records, then `lockBase.mjs --write` for the ten, the twin tool, the four map steps, `build-reading-content.mjs` and `--check`, then `scripts/proof.mjs <wt> <new base>` and the dist compare.
- S7 was built beside S8. No station file and no record is shared. The merge needs only the generated files rebuilt.
- I moved two places the ruling did not name (index.js:41 BOND_KIND and yearReactions.js:37 REACTION_ID), because they are the same kind. Each record keeps its lock through the places a page prints from. Putting them back is one line each in `scripts/switch-records.mjs`.
- `engine_keys` is read by no tool. Nothing fails if a line under it moves. The proof checks the lines today.
- The copy check reads the places that name no table as "cannot verify". It names them and does not fail. The lock holds them.
- Four rarity phrases are proved against the code table only: no reading leads with them.
- The by_variable record of the ten lists each member and its state, not its words, as for S6. The words show in the md twin beside the card.
- A hexagram's key reads `name_zh["64"]` in the md and in `--keep`. `name_zh.64` is not accepted there.
