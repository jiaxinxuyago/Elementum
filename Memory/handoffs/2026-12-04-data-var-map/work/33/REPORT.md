# F21: broken paintings on the dev link after F20

10 December 2026. Branch `f21-devsw`, commit c5ce1faa, in the worktree `scratchpad/wtF21`. Not pushed, not deployed. Saved by the director from the investigator's final message (the harness refused the agent's own write).

## Answer
The director's reading is right on all three points, and the problem goes past what F20 can fix.
- (a) proved. While Access answers 302, the browser's update check of `/sw.js` fails with "The script resource is behind a redirect, which is disallowed." The old service worker stays in control.
- (b) proved. The old worker answers the page load from its precache (`/` is the precached `index.html`). The owner lands in the app and never on the sign-in page. The app code is the old worker's precached copy, so that browser runs the dev build it had when Access went up.
- (c) proved. Every painting that is not cached goes to the network, gets the 302 and draws broken: 24 of 33 `<img>` on every card, cards 4 to 8 in the side layout with the broken strip.
- Beyond the reading: a browser already on the F20 worker is trapped the same way when its session lapses: the page from the precache, 46 painting requests answered 302, 218 broken `<img>` over the nine cards, no sign-in page.

It is not related to the screen by screen check.

## The reproduction
Harness `scratchpad/F21/f21.cjs`. localhost:4410 stands in for Access in front of a dist: a request without the cookie `CF_Authorization=<token>` gets a 302 to a sign-in page on 127.0.0.1:4411, a lapse rotates the token, signing in is a page load of `/cdn-cgi/access/authorized` (sets the cookie, 302 back), a missing file gets index.html with 200. Chromium persistent profiles copied for each way out, service workers allowed, 390 by 844, invented chart c13. Builds: OLD = `G6/dist_g6_dev`, CUR = `B31/dist_dev` (origin/main, 058e10a3), NEW = the mended dev build. The controlling worker is read from the precache keys.
1. R1: profile installed on OLD while signed in, cards walked while lapsed. `elementum-art` holds 63 entries, 35 opaque status 0.
2. Server on CUR, lapsed: lands in the app with precache OLD. `/sw.js` answers 302 and `update()` is rejected. 0 painting requests reach the server (the poisoned cache answers them all). 218 broken over the cards (`shots/stuck_old_CUR_cookie_lapsed_card4.png`).
3. R4: profile on CUR (F20), lapsed: lands in the app, 46 painting requests all answered 302, 218 broken. `shots/stuck_f20_CUR_none_lapsed_card4.png` matches the owner's screenshot.

Ways out today: a reload while lapsed stays stuck. One page load with a valid cookie installs CUR during that load, one reload then 0 broken. `/?signin` goes to the sign-in page, after sign-in and one reload 0 broken. Clearing site data goes to the sign-in page. All three end on F20, and the next lapse traps the browser again.

## The mend
`Elementum_App/vite.config.js`, dev only (`DEVTOOLS`), 10 lines in and 3 out:
- `globIgnores` adds `**/*.html` on the dev build: the dev worker precaches no page, so a page load always reaches Access.
- The painting rule is left out of the dev build: no painting is stored or served from a cache.
- `push-sw.js` and its import are unchanged (push handlers, and the delete of the old `elementum-art`).

Not chosen: `selfDestroying` (drops push from the dev link), a NetworkFirst page route (still answers from the cache when the network fails, adds a route).

## Proofs on NEW (c6795a25)
- Valid session: 0 broken over the nine cards. 29 routes, 161 `<img>`, 0 broken, 0 failed backgrounds. No painting cache exists (`M1.log`, `ROUTES_NEW.log`).
- Lapsed: `/#/reveal` and `#/app-reading` land on the sign-in page, 0 images requested (`M1.log`).
- Stuck on OLD: one page load with a valid session, or `/?signin` plus sign-in, installs NEW. One reload then 0 broken, and the next lapse lands on the sign-in page (`M_stuck_old_NEW_*.log`).
- Stuck on F20: one page load with a valid session installs NEW, 0 broken without a reload, the next lapse lands on the sign-in page (`M_stuck_f20_NEW_cookie.log`).
- Push: a push through CDP calls `showNotification('F21 push test', tag 'elementum-daily')` on CUR and on NEW (`PUSH_CUR.log`, `PUSH_NEW.log`).
- Edge not covered: a page already open when the session lapses draws broken art it had not loaded yet (218 broken, `MID.log`). Its next reload lands on the sign-in page. Left out to keep the change small.

## Gates (c5ce1faa, logs `scratchpad/F21/gates/`)
| gate | rc |
|---|---|
| `npx eslint .` | 0 (0 errors, 90 warnings) |
| `npm run check` | 0 |
| `node tools/build-reading-content.mjs --check` | 0 |
| `npm run build` | 0, sha1 25ec03ae4cf95ef2b197da7e8bf1f810d4381d0e, equal to origin/main's own build |
| `VITE_DEVTOOLS=1 npm run build` | 0, sha1 c6795a254ca12fa402eacd2df4115a57de5400bc (origin/main 058e10a3) |

Dev files that differ: `sw.js` (`index.html`, `legal.html`, `paid.html` out of the precache, 53 to 50 entries, the painting route gone, imports `workbox-2a1ff499` in place of `workbox-422b2006`) and the workbox runtime file renamed (same modules, another order, 21,937 to 21,931 bytes). Every other file identical.

## For the owner (the investigator's words)
Once the mend is on the dev site, one time on each phone or computer where the dev link is opened: open https://dev.elementum.life/?signin (with ?signin at the end), sign in with the email code, then reload the page once. After that a lapsed sign-in shows the sign-in page, not broken pictures. A dev link opened from an iPhone home-screen icon: remove the icon, do the step in Safari, add it again (from how Safari keeps a home-screen app's data apart, not tested in the harness, which used Chromium).
