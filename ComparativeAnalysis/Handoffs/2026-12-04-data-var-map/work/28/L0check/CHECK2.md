# Check of the mend of B26 L0: part 6, head c5ebc96f on origin/main f93882a9 (9 December 2026)

Checker: the agent of the first check (`CHECK.md`), which built none of it. Checkouts of my own under `scratchpad/chkL0/` (l0b at c5ebc96f, main2 at f93882a9), removed after. Nothing built or written in `wt23b`. Scripts: `scripts/`. Outputs: `out2/`.

## Result: PASS WITH NOTES

- M1, M2, M3, S1 to S7 and the pixel box are mended. Every hand made run of the first check now ends as asked: Oak against Elm red, a route asked for and not walked red, a job of other bytes walked again, two empty runs red, `sizes` red on an `index.html` whose files are missing.
- The two builds are still main's to the byte, and all gates are green.
- No must fix. Six should fix, all small. The first two are doors the control still leaves open. In both the tool prints a warning and every screen it sets aside with the three reads, so a reader who reads them sees it. The exit code alone does not.

## What I ran

- Builds, one at a time (`out2/builds.txt`): live 334 files, 0 differ from main's. Dev 338 files, 0 differ. Both are also the builds of part 5 to the byte. `npm run build` exit 0 with its `postbuild` on both. Live dist: 0 files hold DevBar, data-devbar, dataVarMap or reading-content.
- Gates (`out2/gates.txt`): eslint 0 errors and 91 warnings, the four map steps (wrote 0 twice, `--check` exit 0), content check, md check, `npm run check` exit 0 with the 29 loader checks and the 22 tests at its end, the tree clean after each.
- Hand made runs with no browser (`out2/handmade.txt`, `jobs-dry.txt`, `sizes.txt`), the builder's small walks read with `check` (`out2/small-walks.txt`), faults put back one by one into copies of the tool and of the loader (`out2/mutations-tool.txt`, `mutations-loader.txt`), one scratch build to see how the two doors compile (`out2/doors-compiled.txt`), and the finished jobs of the gate's A walks, read only (`out2/gate-jobs.txt`).
- No browser was started by me. I queued one small capture through the slot and withdrew it before its turn, when the gate's own jobs, walked with the same tool bytes (sha1 2ea77e41), showed what it would have.

## Each finding of the first check

