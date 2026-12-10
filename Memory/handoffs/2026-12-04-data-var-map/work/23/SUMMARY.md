# B26 L0: the loading rails and the proof tool (summary, 9 December 2026)

Frozen in `scratchpad/wt23b` as six local commits on origin/main f93882a9, head c5ebc96f. Not pushed. (The gates ran on the same six parts at 362311b5, head 3dac6f2f then: no file outside the notes differs between the two.) Parts 1 to 5 were checked on 9 December (`work/28/L0check/CHECK.md`): the rails, the chunk rule, the size guard and both builds passed, the proof tool failed. Part 6 mends the tool. The gates below were run on the six parts.

| Part | Commit | What |
|---|---|---|
| 1 | 4580e898 | The loading rails: the content file in a chunk of its own, the early slice `reading-content.eager.json` (the ten archetype names), `readingContentCore.js` and `readingContentEager.js`, the size guard and the slice in `build-reading-content.mjs`, the eslint guard for the first-paint files. |
| 2 | 145d9d94 | `tools/qa-words-same.mjs`: capture, compare, sizes. |
| 3 | d729ea3a | The tool reads no screen too early on a loaded machine. |
| 4 | 2df9a979 | G1's chunk rule in `vite.config.js`, and `sizes` sees a content file pulled into another chunk. |
| 5 | 9b167f8a | The tool never taps a share of the card, and a scroll is a change. |
| 6 | c5ebc96f | The proof tool after its check: M1 to M3, S1 to S7, the pixel box. Two new tools in `npm run check`, `sizes` after every `npm run build`. |

The ledger of every step is `PROGRESS.md`. Evidence files are named below.

## What differs in the bundles

Nothing. No screen reads the loader or the early slice yet.

- Live build of the six parts against main's own build: 334 files, 0 differ. Dev build: 338 files, 0 differ (`gates-final.log`). Part 6 changes `readingContentCore.js` and the two doors, which no screen imports yet.
- Live markers DevBar, data-devbar, dataVarMap, reading-content: 0 files each.

## Sizes

- The content file: 8,710 units of 282 variables, 1,696,039 bytes on disk, 1,461,259 bytes compact (what the guard measures), gzip 413,989.
- The guard warns at 1,800,000 bytes: 338,741 bytes left. The 2 MiB line (2,097,152): 635,893 bytes left.
- The chunk as bundled, measured on scratch builds (a scratch line makes the app core read the loader, never committed): `reading-content-*.js` 1,427.08 KiB raw, 404.36 KiB gzip under the new rule (it holds the loader too). `readingCore-*.js` 1.30 KiB.
- Start-up load: 802.71 KiB live, 803.38 KiB dev. The limit in `sizes` is 900 KiB.

## Rebase notes

- `tools/build-reading-content.mjs` conflicted twice (round 4's lock drift stop, then B32's `--drop` guard and planned variables). Merged by meaning both times: main's stops run first, then L0's early slice, compact size and guard. The header says both.
- Generated files were rebuilt by the tools, never merged by hand: map step 1 wrote 0, twin tool, map step 3 wrote 0, `--check` exit 0, `build-reading-content.mjs` wrote the file and the slice with no change in git.
- `vite.config.js` is G1's file byte for byte (`output.codeSplitting.groups`: readingCore 30, reading-content 20, content 10).

## Gates on the six parts (`gates-final.log`)

