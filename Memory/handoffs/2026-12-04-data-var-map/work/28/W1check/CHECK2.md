# Check of the mend of wave 1 (`scratchpad/wtP7`, head 37779ec7, four commits on 8cb8ac27)

Checker: the same agent as `CHECK.md`, 9 December 2026. Checkouts of my own under `scratchpad/chkW1/` (the mend, the stack before it, origin/main 08cbdb88, L0 c5ebc96f, a scratch copy for planted differences), removed after. Nothing written in `wtP7`. No browser. Scripts: `scripts/`. Outputs: `out2/`.

## Result: PASS WITH NOTES

- No must fix. No unit marked dev only is read by a live screen: derived three ways below, none of them from the marks.
- The split loses nothing: the two files joined are the old file to the unit, 8,733 of 8,733, and the digest of the whole is the old digest, worked out again by me.
- S4 changes no value. S1 is as I asked, and the four places the builder added are right.
- Gates green on 37779ec7 in my checkout. My live and dev dists are `scratchpad/W1/dist_w2_live` and `dist_w2_dev` to the byte.
- Two should fix, both for before wave 2, neither for this push.
- Item 7 again: push as is. The live app core part is 627.48 KB gzip, under the 730 KB the watchdog is sized for.

## Must fix

None.

## Should fix

### T1. The dev link forgives a fault that elementum.life does not, and no gate sees it

`src/content/readingContentDev.js:26`, `src/content/readingContentCore.js:97` (addPart).

The door joins the dev part into the ONE reader the loader made. So in a dev build, once the Almanac chunk has loaded, `unit()` of `readingContentLoader.js` gives a dev only unit too. In the live build the same call gives null, with no console line. A function the live build reaches that reads a dev only unit through the loader therefore shows its word on the dev link and a blank on elementum.life.

- The `sizes` gate does not see it: it asks only whether the dev file or its long units are in the live dist.
- The value proofs as the kit runs them do not see it: node joins the part whenever a module that imports the door is loaded.
- The dev walk cannot see it. Only a live walk that reaches that screen can.

Today no such reader exists (section 1). Wave 2 switches the files whose words are the 77 dev only units no code reads yet (`CompatB1.jsx`, `engine/dayMetrics.js`, `DomainsViews.jsx`) and more mixed variables, so this is the fault a builder is most likely to plant there.

Mend, either or both. (a) The kit runs the value proofs once more with the part withheld: `scripts/no-dev-part-hook.mjs` and `register-no-dev-part.mjs` here do it with no change to the app (section 1, third way). (b) In a dev build the reader writes a console line when the loader's own `unit()` gives a unit that came from a part, so the dev link is loud where the live site would be blank.

### T2. One dev only unit is left in the live part, and the word test passes it by chance

`Reading/Database/datamap/variables.json` (record `code.AlmanacViews.CUE`), `src/components/dashboard/almanac/almanacWords.js:84` (cueReadTail), `work/28/W1/scripts/live-words-in-main.mjs`.

- The unit `code.AlmanacViews.CUE > label > read`, ". Read it". Its one reader is `cueReadTail`, called by `AlmanacYearB2.jsx:73` alone, and the live build drops it (the live dist's code holds no `label`, `read` call). On main the words are typed at `AlmanacYearB2.jsx:67`, which main's live build also drops.
- The test passes it as "word for word" because it holds a unit by its run of letters, anywhere in main's dist: "Readit" is inside "Read its nature and its tie to you" (the energy tile's label). Main's live dist holds ". Read it" as its own words nowhere.
- Three words, no secret, 9 bytes. It matters as the proof that the count "not explained: 0" can be right by luck.

Mend: name `label > read` in `dev_only_units` of that record and read it through `devUnit`. And make the test hold a unit as the code holds it: `scripts/words-strict.mjs` here parses main's live dist (acorn) and asks for the unit as one string of main's code, inside one string on word edges, or as one template with a value at each fill-in. Offer it to the kit beside the builder's script.

Also for the director: the word test is not a gate. It needs main's live dist, so it runs by hand at a merge. The `postbuild` gate keeps marked units out of the live build. Nothing automatic stops an unmarked dev only word from joining the live part in the next wave.

## Notes

