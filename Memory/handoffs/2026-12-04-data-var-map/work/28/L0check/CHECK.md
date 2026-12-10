# Check of B26 L0, head 9189dd6a on origin/main (9 December 2026)

Checker: an agent that built none of it. Worktrees of my own under `scratchpad/chkL0/` (l0 at 9189dd6a, main at origin/main d2ad3bfb, scr for scratch probes), removed after. I wrote nothing in `wt23b`: the builds and gates ran in my own checkout of the same commit. Scripts: `scripts/`. Outputs: `out/`. No browser was started.

## Result: FAIL, on the proof tool only

- The rails, the chunk rule, the size guard and the two builds pass. L0 changes nothing a reader sees: the live and dev builds are main's to the byte, built by me.
- `tools/qa-words-same.mjs` can end with "the same words and the same screens" and exit 0 when a screen differs or was never walked. Three must fix, all in that one file, all small. Until they are mended, read a proof by its `text:` line and its `log.txt`, never by its last line or its exit code.
- B32's mend: the three items are mended.

## 1. The builds are main's to the byte: confirmed

`out/builds.txt`. Live: 334 files in each tree, 0 differ by sha1, `diff -rq` empty. Dev (`VITE_DEVTOOLS=1`): 338 files, 0 differ. Main was d2ad3bfb, which differs from L0's base df1da2a0 in `ComparativeAnalysis/Handoffs` only. The dists the builder walked (`L0b/dist_l0_live`, `L0b/dist_f_dev`) are my builds to the byte. `vite.config.js` is the file of `wtG1`.

## 2. The gates on 9189dd6a: all green

`out/gates.txt`. eslint 0 errors and 91 warnings. Map tool exit 0 and wrote 0, twin tool exit 0, map tool wrote 0, `--check` exit 0. `build-reading-content.mjs --check` current (8,710 units of 282 variables, 1.46 MB compact, early slice 10 units). `sync-md-to-station.mjs --check` exit 0. `npm run check` exit 0. `git status` empty after the map steps and again after `npm run check`. Live dist: 0 files hold DevBar, data-devbar, dataVarMap or reading-content. `sizes --no-content-yet` green on both builds, and red with no flag, as the builder says.

## Must fix (all in `Elementum_App/tools/qa-words-same.mjs`)

### M1. With `--control`, a real word difference is forgiven and the run ends green

Lines 572 to 577 and 626 to 627. A screen that differs between A and B is set aside as "the walk's own noise" when the control lacks that screen, or when the control differs from A on it in any way. The tool never asks whether B's words match the control's. The same holds for a screen only in A that the control lacks.

Seen in `out/compare-handmade.txt`, on hand made runs, no browser:
- Case 1: A shows "The Oak", B shows "The Elm", the control never met the screen. Output: "1 differ", then "✓ the same words and the same screens", exit 0. The line even says "the same in the control", which is false.
- Case 2: the control differs from A in a clock line only, B differs in the reading word. Same end: ✓, exit 0.
- Case 4: B lost a screen A holds, the control lost it too. ✓, exit 0.

Mend: a screen that differs passes only when B's words equal the control's words for that screen. Every other such screen is named by its key and fails. The keys set aside as noise are listed, not only counted.

### M2. A route that cannot be opened is skipped without a sound, and on the dev build the compatibility reveal is never walked

Lines 150, 459, 481, 540. The scripted start of `compat-reveal` taps "Continue" five times and then "See the reading". That is the live flow. The dev flow (DP2, `CompatFriendB1.jsx` lines 257 and 287) opens on a name step where Continue does nothing with no name, and ends on "See the two of you". So the start fails, the route gets 0 screens, the note goes to `log.txt` only, the capture exits 0 and `compare` says nothing.

Seen in the builder's own files: `work/23/proof-dev.out.txt` holds "c08|free|compat-reveal: could not replay the start" for both walks, and `out/coverage.txt` shows no `compat-reveal` row in `main_dev5` and `l0_dev5` (the live walks have it). The friend's steps on dev stop at the date step: the map pages `compat.add.gender`, `compat.add.current`, `compat.add.hourwindow`, `compat.reveal`, `compat.fit.*` and `compat.meas.*` are met by no screen. The SUMMARY says "every route once" for the dev proof and does not list this under what is weak.

