# Check of wave 2, the merged stack (G4, G5), head b3de6e95 on origin/main 008f0eaa

Checker: an agent that built and merged none of it, 9 December 2026. Checkouts of my own: `scratchpad/wtM2chk` (b3de6e95), `scratchpad/wtM2chkmain` (008f0eaa), `scratchpad/wtM2chkplant` (b3de6e95, for one planted word, put back after). node_modules by symlink. Nothing written in wtM2, wtG4, wtG5. No browser started. Never pushed, no wrangler, no `--harvest`. Scripts: `scripts/`. Outputs: `out/` (scratch copies under `scratchpad/M2chk/`).

## Result: PASS WITH NOTES

- No must fix. No word a reader sees changes, on either site, for any input I could reach. No unit of the content file was edited: every changed unit is an added unit whose words are main's code words.
- The batches' value proofs are green again on my own checkouts against my own checkout of main, and the dev only part withheld changes nothing a live screen can draw.
- The merge keeps every change of both batches. The tree is what the tools build: the map steps wrote 0, 0, the twin tool wrote nothing, `--check` exit 0, tree clean.
- One should fix (S1): a lock came off while the word is still an engine key that the domain pages print and match. Nothing on the push changes. It wants mending before anyone edits a domain name.

## Must fix

None.

## Should fix

### S1. The eight domain names were unlocked, but they are still keys, and an edit breaks the domain pages

`Reading/Database/datamap/variables.json:11145` (record `code.positions.DOMAIN_TAXONOMY`, G5 commit 684447dd took its last `source.also` place, `EnergyJourney.jsx:137`, and the lock with it). `Elementum_App/src/content/positions.js:32`, `src/components/reading/domainsResolve.js:47`, `:102`, `:103`, `:192`, `src/components/journey/DepthViews.jsx:124`, `:180`, `:268`.

- `positions.js:32` builds DOMAIN_TAXONOMY by mapping the eight keys through the station word (`domainName`). `domainsResolve.js:102` builds the pages from that list, and `:103` matches each name against the seat's `domains`, which hold the engine's keys (RULING at `:47`). The page then prints that name raw (`domain: d` at `:192`, printed at `DepthViews.jsx:124`, `:180`, `:268` and in every domain frame). So the eight words are both the printed word and the key, the case the wave 1 check named S1 for the elements and functions.
- Main held the lock (466 words): the md twin showed the names read only, so nobody could make the edit. The stack has no lock (63 words), so the md twin now offers them as editable.
- Planted in `wtM2chkplant`: "Career" to "Work" in `00_NAMED/DOMAIN/domains.json`, content rebuilt. The lock check, the content check and the map check all pass. `qa-domains-coverage.mjs` fails: the headline and How you are go to the placeholder on 203 of 203 charts (13% of 1,624 lines each), seat blocks fall from 2,559 to 2,236 (`out/plant-domain-word-coverage.txt` against `out/head-domains-coverage.txt`). The Almanac (`domainWord`) and the energy page row would say Work while the domain pages lose the domain. Put back after.
- What it means: nothing on the push changes. `npm run check` runs that coverage tool, so a deploy would stop. But the map tells the owner a word is editable that cannot be edited.
- Mend, either. (a) Put the lock back: list `domainsResolve.js:47` (RULING) and `:102` in `source.also` of the record and write the lock base again (`lockBase.mjs --write`). (b) Keep DOMAIN_TAXONOMY a list of keys (drop `.map(domainName)` at `positions.js:32`) and print `domainName(key)` at the screens. (b) changes the dev build's bytes, so after the gate walk.

## Notes (none changes a screen)

1. The withheld runs see only pages neither site draws. G5's render of the live design with the dev part withheld (my harness `scripts/render-nodev.mjs`: the door gives the loader's own unit, as the hook of wave 1's check does): 7,290 of 8,019 the same as main, 729 differ, all of them DomainsViews leaves (81 DomainsHub, 648 DomainPage), which JourneyStage draws only under `DOMAINS_V2 = false` (`JourneyStage.jsx:122`, `:953`, `:1669`) on both sites. G4's jsxproof with `WITHHELD=1`: 193 of 313 the same, the 120 that differ are all CompatB1, drawn only under `DP_DOOR && DP2` (`CompatScreen.jsx:44`). `out/withheld.out.txt`.
2. `journeyWords.js:19` `nodes()` keeps the token `{name}` when a value is null, where the typed JSX printed nothing. Every caller hands a value for every input the engine gives (the chapter name always matches one of the four gates, `chaptersResolve.js:101`). Not reachable. Harden with the cleanup.
3. `MetricBars.jsx` stand word: a level outside 1 to 5 prints nothing where main printed "N of 5". The engine gives 1 to 5. Not reachable, as wave 1's note 1.
4. `tools/export-reading-templates.mjs:370` (G5): a journey screen counts as in step when it imports `./journeyWords` and journeyWords names the id, not when the screen calls a relation helper. Today all five journey screens of the list call one (checked). A later screen that imports journeyWords for another helper and types the sentence as `<b>{a}</b> is your <b>` would pass the check. The pattern "is your" in the regex is main's own detector (line 383 on main), not a new word. For `work/CLEANUP.md`.
5. `variables.json:12583` (CODEX_NOTE notes): G4's sentence "so the lock stays" stands before the merger's sentence that says the lock base went. Both true of their batch. Text of the map only.
6. Proof 7 holds only against `scratchpad/L0b/dist_m2_live`. Run against a build of today's origin/main it fails with 5,457 units, because main now ships its words from the content file and not as code strings. Against L0b it exits 0 (`out/proof7.out.txt`). Worth a line in the kit so the next wave does not take today's main as the reference.

