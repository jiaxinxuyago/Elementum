# The reading database restructure: final report (10 December 2026)

For the owner. Every step of Q47 is done: the full QA sweep passed, the image fault is mended and confirmed, the folder cleanup landed. The record of each step is in BACKLOG.md.

## What the app does now
- Every reading word comes from the station JSON through one content file (`Elementum_App/src/content/reading-content.json`, the dev part `reading-content.dev.json`), built for web now and for iOS and Android later. The md twins under `Reading/Database/templates/by_axis/md/` are editable and sync back (`node tools/sync-md-to-station.mjs` in `Elementum_App`).
- elementum.life serves the same bytes as before the night's cleanup (live dist 25ec03ae through every push).

## The QA sweep (B31, B34)
- Load sweep (B34): 33,914 screens over six builds, every page of the map met on dev. 0 missing words, 0 broken images, 0 blank icons, 0 app console errors. A planted fault was caught first, so the checks work.
- Screen by screen against the app before the switch (B31): live 23,906 screens and dev 30,475 screens, every one the same text byte for byte. The few screens that differed on the first pass were timing, and each was walked again on both sides and matched.
- Route sweep on the dev build: 0 page errors, 0 broken images, 0 clipping.

## The missing pictures on the dev link (F20, F21)
- Cause: dev.elementum.life is behind Cloudflare Access. When the sign-in lapsed, the app's offline helper opened the app without asking Cloudflare, so every painting came back as the sign-in page. Not the database.
- F20 (2a874e77) stopped a sign-in page from being stored as a painting. F21 (3bd12c94, dev only) makes every page load on the dev link reach Cloudflare and keeps no painting in a cache. The owner confirmed the pictures load.
- On another device: open https://dev.elementum.life/?signin, sign in, reload once.
- Left: a page already open when the sign-in lapses shows broken pictures until its next reload, which goes to the sign-in page. The dev link no longer opens offline (elementum.life does).

## The cleanup
- Deleted (1bd15c69): `Elementum_App/tools/obsolete/` (5 retired tools), and `Reading/Database/_archive/` but `templates/TEMPLATED/`, kept because four of its files hold retired words in `__ore` (257 words). Git keeps every deleted file.
- B33 (1bd15c69): every file of `00_NAMED`, `00_NEW_AXES`, `00_NO_AXIS` now sits in a plain axis folder (`00_NO_AXIS` became `DERIVED`). 87,748 station strings proved the same. Two index README files with no word were deleted. The guide file `00_AXES.md` stays.
- B9 (50c0caac): the three handoff folders of this work are in `Memory/handoffs/` (this folder, `2026-11-29-pre-beta`, `2026-12-03-content-coverage`), every citation rewritten.
- Every batch was built by one agent, checked by another, and gated (eslint, the checks, the map steps, both builds) before its push. Both deploys succeeded each time.

## Waiting on the owner (nothing here was changed without a ruling)
1. F19: the Mentor's instructions (`Elementum_App/workers/llm/index.js:65`) call 丁 "The Ember". The station and every screen say "The Candle". Which one?
2. "Keep the mix." (`journeyData.js`, the line of an energy on a Balanced chart) and the station's "keep the mix." differ by the capital. Join them?
3. The draft lines in code that show only when a station unit is missing (`depthResolve.js`, `chaptersResolve.js`, `almanacResolve.js`): keep them in code, or remove?
4. A form of the gate name without "Gate" in the station, so code stops cutting " Gate" off the name?
5. `engine/calculator.js` PATTERNS: three older pattern names no screen reads. Delete?
6. The prompt harness's chart reader (`ComparativeAnalysis/Prompts/chart.mjs`) has been broken since before this work (it calls two functions the app no longer has). Repair it as a new item?
7. `tools/voice-audit.mjs` (not a gate) does not read the 29 station files that sit in card folders. Reading them adds 43 findings. Audit them?
8. `_archive/templates/TEMPLATED/` stays for its retired words. Delete it too, with the words then only in git history?

Smaller notes for a later tidy are in `work/CLEANUP.md`.
