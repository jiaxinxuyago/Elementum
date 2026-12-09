# B26 L0: the loading rails and the proof tool (summary, 9 December 2026)

Frozen in `scratchpad/wt23b` as five local commits on origin/main df1da2a0 (B32 landed, notes only after it). Not pushed. The gates and proofs below were run on the same five parts at 89a9b502 (head 3c5bd04d then): no file outside the notes differs between the two (`git diff 3c5bd04d 9189dd6a` is empty outside ComparativeAnalysis).

| Part | Commit | What |
|---|---|---|
| 1 | 2ee9a1c8 | The loading rails: the content file in a chunk of its own, the early slice `reading-content.eager.json` (the ten archetype names), `readingContentCore.js` and `readingContentEager.js`, the size guard and the slice in `build-reading-content.mjs`, the eslint guard for the first-paint files. |
| 2 | 463e2c0a | `tools/qa-words-same.mjs`: capture, compare, sizes. |
| 3 | 2ebfcddc | The tool reads no screen too early on a loaded machine. |
| 4 | 947d77a6 | G1's chunk rule in `vite.config.js`, and `sizes` sees a content file pulled into another chunk. |
| 5 | 9189dd6a | The tool never taps a share of the card, and a scroll is a change. |

The ledger of every step is `PROGRESS.md`. Evidence files are named below.

## What differs in the bundles

Nothing. No screen reads the loader or the early slice yet.

- Live build of 3c5bd04d against main's own build: 334 files, 0 differ. Dev build: 338 files, 0 differ (`gates-final.log`).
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

## Gates on 3c5bd04d (`gates-final.log`)

Four map steps (the third writes 0), `build-reading-content.mjs --check`, `sync-md-to-station.mjs --check`, eslint 0 errors and 91 warnings, `npm run check` exit 0, `npm run build` exit 0, worktree clean after the tools, `sizes --no-content-yet` green on both builds.

The rails' own proofs, run again on the rebased tree (`scripts/rails-proofs-rebased.out.txt`): the slice holds exactly the ten names the first screens show, a word changed in the slice by hand fails `--check`, a missing slice fails it, the guard warns at a lowered line, the eslint guard stops a first-paint file that imports the loader.

## Part 4: the fault G1 found (`scripts/part4-chunk-rule.out.txt`)

Under the old `manualChunks` function, a module of the `content` chunk that imports the loader pulled the content file into `content`, and the first screens loaded all of it. Scratch probe (never committed): `k2.js` reads the loader, `WelcomeScreen.jsx` reads the early slice.

- Old rule: `content-*.js` 2,688 KiB, start-up load 3,492 KiB. The `sizes` of part 3 said green. The new `sizes` says red on four counts.
- New rule: `reading-content-*.js` 1,427 KiB alone, start-up load 805 KiB, green.

`sizes` now fails when the content file (known by its digest) rides outside a chunk named reading-content, when no such chunk exists, when the start-up load holds the content file or passes 900 KiB raw, and when a precached file passes 2 MiB. A build in which no screen reads the loader (main and L0 today) passes only with `--no-content-yet`. Every batch from R1 on runs `sizes` with no flag.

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

- The pixel rule. Two walks of the same bytes differ in pixels on about 6% of screenshots, up to 0.6% of the frame (live 103 of 1,628, dev 57 of 937). The tool's rule (a screen passes when it differs no more than its own control) calls those over, and the next batch would meet the same on other screens. It needs a line for each route (the control's largest difference there) or a budget. Not changed in L0, so the baseline keeps one version of the capture code. A ruling is needed.
- The baseline's third pass stands at 0 of 81 on each build: the 4 live and 3 dev jobs walked before part 5 were set aside (`scratchpad/L0b/baseline3_old_tool/`), so the whole baseline has the capture code of part 5. The pinned worktree `scratchpad/wt23cap` stands at 3c5bd04d. The director starts it with `scratchpad/L0b/run_baseline3.sh 2`. Its closing (scan, index, README) is a later step.
- The live proof was walked with the tool of part 3. Part 5 only takes taps away and waits longer.
- Nine waits for a still screen ran out at 9 s in each live walk (the same nine in both). Their screens are read as they stood.

## How to use the tool (for every later batch)

**The only way to run a capture** is through the machine's slot wrapper, with `--par 2` at most, one capture after another:

    bash <scratchpad>/capture-slot.sh node tools/qa-words-same.mjs capture --dist <dist> --out <dir> --cases c08 --par 2 [--routes <id,id>] [--port <free port>] [--label "..."]

Never start a capture, Playwright or Chromium any other way. The container ran out of memory on 9 December with about 150 browser processes of several agents.

A batch's proof, for the live build and the dev build each:

    capture main's build      -> A
    capture main's build again -> C   (the control)
    capture the batch's build -> B
    node tools/qa-words-same.mjs compare A B --control C [--vars <variable ids>]
    node tools/qa-words-same.mjs sizes <the batch's dist>          (no flag once a screen reads the loader)

Rules that keep the proof sound:

- A, B and C take the same `--cases`, `--tiers`, `--routes` and depth. A run with fewer routes meets screens the full run had already met elsewhere, and the keys no longer match.
- Run from a worktree whose tool does not change while a capture runs. Every capture can be run again with the same command: finished cases and tiers are read back from `jobs/`.
- Exit 0 of a capture means no screen was read too early. Exit 1 names the jobs: run the same command again.
- `--vars` lists the pages that draw the batch's variables and how many screens of each run met them. A page no screen met is not proved.
- Text is the gate: every screen the same byte for byte, none in one run only. Read the pixel lines with the note above.

What it costs: about 0.5 screens a second for one page. c08 at one tier is 490 to 640 screens on live (16 minutes) and 800 to 940 on dev (27 to 30 minutes). c08 at three tiers at `--par 2`: about 30 minutes on live and 45 on dev for one capture. A, B and C for both builds: about 3.5 hours of slot time. Cut it with `--routes` to the routes the batch touches, the same list for A, B and C.

Kept walks of main's bytes: `scratchpad/L0b/proof/main_dev5` and `l0_dev5` (dev, c08 Free, the tool of part 5), `main_live` and `l0_live` (live, c08 at three tiers, the tool of part 3). A batch walks its own A and C with the tool of part 5: the taps differ from part 3's.

Parallelism: the tool itself reads the same words at load average 21 to 25. The limit is the machine's memory, not the tool: two slots, two pages each.
