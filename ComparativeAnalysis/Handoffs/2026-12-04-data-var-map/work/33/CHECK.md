# F21 check: dev build precaches no page and caches no painting (c5ce1faa)

10 December 2026. Independent check of commit c5ce1faa on `f21-devsw` (worktree `scratchpad/wtF21`), one file `Elementum_App/vite.config.js`. Read only: no repo file changed except this one, nothing pushed or deployed. My own harness `scratchpad/CK33/ck.cjs` (ports 4460 and 4461), logs and dists in `scratchpad/CK33/`, screenshots in `scratchpad/CK33/shots/`.

## Verdict: PASS WITH NOTES

No must-fix. The change does what the brief asks, on the dev build only. The live build is byte for byte the same. Four low notes below.

## 1. The diff
`git diff origin/main c5ce1faa -- Elementum_App/vite.config.js`: two edits, both behind `DEVTOOLS` (`vite.config.js:86`, `process.env.VITE_DEVTOOLS === '1'`).
- `vite.config.js:190` `globIgnores` gains `**/*.html` on the dev build only.
- `vite.config.js:198-214` the painting rule (`elementum-art-v2`, CacheFirst) is spread in only when `DEVTOOLS` is false.
The only other differences between origin/main (ca99e087) and c5ce1faa are notes (BACKLOG.md, work/33/REPORT.md).

Live build, built by me from a `git archive` of origin/main and from the worktree at c5ce1faa:

| build | dist sha1 |
|---|---|
| origin/main live | 25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e |
| c5ce1faa live | 25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e |

`diff -r` of the two live dists: identical.

## 2. The dev dist
| build | dist sha1 |
|---|---|
| origin/main dev | 058e10a30c265bd863b549036713e51fad5324fc |
| c5ce1faa dev | c6795a254ca12fa402eacd2df4115a57de5400bc |

Files that differ (`diff -rq`), every other file identical:
- `sw.js`: precache 53 to 50 unique entries, out are `index.html`, `legal.html`, `paid.html` (the only three html files in the dist). The `elementum-art-v2` route is gone. It imports `./workbox-2a1ff499` in place of `./workbox-422b2006`.
- `workbox-422b2006.js` (21,937 B) replaced by `workbox-2a1ff499.js` (21,931 B): the same workbox 7.4.0 modules (core, routing, strategies, precaching, expiration, cacheable-response), minifier names reordered.

The new dev `sw.js`: `importScripts("push-sw.js")`, `skipWaiting`, `clientsClaim`, `precacheAndRoute` (js, css, svg, `registerSW.js`, `push-sw.js`, `manifest.webmanifest`, the four app icons in `icons/`), `cleanupOutdatedCaches`, and two runtime routes only: `fonts.googleapis.com` (StaleWhileRevalidate) and `fonts.gstatic.com` (CacheFirst). No NavigationRoute, no page in the precache, so no route serves a page from a cache. No route serves or stores a painting (`/art`, `/assets/*.png`, `/backgrounds`, `/concept-arts` go to the network). The four precached `icons/*.png` are app icons, precached on origin/main too. `push-sw.js` is byte for byte the same and still deletes `elementum-art` on activate (`public/push-sw.js:59-61`), proved in the browser: the OLD profile's `elementum-art` (66 entries) is gone once the mended worker activates (`STUCK_OLD.log`).

## 3. Behaviour, mended dev build behind an Access stand-in, service workers allowed (Chromium, 390 by 844, invented chart)
`FRESH.log`, fresh profile on NEW:
- Valid session: worker installed, precache = NEW, no html in it. A reload sends `/` to the server (200 index.html). 9 cards: 0 broken of 326 `<img>`. No art cache exists.
- Hash routes `#/app-today`, `#/app-reading`, `#/reveal`: open, 0 broken, page from the network (`fromServiceWorker=false`), no page error.
- `/paid.html`: 200 from the network, title "Elementum · Payment received", renders (`shots/FRESH_valid_paid_html.png`). `/legal.html` and `/legal#terms`: 200, title "Elementum · Terms, Privacy & Refunds".
- Install and manifest: `Page.getInstallabilityErrors` empty (as on origin/main dev, `REF.log`), manifest `Elementum Dev`, no errors.
- Lapsed session: `/`, `/#/app-reading`, `/paid.html`, `/legal#privacy`, `/?x=1#/app-today` all land on the sign-in page, 0 images requested. Signing in returns to the app, 0 broken of 326.
- Dev bar (`DEVBAR.log`, 1280 by 900): `DevBar-*.js` 200 from the network, the bar renders ("DEV ONLY · NOT SHIPPED", Chart, Schema), no page error.

