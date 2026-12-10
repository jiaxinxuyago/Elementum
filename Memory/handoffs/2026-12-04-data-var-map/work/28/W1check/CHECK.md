# Check of wave 1, the merged stack (L0 part 6, G1, G2, G3), head 8cb8ac27 on c5ebc96f

Checker: an agent that built none of it, 9 December 2026. Checkouts of my own under `scratchpad/chkW1/` (the head, origin/main bb667309, L0 c5ebc96f, and a scratch copy of the head for planted words), removed after. Nothing written in `wtW1`. No browser was started. Scripts: `scripts/`. Outputs: `out/`.

## Result: PASS WITH NOTES

- No must fix. No reading word is changed, added wrongly or dropped. No reader of the three batches can run before its words are in memory. Every miss I could trace is a place where main's old code held nothing either.
- The value proofs are honest. I ran them against my own checkout of main, they are green on the head, and they go red and name the word when one is planted.
- Five should fix. None changes what elementum.life shows. Two of them (S1, S2) want a decision before the next wave, not before this push.
- On the watchdog (item 7): push as is. Numbers in section 7.

## Must fix

None.

## Should fix

### S1. Two locks came off while the app still prints the word from a typed copy

`Reading/Database/datamap/variables.json`, records `code.archetypeSchema.ELEMENTS` and `code.k2.K2_FUNCTIONS` (commit cb50ae6d). The merge of the lists is right by the map's rule: I held `source.also`, `engine_keys` and `lock_base` of all 360 records against the base and the three batch heads, 0 lists are not as the sides give, and no record holds a lock with no code place (`out/merge-lists.out.txt`). The fault is older than the merge: the map never listed every place that prints these ten words, so the rule let the lock go too early.

What the search of the code found:

- `code.chaptersResolve.LAND_VERB`: true, no code place types the six verbs any more.
- `code.almanacResolve.LIFT_WORD`: the five words are still typed twice, as keys only (`almanacResolve.js:80` LIFT_STEP, cited in `engine_keys`, and `chaptersResolve.js:30`, cited nowhere). Neither prints its typed word: a miss gives nothing. Sound, and the second place should be cited.
- `code.archetypeSchema.ELEMENTS`: not true. `src/components/reading/depthResolve.js:32` STEM_EL types the five names and prints them: line 297 fills `{element}` of the station line `tpl_depth · TEMPLATED · bridge > season_structure` with it, and line 291 sets it in a draft line. So yes, this is a copy that should have kept the lock. The same holds for `chaptersResolve.js:54` and `:60` (the engine's `STEM_ELEM` printed into Life Chapters lines) and `BlueprintFigures.jsx:23` NAME (printed at `:123` and `:128`), which the record's own proof text names.
- `code.k2.K2_FUNCTIONS`: not true. `chaptersResolve.js:62` and `:64` type `'Body'` as a printed fallback. `ChaptersViews.jsx:26` FNI finds the function's icon by the printed word (`:154`, `:234`). `FnMark.jsx:23` splits printed text on the five typed names. `ReadingDayMasterCard.jsx:88` types all five in a label.

What it means: nothing on the push. The lock only guards a later edit. With it off, an edit of "Fire" or "Body" in the md twin would reach the Almanac and the journey pages and leave the Blueprint, Life Chapters and the share figure on the old word, and the function icon would stop matching. Mend with wave 2: list those places in `source.also` of the two records and write the lock base again (`lockBase.mjs --write`), or switch `depthResolve.js:32` and `chaptersResolve.js:62` now that they are open. Until then nobody edits these ten words in the md twins. It changes `dataVarMap.generated.json`, so it changes the dev build's bytes: do it after the gate walk, not during.

### S2. The live site now carries the year reading's words, which main's live build left out

`src/content/reading-content.json` (the 56 variables `tpl_year · …`, 1,225 units), `vite.config.js` (the group `reading-content`), `src/components/dashboard/almanac/yearResolve.js:34`.

- Main's live build drops the year reading whole: `__DP_BUILD__` is false there, so the bundler drops `AlmanacYearB2`, `yearResolve.js` and `content/year.js` (PERF-1, owner 2026-12-04). "Fire Goat year" is in 0 files of main's live dist.
- The stack's live build still drops the reader (no live chunk asks for a `tpl_year` unit) and ships the words anyway, inside the one content file: 383 KB raw, 121.1 KB gzip of the file's 406 KB (`out/sizes-and-watchdog.out.txt`).
- So 121 of the 192 KB gzip that the cold open grows by is text no live screen can read, and the words of a reading that elementum.life does not show yet can be fetched from elementum.life.

No screen and no word a reader sees changes, so this is not a must fix. It is the one place where wave 1 undoes something the owner asked for. PLAN section 4 already holds the mend (split `tpl_year` into a part of its own that the loader joins). With the year part loaded only where the design pass can draw, the live app core part would be about 628 KB, under the 730 KB the watchdog is sized for. A decision for the director and the owner: split in wave 2, or accept until the year reading goes live.

### S3. The watchdog comment and its 30 s are sized for a smaller load

`src/App.jsx:182` to `:185`. The comment says about 730 KB and 12 s at 1.5 Mbps. The app core part is 749.20 KB on the stack. Push as is (section 7). With the next app change set `CHUNK_WATCHDOG_MS` to 45000 and correct the comment: 40.4 s keeps main's margin, 45 s leaves room for the next batches.

### S4. Expected probes do not say they are expected, so the dev console drowns a real miss

No caller of the three batches passes `{ optional: true }` or `missing`. A dev build writes 306 console errors the moment the app core loads (277 of `ELEMENT_PAIR.carry_yin`, 29 of `ELEMENT_PAIR.mechanism_yin`) and more with every page. All are sound (section 3), which is the fault: L0 part 6 made a miss loud so that a real one is seen, and it cannot be seen among these. The six places: `src/content/pairs.js:32` (block, for the two yin variables), `src/components/journey/journeyData.js:1084` (adj, the read past the last item), `src/content/positions.js:1143` (domainsOf), `src/components/reading/stationUnits.js:150` (stationWords), `src/components/dashboard/almanac/almanacResolve.js:32`, `:55` and `:62` (almanacWords, chapterWords, depthWords), `src/components/dashboard/almanac/yearResolve.js:36` (yearWords). The live build writes nothing (`n=!1` in the built chunk). Mend before the J batches print `unit()` straight into screens.

### S5. The Almanac's frames had no value proof

G3's `values.mjs` never loads `almanacWords.js`. The 31 helpers the five Almanac screens print through (the energy row, the season line, also touched, the condition head, where the month lands, the Codex door, the stroke labels, the year's name, the Advisor lock, the relation row) were held by screens only, and half of them draw only on the dev design. I planted "today" to "this day" in `code.AlmanacViews.also_touched > when.day`: no builder's value proof saw it.

Closed here by `scripts/frames.mjs`: each helper over every input a page can hand it, against the expression main's JSX typed at that place (file and line beside each). 718 frames, 0 differ (`out/frames.out.txt`), and it names the planted word. Put it in the kit or in `npm run check`, so the next change of a frame has a value proof.

## Notes