1. The explained list: all 13 entries are right against main's file and line (section 1). Three of them lean on a `needs` string that is in many places of main's dist (`"} · ${"` 35 places, `"no ${"` 3, `"} the ${"` 2), so for those the entry proves little by itself. The line it names does.
2. Units whose reader the live build drops while their words are main's live words, so they stay in the live part by the rule: `code.MetricBars.stand_words` (10, typed live in `MetricBars.jsx:67`), `code.almanac.BOND_KIND` (8, the engine's own names), `code.yearSign.YEAR_ANIMAL > frame > year` and `> frame > animal`, `code.AlmanacViews.CUE > label > bare`. Each is a part of a line main's live code types. Not leaks.
3. S4 is wider than the six probes need in two places. `positions.js:1143` marks all three items of a seat optional, though only the third is ever missing: a seat with no part of life at all would now be silent. `almanacResolve.js:30` makes every Almanac unit a probe, the ones every chart needs among them (`rule.even`, `land.quiet`). Each such line falls to a draft the dev site tags, so the miss is still seen on the page.
4. `build-reading-content.mjs --check` names `reading-content.json` when the word that drifts is in the dev file. The unit it names is right.
5. The reader does not work out a part's digest again: a part with a changed word and the old digest is taken. That is the content check's to hold, and it does.
6. `sizes` warns on every dev build that the app core part passes 730 KB (781.06). See section 8.
7. `readingCore` in the start-up load grew from 1.40 to 2.95 KB raw (the parts). The start-up load is 808.14 KB raw against the limit of 900.

## What I did, item by item

### 1. The split

The marks: `dev_only` on 66 records, `dev_only_units` on 3. The files: 7,409 units and 1,324 units of 69 variables. As the builder says.

**Is a unit marked dev only that a live screen reads? No.** Three ways, none trusting the marks.

First way, the readers. Every reader on the stack of every unit of the dev part, found by search and read:

| Dev part | Units | Reader | Who calls it |
|---|---|---|---|
| 56 variables `tpl_year · …` | 1,225 | `yearResolve.js:38` | `resolveYear`, called by `AlmanacYearB2.jsx` and by `AlmanacYearB1` (`AlmanacViews.jsx:529`), which only the B2 page's kit reaches (`:581`) |
| `code.yearReactions.REACTION_ID` | 13 | `almanacWords.js:28` reactionWord | `yearResolve.js:89` |
| `code.AlmanacDayB1.condition_head` | 2 | `:65` conditionHead | `AlmanacDayB1.jsx:312`, `:372` |
| `code.AlmanacMonthB1.landHead` | 4 | `:67`, `:69` landTail, landHead | `AlmanacMonthB1.jsx:86`, `:163` |
| `code.AlmanacYearB2.lock_whole_year` | 1 | `:71` lockWholeYear | `AlmanacYearB2.jsx:146`, `AlmanacViews.jsx:557` (inside AlmanacYearB1) |
| `code.AlmanacViews.CODEX_NOTE > The Council` | 1 | `:78` codexNoteDev | `AlmanacDayB1.jsx:334` |
| `code.yearSign.YEAR_ANIMAL > frame > unwritten` | 1 | `:91` yearUnwritten | `AlmanacYearB2.jsx:352` |
| `code.CompatB1.TIE`, `.WHERE`, `.measuresHead`, `code.dayMetrics.STAGE_EN`, `.facts`, `.labels`, `code.DomainsViews.claim > one > even` | 77 | none yet: the words are still typed in their files | those files are in neither live dist ("They feed you", "newly born", "Instinct vs Intellect", "spread evenly across its domains": 0 places in main's and in the mend's) |

Every caller stands behind `DP_DOOR && DP2` (`AlmanacViews.jsx:437`, `:467`, `:582`), and the built live dist agrees: its code names no dev variable but the two mixed ones, no `tpl_year`, no door, no mark, none of the classes of the pass's pages (`scripts/ids-in-live-code.mjs`, `out2/ids-in-live-code.out.txt`). One live function can name a dev only unit: `codexNote` holds `tengods` in its table (`almanacWords.js:75`, `:76`). No live caller hands it that key (Behind gets one of three, `AlmanacViews.jsx:397`, `:429`), and if one did it would print the fallback, which is what main printed for that key.

Second way, the words. `scripts/words-strict.mjs` parses main's live dist: 33 code files, 17,457 strings, 2,271 templates. Of the 1,324 dev units, 1,272 are in no string of it. The 52 that are: five units of three signs (比, 克, 生), "Even", "Instinct", "Intellect", "Drive", three stage words ("spent", "easing", "ailing"), "You match", "You feed them" and "The day falls in your Void" inside reading sentences, ten reaction names the engine also holds as keys, fifteen hexagram names and ten titles that are common words ("Grace", "Return", "Career", "At home"), and two frames that share the words "carry the most weight" with a live line. None is a reader's own line. `out2/words-strict.list.txt`.

Third way, by values with the part withheld. A hook stands the mend's modules as the live build stands them: the door joins nothing, so a dev only unit is a miss through either door (`scripts/no-dev-part-hook.mjs`, `out2/live-design-without-dev-part.out.txt`).