Stuck profiles (installed while signed in, cards walked while lapsed, then the server moves to NEW):
- On F20 (origin/main dev, `STUCK_CUR.log`): lapsed open still lands in the app from the F20 precache with 26 of 35 broken (expected, nothing reaches Access). One page load with a valid session installs NEW during that load: 0 broken on that page, 0 of 326 over the cards with and without a reload. The next lapse lands on the sign-in page.
- On pre-F20 (G6, `STUCK_OLD.log`): one page load with a valid session installs NEW and drops `elementum-art`, but that same document still draws 234 of 326 broken (the document's own image cache holds the failed loads). One reload: 0 broken. The next lapse lands on the sign-in page.
- The owner's way in while lapsed (`QUERY.log`): `/?signin` on the OLD profile reaches the sign-in page (the query string misses the precache). After sign-in the first document shows 4 of 11 broken (the OLD worker still answers during that load), one reload then 0 of 326.

So the owner's words in REPORT.md are right: open `https://dev.elementum.life/?signin`, sign in, reload once.

## Findings (all low, none blocks)
1. Orphaned cache on healed dev profiles. `vite.config.js:198`, `public/push-sw.js:59`. A dev profile that ran the F20 worker keeps `elementum-art-v2` after healing (61 entries in `STUCK_CUR.log`): no route on the dev worker reads it and nothing deletes it. Failure scenario: none today (storage only, up to 300 PNGs on the owner's device). If a later change brings the painting rule back on dev under the same name, those entries are served again (they passed F20's 200-image filter, so they draw, but they outlive any Access session as before). Deleting it would need a dev-only activate handler, not worth adding now.
2. The dev link no longer opens offline and no longer mirrors live's caching. `vite.config.js:190`, `:198`. `FRESH_offline`: `net::ERR_INTERNET_DISCONNECTED`, origin/main dev opens from its precache (`REF.log`). Failure scenario: someone checks offline start or painting caching on dev.elementum.life and reports a regression that live does not have. Offline and art cache checks belong on a live-mode build (local preview) now.
3. Latent trap at `vite.config.js:194`. `navigateFallback: undefined` stays the right value, but if someone sets `navigateFallback: 'index.html'` (the usual offline recipe), the dev `sw.js` calls `createHandlerBoundToURL('index.html')` on a URL no longer precached, which throws `non-precached-url` when the worker script runs, and the dev worker (and its push handlers) stops installing while live keeps working. The comment at `:185-189` explains the html exclusion, the comment at `:194` does not point to it.
4. Known and disclosed by the builder: a page already open when the session lapses draws broken the paintings it had not loaded yet, until its next page load (which then reaches the sign-in page). Not tested on an iPhone home-screen app (Safari keeps its data apart from the browser), so the iPhone advice in REPORT.md stays untested.

## Gates (c5ce1faa, in the worktree, one at a time)
| gate | result |
|---|---|
| `npx eslint .` | rc 0, 0 errors, 90 warnings |
| `npm run check` | rc 0 (ends "qa-words-same selftest: 47 tests pass") |
| `node tools/build-reading-content.mjs --check` | rc 0, current |
| `npm run build` | rc 0, sha1 25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e, equal to origin/main live |
| `VITE_DEVTOOLS=1 npm run build` | rc 0, sha1 c6795a254ca12fa402eacd2df4115a57de5400bc, differs from origin/main dev only in `sw.js` and the workbox runtime file |

Worktree after the gates: `git status --short` empty, HEAD c5ce1faa (`dist/` is ignored and holds the dev build).
