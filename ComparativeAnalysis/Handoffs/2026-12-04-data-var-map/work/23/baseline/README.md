# The baseline of main before B26 (for B31, the full QA sweep after the migration)

Taken on 7 December 2026 by the builder of B26 L0, at the app code of 65e06e30 (the last app commit before B26). The builds were made from origin/main a4866519, whose app code is the same as 65e06e30's (`git diff --stat 65e06e30 a4866519 -- Elementum_App` is empty).

- `live/`: the live build (no VITE_DEVTOOLS), as elementum.life serves it.
- `dev/`: the dev build (VITE_DEVTOOLS=1, DP2 on), as the dev link serves it.

Each holds `meta.json` (scope, time, the build), `screens.json.gz` (every screen: its key, text, labels, address, reader, sheet, the map pages its test meets, and the screenshot file), `log.txt` (screens the walk could not reach again, the waits that ran out), and `shots/` (screenshots of the four quick cases, 390 x 844 at 1x).

Taken with `tools/qa-words-same.mjs` as committed in B26 L0 part 2 (sha1 of the file in `meta.json`'s folder note below), default scope: 27 invented cases, Free, Seeker and Advisor, every route of App.jsx FLOW and the compatibility reveal, one tap from each route's start, one more level for the four quick cases.

Compare any later build against it with the same tool and the same default scope:

    node tools/qa-words-same.mjs capture --dist <dist> --out <dir>
    node tools/qa-words-same.mjs compare ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/23/baseline/live <dir>

(run from Elementum_App, with the path to the baseline written from there; the dev build likewise against `baseline/dev`). A screen whose words or picture changed on purpose after 65e06e30 shows as a difference: B31 reads each one.