Every change of wave 1 sits behind DP2, so the dev build is where it shows, and there the reveal of a pair is not proved at all.

Mend: a start for the dev flow, and a capture that exits 1 and names the route when a start cannot be opened or a route's walk stops (line 481). `compare` names every route of the scope that holds 0 screens in a run.

### M3. A job is read back from `jobs/` with no check of the bytes or the scope it was walked on

Lines 493 to 505. A job file is keyed by case and tier only. It is read back whenever it exists and holds no screen read too early. Nothing ties it to the dist it was walked on, to the routes, the depth or the tool. So after a mend, a rebuild into the same dist folder and the same capture command give the screens of the build before the mend, in 0 seconds, exit 0. `meta.json` then names the new dist and the full route list. The one trace is the console line "N cases and tiers read back" and `resumed` in `meta.json`. A run with `--routes a` read back by a run with `--routes a,b` lacks route b the same way.

Found by reading. I did not run it (it needs a browser start).

Mend: each job file and `meta.json` carry a digest of the dist (the sha1 of its file list and hashes), the routes, depth, deep, cap and the tool's sha1. A job that does not match is walked again, and `compare` prints the digests of A, B and the control. Until then: a new `--out` folder for every capture of a rebuilt dist, and a checker reads `resumed` and the job file times against the dist's.

## Should fix

### S1. The cap of 120 screens cuts most second level taps on the three richest routes, and only `log.txt` says so

Lines 313, 457, 482. `reveal`, `app-reading` and `app-daymaster` stop at 120 screens in every tier on both builds, with 159 to 258 taps not tried each (`work/23/proof-live.out.txt`, `proof-dev.out.txt`). By `out/coverage.txt` every first level tap was tried (26 to 32 a route) and 25 to 75 second level taps, against 159 to 258 left. `app-draw` and `app-guidance` stand at 107 on dev. `compare` does not print it and the SUMMARY does not name it. Mend: `compare` prints the routes that hit the cap in each run with the count left, and the cap is raised for those routes or the proof says in words what was not opened.

### S2. What the walk did not reach is printed only when asked, and the scope is one chart

Lines 615 to 622. Coverage is printed with `--vars` or `--pages` only. By `out/coverage.txt`, on the dev walk of c08 as Free, 63 of the 139 map pages with a test are met by no screen (the seven `reading.daymaster.*`, eight `reading.energy.*`, six `guidance.blueprint.*`, seven `almanac.day.*`, the compatibility pages, `upgrade.ceremony`, `upgrade.welcome`, `profile.hour.result`). On live 105 of 139 are not met, since the tests describe the dev design: page coverage does not measure the live walk.

Two of the three readers of the early slice are never on a screen: `DayMasterChangeNote` (0 screens hold "Your Day Master is now": the walk clears localStorage and never seeds `elementum_dmchange_v1`) and the upgrade ceremony (`UpgradeModal.jsx` line 241). Welcome is covered: its start holds all ten names. The proof scope c08 is one 甲 chart, so the words of the nine other stems and of every other strength are not walked. The values proof of the plan (exports deep equal for every member) has to carry those.

Mend: `compare` always prints the cases and tiers walked, the count of map pages met and the list not met. A case that seeds the Day Master change note. The last line names the scope, so "the same words" is never read as the whole app.

### S3. Words the walk does not read

Lines 213 to 219: page text, `aria-label`, `alt`, `title`. Not read: `placeholder` (eight in the app: `OnboardingSteps.jsx` 596, `AIConsultantScreen.jsx` 296, `SelfReportScreen.jsx` 172, `AuthModal.jsx` 149, 150, 218, `CompatFriendB1.jsx` 284, `PasswordRecoveryModal.jsx` 58, `EnergyManualScreen.jsx` 123) and the value of an input. A moved placeholder shows in pixels only, and pixels are no gate now. The J batches move labels of these very forms. Mend: add `placeholder` and input values to the labels.

### S4. The taps never made are not named, and the list catches reading words

