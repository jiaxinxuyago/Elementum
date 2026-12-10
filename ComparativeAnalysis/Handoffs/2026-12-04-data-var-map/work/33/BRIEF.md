# F21: the dev link still shows broken paintings after F20 (the director, 10 December, 19:20 UTC)

The owner, verbatim, 10 December: "The image missing issue still occur, will that be fixed after the screen by screen check?"

## What is known
- F20 (landed 2a874e77, work/31/IMAGES.md) made the art cache keep only a 200 image (`elementum-art-v2`) and delete the old `elementum-art` on activate. elementum.life serves it (checked 19:15 UTC: sw.js names `elementum-art-v2`, a painting answers 200 image/png).
- dev.elementum.life is behind Cloudflare Access. Without a valid Access cookie EVERY request is a 302 to `*.cloudflareaccess.com/.../login` (checked 19:15 UTC for `/`, `/sw.js` and a png).
- The director's reading (to be proved or disproved, not assumed): when the owner's Access session lapses, (a) the browser's update check of `/sw.js` gets a 302, and a redirected service worker script fails the update, so the OLD service worker (before F20, with its poisoned `elementum-art` cache) stays in control, (b) the old service worker serves the app shell (index.html at `/` from the precache, `navigateFallback: undefined` in `Elementum_App/vite.config.js:189` but `/` matches the precached index.html), so no page load ever reaches Access and the owner is never asked to sign in again, (c) every painting request goes to the network, follows the 302 to the login page and draws a broken image. F20's "heals on the next signed-in visit" never comes, because no visit reaches Access.

## Task
1. Reproduce with the harness of work/31/IMAGES.md (a static server for a dist plus a proxy that answers every request with a 302 to a login page on another origin while "Access has lapsed", port 4311 there; use ports 4400 to 4450 here). Install the pre-F20 dev build (`scratchpad/G6/dist_g6_dev` or `scratchpad/M2/dist_m2w2_dev`), poison its art cache as the owner's would be, then serve the current dev build (`scratchpad/B31/dist_dev`, origin/main) behind the lapsed proxy and show what the owner sees: which service worker controls, which cache answers, broken images. Then show whether and how it heals once Access is valid again (a page load with a valid cookie, a reload, a query string, clearing site data).
2. Mend, dev build only (`VITE_DEVTOOLS=1`, the `DEVTOOLS` const in vite.config.js), so that this cannot happen again and an owner stuck today heals by themself as soon as one request reaches Access. The director's lean, decide on evidence: on the dev build, page loads (navigations) go to the network first (so Access always sees a page load and asks for sign-in when its session lapsed), and paintings are not served from or stored in a cache that can outlive the session. Weigh against `selfDestroying` (no service worker on dev at all) given that `push-sw.js` carries the web push handlers the dev link may be used to test. Keep the change as small as it can be.
3. Prove on the mended dev build, behind the proxy: a lapsed session sends the page load to the login page (no broken image is ever drawn), a valid session draws every painting, and a browser stuck on the pre-F20 service worker heals (say exactly what the owner has to do, if anything, once).
4. The live build must be byte for byte the same: `npm run build` dist tree sha1 (`cd dist && find . -type f | sort | xargs sha1sum | sha1sum`) equal to origin/main's own live build (25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e at 2a874e77-equivalent code; build origin/main yourself and compare).

## Where and rules
- New worktree from origin/main: `git -C /home/user/elementum worktree add -b f21-devsw $S/wtF21 origin/main`, `ln -s /home/user/elementum/Elementum_App/node_modules $S/wtF21/Elementum_App/node_modules` (S = /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad). Commit there, do not push.
- A screen capture runs on this 4-core machine (qa-words-same.mjs capture, port 5531, scratchpad/capture-slot.sh): do not touch it, do not use capture-slot.sh or ports 5500 to 5600, one browser at a time, builds sequential. No foreground sleep (`node -e "setTimeout(()=>{},N)"`).
- Never run wrangler or deploy. Never edit `Elementum_App/tools/backup-customer-data.mjs`. Never run `export-reading-templates.mjs --harvest`. Never use the birth 1995-04-29 18:00 (invented charts only). Do not change any reading word, picture, icon or layout. No italic. Prose: no em dash, no semicolon, no hedges.
- Gates on your final tree, all green: `npx eslint .` (0 errors), `npm run check`, `node tools/build-reading-content.mjs --check`, `npm run build` (sha1 as above), `VITE_DEVTOOLS=1 npm run build` (list every dev dist file that differs from origin/main's dev build and why).
- Commit trailer:
  Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>
  Claude-Session: https://claude.ai/code/session_01YXTNNT8DuewSUcaXr48n1b

## Report
`ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/33/REPORT.md`: the reproduction (what controls, what answers, screenshots path), the cause as proved, the mend and why, the proofs, the gates, the dist sha1s, and the exact words to tell the owner (what to do once on their phone or computer, if anything).