- G1 exports: 72 of 72 equal to main. G1 resolvers on the live design: byte for byte main's. G2 values: 1,439,844 leaves, 0 differences.
- The Almanac by function, 27 charts and 53 days: `resolveAlmanac` day, hub, month and year 0 of 5,724 differ. `yearSign`, the push codes, `yearPlan`, `worldSign`, `hexOf`, `linesOf` 0 differ. `resolveYear`, the dev only year reading, 1,350 of 2,862 differ (it gives null), as it must.
- `frames.mjs` with the part withheld: 77 frames give other words, and they are exactly the helpers of the table above (conditionHead, landHead and landTail, lockWholeYear, yearUnwritten, the ten gods note). Every other frame is main's.

**Is a unit left in the live part that only dev code reads?** One: T2. How I looked: every one of the 7,409 live units against the parsed dist. 7,130 are a string of main's live code to the character (all 213 units under 4 letters among them, so they can be told after all), 5 stand inside one string on word edges, 76 are one template of main's. The other 198 I read by hand against main's source: 140 seat terms and 24 more that main builds from pieces (the lines of the builder's 13 entries, and three season lines that main sets as JSX pieces at `AlmanacViews.jsx:391`), 33 fill-in lines whose parts stand in several strings (all in resolvers or pages main's live build keeps, for example `EnergyJourney.jsx:193`, which the builder's test passes by luck: "You shape" and "You feed" are found inside reading sentences), and ". Read it".

**The builder's test, read as an adversary.**

- It strips a text to its letters and digits and looks for that run anywhere in main's dist, files joined. So a unit can match inside another word or across words. 564 units of 4 to 7 letters and 866 of 8 to 14 pass this way. My parse confirms each of them but one.
- A fill-in line passes when each typed part of 3 letters or more is anywhere, in any order: "The {animal}" passes on "The". 106 pass so. All read as true by the parse or by hand.
- "Under 4 letters: 213" hides nothing: 64 hexagram names, 70 seat signs, bond and star names, "A", "An", "now", four animals. All are strings of main's live code.
- The 13 entries, each read against main at its file and line: `positions.js:47` and `:48`, `:49`, `compatMetrics.js:80`, `:136`, `depthResolve.js:330`, `:182`, `:393`, `:285`, `:106`, `journeyData.js:270`, `CodexScreen.jsx:103`, `DepthViews.jsx:236`, `ReadingPillarChartCard.jsx:116`. All as written. Every `needs` string is in main's live dist.
- I ran it on my own dist: the builder's numbers (6,927, 106, 213, 163, 0).

### 2. The call sites moved to the dev door

- The diff of the three files changes the door and nothing else, and adds `codexNoteDev` beside `codexNote`.
- G3's `values.mjs` on the head: PASS, 12,114 outputs, 0 differ. `frames.mjs` on the head: 718 frames, 0 differ. G1 exports, G1 resolvers on both designs, G2 values and keys: 0 differences (`out2/frames-and-values.out.txt`).
- Can a reader get null on the dev link where it got a word before? In the dev dist every address of a dev unit is named by the AlmanacViews chunk alone, the door rides in that chunk, and the chunk imports `reading-dev` statically, so the part is joined before any of its readers can run. No module reads a dev unit at its top level. So no.

### 3. The live build with a dev only unit asked for

- `unit()` gives null, with no console line (a reader of the main file alone, `out2/whole-and-parts.out.txt`).
- No live path reaches such a call but `codexNote` with a key no caller hands it (section 1).
- The gate (`tools/qa-words-same.mjs:992` to `:1010`): red on `scratchpad/W1/dist_w1_live` (exit 1, "the words of 1018 dev only units"), green on `dist_w2_live` (the file in no chunk, 0 of 1,018), green on `dist_w2_dev` (the part in `reading-dev-*.js`, off the start-up load). `out2/sizes-gate.out.txt`.
- What it can miss. It has two nets: the part's mark, which catches the file whole, and the letters of a unit of 40 letters or more. 306 of the 1,324 units are shorter and rest on the mark alone. It counts a fill-in's name as letters, so it finds a frame as the content file writes it and would not find it typed in code. Neither matters for what it is for, a bundled dev file. It cannot see a unit that should be marked and is not (T2), nor T1. A dev only unit of 40 letters that equals a live sentence would turn it red, not green.

### 4. The digest, the refusals, both files read

`scripts/whole-and-parts.mjs`, `out2/whole-and-parts.out.txt`, `out2/planted-dev-part.out.txt`.

