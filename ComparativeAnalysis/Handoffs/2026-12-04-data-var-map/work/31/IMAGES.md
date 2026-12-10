# Missing images on dev.elementum.life

10 December 2026. Cause only. Nothing fixed, committed, pushed or deployed.

## Answer

B26 did not cause it. No build makes a wrong path. The three dev builds (before the B26 switch, current main 60fd6ef7, main plus G6) show every image on every revelation card and every route, for four charts, with zero failed requests.

The dev site's own service worker causes it. It caches art fetched while the browser had no Cloudflare Access sign-in, and keeps serving that cached failure after the sign-in comes back.

- `Elementum_App/vite.config.js:193-198` is the runtime cache rule for `/(art|assets|backgrounds|concept-arts|icons)/*.png|jpg`. It is `CacheFirst`, cache `elementum-art`, 30 days, `cacheableResponse: { statuses: [0, 200] }`.
- dev.elementum.life went behind Cloudflare Access around 5 December (BACKLOG.md, 05:03 UTC 5 December. OWNER_STEPS.md section 4). Without a valid Access cookie every request to the host is a 302 to `*.cloudflareaccess.com/cdn-cgi/access/login/...` (checked with curl today).
- The app shell (index.html, js, css, svg) is precached by the service worker, so the app still opens with no sign-in. Each art request then goes through the rule above. The service worker's fetch follows the 302 to the cross-origin login page and gets an opaque response (status 0). Status 0 is allowed, so the login page is stored under the art's URL for 30 days. CacheFirst never asks the network again, so signing in does not help.
- In DP2, `useArtSrc` (`src/components/journey/inkArt.jsx:39-44`, `:58`) trusts the build's art manifest and renders the `<img>` at once with no probe. The manifest is right (the file exists), so the slot is laid out as painted and the picture inside it is the cached login page. That is the broken-image icon. On the energy cards this is `LadderViews.jsx:53-54` and `:69` (`side` layout, `img.mg-frstrip`): a strip column about 47 px wide on the left with the broken icon at its top and its edge as the thin vertical line, and the content pushed right. On slots drawn as a CSS background the picture is simply absent (plain cream page).