1. Stray inputs. Where a page could never hand the helper a value, the two builds answer differently: a day measure outside 1 to 5 prints nothing where main printed "0 of 5" (`almanacWords.js:66`), an unknown cue state keeps `{cue}` where main printed "undefined" (`:73`), and Behind handed `tengods` would print "The ten gods" where main printed the fallback (`:69`). The engine gives levels 1 to 5 (`dayMetrics.js:88`, `:145`), four states (`engine/almanac/index.js:235`), and Behind gets three keys (`AlmanacDayB1.jsx:251`, `AlmanacMonthB1.jsx:113`). Not reachable.
2. A new way to fail whole. `src/content/compatContent.js:8` throws at load when a unit is missing, and it loads in the entry chunk. A content file out of step with the code would leave the whole site blank, where main's typed table could not fail. The thirteen G1 modules do the same for the app core. It is held by `npm run check` running before the build in both deploy workflows, and `build-reading-content.mjs --check` went red on my planted checkout (`out/planted-gates.out.txt`). `UpgradeModal.jsx:31` and `WelcomeScreen.jsx:23` do not throw: a miss there is an empty name.
3. What a miss shows elsewhere. Never another unit's words. A resolver line falls to its draft (hidden on live, tagged on dev). A frame prints nothing. A name of an element, function, part of life, bond or reaction falls back to the engine's key, which is today's word. A few template strings would print "null" (`journeyData.js:853`, the label of `AlmanacMonthB1.jsx:163`). All these units are in the file today.
4. `resolveDomains` and `resolveDomainView` no longer read the `content` they are passed (`domainsResolve.js:183`, `depthResolve.js:353`). The one caller in the app passes the whole table (`JourneyStage.jsx:590`, `:603`), so nothing changes. A caller that passes a part would be ignored without a sound.
5. `src/components/reading/stationUnits.js:142` `withUnwritten` is a seam for the golden check that ships in app code. Nothing in `src` calls it.
6. The three early readers are not in any value proof (two are JSX). I held the ten names of the early slice against the tables main typed in `UpgradeModal.jsx:31` and `WelcomeScreen.jsx:19`: 0 differ. `DayMasterChangeNote.jsx:10` reads the same table.
7. G1's `dump-exports.mjs` keeps an exported function as its count of arguments, but for `tgPersona` and `ladderTry`. The others are carried by `resolvers.mjs`. Both dumps drop a field that is `undefined`, so `undefined` and absent read the same. Neither hides a word.
8. The content chunk ships the file's `about` text with repository paths to the live site. Harmless.
9. No export of the 36 changed source files is gone or renamed (`out/export-names.out.txt`). Six files gained exports. `tools/qa-depth-golden.mjs` changed its seam only: no expected string moved.

## What I did, item by item

### 1. Are the value proofs honest

Read: `G1/scripts/dump-exports.mjs`, `compare-exports.mjs`, `resolvers.mjs`, `G2/scripts/dump-values.mjs`, `compare-values.mjs`, `proof-keys.mjs`, `G3/scripts/values.mjs`, `W1/scripts/proof3.sh`.

- They load main's modules from another worktree by path, not the stack's own copies. The merger used `wtW1main` and `wtW1l0`. L0 differs from main in the four loader files only (`git diff origin/main c5ebc96f -- Elementum_App/src`).
- I ran them from my own checkouts (`scripts/proofs.sh`, `out/proofs.out.txt`). On the head: G1 exports 72 of 72 and the dumps byte for byte, G1 resolvers byte for byte on both designs, G2 values 1,439,844 leaves and 0 differences, G2 keys 74,815 checks and 0, G3 values PASS with 12,114 outputs.
- Then nine words planted in a scratch copy of the content file, never committed (`scripts/plant.mjs`, `out/plant.out.txt`). Every proof went red and named its word: the pair cell, the early slice's "The Mirror", the tone, the archetype name (G1 exports), "The Double inside the Day Gate" and the year line (G2 values and keys), the day line, the year line and the Fire Goat line (G3 values). The ninth, a J word of the Almanac frames, was named by no builder proof (S5).
- Reach. With a hook that counts every `unit()` call (`scripts/trace-hook.mjs`, `out/coverage.out.txt`): the value proofs read 8,267 of the 8,733 units. Of the 466 not read, 327 sit in 35 variables no file of wave 1 reads (later batches and the push worker), and 139 in 13 variables. Of those, 14 are label forms a wave 1 file reads that no case drew (the four fallback notes of `code.domainsResolve.notes`, `claim.carrying` and `claim.plain`, `sits_all`, `no_decade`, `rank.need` and `rank.third`, `seat_meta.from`, `under_50`, `stars_claim.single`). I read each against the string main typed at the same line of `depthResolve.js`, `chaptersResolve.js` and `domainsResolve.js`: all equal. The rest are forms other batches' files read.