- The stack before: 8,733 units. The mend: 7,409 and 1,324. In both files 0, lost 0, changed 0, new 0. The 233 out of reach marks are the same set.
- The digest the file names is d961fb5eee14 before and now. I worked it out again: sha256 of the two files' variables joined and sorted is d961fb5eee14.
- Refused, each tried: a part whose digest is not the one the file names, a part that brings a unit the file holds, a part the file does not name, the same part again with another digest, and one unit in two trees in the node tools' join. With a dev variable copied by hand into the main file the door refuses to load, and `qa-reading-content.mjs` and the content check fail.
- A word changed by hand in the dev file: `build-reading-content.mjs --check` exit 1 and names the unit. `qa-reading-content.mjs` exit 1.
- A station word of a dev only unit changed: the content check exit 1, and `sync-md-to-station.mjs --check` exit 1 naming `tpl_year.md` line 106.
- The md check does not read the content files and never did: on the stack before the mend a hand edit of the one file also passed it and failed the content check. No change there.
- The tools that read the content from disk are four: the content tool, `qa-reading-content.mjs`, `qa-words-same.mjs` and `tools/lib/readingContentFiles.mjs`. All read both files.

### 5. S4

The six sites in e8483cd3. Each adds `{ optional: true }` and passes the same address: where a call spread an address it now passes its four parts, and an absent part still takes its default. `readingContentCore.js:88` reads `optional` only to decide the console line. The value proofs of sections 1 and 2 are the proof by run. Counted with the merger's hook: 0 miss lines when G1's modules load (306 before), 0 over the resolvers, G2's values and the Almanac on 27 charts. A real miss is still loud: my nine stray inputs each write their line (`out2/miss-lines.out.txt`). Where a real fault is now silent: note 3.

### 6. S1

Agreed. Both records hold their lock again with the ten hashes they held before cb50ae6d. Lock check: 466 words. Every place listed holds the typed words at its line, the four added ones too: `EnergyJourney.jsx:24` types the five element names and the energy page prints them, `RunSequence.jsx:129` and `V5Views.jsx:202` test the printed function name against `'Body'` and `'Mind'`, `ReadingDayMasterCard.jsx:88` types all five in a label.

### 7. Gates on 37779ec7

`scripts/gates2.sh`, `out2/gates/gates.txt`.

| Gate | Result |
|---|---|
| Part 7 (6388ec45) | two files, both under `tools/`. Nothing under `src` |
| eslint | 0 errors, 91 warnings |
| `npm run check` | exit 0, tree clean after |
| Map step 1, twins, step 3, `--check` | wrote 0, exit 0, wrote 0, exit 0 |
| Content check | current: 8,733 units in two files, 7,409 and 1,324, early slice 60 |
| Md check | exit 0, 284 twins, 8,804 editable words |
| Lock check | exit 0, 466 words |
| `npm run build`, live, strict `sizes` | exit 0 |
| DevBar, data-devbar, dataVarMap in the live dist | 0 of 334 files |
| My live dist against `scratchpad/W1/dist_w2_live` by sha1 | 334 files, 0 differ |
| `VITE_DEVTOOLS=1 npm run build` | exit 0. Against `dist_w2_dev`: 339 files, 0 differ |
| Tree after everything | clean |

### 8. The numbers

From my builds: live cold open 870.54 KB gzip whole, app core part 627.48 (main 796.97 and 556.89, the stack before 991.72 and 749.20). The content chunk is 1,038.22 KB raw, 283.03 gzip.

- Live, item 7 again: push as is. The part is 12.7% over main and under the 730 KB the watchdog is sized for. On a clean line it trips under 171 kbit/s (main 152). By the comment's own measure it needs 10 to 14 s at 1.5 Mbit/s against the 30 s. The watchdog needs no change for this push.
- Dev: 781.06 KB (main's dev build 709.05, the stack before 778.96). The watchdog is the same code on the dev link, so there it trips under 213 kbit/s on a clean line (main's dev build under 194) and needs 13 to 17 s at 1.5 Mbit/s. A trip is one reload. The dev link is read by the owner and by QA, and the walks run against a local server. It does not matter. The `sizes` line will warn on every dev build until T takes the old chunk out or the watchdog goes to 45 s.

## What I did not check

- No screen, no pixel. The gate walk on `dist_w2_live` and `dist_w2_dev` is not read here.
- Part 7 of the proof tool, but that it touches nothing under `src`.
- The JSX of the pass's pages at run time. That the door is joined before its readers on the dev link is read from the built chunks, not seen in a browser.
- G2's wide runs and G3's `jproof.mjs`: not rerun.
- `Reading/Database/datamap/README.md`, the docs and the xlsx, beyond the gates passing.
- Whether each of the 69 marks says the right reason in its text. I checked what each mark does, not its wording.
- Real network timing: the watchdog numbers are arithmetic from the dist sizes.
