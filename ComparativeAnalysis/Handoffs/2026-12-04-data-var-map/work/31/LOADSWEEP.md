# B34: the load sweep (the director, 10 December, owner Q46)

Goal: prove the app loads every reading word, every image and every icon on every page after the database restructure, and find every place it does not.

## Builds (static, serve with `npx vite preview --outDir <dist> --port <p> --strictPort` from `scratchpad/wtPush/Elementum_App`)
- A, before B26: `scratchpad/L0b/dist_m2_live`, `scratchpad/L0b/dist_m2_dev`.
- B, main now (waves 1 and 2): `scratchpad/M2/dist_m2w_live`, `scratchpad/M2/dist_m2w2_dev`.
- C, main plus wave 3 (held): `scratchpad/G6/dist_g6_live`, `scratchpad/G6/dist_g6_dev`.

## Reach every page, not only what a tap walk finds
- `Reading/Database/datamap/pages.json` lists 139 pages, each with a `reach` recipe (`__goto`, `__journeyGo`, taps) and a `test`. Drive every page by its recipe. The tap walk of `tools/qa-words-same.mjs` missed the revelation's function cards, so it is not enough alone.
- Inside each page, step through every card, sheet, tab and "next" it holds, to the end.
- Charts: invented birth data only, never a real person's. Enough charts that every one of the ten Day Master stems, every element as each of the five functions, a no-hour chart and a balanced chart are all seen. The case list of `tools/qa-words-same.mjs` (81 cases) is a start: say which it covers and add what it lacks.
- Tiers free, seeker, advisor. Live and dev builds. Fixed clock and seeded random as the capture tool does.

## Check on every screen
1. Reading words: no loader miss (dev builds log misses from `readingContentCore.js` onMiss to the console: capture every console line), no `{token}` left, no "undefined", "null", "NaN", "[object Object]", no slot empty on B or C that A fills.
2. Images: every image request that fails or 404s, every `<img>` with `complete && naturalWidth === 0`, every CSS `background-image` URL that does not load, every SVG `<image>` that does not load. Record the URL the page asked for.
3. Icons: every `<use href="#id">` whose id has no element in the document, every icon `<svg>` that draws nothing (empty bounding box), the five element signs, the stem signs, the tab icons, the journey sprite (`#jny-*`, `#el-*`, `#tab-*`).
4. Console errors and page errors.

## Classify
- Each finding: page id, chart, tier, build, what is missing, the asked path or key, and whether A has it right (a regression of B26) or also wrong (older).
- For each regression: the commit and the line that builds the wrong value.

## Rules
- Do not fix app code in this pass. Report. The director rules on each fix.
- The tool you write goes in `scratchpad/B34/` (not in the repo until the director says), and its report in `work/31/LOADSWEEP_REPORT.md` with the raw results in `scratchpad/B34/`.
- Machine: 4 cores, shared with two browser captures on ports 5280 to 5520 and an investigator on 4300 to 4320. Use ports 4400 to 4420. One browser at a time with at most two pages. No foreground sleep. Stop if under 3 GB free disk.
- Never push, never deploy, never run wrangler. Prose plain, no em dash, no semicolon.