## 1. The app diff, site by site

39 files of `src` and `tools` differ from main. I read every changed line of the 33 app files and held each switched site against the station unit it now reads (`scripts/units.mjs`).

- Words: every frame prints main's text for every input I traced. Examples held by hand: the seat head (`The seat that rules your {domain}`, `The {number} seats that rule your {domain}`, `Your {domain}`), the eleven domain frames, the two stars locks, the year cue label ("This year: {cue}, weight {n} of 3"), the hour finder (intro body is main's four JSX lines collapsed to one, to the character), the confidence notes, the runner chip, "Add this hour to my chart {mark} →" with an empty mark kept as a piece, the Codex refs (every value passed through `${v}` as main's template did), the pair facts and labels, the day facts, the energy current.
- Markup: where a line was several text nodes in JSX it is the same pieces now (`nodes`, `loose`, `withTail`, `fillParts`, `seatHeadParts`). The values proofs compare markup with React's separators, so a split otherwise is seen.
- Fallbacks: the only typed fallback added is `WHERE[b.level] || 'Even'` (`CompatB1.jsx:72`), a member key as before. Every other new `??` gives the key itself (element, function, domain) or an empty string. No fallback prints a word main did not.
- Words still typed that also live in the station: searched for each of the 403 words unlocked (`scripts/copies.mjs`, `out/copies.out.txt`, read by hand). Left are keys (Codex titles in `almanacWords.js:75` and `CodexScreen.jsx`, WHERE, the domain keys of S1), other variables' words, and comments. The one place that still prints a key as a word is S1.
- Live and dev parts: `code.dayMetrics`, `code.CompatB1`, `life_key`, `rule_each`, `hang_one`, `even_between` are in no file of my live dist and in the dev dist. Proof 7 exit 0: 7,459 units ship, 0 dev only, 0 not held.

## 2. The locks

My count by the tree's own `lockedWords` (`scripts/lockdump.mjs`): main 466 words of 42 records, G4 151 of 22, G5 385 of 28, the stack 63 of 7 (tpl_relation_row, GATES, K2_FUNCTIONS, pillOf, EL_HZ, body_mind_line, ELEMENTS). Off by G4 20, off by G5 14, CODEX_NOTE off only in the stack. The merger's numbers hold.

CODEX_NOTE: main listed two places, `CompatB1.jsx:342` (G4 switched it to the dev door) and `DepthViews.jsx:59` (G5 switched it to `codexDoorLabel()`). A search of the whole of `src`, `workers` and `tools` finds none of the seven words typed (`The terms, in the Codex`, `Clashes and combinations`, `Decades and years`, `The five elements`, `Void days`, `How a chart is read`, `The ten gods`): only the content files and the generated map. The titles in `almanacWords.js:75` are member keys. Taking the lock off was right.

Sample held by hand beyond S1: STARS, STRUCTURE_NAME (`calculator.js:691` 正官格 is another pattern with another English name), HOURS, ROUNDS, confNote, ENTRIES, ref, energy_current, stand_words, TIE (CompatB1), WHERE, TIE_WORD, compat facts and labels, day facts, labels and STAGE_EN, seatHead, domain_frames, v5Next, RelationMark, AcrossChart, CUE, need_label, TIE_ZH, year_head, years_lock, claim. No printed typed copy left.

## 3. The content file

Unit by unit against main, G4's head and G5's head (`scripts/content-cmp.mjs`, `out/content-cmp.out.txt`):

| file | main | head | G4 only | G5 only | both | other | dropped |
|---|---|---|---|---|---|---|---|
| reading-content.json | 7,408 | 7,459 | 21 | 30 | 0 | 0 | 0 |
| reading-content.dev.json | 1,325 | 1,335 | 0 | 10 | 0 | 0 | 0 |
| reading-content.eager.json | 60 | 130 | 70 | 0 | 0 | 0 | 0 |

0 units changed text, 0 removed. Every added unit's fixed words are main's code words: 119 found as runs of main's src, the rest are main's template pieces put together (the hour finder intro: main's JSX lines collapsed, equal to the character. The six DomainsViews sub lines: `DomainsViews.jsx:74` to `:76` on main). The eager slice holds 7 variables, each equal to the live part's.

## 4. G5's tool change and seatHeadParts

- `export-reading-templates.mjs:370`: sound for today's files, loose for later ones (note 4). No new reading word.
- `journeyWords.js:83` seatHeadParts: cuts the line as first word, middle, last word between spaces, then the last piece. The pieces join back to the whole line by the regex's anchors, so no word is lost. Held for "one" and "many": `The `, `seat that rules`, ` your `, domain and `The `, `two seats that rule`, ` your `, domain, the four text nodes main's JSX made. If a polished line no longer ends in the domain or the cut does not match, it returns the plain pieces: the words stay, only the node split differs. It holds no word. It is called only with string values, so `join('')` never meets an element.

## 5. The merge

- Files (`git diff --name-only` against main): G4 148, G5 187, both 23, the head 312. Every file one batch alone changed is that batch's blob in the head. None touched by neither. None lost.
- Hand kept files, three way by leaf (`scripts/merge3.mjs`): `variables.json` 8,286 the base's, 407 G4's, 389 G5's, 1 changed by both differently (CODEX_NOTE `source.also`, settled as both removals, so the key goes), 8 the merger's own (the CODEX_NOTE notes sentence and the 7 lock base leaves). `pages.json` 7 G4, 15 G5, 0 clash. `codex.json` 3 G4 (the Yin, Yang ref words), the template twin's `source.also` as `variables.json`. `codex.md`: 59 rows, every word cell as the side that changed it has it, the two ref rows G4 added are there. REA_01 and REA_03 outside the GENERATED marks: the same bytes on main, G4, G5 and the head.
- The tree is what the tools build (my run, `out/gates.txt`): map step 1 wrote 0, no warning, twins exit 0, step 3 wrote 0, `--check` 0, tree 0 changed files.

## 6. Sizes (my builds, the same machine, `sizes` lines in `out/sizes-*.txt`)

| | main 008f0eaa | G4 (its report) | G5 (its report) | the stack |
|---|---|---|---|---|
| live start-up load, raw | 808.14 KB | 811.19 | 808.14 | 811.19 |
| live app core part, gzip | 627.48 KB | 627.77 | 583.04 | 583.33 |
| live old content chunk, raw | 537.48 KB | 537.48 | 376.27 | 376.27 |
| live reading-content chunk, raw | 1,038.19 KB | 1,039.08 | 1,039.71 | 1,040.60 |
| dev start-up load, raw | 808.90 KB | 812.01 | | 812.01 |
| dev app core part, gzip | 781.08 KB | 781.34 | 736.62 | 736.96 |

Wave 2 made the dev core part smaller by 44.12 KB, not larger. Main's dev build already warns (781.08 over 730). The 0.34 KB over G5 is G4's new fillParts chunk and its imports. The live core part is 583.33 KB, under 730, and the watchdog matters only for the live site, so nothing to do. My live and dev dists are the merger's to the byte (tree sha1 1b65c1ad and 53cc6524).

## 7. dayMetrics

Confirmed. Its one app reader is `AlmanacDayB1.jsx:235`, drawn only by `AlmanacDay` under `DP_DOOR && DP2` (`AlmanacViews.jsx:437`), and `DP_DOOR` is `__DP_BUILD__`, false in the live build (`vite.config.js:114`, `:117`). `code.dayMetrics` is in 0 files of my live dist (main's: 0) and in 3 of the dev dist. In a dev build the dev part is in the app core's static imports, so the dev link never meets the blank. The 538 leaves of proof 8 are G1's harness calling `dayMetrics` itself.

## 8. Gates on b3de6e95, my worktree, one at a time

| gate | result |
|---|---|
| eslint | 0 errors, 91 warnings |
| map steps | wrote 0, no warning, twins 0, wrote 0, `--check` 0 |
| content check, md check, lock check | 0, 0, 0 (63 words) |
| `npm run check` | exit 0, tree clean after |
| `datamap:engine --quick`, push copy check | 0, 0 (almanacCopy.js sha1 7edf06b0, main's) |
| live build, dev build | exit 0, strict `sizes` pass, 0 files with DevBar, data-devbar or dataVarMap in the live dist |
| G4 e2values, 400 charts | 303,762 leaves, 0 differ, byte for byte |
| G4 jsxproof live, dev | 313 of 313, 313 of 313 |
| G5 render live, dev | 8,019 of 8,019 each, 0 split otherwise, 0 threw |
| withheld runs | note 1 |
| proof 7 (against L0b) | exit 0 |

Not run by me: proof 8 as a whole (the merger's `proof8/` stands, I held its one difference in section 7), the screen walk (the director's).