| Finding | Mended | How I saw it |
|---|---|---|
| M1 | Yes | Case 1 (the control never met the screen) and case 2 (the control differs in a clock line): "text differs", exit 1, the three reads printed. Lines 776 to 781. Two doors left: should fix 1 and 2. |
| M2 | Yes | `compare` and `check` exit 1 and name a route asked for with 0 screens (cases 8 and 9) and a walk that stopped. The capture ends on the same `faultsOf` (lines 382 to 391, 707 to 710). The dev reveal opens: see the gate's jobs below. |
| M3 | Yes | `capture --dry` on real builds: the same bytes read back (also from another folder), the dev build, one byte added, other routes, another cap and `--base` each walked again, with the reason. Lines 366 to 379. |
| S1 | Yes | The taps the cap left are in `meta.json` and printed by the capture, `compare` and `check` (159 on the builder's `reading_dev`). |
| S2 | Yes | The pages no screen met are always listed, the last line names cases, tiers, routes and screens, the Day Master change note has a start. |
| S3 | Yes | `placeholder=Their name` on dev, `placeholder=Email` and `Password` on live in the builder's walks. Lines 277 to 282. |
| S4 | Yes | Whole words on a label of 60 characters at most, each label kept from a tap logged and listed, the share card's lost status lines said in words. Lines 288 to 289, 644, 723 to 724. |
| S5 | Yes | Two empty runs, two runs with nothing in common, runs of different capture logic: exit 1. |
| S6 | Yes | The dist of the first check with its files under `/app/`: red on two counts. One chunk of the start-up load removed: red. The five scratch builds give the same colours as before, with and without the flag. The cold open load is printed. |
| S7 | Yes | `qa-reading-content.mjs` is in `npm run check`. Of 12 faults I put into the core it catches 11, and a changed name in the early slice. A miss is `null` and reported. |
| Pixels | Yes | A block of 20 by 10 at x 100, y 200 is printed as "200 pixels differ (0.06% of the frame), box x 100 to 119, y 200 to 209 (20 by 10)". `--lines` works. |

## The final tool in a browser

The builder's small walks carry other tool bytes (sha1 0411bdd6 and 79d131ed, work in progress) than the commit (2ea77e41). The gate's A walks carry the commit's. Their three finished jobs (`out2/gate-jobs.txt`):
- Dev, c08 Seeker: `compat-reveal` 20 screens, and the pages `compat.reveal`, `compat.fit.*`, `compat.meas.*` met. The change note reads "Your Day Master is now The Oak" and "Your chart read The Vine before". `upgrade-welcome` reads "Welcome back, The Oak."
- Live, c08 Free and Seeker: the change note is there, `upgrade-welcome` is named absent on this build, nothing not opened, nothing stopped.
- Placeholders and one field value are read on both builds. Eight labels never tapped are listed in each job. Three waits ran out in each live job and are marked on their screens.
- The cap: 707 taps untried on dev Seeker (five routes), 672 in each live job (three routes).

## Should fix

### 1. A control that is no walk of A's bytes still sets a real difference aside

Lines 753 and 778. With a control walked on B's bytes, or with the folder of B given as the control too, A reads "The Oak", B reads "The Elm", and the run ends "✓ the same words", exit 0 (`out2/handmade.txt`, cases 5 and 5b). The tool knows: it prints "the control is not a walk of A's bytes" as a warning and goes on. A control that holds no dist digest (an older capture) does the same with no warning (case 10). Mend: one word. When the control's digest is not A's, or one of the two is not recorded, the compare fails, or sets nothing aside.

### 2. A control of another scope makes a screen that B lost into noise

Lines 756 and 779. A control walked with a smaller cap (or depth, or routes) lacks deep screens. Each screen only in A is then set aside because "the control lacks it too", exit 0, with the scope warning above it (case 6). Mend: a screen only in A is set aside only when the control's scope is A's.

### 3. The last line does not count the screens set aside

Line 839. See the director's choice below. Mend: "N screens set aside: read them" on the ✓ line, as it already does for pixels.

### 4. A run with no record of its capture logic is held against a new walk

Lines 751 to 752. Only a warning, and exit 0 when the words agree (case 7). The SUMMARY says the kept walks of parts 3 and 5 are "not held against a new walk". They are. The tool's own rule for a job is "a missing record never means safe". Mend: fail, or ask for a flag.

### 5. `CAPTURE_LOGIC` is bumped by hand, and nothing notices a forgotten bump

Line 163. When someone changes how the walk taps, waits or reads and leaves the number at 6:
- kept jobs of the old behaviour are read back as walks of the new one (the record matches),
- `compare` sees the same logic on both sides,
- `meta.json` names the sha of the tool that read the jobs back, not of the tool that walked them. The job file keeps the walking tool's sha (line 671) and nothing reads it.
So a mend of a capture hole would not reach the kept walks, and nothing would say so. Mend: the self test pins the number to a hash of the capture source (the text of `PAGE_LIB` and of `capture`), so `npm run check` goes red when the source moves and the number does not. And the plan names a job whose tool sha is not this tool's.

### 6. A job with a stopped or unopened route is kept and read back

Line 671 keeps a job unless a screen was read too early. Line 416 reads its record of the stopped route back. So the next run of the same command reads the same fault back and is red again with nothing walked, though the last line says "run the same command again" (`out2/jobs-dry.txt`, first block). Loud, not a false pass. Mend: do not keep such a job, or refuse to read it back.

## The director's choice on M1: a screen only in A that the control lacks too

I no longer hold that it must fail. B then shows what a second walk of main's own bytes shows, which is the rule the tool uses for a word, and a fail there would let one stray screen of A stop the gate when two walks of three agree. Printing by name is enough on three conditions:
- should fix 1 and 2 are closed, since they are the two ways the control's lack means nothing,
- the last line counts the screens set aside (should fix 3), so no reader of the last line alone passes them,
- the reader treats such a screen as not proved, not as the same: its words were read in neither B nor the control. One more walk of that job settles it. If A's screen comes back in a second walk of main and not in B, it is a finding.
Main against main gave 0 screens in one run only in 2,565, so the list will be short or empty.

## The new tests

- `qa-words-same.selftest.mjs`: 22 tests, they test what they say. On the tool of part 5: 14 of 16 fail, as the builder says (`out2/selftest-on-part5.txt`). Faults put back into the part 6 tool one at a time (`out2/mutations-tool.txt`): each fault of M1 (four forms), M2 in `compare` and `check`, M3 (dist, routes, logic, no record), S5 and the logic check turns the self test red. The two guards of S6 each cover the other.
- Not held by any test, since they run in a page or at the end of a capture: the never list (S4), placeholders and values (S3), the clearing of sessionStorage, and the capture's own exit 1 (M2). A fault back in any of these leaves `npm run check` green.
- `qa-reading-content.mjs`: 29 checks, they test what they say (`out2/mutations-loader.txt`). One is weaker than its name: the two checks "a key of Object.prototype" stay green when the core reads inherited keys.
- The tests read the core. The two doors' own lines (loud in dev, silent in live) are not tested.

## The three loader files

- A wrong word: no path, as before.
- A thrown error in the live build: none. In the live build `onMiss` is `undefined` and `unit()` never calls it. `out2/doors-compiled.txt`: the live chunk ends with `n=!1` and `onMiss:n?…:void 0`. In dev the door writes one console line for each address, once.
- Live against dev on a screen: no difference. `unit()` gives `null` in both. No code in `src` catches the console.
- Notes. The live bundle keeps the dead message text in two chunks (the minifier does not fold it). `missing` now also means "I expect this miss": a caller that passes `missing: 'empty'` for its fill-ins is never told of a miss. The stacks of G2 and G3 hold 23 such lines each, and no line with `optional: true`. To make S7's point hold there, let `optional` alone silence a miss.

## `postbuild` and the deploy path

Both workflows (`deploy.yml`, `deploy-dev.yml`) run `npm ci`, `npm run check`, then `npm run build`. npm runs `postbuild` after it, so `sizes dist --no-content-yet` now gates both deploys. It passes on both builds today, needs only node, and reads the digest from the same tree the dist was built in. It does not break the workflow.

A red `sizes` on the deploy path is right for the three real guards: the content file in the start-up load, the 900 KB line, a precached file over 2 MiB. Ways it goes red with no fault in the app:
- Line 927: no chunk named `appCore-*`. The cold open load only ever warns, yet when it cannot be measured it fails the build. A rename of `appCore.js` would stop a deploy. Make that a warning.
- Lines 899 and 938: the patterns that read `index.html` and `sw.js`. A new vite or PWA plugin that writes them another way turns every build red until the tool follows. It fails shut, which is the safe side, and it is a lockfile change that brings it.
- Line 924: the shell grows past 900 KB for a reason. The message says what to do.
- In `npm run check`: the self test reads `src/App.jsx` (the routes `app-today` and `app-day`, the words of `ScreenFallback`). A rename there stops a deploy until the test follows.
The flag: `--no-content-yet` is read only when no chunk holds the digest, so it hides nothing once the content file is read. Take it out of `postbuild` in the commit that lands the first reader of the loader, so the build then also fails on a content file bundled nowhere.

## The capture path, read again

No new way to "the same" found beyond should fix 1, 2, 4, 5 above. Smaller things:
- Line 695 and 385: an optional start that is absent in one job is taken as absent for every job of the run. `compare` still sees the screens missing.
- Lines 288 to 289: a label longer than 60 characters that holds a never word is tapped now, and so are other forms of a word ("Payment", "Restore purchases"). No request leaves the machine (line 460 to 467), and a page that leaves the app stops its route, which is red.
- Line 803: with a control, a screenshot is listed only when its count passes the control's count. B's 2 pixels in one place against the control's 9 in another are "within" and not printed (`out2/handmade.txt`, last block).
- SUMMARY line 131 still names the pinned worktree at part 5. PROGRESS says it is repinned to part 6.

## Left by the builder

- The cap of 120 (663 taps untried on c08 Free dev). Right to leave in the tool, and it is named in every output now. Not right to leave in the gate walk: the routes it cuts (`reveal`, `app-reading`, `app-daymaster`, on dev also `app-draw` and `app-guidance`) are where the words of G1 and G2 sit. The gate's A walks run with the default cap: 707 and 672 taps untried in the jobs done so far. Walk the capped routes once more for A, B and the control with `--max-states` raised until the output says no walk met the cap, the same number for all three.
- The timers of 1.4 to 3.3 s. Leave. They make pixel noise and one text line that comes and goes (`useReading.js` line 24), which gives a false red, never a false pass.
- `upgrade-welcome` not walked on live. Right. `playWelcomeBack` is called from one place, the dev hook (`App.jsx` lines 914 to 918), so no reader of the live build reaches that screen. Its name copy is held by the values proof.

## What I did not check

- No capture of my own. The capture's own exit 1 on a route not opened is from the code and from the shared `faultsOf`, not from a run: no build at hand has a route that will not open.
- The whole gate walk and its compare. I read three finished jobs of A.
- G1, G2, G3 and the merged stack, beyond a count of `missing:` lines in `wtG2` and `wtG3`.
- `work/23/baseline/` and its third pass.
- The workflows were read, not run. No deploy, no wrangler.
- Whether a real page tap of a label over 60 characters does harm: read from the request rules only.