Lines 223 and 235. A target whose name matches the list is skipped with no note. The list is matched anywhere in the first 60 characters of the target's own words, with no word edge: "send", "reset", "remove", "forget", "erase", "email", "install", "pay ", "buy ". A card whose line begins with such a word is never opened, in both runs alike. Part 5 added "share to ": the three share buttons of the identity card are no longer tapped, so the card's status lines ("Rendering your card…", the "Image saved" line, the failure line) are no longer read on any screen (`out/coverage.txt`: 0 screens in the part 5 walk, 4 in the part 3 walk). The header of the tool says so. The capture's output does not. Mend: `log.txt` lists each name skipped by the list once a route, the capture's last line counts them, and the list matches whole words.

### S5. An empty or broken run passes

Lines 481, 540, 626 to 629. `compare` of two runs with 0 screens prints ✓ and exits 0 (`out/compare-handmade.txt`, case 3). A capture in which routes stopped on an error still exits 0. Mend: `compare` fails under a floor of screens and on a route with 0 screens. The capture fails on a stopped route.

### S6. `sizes`: three gaps

`out/sizes-scratch.txt`, my own scratch builds. The guard holds on the fault of the history: the old function with a content module that reads the loader is red on four counts (start-up load 3,492 KB), red on two counts when no first screen reads the slice, and a first screen that reads the loader itself is red on two counts. The new rule is green: the content file alone in `reading-content` (1,427 KB), start-up load 805 KB. The builder's proof in `work/23/scripts/part4-chunk-rule.out.txt` says the same.

`--no-content-yet` is safe. Line 665 reads it only when no chunk holds the file's digest. All four red builds stay red with the flag on. A build that reads the JSON by a named import drops the digest: it is red with and without the flag (line 666). So a flag left on by mistake hides nothing under today's chunk rule.

The gaps:
- Lines 640 to 649: a file named by `index.html` that is not found is skipped in silence. With the script and link paths moved under `/app/`, a dist whose first paint imports the content chunk gives "0 files, 0.00 KB" and ✓, exit 0. Mend: fail when a reference is not found or the start-up load is empty.
- `sizes` is in no gate list. `RULES_FOR_BUILDERS.md` line 28 does not name it and `npm run check` does not build. A batch that forgets it is the likelier slip than a flag left on. Mend: add `sizes <dist>` with no flag to the gates.
- The load of a cold open on an app route is not measured. From the first batch that reads the loader until T, the app core waits on both `content` (1,260 KB) and `reading-content` (1,427 KB). `App.jsx` line 185 reloads the page after 30 s on the loading screen, a time its comment sizes for about 730 KB gzip. With both chunks that wait is about 1,135 KB gzip. Mend: `sizes` prints the static load of the app core chunk and holds it against a line, and the wave 1 check looks at the watchdog.

### S7. The loader: a miss is silent, and no test of it runs in `npm run check`

`readingContentCore.js` lines 51 to 56. My reading of the four questions:
- A wrong word: no path. `unit()` reads own keys at the exact address and has no fallback to another member, form or sign.
- An empty place: yes. A variable, member, form, alternate or sign that is not there gives `null` with no throw and no log. A screen that prints it shows nothing where the old code showed a word. A fill-in with no value stays on screen as `{name}`, as in the resolvers today.
- Out of reach: `unit()` still gives the words, `members()` leaves the member out. As the app ships today.
- The big file: a static import in a chunk the app core depends on, so no caller runs before it is in. The first screens cannot import it (eslint, and `sizes` behind it). `out/eager-graph.txt`: the 57 files of the static graph of `main.jsx` are all matched by `EAGER_FILES`. A failed chunk load reloads the page once (`App.jsx` lines 186 to 194), as on main.
- The slice against the whole file: `--check` holds both to the station and to each other (lines 236 to 240). I found no path to a disagreement inside one build.

No tool in `npm run check` calls `createReadingContent`, `unit()`, `members()` or `fill`. The rails' proofs (`work/23/scripts/rails-proofs-rebased.out.txt`, `early-names.mjs`) are runs by hand whose scripts live in the notes. They test what they say. Mend: a small qa tool in `npm run check` that reads every unit of the file back through `unit()`, checks a miss, an out of reach unit and `fill`, and a way for a caller to make a miss loud in the dev build before the J batches print `unit()` straight into a screen.