Wrong path: none. The URL is right (for the screenshot's chart, `/concept-arts/pairs/strip_xin_earth.png`, and for the other cards `strip_xin_water.png`, `strip_xin_wood.png`, `strip_xin_metal.png`, `strip_xin_fire.png`, `/concept-arts/stems/dm/xin-d1.png`, `xin-d3.png`, `xin-stage.png`, `/concept-arts/stems/xin.png`). The response cached for it is wrong: an opaque copy of the Access login page in the `elementum-art` cache.

## What was run

Builds served with `vite preview` on ports 4301 (before the switch, `L0b/dist_m2_dev`), 4302 (main, `M2/dist_m2w2_dev`), 4303 (main plus G6, `G6/dist_g6_dev`). One browser at a time, 390 by 844, service workers blocked, clock 10:00 Shanghai on 7 December 2026, invented births seeded in `elementum_birthdata_v1` as `tools/qa-words-same.mjs` does.

Charts (invented births, the cases of qa-words-same):

| case | birth | Day Master | Earth's function |
|---|---|---|---|
| c08 | 1971-10-06 15h male | 甲 | Action |
| c13 | 1963-04-28 09h male | 辛 | Mind (the screenshot's card, card 4) |
| c03 | 1972-11-27 14h female | 壬 | Order |
| c06 | 2007-12-08 01h male | 丙 | Expression |

On each build and chart: `#/reveal`, then `__journeyGo('story', n)` for every card, then every route of `window.__screens` (29). On G6, and on the other two for c13, also the reading's internal doors (catalogue, run, daymaster, domains, chapters, stars, blueprint, and element, sheet and elsec mech, fn, dom for each of the five elements). Recorded: every image response with status 400 or more or a non-image content type, every failed image request, every `<img>` with `complete && naturalWidth === 0`, every computed `background-image` URL that does not load.

| build | charts | cards | routes | broken `<img>` | failed image requests | failed backgrounds |
|---|---|---|---|---|---|---|
| before the switch | 4 | 9 each | 29 each | 0 | 0 | 0 |
| main 60fd6ef7 | 4 | 9 each | 29 each | 0 | 0 | 0 |
| main plus G6 | 4 | 9 each | 29 plus 32 doors each | 0 | 0 | 0 |

Note: `vite preview` (like the Worker, `not_found_handling: single-page-application`) answers a missing PNG with index.html and status 200. The check of content type covers that case. None was seen.

The deployed live site serves the same index as the local `M2/dist_m2w2_live` (same asset hashes), and the dev deploy of 60fd6ef7 succeeded, so the local main dev build stands for what dev.elementum.life serves.

## The reproduction

`scratchpad/img31/swrepro.cjs`: a proxy on 4310 in front of the build, with service workers allowed, chart c13.

1. Signed in (proxy passes through): open Today, the service worker installs and controls the page.
2. Access lapses (proxy answers every request with a 302 to a login page on another origin, port 4311): open the revelation. The app opens from the precache. Every card has 24 to 26 broken `<img>`. Cards 4 to 8 are in the `side` layout with a broken strip.
3. Signed in again (proxy passes through): the same cards, still 24 to 26 broken `<img>` on each. The `elementum-art` cache holds 35 entries of type `opaque`, status 0 (`strip_xin_metal.png`, `xin-d1.png`, `xin-stage.png`, `dom_*.png`, `chapter_*.png`, `star_*.png`, library and dot art) beside the 28 good ones cached in step 1.
4. Control, a fresh profile with service workers blocked: 0 broken on every card.

Same result on the build before the B26 switch (4301) and on main (4302). The rule is the same in all three builds' `sw.js`.

The card 4 of step 3 (`sw_signedin_card4.png`) matches the owner's screenshot: cream page, broken-image icon top left, a thin vertical line about 47 px from the left, content pushed right.

## Pages affected

Any page whose art was first fetched by the dev site's service worker while the browser had no Access sign-in, for 30 days or until the site data is cleared. In the reproduction that is:

- the revelation: card 1 (who, `mg-frsign` `dm/<py>-d1.png`), card 2 (model, the plate `stems/<py>.png`), card 3 (cond, `dm/<py>-d3.png`), cards 4 to 8 (each energy, `pairs/strip_<py>_<el>.png`, the side layout with a broken strip), card 9 (type, `dm/<py>-stage.png` and the circle's plates), and the Naming's stage
- Your reading and its doors: domain bands `sections/dom_*.png`, life chapters `sections/chapter_*.png`, star families `sections/star_*.png`, library heroes `library/g_hero_*.png`, element dots `dots/dotf-*.png`
- any page background from `/backgrounds/` and art under `/art/` and `/icons/` (same rule), which then shows as a plain page

Pages whose art was cached while signed in (step 1 above) stay fine, which is why the loss looks uneven.

## Not the cause

- B26 content switch: the paths in `inkArt.jsx`, `PageBg.jsx` and `MergedViews.jsx plateOf` still take keys (`row.el` is `earth`, the stem is `辛`). The B26 diff (b9f30ec5 to 60fd6ef7) touches three art calls (`yearsign` with `YEAR_ANIMAL_KEY`, `chapterWordIn`, the domain band) and each loads.
- The art manifest: right on all three builds.
- The served files: present on the Worker (elementum.life serves `strip_xin_earth.png`, 155 401 bytes).

## The fix I would make (not made)

- `vite.config.js:198`: `statuses: [200]` in place of `[0, 200]` for `elementum-art` (the art is same origin, so a good answer is never opaque), and rename the cache (for example `elementum-art-2`) so the poisoned entries are dropped for everyone on the next service worker. Optionally a `cacheWillUpdate` plugin that keeps only `image/*` answers.
- For the owner now: sign in to Access, then clear the site data of dev.elementum.life (or delete the `elementum-art` cache and unregister the service worker in DevTools) and reload.

## Side note

`__journeyGo('story', 9)` on a nine-card reading (one past the last card) shows the error screen "A small adjustment". It is a dev door with no bound check, not a reader path, and not part of this fault.

## Files

- Probe scripts: `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/img31/probe.cjs`, `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/img31/swrepro.cjs`
- Results: `pre_all.json`, `cur_all.json`, `g6_all.json`, `pre_journey.json`, `cur_journey.json`, `swpre.log` in the same `img31` folder
- Screenshots: `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/img/` (`pre_<case>_card<n>.png`, `cur_<case>_card<n>.png`, `sw_expired_card4.png`, `sw_signedin_card4.png`, `sw_control_card4.png`, `swpre_*_card4.png`)

## Fix verified

F20 on wtF20, commits 2fd7dce1 and 5cdc6ecf (the art rule is `elementum-art-v2`, statuses `[200]`, a `cacheWillUpdate` that keeps only `image/*`, and `push-sw.js` deletes `elementum-art` on activate). Builds from `push4` after its second `### END` (11 gates rc 0, dev sha1 ec0213e2, live sha1 eee74559). The fresh path and the upgrade path were run on the dev build. Script: `/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/img31/swverify.cjs`, output `swverify.log` beside it. Old dev build on 4302, new dev build on 4304, new live build on 4305, all behind one proxy origin (localhost:4310) that can answer every request with a 302 to a sign-in page on another origin. Chart c13, service workers allowed, a new document for each walk of the cards.

1. Old build, poisoned. Signed out, then signed in again: 24 of 33 `<img>` broken on every card (26 of 35 on card 9), cards 4 to 8 in the side layout with a broken strip. `elementum-art` holds 64 entries, 35 of them opaque status 0. A missing PNG (the server answers index.html, 200, text/html) is stored too: `basic 200 text/html`.
2. Upgrade, same profile, signed in, the new dev build served at the same origin. After one reload the new service worker controls the page and the cache names are only the precache and `elementum-art-v2`. The old cache is gone. Every card draws: 0 broken on all nine (`f20_upgrade_card4.png`). `elementum-art-v2` holds 63 entries, all status 200 with an `image/*` type, none opaque.
3. Fresh profile, new dev build. Signed out: 35 art requests redirected, the cards broken while signed out (expected), and `elementum-art-v2` gains no entry (28 before, 28 after, 0 for a redirected URL, 0 opaque). Signed in and reopened: 0 broken on all nine cards. A missing PNG answered with index.html and status 200 is `not stored`. The cache then holds 63 entries, all 200 `image/*`.
4. New live build (no dev hook). `elementum-art-v2` holds 61 entries, all 200 `image/*`. With the browser offline, six cached paintings load from the cache (natural widths 390 to 1100) and a reload of the page draws 21 images with 0 broken.

One note on the method. A first run reused the document after signing in (a hash change only) and saw broken pictures on the fresh path. That was the document's own memory of the failed images, not the cache: the cache held no bad entry, and a new document drew every card.
