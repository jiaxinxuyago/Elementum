# The baseline of main before B26 (for B31, the full QA sweep after the migration)

**State on 9 December 2026: NOT TAKEN YET. Do not compare against this folder until this line is gone.**

The baseline is a capture of main's live and dev builds at the app code of 65e06e30 (the last app commit before B26), made with `tools/qa-words-same.mjs`: 27 invented cases at Free, Seeker and Advisor (81 jobs for each build), every route of App.jsx FLOW and the compatibility reveal, one tap from each route's start, one more level for the four quick cases.

## The passes

| Pass | Tool | What happened | Where it is |
|---|---|---|---|
| First, 7 to 8 December | sha1 d540e23e (L0 part 2 as first committed) | Whole (live 22,671 screens, dev 27,153), but 71 live and 107 dev screens were read on the app's loading screen, which cut those routes short. | `old/{live,dev}-firstpass.screens.json.gz` and `.log.txt`, for the record only |
| Second, 8 to 9 December | sha1 c056b297 (commit 30f4d9a1) | Stopped at 76 live and 66 dev jobs of 81: the same fault again (live 38 screens, dev 64), and 20 live and 9 dev screens read with a navigation still held. | `old/{live,dev}-secondpass.screens.json.gz` and `.log.txt`, for the record only |
| Third | sha1 2ea77e41 (L0 part 6, commit 3dac6f2f, capture logic 6), one version for every job | Not started. 4 live and 3 dev jobs walked with the capture code of part 3 were set aside so the whole pass has one version. | to be written to `live/` and `dev/` |

Nothing under `old/` is a baseline. The `meta.json` files in `live/` and `dev/` are still the first pass's until the third pass ends.

## How the third pass is run

From the pinned worktree `scratchpad/wt23cap` (3dac6f2f, never rebased), on the dists `scratchpad/L0/dist_main_{live,dev}` (built from a4866519, whose app code is 65e06e30's), live then dev, each through the machine's slot wrapper:

    setsid nohup bash <scratchpad>/L0b/run_baseline3.sh 2 > /dev/null 2>&1 &

A copy of the script is in `work/23/scripts/run_baseline3.sh`. It can be run again after any stop: finished jobs are read back. It has ended when `scratchpad/L0b/baseline3_dev.log` ends with `dev exit N`. Exit 0 on both builds means every job is kept, every route asked holds a screen, no walk stopped and no screen was read too early. Each kept job holds the record of what it was walked on (capture logic, the digest of the dist, the routes), and is read back only when that record matches.

The walk of part 6 also opens three starts that are no route of their own: the compatibility reveal (on the dev build too), the Day Master change note, and the Welcome to Seeker screen (the dev build only: the live build has no way to it, and the capture says so).

## The closing, still to do when the pass has ended

1. Scan both captures with no browser: `node tools/qa-words-same.mjs check <work/23/baseline/live>` and the same for `dev`, from `scratchpad/wt23cap/Elementum_App`. Exit 0 on both. `scripts/baseline-check.mjs` counts loading screens on its own, as a second look.
2. Store the index: `screens.json.gz` in `live/` and `dev/`, with `meta.json` and `log.txt`. Screenshots (the four quick cases) and `jobs/` stay on the machine, out of git.
3. Write this README again with the counts.