### 2. Loading and timing

- The loader imports the content file statically (`readingContentLoader.js:29`), so no module that imports the loader can run before the file is parsed. In the built dist every lazy chunk that reads the loader holds the `reading-content` chunk in its static imports: the app core and ten lazy routes (`out/sizes-and-watchdog.out.txt`). A deep link to a lazy route waits for it, as it waited for the old content chunk on main. `reading-content` imports only `readingCore`, so no cycle can run a reader early.
- The start-up graph, read from the source (`scripts/static-graph.mjs`, `out/static-graph.out.txt`): 64 files. Wave 1 touches it in three files only, `UpgradeModal.jsx`, `WelcomeScreen.jsx` and `compatContent.js`, each through `readingContentEager.js`. The whole file is not in it.
- The list EAGER (`tools/build-reading-content.mjs:70`) holds `STEM.archetype_name`, `tpl_compat · pairs`, `tpl_compat · teaser`: 60 units, and the three readers ask exactly those. Every reader that runs before the app core is on the list.
- Module top level reads in the start-up load: `UpgradeModal.jsx:31`, `WelcomeScreen.jsx:23`, `compatContent.js:17` and `:23`. All read the slice, which rides in the entry chunk ("The Candle" and "The Mirror" are in the built entry). They show the right word at first paint, as main's typed tables did.
- A first time visitor: Welcome and onboarding are in the start-up load (242.52 KB gzip against 240.08). Loading waits for the app core with no limit (`App.jsx:697`, `LoadingScreen.jsx:108`). The upgrade modal and the Day Master change note read the slice. Share cards and every tab live in the app core.
- Offline: `sw.js` names `reading-content` and `readingCore` in the precache, so an offline open has the words once the worker is installed, as on main.

### 3. Miss paths

`scripts/judge-misses.mjs`, `out/judge-misses.out.txt`, the full list in `out/misses-all.txt`.