Four map steps (the third writes 0), `build-reading-content.mjs --check`, `sync-md-to-station.mjs --check`, eslint 0 errors and 91 warnings, `npm run check` exit 0 (now with the loader test and the tool's own tests at its end), `npm run build` exit 0 (now followed by `sizes`), worktree clean after the tools, `sizes --no-content-yet` green on both builds.

The rails' own proofs, run again on the rebased tree (`scripts/rails-proofs-rebased.out.txt`): the slice holds exactly the ten names the first screens show, a word changed in the slice by hand fails `--check`, a missing slice fails it, the guard warns at a lowered line, the eslint guard stops a first-paint file that imports the loader.

## Part 4: the fault G1 found (`scripts/part4-chunk-rule.out.txt`)

Under the old `manualChunks` function, a module of the `content` chunk that imports the loader pulled the content file into `content`, and the first screens loaded all of it. Scratch probe (never committed): `k2.js` reads the loader, `WelcomeScreen.jsx` reads the early slice.

- Old rule: `content-*.js` 2,688 KiB, start-up load 3,492 KiB. The `sizes` of part 3 said green. The new `sizes` says red on four counts.
- New rule: `reading-content-*.js` 1,427 KiB alone, start-up load 805 KiB, green.

`sizes` now fails when the content file (known by its digest) rides outside a chunk named reading-content, when no such chunk exists, when the start-up load holds the content file or passes 900 KiB raw, and when a precached file passes 2 MiB. A build in which no screen reads the loader (main and L0 today) passes only with `--no-content-yet`. Every batch from R1 on runs `sizes` with no flag.

## After the second check of the mend: T2 and T1 (9 December)

Worktree `scratchpad/wtP7`. Head 6416a8e6, one commit on 37779ec7. Not pushed. The section below is the state before it.

- **T2, in the tree.** `code.AlmanacViews.CUE > label > read` (". Read it") is marked in `dev_only_units` and read through the dev door (`almanacWords.js:84` cueReadTail). The parts now hold 7,408 units (`reading-content.json`) and 1,325 units of 70 variables (`reading-content.dev.json`). The digest of the whole is unchanged.
- **The word test is strict.** `work/28/W1/scripts/live-words-in-main.mjs` parses main's live dist (acorn, the checker's parse). A unit is held as a string of main's code to the character, as one template with the same typed parts, or through the list. `live-words-explained.json` has 33 entries of 26 variables. Each names main's file and line and the pieces of that line. Each piece must be in main's parsed code and the pieces must write the unit end to end.
- **What the strict test found.** On the build before T2: 7,130 strings, 67 templates, 211 on the list, 1 not held, ". Read it". No other unit is unexplained. 48 units that the loose test passed by letters are now held through the list alone, each a line main's live code builds. One judgement: `code.DomainsViews.claim > one > pair` and `> single` end with a full stop that main's live lines do not have (the stop is of `DomainsViews.jsx:72`, a line main's live build drops).
- **T1, in the kit.** `proof3-on.sh` runs the value proofs once more with the dev part withheld (`register-no-dev-part.mjs`, `no-dev-part-hook.mjs`, `g3-by-function.mjs --withheld`) and writes `proof3-withheld.out.txt`. `work/BRIEF_G.md` has proofs 7 and 8. The console line on the dev link is not added: it needs a hook in `readingContentCore.js`, which rides in the live start-up load.
- **On 6416a8e6** (`gates-w3.log`, `proofs-w3/`): every gate passes, every value proof is 0 differences against main, the withheld run passes (0 of 9,225 outputs of the live design differ, the year reading gives nothing as it must), the strict word test is 7,130 strings, 67 templates, 211 on the list, 0 not held, 0 dev only. Live sizes: cold open 870.54 KB gzip, app core part 627.48.
- **Kept builds:** `scratchpad/W1/dist_w3_live` (334 files, sha1 d0803d7d74fdb3d3443e8d91f62733422584a852), `scratchpad/W1/dist_w3_dev` (339 files, sha1 92a52c3af4bf3cb8ee28493c3496031d90dfe66b).
- **`dist_w3_live` against `dist_w2_live`** (`scripts/dist-diff-normal.mjs`, `proofs-w3/dist-w2-w3-live.out.txt`): 31 files differ by bytes. With the hash taken out of every name, one file differs in content, the `reading-content` chunk (one unit fewer). 28 other chunks, `index.html` and `sw.js` differ only in the hashes they name. `sw.js` also lists its files in another order.

## After the check of the merged stack: the dev only part, and three notes (9 December)

Worktree `scratchpad/wtP7`, on part 7 (6388ec45). Head 37779ec7. Not pushed.

| Commit | What |
|---|---|
| f40925fc | S2: the content file in two parts, the live build ships no dev only words |
| e8483cd3 | S4: the six expected probes pass `{ optional: true }` |
| 37779ec7 | S1: the locks of `code.archetypeSchema.ELEMENTS` and `code.k2.K2_FUNCTIONS` back on |
| (notes) | S5: `frames.mjs` is in the kit, `work/28/W1/scripts/`. The kit is notes of the main folder, so it has no commit in the worktree |

S3 (the watchdog) is not changed: the live app core's part is 627.48 KB gzip, under the 730 KB it is sized for.

### How the split is wired

- Which units are dev only is recorded in the map, `Reading/Database/datamap/variables.json`: `dev_only` on a variable (66 records: the 56 `tpl_year` templates and 10 code variables), `dev_only_units` on a mixed variable (3 records, by member and form). `Reading/Database/datamap/README.md` says what the marks mean and the four steps that move a word to the live part on release.
- `tools/build-reading-content.mjs` reads the marks and writes `src/content/reading-content.json` (7,409 units) and `src/content/reading-content.dev.json` (1,324 units of 69 variables, with a mark only that file holds). The digest of the whole is unchanged (d961fb5eee14). No unit sits in two files: the tool, the reader and the tests refuse it.
- `src/content/readingContentCore.js` has parts (`addPart`, `joinPart`). `src/content/readingContentDev.js` is the only door to the dev part: it imports the JSON and joins it to the loader's reader. `yearResolve.js` and the dev helpers of `almanacWords.js` (and `codexNoteDev` in `AlmanacDayB1.jsx`) read through it. `unit()` and every other caller are as they were.
- The live build reaches no export of the door, so the dev file is in no chunk. The dev build holds it in a chunk of its own, `reading-dev-*.js` (391.18 KB raw, 123.72 KB gzip), a static import of the AlmanacViews chunk.
- Node tools read both files through `tools/lib/readingContentFiles.mjs`. A native app bundles both JSON files and calls `createReadingContent(main, { parts: [dev] })`.
- The gate: `qa-words-same.mjs sizes` (postbuild) fails a live dist that holds the part's mark or the letters of a dev only unit of 40 letters or more. This is also the check that each dev call site is unreachable from the live entry. It is red on the stack's old live build (1,018 units named).

### The two word counts against main's live dist

`work/28/W1/scripts/live-words-in-main.mjs` with `live-words-explained.json` (13 entries of 12 variables, each with main's file and line).

| | Before (8cb8ac27) | After (37779ec7) |
|---|---|---|
| units that ship in the live dist | 8,733 | 7,409 |
| in main's live dist word for word | 6,974 | 6,927 |
| by the typed parts of a fill-in line | 108 | 106 |
| under 4 letters, cannot be told | 220 | 213 |
| built from pieces by main's live code, on the list | 163 (not yet listed) | 163 |
| dev only, typed (tpl_year 1,199 and 59 of 12 code variables) | 1,258 | 0 |
| dev only, built from pieces | 10 | 0 |
| not in main's live dist and not explained | 1,431 | 0 |

### Sizes of the live build

| | main | the stack before | now |
|---|---|---|---|
| cold open, whole, KB gzip | 796.97 | 991.72 | 870.54 |
| the app core's part, KB gzip | 556.89 | 749.20 | 627.48 |

Precache: 50 files, the largest `reading-content-*.js` 1,038.22 KB (the line is 2,048 KB). Start-up load 808.14 KB raw (limit 900). Dev build: the app core's part 781.06 KB gzip, 52 files precached.

### Miss lines of a dev build (S4), counted with no browser

At load 306 before, 0 after. Over the five runs of the kit 6,381 before (4,919 addresses), 0 after. No value changes.

### S1: the typed copies, each read in the source

- `code.archetypeSchema.ELEMENTS`: `depthResolve.js:32` STEM_EL, `chaptersResolve.js:54` (and `:60`: the engine's name set as a Life Chapters word), `BlueprintFigures.jsx:23` NAME, `EnergyJourney.jsx:24` EL_NAME.
- `code.k2.K2_FUNCTIONS`: `chaptersResolve.js:62` (and `:64`), `ChaptersViews.jsx:26` FNI, `FnMark.jsx:22` FN_KEY and `:23` FN_SPLIT, `RunSequence.jsx:129`, `V5Views.jsx:202`, `ReadingDayMasterCard.jsx:88`.
- `EnergyJourney.jsx:24`, `RunSequence.jsx:129` and `V5Views.jsx:202` were not in the check's list: found by a search. Lock bases written by `lockBase.mjs --write`: the same ten hashes as before cb50ae6d. The md twins hold 8,804 editable words, 10 fewer.
- Not judged: older dashboard files that key a list by the five element names (`ElementalDrawScreen.jsx:25`, `CodexScreen.jsx:26`, `YearPage.jsx:76`, `UpgradeModal.jsx:479`, `consultantPayload.js:21`). The lock is on either way.

### Gates and proofs on 37779ec7 (`gates-w2.log`, `proofs-final/`)

- Map steps write 0, map check, content check, md check, lock check: exit 0. eslint 0 errors 91 warnings. `npm run check` exit 0 (loader test 42 checks, self test 46 tests). Both builds exit 0 with strict `sizes`. Tree clean.
- Kept builds: `scratchpad/W1/dist_w2_live` (334 files, sha1 19db42ca312724a4f898edd1752531456ea648af), `scratchpad/W1/dist_w2_dev` (339 files, sha1 9172dc1a148a2f5bb02e71df0417ad0f1899dd8f). Dev markers in the live build: 0 files.
- Value proofs, all 0 differences against main (`work/28/W1/scripts/proof3-on.sh <head> <log dir> <scratch dir>`): G1 exports 72 of 72 and byte for byte, resolvers live and dev byte for byte, G2 values 117 cases byte for byte, keys 74,815 checks, wide run 600 plain, 600 unwritten and 3,000, G3 values, jproof against the stack before G3, frames 718 asked.
- jproof against main prints FAIL as it did for the merger: it names G1's 5 units, which are not of the J list. Expected.
- Content units: the whole of the head is the stack's 8,733 units, the same digest. Station files: 22 differ from the stack, every difference a seal, a leaf of the record, a lock note or a count line (`scripts/station-words-same.mjs`, 0 named).
- Kit scripts changed to read the content whole: `W1/scripts/proof1-content-units.mjs`, `G3/scripts/jproof.mjs`. New in the kit: `proof3-on.sh`, `frames.mjs`, `live-words-in-main.mjs`, `live-words-explained.json`.

## Part 7: the six should fix of the second check

In `scratchpad/wtP7`, one commit (6388ec45) on the merged stack of wave 1 (8cb8ac27). Two files: the tool and its self test. No file under `src`. Both builds are the stack's to the byte, the tree hashes are the recorded ones (`gates-part7.log`). `CAPTURE_LOGIC` stays 6: the code that walks is byte for byte part 6's, so the jobs the part 6 tool walked are read back by the part 7 tool (`scripts/part7-on-part6-captures.out.txt`).

| Item | What it became |
|---|---|
| 1 | A control is used only when its dist digest is A's, both recorded, and it is not the folder of A or B. Any other control is refused: `compare` fails, says why, and sets nothing aside. |
| 2 | A control of another scope (cases, tiers, routes, depth, deep, cap) is refused the same way. |
| 3 | The last line counts the screens set aside, by kind, and then reads "✓ BUT READ: N screens set aside", never a bare tick. |
| 4 | A run with no record of its capture logic fails `compare`. `--allow-no-record` holds it, with a loud line and "NOT a proof" on the last line. |
| 5 | The code that walks stands between four marks in the tool (the cases, the starts, the page library, the walking functions of capture). The self test pins its sha1 to `CAPTURE_LOGIC` 6: a change of it with no bump turns `npm run check` red. `meta.json` names the tool that walked (`tool_sha1`, `walked_by`), and the plan names a job walked by another tool. |
| 6 | A job with a route that stopped or did not open is not kept, and a kept one is not read back: the same command walks it again. |
| Notes | The never list is tested by its own words (11 labels kept from a tap, 7 not). Placeholders, field values and the clearing of sessionStorage stand in the pinned walk code: taking one out is red. Every screenshot that differs is listed, with the control's count beside it. An app core chunk that is not found warns and no longer fails the build. An optional start absent in a job is absent for that job alone. |

Self test: 41 tests. 16 fail on the part 6 tool. Ten faults put back one at a time each turn it red (`scripts/part7-selftest.out.txt`).

Left: the capture's own exit 1 on a route that will not open is not shown by a run. It needs a browser, and no build at hand has such a route. It stands on `faultsOf`, which the tests hold through `compare` and `check`. Not done because it is under `src`: letting `optional` alone silence a miss in the loader.

The gate's compare with the part 7 tool, on captures the part 6 tool made:

    cd <scratchpad>/wtP7/Elementum_App
    node tools/qa-words-same.mjs check <A>            (and B, and the control: whole and sound, no browser)
    node tools/qa-words-same.mjs compare <A> <B> --control <C> --lines all

The control must be a second walk of A's dist (the same bytes, another folder) with the same flags as A. No flag is needed for captures of part 6: they hold capture logic 6 and their digests.

## Part 6: what each finding of the check became

All in `tools/qa-words-same.mjs` unless a file is named. Tests with no browser: `tools/qa-words-same.selftest.mjs`, 22 tests, all pass on part 6, 14 of 16 fail on the tool of part 5 (`gates-final.log`).

| Finding | What it became |
|---|---|
| M1 | With `--control` a difference is set aside only when the control holds the screen and B reads what the control reads. A screen in one run only is set aside only when the control shows the presence B shows. Each screen set aside is printed by name with the three reads. "The Oak" against "The Elm" ends red in both of the checker's cases. |
| M2 | A route asked for and not walked, and a walk that stops, end the capture with exit 1, named in `meta.json` (`not_opened`, `stopped`) and on the last lines. `compare` and the new `check <dir>` fail on a route with 0 screens. `compat-reveal` opens on the dev build: 21 screens, the pages `compat.reveal`, `compat.fit.*`, `compat.meas.*` met. |
| M3 | A job file holds a record: `CAPTURE_LOGIC` (6, bumped by hand), the digest of the dist (every file and its sha1), the case, its day and birth, the tier, the routes, the depth, the cap. It is read back only when all match. A job with no record is walked again. The capture says which jobs it read back and which it walked, and why. `capture --dry` prints that plan with no browser. |
| S1 | The taps the cap left untried are counted for each route and tier and printed by the capture, `compare` and `check`. The cap stays at 120: see the cost below. |
| S2 | Printed for every run, always: the map pages with a test, how many a screen met, and the list no screen met. Two new starts: `dm-change-note` (the note seeded as the store seeds it, on both builds) and `upgrade-welcome` (the Welcome to Seeker screen, which reads the archetype name. A dev hook is its only door, so the live build cannot walk it and every summary says NOT WALKED). The last line names the scope. |
| S3 | `placeholder` and the value of a field are read into the labels. |
| S4 | Each label the never list keeps from a tap is logged once a route and listed in the summary. The list matches whole words in a label of 60 characters at most, so a card whose reading line holds "reset" or "send" is opened. When a share button is among them the summary says the share card's status lines are read on no screen. |
| S5 | `compare` fails on two runs with no screen, with no screen in common, or of different capture logic. A capture with a stopped route exits 1. |
| S6 | `sizes` fails when a file `index.html` names or a chunk imports is not in the dist, and when the start-up load is empty. It runs after every `npm run build` (`postbuild` in `package.json`, with `--no-content-yet`): the build gate. It prints the cold open load of the app core. |
| S7 | `tools/qa-reading-content.mjs`, in `npm run check`: all 8,710 units come back through `unit()`, the 233 out of reach units, eight kinds of miss, the fill-ins, the early slice against the whole file, frozen content. 29 checks. `readingContentCore.js` takes `onMiss`: the two doors write a miss to the console in dev builds unless the caller passed `missing` or `{ optional: true }`. |
| Pixels | `compare` prints, for each screenshot that differs, the pixels, the share of the frame and the box that holds them, the largest first. `--lines <n>` or `--lines all`. Pixels are read, not gated (`work/28/MERGE.md`). |
| Notes | sessionStorage is cleared with localStorage. A wait that ran out is marked on its screen (`wait_ran_out`). `compare` prints each run's tool and capture logic. `--par` is two at most. |

The cold open load (the start-up load, then the app core and all it imports statically), from `sizes`:

| Build | App core's part, gzip | Whole cold open, gzip |
|---|---|---|
| main and L0, live | 556.89 KB | 796.97 KB |
| main and L0, dev | 709.05 KB | 949.38 KB |
| G1's stack, live (`scratchpad/G1/dist_g1_live`) | 842.88 KB | 1,085.23 KB |
| G1's stack, dev | 995.02 KB | 1,237.57 KB |

The watchdog of `App.jsx` (30 s) is sized by its comment for about 730 KB gzip. `sizes` warns over that and does not fail.

The small walk that shows the tool still walks (through the slot, `scratchpad/L0b/p6/`): dev, c08 Free, five routes: 81 screens in 163 s, exit 0. The same command again: the job read back, 0 s. `app-reading` on dev: 120 screens in 264 s, 159 taps left at the cap, five labels never tapped. Live: 39 screens in 71 s, `upgrade-welcome` named not walked.

Left as it was:

- The cap of 120. On the dev walk of c08 as Free it leaves 663 second level taps untried on three routes. Each is one screen or more at about 2 s: at least 22 minutes more for one tier of one build, on a walk of about 30. Raise it for a batch with `--max-states`.
- The never list still keeps a short card line such as "Forget the plan" from a tap. It is now named in the log.
- A dynamic `import()` of the loader in a first screen is seen by `sizes` alone, not by eslint.
- The one-shot timers of 1.4 to 3.3 s that the checker names as a source of pixel noise are still not waited for.
- `work/RULES_FOR_BUILDERS.md` does not yet name `sizes` among the gates. `npm run build` now runs it.

## Part 5: two more holes under heavy load

Found in L0's own dev proof (above). A tap that shares or saves an image is never made now, since the card's status line comes and goes by its own clock. A scroll anywhere on the page counts as a change, so a wheel picker is read when it has stopped.

## Part 3: why the tool changed

Two passes of the baseline were taken beside other work and read screens too early. Found by scan and by walking the same jobs again:

1. The app's loading screen kept as the start of a route, which cut the route's walk to one screen. Second pass: live 38 screens in 23 of 76 jobs, dev 64 in 34 of 66.
2. A navigation still held: the address had changed, the old screen was still shown. Live 20 screens, dev 9.
3. A page that had no processor time for longer than the quiet wait: the Consultant's greeting missing. No scan finds this kind.
4. A 400 ms timer of the app against the tool's 350 ms wait: the minutes left of the Reading catalogue missing. A race on any machine.

A still screen now also needs: the loading screen not on, the words changed after a tap that changed the address, the page's own time passed (timer beats and idle turns), no one-shot timer of up to a second waiting, no request in flight. A screen read too early is marked, its job walked a second time, and never kept if it is still there. Read back and compare refuse such a run.

Proof on a loaded machine (load average 21 to 25, nine pages on four cores): six jobs walked three times. First form against final form: 1,582 of 1,582 screens the same words. Old pass against new on the same jobs: `c06 free` 56 screens before, 224 now. The guards cost no time (1,195 s before, 1,202 s after).

## L0's own proof

Scope, cut to finish under the machine's limit of two browser slots: the case c08, every route, the deep walk, screenshots. Three tiers on live, Free on dev. The four quick cases are about 5,700 screens a capture on live and 8,700 on dev, about five hours for four captures at two pages.

Live (`proof-live.out.txt`): main's build against L0's, the same bytes, walked with the tool of part 3.

- Text: 1,628 of 1,628 screens the same byte for byte, none in one run only, none read too early.
- Pixels: 1,245 screenshots the same file, 280 more with no pixel over the threshold, 103 with pixels that differ (most 1,982 pixels, 0.60% of the frame, median 237). The builds are the same bytes, so this is the walk's own pixel noise. The tool's compare exits 1 on it (see the weak points).

Dev (`proof-dev.out.txt`): main's own dev build at 89a9b502 against L0's at 3c5bd04d, the same bytes, walked with the tool of part 5, c08 as Free (every route once, the deep walk).

- Text: 937 of 937 screens the same byte for byte, none in one run only, none read too early, no wait ran out.
- Pixels: 801 screenshots the same file, 79 more with no pixel over the threshold, 57 with pixels that differ (most 563 pixels, 0.17% of the frame).

Before part 5, for the record: the first dev walks (c08 Free and Seeker, the builds of 8f806eee, the tool of part 3, at load average 26 to 33) gave 1,730 of 1,738 screens the same. The 8 that differed on the same bytes were the share card's status line (6) and a year wheel still turning (2). Part 5 closes both.

Planted break (`scripts/planted-word.out.txt`): one word changed in a scratch live build (`archetypeSource.js`, "The Oak" to "The Elm"), walked for c08 Free. Compare exits 1 and names 219 screens (reveal 95, app-reading 58, app-daymaster 58, compat-reveal 6, app-manual 1, app-pillars 1). Each differs only through the planted name.

## What is weak or not done

- The dev proof of part 5 did not walk `compat-reveal`, though this summary said every route: the check found it. Part 6 opens it. The whole c08 proof was not walked again with the tool of part 6: the merged stack of wave 1 is walked whole with it.

- The pixel rule. Two walks of the same bytes differ in pixels on about 6% of screenshots, up to 0.6% of the frame (live 103 of 1,628, dev 57 of 937). The tool's rule (a screen passes when it differs no more than its own control) calls those over, and the next batch would meet the same on other screens. Ruled in `work/28/MERGE.md`: pixels are read, not gated. Part 6 prints the box of each difference.
- The baseline's third pass stands at 0 of 81 on each build. The pinned worktree `scratchpad/wt23cap` stands at part 6 (3dac6f2f, tool sha1 2ea77e41, capture logic 6). The director starts it with `scratchpad/L0b/run_baseline3.sh 2`. Its closing (`check`, the index, the README) is a later step.
- The live proof was walked with the tool of part 3. Part 5 only takes taps away and waits longer.
- Nine waits for a still screen ran out at 9 s in each live walk (the same nine in both). Their screens are read as they stood.

## How to use the tool (for every later batch)

**The only way to run a capture** is through the machine's slot wrapper, one capture after another. The tool holds `--par` to two.

    bash <scratchpad>/capture-slot.sh node tools/qa-words-same.mjs capture --dist <dist> --out <dir> --cases c08 [--tiers free] [--routes <id,id>] [--port <free port>] [--label "..."]

Never start a capture, Playwright or Chromium any other way. The container ran out of memory on 9 December with about 150 browser processes of several agents.

A batch's proof, for the live build and the dev build each:

    capture main's build       -> A
    capture main's build again -> C   (the control)
    capture the batch's build  -> B
    node tools/qa-words-same.mjs compare A B --control C [--vars <variable ids>] [--lines all]
    node tools/qa-words-same.mjs check <dir>           (a kept capture, no browser: whole and sound or not)
    node tools/qa-words-same.mjs capture ... --dry     (what would be read back and what walked, no browser)
    npm run build                                      (runs sizes after the build)
    node tools/qa-words-same.mjs sizes <dist>          (no flag once a screen reads the loader, from the worktree the dist was built in)

How to read it:

- Exit 0 of a capture: every route asked was walked, no walk stopped, no screen was read too early. Exit 1 names what was wrong on the last lines.
- Exit 0 of `compare`: the same words on the scope the last line names, and on nothing else. Read the lines above it: the taps the cap left untried, the labels never tapped, the starts not walked, the map pages no screen met.
- A screen set aside as noise is printed with the three reads. Read them. A word that comes and goes is a finding.
- A, B and C take the same `--cases`, `--tiers`, `--routes` and depth, and the same tool.
- A kept job is read back only for the same dist, scope and capture logic. A rebuilt dist is walked again by itself.
- Whoever changes how the walk taps, waits or reads bumps `CAPTURE_LOGIC` in the tool.

What a walk costs with the tool of part 6: about 0.5 screens a second for one page (dev 81 screens in 163 s, 120 in 264 s. Live 39 in 71 s). c08 at one tier is about 650 screens on live (about 22 minutes) and about 960 on dev (about 32 minutes). c08 at three tiers at two pages: about 35 minutes on live and 50 on dev for one capture. A, B and C for both builds: about 4 hours of slot time. Cut it with `--routes` to the routes the batch touches, the same list for A, B and C.

The walks kept from parts 3 and 5 (`scratchpad/L0b/proof/`) hold no record and another capture logic: the tool of part 6 does not hold them against a new walk.
