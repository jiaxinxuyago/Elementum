# The baseline of main before B26 (for B31, the full QA sweep after the migration)

Taken on 7 December 2026 by the builder of B26 L0, at the app code of 65e06e30 (the last app commit before B26). The builds were made from origin/main a4866519, whose app code is the same as 65e06e30's (`git diff --stat 65e06e30 a4866519 -- Elementum_App` is empty).

- `live/`: the live build (no VITE_DEVTOOLS), as elementum.life serves it.
- `dev/`: the dev build (VITE_DEVTOOLS=1, DP2 on), as the dev link serves it.

Each holds `meta.json` (scope, the build; its `seconds` count only the last part, the capture was resumed after two restarts of the machine), `screens.json.gz` (every screen: its key, text, labels, address, reader, sheet, the map pages its test meets, and the screenshot file), `log.txt` (route walks stopped at the cap of 120 screens, screens the walk could not reach again, the waits that ran out), and `shots/` (screenshots of the four quick cases, 390 x 844 at 1x: 5,465 live, 8,549 dev, about 2.5 GB, kept on this machine and out of git by `.gitignore`).

Counts: live 22,671 screens, dev 27,153 screens.

Not reached: on the dev build the scripted compatibility reveal (the friend's birth steps there have other buttons), so the compatibility readers of the dev design are not in the dev baseline. The deep walk of the quick cases stopped at the cap of 120 screens in reveal, app-reading and app-daymaster (log.txt).

Taken with `tools/qa-words-same.mjs` as committed in B26 L0 part 2 (sha1 d540e23e72d8681567108570d04edc08f134c176, commit 54eef867 after the rebase on df0f7ed6), default scope: 27 invented cases, Free, Seeker and Advisor, every route of App.jsx FLOW and the compatibility reveal, one tap from each route's start, one more level for the four quick cases.

Compare any later build against it with the same tool and the same default scope:

    node tools/qa-words-same.mjs capture --dist <dist> --out <dir>
    node tools/qa-words-same.mjs compare ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/23/baseline/live <dir>

(run from Elementum_App, with the path to the baseline written from there; the dev build likewise against `baseline/dev`). A screen whose words or picture changed on purpose after 65e06e30 shows as a difference: B31 reads each one.
