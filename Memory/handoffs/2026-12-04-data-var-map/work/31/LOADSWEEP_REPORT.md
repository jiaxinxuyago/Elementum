# B34: the load sweep, report

10 December 2026. Report only. No app code changed, nothing committed, pushed or deployed.

## Answer

Every build loads every reading word, every image and every icon on every page the sweep reached. On 33 914 screens across six builds there is no finding of any kind: no loader miss, no `{token}`, no undefined, null, NaN or [object Object], no slot that A fills and B or C does not, no failed image, no `<img>` with naturalWidth 0, no CSS or SVG image that does not load, no `<use>` with no target, no icon that draws nothing, no console error of the app, no page error.

So there is no regression of the B26 database switch and no older fault. The visible text of every screen of B and of C is byte for byte the text of A on the same chart, tier and step (7 399 screens dev, 1 804 live, each pair).

The missing images the owner saw on dev.elementum.life are not in any build. They came from the dev site's service worker art cache (work/31/IMAGES.md), which stored the Cloudflare Access sign-in page under the art's URL. That fix landed in 2a874e77 (`Elementum_App/vite.config.js:190-200`, cache `elementum-art-v2`, only a 200 is kept). The sweep blocks service workers, as the capture tool does, so it sees what each build serves and not what a poisoned cache serves.

## The proof that the checks catch a fault

A copy of dev B (`scratchpad/B34/dist_fault`) with one image file removed (`/backgrounds/bg-onboarding-04-quiet-paper.png`) and one symbol id renamed (`jny-el-wood` to `jny-el-wooX` in the journeyDefs chunk). Two charts (c08, c13), tier Free, 499 screens. Both were reported:

- the image: request 404 (135 times), `<img>` complete with naturalWidth 0 on the first run steps (20), CSS background that does not load on the Almanac hub and the welcome back screen (4)
- the icon: `<use href="#jny-el-wood">` with no element of that id (3 834 uses, visible and hidden), and the icon draws nothing (204, the wheel node, the five signs of the Naming, the story cards)

Raw: `scratchpad/B34/runs/F-dev`, `scratchpad/B34/fault-findings.json`.

## Coverage

| build | dist | charts | tiers | jobs | screens | pages met of 139 |
|---|---|---|---|---|---|---|
| A dev | `L0b/dist_m2_dev` | 8 | free, seeker, advisor | 24 | 7 399 | 138 |
| B dev | `M2/dist_m2w2_dev` | 15 | free, seeker, advisor | 45 | 13 704 | 139 |
| C dev | `G6/dist_g6_dev` | 8 | free, seeker, advisor | 24 | 7 399 | 138 |
| A live | `L0b/dist_m2_live` | 4 | free, seeker, advisor | 12 | 1 804 | 54 |
| B live | `M2/dist_m2w_live` | 4 | free, seeker, advisor | 12 | 1 804 | 54 |
| C live | `G6/dist_g6_live` | 4 | free, seeker, advisor | 12 | 1 804 | 54 |