How the full list is judged by script: the hook notes, for every miss, the station key in hand (the key of main's old generated module) or, for the three tables read with no key, the cell of main's typed table. The script then reads main's old place: `depth.js`, `depthStars.js`, `depthChaptersEnergy.js`, `almanac.js`, `year.js`, `domains.js`, `pairs.js`, `positions.js`, `journeyData.js` on main. A miss where main holds words fails the run.

Over the runs of all three batches' proofs, the Almanac resolvers on 27 charts and 53 days, and the frames: 4,932 misses at 4,928 addresses.

- 4,919: main's old code holds nothing there either.
- 4: the key is found at its second address with main's words (a structure note the file keeps under the spelling of its key).
- 9: my own stray inputs of note 1.
- 0: a word main shows that the stack does not find.

The sample, each read by hand as well:

| # | Batch | Address missed | Main's old place | Judged |
|---|---|---|---|---|
| 1 | G1 | `ELEMENT_PAIR.carry_yin > 土_土.catalyst > clause` | `pairs.js` PAIR_CELLS.土_土.carry_yin: none | expected probe |
| 2 | G1 | `ELEMENT_PAIR.carry_yin > 水_木_wide > clause` | PAIR_CELLS.水_木.carry_yin.wide: none | expected probe |
| 3 | G1 | `ELEMENT_PAIR.carry_yin > 土_土_thin > remedy` | none | expected probe |
| 4 | G1 | `ELEMENT_PAIR.mechanism_yin > 土_土 > catalyst.turn` | PAIR_CELLS.土_土.mechanism_yin: none | expected probe |
| 5 | G1 | `ELEMENT_PAIR.mechanism_yin > 水_火 > base` | none | expected probe |
| 6 | G2 | `GOD.adj_catalyst > 七杀 > 4` | `journeyData.js:248` holds three words | the read past the end of the list |
| 7 | G2 | `GOD.adj_friction > 正印 > 4` | three words | the read past the end |
| 8 | G2 | `POSITION.domains > bijian_day_branch > 3` | `positions.js` domains holds two | the read past the end |
| 9 | G2 | `POSITION.domains > shangguan_day_branch > 3` | two | the read past the end |
| 10 | G2 | `POSITION.domain_climb > bijian_hour_branch_Family > lived.past` | `domains.js` seats: no `lived_past` | expected probe |
| 11 | G2 | `POSITION.domain_climb > qisha_year_stem_Social > lived.past` | none | expected probe |
| 12 | G2 | `tpl_chapters · TEMPLATED · ground > resists_release`, alternate c | `depthChaptersEnergy.js`: no `.c` | expected probe |
| 13 | G2 | `tpl_chapters · TEMPLATED · land > bind_hour > year.early` | no child line written | expected probe |
| 14 | G2 | `tpl_depth · STRUCTURE · status > piancai_ge.strained.none` | `depth.js`: none | expected probe |
| 15 | G2 | `tpl_depth · STRUCTURE · status > 建禄\|formed\|none\|-` | the note is written | found at its second address, main's words |
| 16 | G2 | `tpl_depth · TEMPLATED · bond > bind_year_month > coming` | none | expected probe |
| 17 | G2 | `tpl_domains · domain_gaps > Love_hour` | `domains.js` gaps: none | expected probe |
| 18 | G3 | `tpl_depth · TEMPLATED · year_bond > bind_hour` | `depth.js`: none | expected probe |
| 19 | G3 | `tpl_almanac · ENERGY · day > action.core_even` | `almanac.js`: none | expected probe |
| 20 | G3 | `tpl_almanac · GOD · favours > 七杀.Family.heavy > day` | none | expected probe |
| 21 | G3 | `tpl_almanac · STAR · day > diwang` | none | expected probe |
| 22 | G3 | `tpl_year · feel > 丁未 > body.heavy` | `year.js`: none | expected probe |
| 23 | G3 | `tpl_year · closing > 戊申 > grow` | `year.js` holds 乙巳, 丙午, 丁未 only | a year not written |
| 24 | G3 | `tpl_year · lived.animal > 丁未 > bind_day` | none | expected probe |
| 25 | G3 | `tpl_year · tease > 乙巳 > advisor` | none | expected probe |
| 26 | G3 | `tpl_year · title.animal > 戊申` | none | a year not written |

The merger's 306 at load are rows 1 to 5 in kind: 277 and 29, all with nothing on main.

### 4. Live against dev

- A miss is written to the console in a dev build only (`readingContentLoader.js:36`). It changes no value. See S4.
- The Almanac resolvers and the engine's Almanac files hold no branch on the design pass, so G3's values proof stands for both builds. `journeyData.js` and `domainsResolve.js` do, and G1's resolver proof and G2's dump ran both ways.
- The helpers that only the dev design draws (the day, month, year and hub pages of the pass, the page of a year not written) were proved by the dev walks alone. `frames.mjs` now holds them by value on any build.
- The one difference that matters is S2: the live build ships words whose reader it drops.

### 5. The merger's own changes

- cb50ae6d: see S1.
- 2b4708a7: `almanacWords.js:68` is where CODEX_ENTRY stands on the head. Right.
- 2578c560: `postbuild` runs `sizes dist` with no flag. Green on my live and dev builds. Both deploy workflows run `npm run build`, so a build that breaks the chunk rule now stops a deploy. The tool's imports are node's own, so it runs in CI.
- The merge of `variables.json`: the three lists that decide a lock, all 360 records, 0 not as the sides give. I did not read the joined free text.

### 6. The 23 new units

`scripts/units-diff.mjs`, `out/units-diff.out.txt`: against main's content file, added 23, removed 0, changed 0, the out of reach list the same. `scripts/station-leaves.mjs`, `out/station-leaves.out.txt`: 644 station JSON files, 573 byte for byte main's, and in the station files proper the only leaves that moved are added ones (23 words under `candidates`, 87 under `$provenance`). No station word was edited.

Where each word lived on main, byte for byte the same now:

| Unit | Words | On main |
|---|---|---|
| `code.dailyGuidance.RELATIONS` tone, 5 members | companion, expression, acquisition, pressure, nourishment | `content/dailyGuidance.js:45`, `:64`, `:82`, `:100`, `:118` (self is body, output is expression, wealth is action, officer is order, resource is mind) |
| `code.AlmanacViews.also_touched` when.day, .month, .year | today, this month, this year | `AlmanacViews.jsx:330` WHO |
| `code.almanacResolve.who` day, month, year | The day's, The month's, The year's | `almanacResolve.js:85` |
| `code.almanacResolve.ahead` article.a, article.an | A, An | `almanacResolve.js:189` |
| `code.AlmanacMonthB1.landHead` aria_tail | ". Read each part" | `AlmanacMonthB1.jsx:163` |
| `code.AlmanacViews.CODEX_NOTE` The Council | The ten gods | `AlmanacDayB1.jsx:333` |
| `code.AlmanacViews.CODEX_NOTE` door.label | The terms, in the Codex | `AlmanacViews.jsx:369`, `:572`, `AlmanacDayB1.jsx:333`, `AlmanacYearB2.jsx:146` |
| `code.AlmanacViews.CODEX_NOTE` door.fallback | How a chart is read | `AlmanacViews.jsx:369` |
| `code.AlmanacViews.CUE` label.part | "{domain}: {cue}, weight {n} of 3" | `AlmanacViews.jsx:187`, `:346`, `AlmanacMonthB1.jsx:51`, `:135` |
| `code.AlmanacViews.CUE` label.bare | "{cue}, weight {n} of 3" | `AlmanacYearB2.jsx:53` |
| `code.AlmanacViews.CUE` label.read | ". Read it" | `AlmanacYearB2.jsx:67` |
| `code.yearSign.YEAR_ANIMAL` frame.year | "The {element} {animal} year" | `yearResolve.js:73`, `:78`, `AlmanacYearB2.jsx:344` |
| `code.yearSign.YEAR_ANIMAL` frame.animal | "The {animal}" | `AlmanacYearB2.jsx:176`, `:180`, `:238` |
| `code.yearSign.YEAR_ANIMAL` frame.unwritten | "The reading for the {element} {animal} year is being written." | `AlmanacYearB2.jsx:346` |

The frames with fill-ins are the typed template with its values named. `frames.mjs` fills each and compares it with main's expression: equal.

### 7. Cold open, the watchdog and the precache

Numbers from my builds, which are the gate walk's dists to the byte (`out/sizes-and-watchdog.out.txt`).

| gzip | Main live | Stack live |
|---|---|---|
| Start-up load | 240.08 KB | 242.52 KB |
| App core part (what the watchdog's window must carry) | 556.89 KB | 749.20 KB, 34.5% more |
| Cold open on an app route, whole | 796.97 KB | 991.72 KB |
| Each lazy route beyond the entry | 375 to 414 KB | 578 to 618 KB |

How it works (`App.jsx:185` to `:215`). The 30 s start when the silk "A moment…" page mounts, which is after the entry has run, so only the app core part counts. When they run out the page reloads once and stamps the session. The next fallback's timer fires inside the stamp's 60 s and does nothing, and there is no third timer. So a trip is one reload, then a wait with no limit. Not a loop, not an error screen. Chunks that had arrived come back from the browser's cache, and the ones in flight, the large ones, start again from nothing. (The repo sets no cache header of its own: there is no `public/_headers`. I did not read the live response headers.) The one way to a loop is a browser where sessionStorage throws, as on main (`:191`).

Who meets it: only a cold open straight onto an app route with a cold cache, such as a returning reader whose service worker cache is gone, or a deep link. A first time visitor does not: Welcome is in the start-up load and Loading waits without limit.

At what speed:

- On a clean line, bytes alone: the stack trips under 205 kbit/s, main under 152 kbit/s. At 0.25 Mbit/s the stack needs 24.5 s (main 18.2 s). At 1.5 Mbit/s 4.1 s (main 3.0 s).
- By the app's own measure in the comment (730 KB in 12 s at 1.5 Mbps, a third of the line, since the idle warm-up of the other screens and the worker's precache share it): the stack needs 12 to 16 s at 1.5 Mbit/s against the 30 s, and trips under about 0.6 to 0.8 Mbit/s where main trips under about 0.45 to 0.6. The range is the two ways to read which load the 12 s measured.
- So the readers who now trip and did not before are those between the two trip speeds, all slower than slow 3G. Each pays one reload, and the large chunks download a second time.

The precache: 3,176.87 KiB to 3,845.75 KiB by the build's own line (52 entries on both), on the wire about 1,235 to 1,430 KiB gzip. The largest file is 1,428 KiB against workbox's line of 3 MiB in `vite.config.js` and the guard's own 2 MiB, so nothing is skipped. An install is whole or not at all: a failed fetch leaves the old worker serving the old build entire. The update costs about 1.1 s more at 1.5 Mbit/s. No risk for install or update.

Judgement: push as is. The margin at ordinary speeds is half the window, a trip is one reload, and a first time visitor never meets it. Raise the watchdog to 45 s with the next app change, not now, because one changed number in the entry chunk would make the walked dist no longer the head's bytes. The lasting mend is S2: without the year words the part is about 628 KB, and after T about 469 KB, under main.

### 8. Anything in the source diff that is not a switch of where a word is read

Read: the three early readers, the five Almanac screens, `almanacWords.js`, `almanacResolve.js`, `yearResolve.js`, the four engine files, `stationUnits.js`, `pairs.js`, `dailyGuidance.js`, `archetypeSource.js`, `tgNames.js`, `ladder.js`, and the changed lines of the G2 files that read the 14 labels. Found: notes 1 to 5 and 9. No renamed export, no changed key order (the dumps compare order), no fallback removed. The year's painting is now found by a key (`YEAR_ANIMAL_KEY`) and not by the printed word, which is the same string today.

### 9. The gates on the head, run by me

`scripts/gates.sh`, `out/gates/gates.txt`.

| Gate | Result |
|---|---|
| eslint | 0 errors, 91 warnings |
| `npm run check` | exit 0, tree clean after |
| Map step 1, twins, step 3, `--check` | exit 0, wrote 0, exit 0, wrote 0, exit 0 |
| `build-reading-content.mjs --check` | current, 8,733 units of 283 variables, early slice 60 units |
| `sync-md-to-station.mjs --check` | exit 0, 284 twins |
| Lock check | exit 0, 456 words |
| `npm run build`, live, with the strict `sizes` | exit 0 |
| DevBar, data-devbar, dataVarMap in the live dist | 0 of 334 files |
| My live dist against `scratchpad/W1/dist_w1_live` by sha1 | 334 files, 0 differ |
| `VITE_DEVTOOLS=1 npm run build` | exit 0. Against `dist_w1_dev`: 338 files, 0 differ |
| Tree after everything | clean |

## What I did not check

- No screen and no pixel. I did not read the gate walk. Everything here is by values, by reading and by the built files.
- L0 itself: the loader's own logic, the chunk rule, the proof tool and its part 6 mends. I used them and did not check them again.
- Real network timing. The watchdog numbers are arithmetic from the dist sizes and the comment in `App.jsx`, not a throttled run. Sizes are gzip. What Cloudflare sends (brotli) is smaller.
- G2's wide runs (3,000 births, the 600 unwritten) and G3's `jproof.mjs`: not rerun. My unit diff and the planted runs stand in for them.
- The md twins, REA_01, REA_03, the xlsx and the generated views, beyond the gates passing. The joined free text of the merged records. `pages.json` and `axes.json`.
- The two JSX early readers at run time (read, and their names held against main's tables).
- The workers. Their files are byte for byte main's (`workers/push/almanacCopy.js` sha1 7edf06b0).
- Charts beyond the builders' invented cases. The 14 labels no case drew were read by eye against main's lines, not drawn.