## Notes

- `build-reading-content.mjs` line 221: the size guard prints a warning and exits 0, as the plan asks. It sits in 491 lines of `npm run check` output.
- `eslint.config.js` lines 30 to 46: the guard sees direct static imports. A dynamic `import()` of the loader in a first screen, or a path through a file not in the list, is seen by `sizes` only.
- `export-reading-templates.mjs` line 368: a screen counts as in step when it imports the loader and holds the variable's id anywhere, a comment included.
- `qa-words-same.mjs` lines 382 and 534: a wait that ran out is counted, not marked on its screen. "The same nine in both" cannot be read from the files.
- Line 333: localStorage is cleared at every load, sessionStorage is not (`GuidanceHub.jsx` line 32 keeps a once a session mark).
- Line 659: `sizes` reads the digest from the tool's own tree. Run it from the worktree the dist was built in.
- `compare` does not warn when the runs carry different `tool_sha1`. The live proof was walked with the tool of part 3.
- The screenshot is the 390 x 844 frame, not the whole page.

## 6. The builder's proof files against the SUMMARY

- `proof-live.out.txt`: 1,628 of 1,628 the same text, 0 only in one run, 0 read too early, 103 pixel lines. As the SUMMARY says.
- `proof-dev.out.txt`: 937 of 937, 57 pixel lines. As the SUMMARY says, but "every route" is wrong: `compat-reveal` was walked in neither run (M2).
- `scripts/planted-word.out.txt`: the planted name is caught, 219 screens named, exit 1. As the SUMMARY says. The plant is in `archetypeSource.js`, so it says nothing about the three first screen readers of the slice (S2).
- `gates-final.log`: as the SUMMARY says, and as my own runs give.
- Not in the SUMMARY's weak points: the cap (S1), the dev reveal (M2).

## The ruling on pixels (MERGE.md)

Sound as a rule for now, since text is the gate. Three weak points:
1. "Walked again once, and noise if the second walk matches" forgives a real difference that comes and goes, and a word read before its chunk is in is that kind. Main against main gave 0 text differences in 2,565 screens with the final waits. So a text difference in a batch is a finding until someone reads the two texts and says what differs. An empty place or a raw `{token}` is a finding even when the second walk matches.
2. The rule speaks of a box on the same element. `compare` prints a count and the first 30 lines (line 608), no box. The reader needs the script in `work/23/scripts/pixel-noise.mjs` or a tool of the same kind in the repo.
3. One small real change on one screen (a lost bold, a placeholder) has the size of the noise (median 237 pixels). The rule cannot tell it apart. The noise has named sources the tool does not wait for: one shot timers of 1.4 to 3.3 s (`JourneyStage.jsx` 239, 392, 396, `UpgradeModal.jsx` 69, `useReading.js` 24) and the Welcome plate that turns every 1.9 s (`WelcomeScreen.jsx` 25), against a wait for timers of up to 1 s (line 281). I did not test that they explain all of it.

## 7. B32's mend (6ceacb57): the three items are mended

Read, and items 1 and 2 run in my scratch worktree, reset after.
1. A line written by hand at the key of a row marked to write: `sync --check` exits 1 and names the key. One sync takes the row off, sets `written` to 1 of 50, adds the provenance row "by hand, in the station JSON", and the three checks exit 0. Rows marked to write in the station: 536. Mended.
2. A live variable set to planned (`code.CompatB1.TIE`): the content tool exits 1, writes nothing, names the variable, its 10 units and the reason, and asks for `--drop`. Mended, and wider than asked: it holds for any unit that would leave. One note: with the file on disk missing or not JSON (line 266) there is nothing to hold against and the tool writes.
3. The two READMEs give the five steps of going live, the two variables with no page and the tier of the axis. Mended.

## What I did not check

- No capture and no browser run. M3 is from the code. S4's loss is not counted.
- `work/23/baseline/` and the baseline's third pass.
- `PROGRESS.md` read by search, not line by line.
- Whether the three SVG `text` elements of the app are in the page text the tool reads.
- G1, G2, G3 and the merged stack.
- The lock check and the engine goldens beyond their exit inside `npm run check`.