- Dev B meets all 139 pages. Dev A and C miss only `almanac.year.unwritten`, which needs the 2025 and 2027 day cases that ran on B alone.
- The rarest pages on dev B: `guidance.chapters.gap` (the no hour chart, 3 jobs), `almanac.year.unwritten` (5), `almanac.year.zodiac.meetings` (the 丙午 birth, 7), `almanac.day.cond.why.2` (9). Every other page was met by 14 jobs or more. Per page counts: `scratchpad/B34/pages-coverage.json`.
- The live builds draw the older design for the readers (no design pass): the run, the energy and function readers, Life Chapters, Stars, the Blueprint, the domains and the Almanac readers have other classes there, so the map's tests (written on the dev design) do not meet them. The sweep still walked and checked every card of the live readers. Not reached on live: the friend's leave dialog and the two tiles of the compatibility reveal (the live friend flow ends elsewhere).
- Charts (invented births, the ids of `tools/qa-words-same.mjs`): dev B ran c08 甲, c10 乙, c06 丙, c16 丁, c01 戊, c02 己, c07 庚, c13 辛, c03 壬, c18 癸, nohour, balanced, meet (born in a 丙午 year), y乙巳 and y丁未 (the same chart on a day of 2025 and of 2027). Dev A and C ran c08, c10, c06, c13, c03, nohour, balanced, meet. Live ran c08, c13, nohour, meet. That is 15 of the 27 charts of qa-words-same (45 of its 81 chart and tier jobs). The list lacked nothing the brief names, so no chart was added. The ten stems are seen, and each element is seen as each of the five functions (read from the function reader of each chart, for example wood as body, order, expression, mind and action).
- Icons seen drawn: the five element signs (`el-*`, `jny-el-*`), the five function signs (`jny-fn-*`), the eight domain signs, the five measure signs (`jny-dm-*`), the tab icons (`tab-*`, `jny-tab-today`), and the sprite's arrows, chevrons, lock, share, spark, close, codex, link, save, receptive, charged and balanced signs. The stem art is the ten stems' painted plates, which load as images.
- The revelation's function cards (`LadderViews.jsx`) were walked as one page among the rest: every card from who to rx, on every chart and tier of every build. No broken image.

## Findings by kind

| kind | findings | regressions of the switch | older |
|---|---|---|---|
| words | 0 | 0 | 0 |
| images | 0 | 0 | 0 |
| icons | 0 | 0 | 0 |
| console | 0 | 0 | 0 |

Lines left out as the harness's own: "Service Worker registration blocked by Playwright" (the sweep blocks them), "[geocoding] searchCities failed: Failed to fetch" and "Failed to load resource: net::ERR_FAILED" for requests off the machine, which the sweep aborts (fonts, the city search). No request to the local server failed.

## The walk, and what it does not show

- Dev builds: the reach recipes through the dev hooks (`__goto`, `__journeyGo`, `__seedCompat`, `__openUpgrade`, `__welcomeSeeker`), the walk of `tools/qa-schema-sweep.mjs`: every card of every reader to the end, every tab of every domain, both Almanac tiles of the day and the month with the workings door, three years with their three tiles, the friend's steps to the leave dialog, the compatibility reveal and both tiles, the hour finder to its result, every chip of the words note, the share card, the Codex entries. The error screen, the ceremony and the recovery sheet through React's own tree, as qa-schema-sweep does.
- Live builds: the same walk by taps (the seal, the Archetype chip, the wheel nodes, the element cards, the depth doors), the upgrade sheet, the welcome back and the ceremony through React's tree.
- Seed, clock and random as `tools/qa-words-same.mjs` does: the birth in localStorage, a mocked account for Seeker and Advisor, 10:00 Shanghai on 7 December 2026, Math.random seeded.
- Three jobs of the live walk missed one tap each under load (a wheel node, the domains door, the seal). They were walked again and are clean. The flaked files are kept in `scratchpad/B34/rewalk/`.
- The sweep serves each dist from its own static server, which answers 404 for a missing file. The Worker answers index.html with 200 for a missing file: the check of `<img>` naturalWidth covers that case too.
- The onMiss lines of the loader reach the console only in dev builds. Dev B and C logged none.

## Files

- Tool: `scratchpad/B34/sweep.mjs` (the walk and the checks), `scratchpad/B34/analyse.mjs` (findings and classing against A), `scratchpad/B34/cmp.cjs` (screen text of a build against A)
- Raw results: `scratchpad/B34/runs/<build>-<kind>/<chart>__<tier>.json.gz`, one a job, every screen with its pages met, words, slots, images, icons. `scratchpad/B34/findings.json` (all builds), `scratchpad/B34/analyse.out`, `scratchpad/B34/run_all.log`
- Progress and resume: `scratchpad/B34/PROGRESS.md`
