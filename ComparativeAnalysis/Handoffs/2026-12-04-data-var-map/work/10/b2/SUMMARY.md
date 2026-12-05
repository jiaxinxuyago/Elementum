# Dev-link fixes, batch 2: F17 and B23

Written by the director from the builder's final report (the builder's tool refused to write a report file), 5 December. The builder's ledger is `PROGRESS.md`, the full diff `code.diff`, the proofs the files beside this one.

Built on top of the first batch (local commit `ab3f148` in the worktree `wtH`), uncommitted. Nothing committed or pushed.

## Not done
- Nothing of the brief. The batch has not had its buddy check.

## F17: the Mentor's privacy notice (owner Q24)
- `AIConsultantScreen.jsx` lines 273 and 274: one string, `your chart and ${DP2 ? 'your messages' : 'life context'} are sent to our AI provider (Anthropic)`. A first try in three pieces of text moved 522 pixels on the live build. It was rewritten and every proof redone on the final code (`live/cmp_live_first_try.txt` keeps the first result).
- What the request carries under DP2: `context` (the chart reading only: no Self-Report, email, account id, birth place, gender, birth date field, name or token) and `messages` (the last 12 turns). The worker passes only its charter, the context and the messages on. So the new words are true.
- Live build: today's words, pixel identical. Dev link: the new words. Dev link "before" view: the old words, which are true there because that view still sends the Self-Report. Proof: `f17/F17_results.txt`.

## B23: no dev bar code in the live build (owner Q21)
- No run-time switch exists: `IS_DEV_TOOLS` reads only `import.meta.env`, fixed at build time. Nobody loses anything.
- `App.jsx` lines 70 to 73: `DEVTOOLS_BUILD` (build time), and `DevBar` is a lazy import only when it is true. The render and the `window.__screen` effect also check it. `vite.config.js` unchanged: its guards now find nothing to remove.
- Live build, (a) 27 routes, Free and Advisor: 54 of 54 screens pixel identical, texts identical, the Mentor request byte identical (`live/live_screens_A_vs_B2.txt`). (b) 335 files before, 334 after: `DevBar-*.js` gone. Unminified and with chunk names taken out, 21 of 24 changed files hold the same code. The 3 that differ: `index.js` (the dev bar import, the `__screen` line and two names exported only for it), `AIConsultantScreen.js` (F17), `sw.js` (order of entries). No dev bar name in any live file. 63,928 bytes smaller. (c) One character of the map's JSON changed: 334 of 334 live files keep name and bytes (before B23: 25 of 335 changed). `live_map_one_character.txt`.
- Dev link build (`VITE_DEVTOOLS=1`, vite preview): only F17 changed in code. The dev bar walk gives the same 17 results before and after: Chart and Schema tabs, Jump to Screen 25 of 25, the map loads only when the Schema tab opens, 7 pages named, Axes 133, Flags view, the "before" view on and off with 0 page errors. Same on the dev server. Precache: 53 and 53 on the dev link, 52 and 52 live, the same files. `devbar/devbar_walk_results.txt`, `precache_before_after.txt`.

## Gates on wtH
eslint exit 0 (the same 90 warnings as `ab3f148`), `npm run check` exit 0, journey sweep 17 of 17, schema sweep short form 22 pass 0 fail, all builds exit 0.
