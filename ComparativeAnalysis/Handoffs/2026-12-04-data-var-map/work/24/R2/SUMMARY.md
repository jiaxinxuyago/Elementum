# R2 summary: round 2 of B26 (S1, S2, S3) in one stack

Merged 8 December 2026 in `scratchpad/wtR2` from origin/main 182b0eec (notes only past fbedeb41, the app the same). Six local commits, not pushed:

| Batch | Commits in the stack | From |
|---|---|---|
| S1 | a57dafac, 0cd52864 | 11f5c7fb, 28fd4763 |
| S2 | 453f08e0, a55eb430 | ce8dbff7, 55a6a8c0 |
| S3 | 243d7c6f, 598c2e9e | f6c96f19, fe1bfd58 |

## The merge

- Conflicts came only in generated files. For each one, HEAD's side was taken and then the tools ran: the twin tool, the four map steps (the third writes 0), `build-reading-content.mjs` and `--check`, then the sync's `--check`. No file was merged by hand. `variables.json`, the station JSON and the tools merged with no conflict.
- `hand-kept.out.txt` (`scripts/hand-kept.py`): 33 records of `variables.json` changed (S1 12, S2 10, S3 11, the last being S3's note on lock_whole_year). Each one equals the record in its batch's head, and the other 326 equal main's. All 39 station JSON and tool files the batches changed equal their batch's head.

## Proof

- `union.out.txt` (`scripts/union.py`): the content file adds 32 variables and 270 units, exactly the batches' own (S1 185, S2 37, S3 48). Each batch's variables equal its own head's. Main's 194 variables (7,610 units) are unchanged. Now 7,880 units of 226 variables.
- The batches' own proofs on the stack:
  - S1 `proof-S1.out.txt`: 185 of 185 equal the code words, 8 of 8 fill-ins, main unchanged.
  - S2 `proof-S2.out.txt`: 37 units, 815 comparisons, 0 differences, main unchanged.
  - S3 `proof-S3.out.txt`: 48 of 48 read back and rendered equal, main unchanged.
  - Each of the three exits 1, and only on its own rule that the file holds no new units but its batch's. That rule cannot hold on a merged stack. `union.out.txt` replaces it.
- The tools proofs:
  - S2 `prove-tools-S2.out.txt`: 45 of 45 pass.
  - S3 `prove-tools-S3.out.txt`: every mode byte for byte the same, the same output as S3's own. The one new line: the sync now names the code copies of `frames.read` (the S1 round 2 copy check reading S3's `source.also`).
- The copy check (`copy-proof.out.txt`): four md edits, two from S1, one from S2 (`stars_claim.single`) and one from S3 (`frames.read`), then the sync.
  - `npm run check` exits 1 and names `chaptersResolve.js FN_WORD` and `dailyGuidance.js RELATIONS`, each with the word it still holds.
  - The S2 and S3 copies are named as "cannot verify". Their `source.also` cites a function or a line (resolveStars, DepthViews.jsx:282), not a table, so no exact place can be read. B30 lists "cannot verify" copies without failing the check.
  - Run in a scratch worktree, since removed.
- Gates on 598c2e9e:
  - eslint: 0 errors, 91 warnings.
  - `npm run check`: exit 0.
  - The four map steps: wrote 0, `--check` exit 0.
  - The content check: current.
  - The build: exit 0.
  - The live dist: byte for byte main's (`dist-diff.txt` empty). No DevBar, data-devbar or dataVarMap.

## Not done, or weak

- L0 has not landed. The stack rebases onto it with the same rule: take main's side of every generated file, rerun the tools.
- An edit to an S2 or S3 word is named but does not turn the check red, because its code copy is built by an expression. Turning it red would need a table in code, or a field path in `source.also` that leads to a plain string.

## The lock: words the app still shows from code are read-only in the md (coordinator, 8 December)

Commit 8b9cd52e on top of the stack (598c2e9e), on 182b0eec. Not pushed. origin/main is now 2fdc30a6, which adds notes only.

- The rule, in `tools/datamap/stationMd.mjs` (`shownFromCode`), is one for all three batches. It covers a variable B26 moved from code to the station: its id starts with `code.`, its source is the station, and its `source.also` names code files the app reads.
  - In the station md, each of its words shows read-only, with the reason in the key cell: "read-only: still shown from <file>, editable once its screen reads the content file".
  - The sync refuses an edit to such a word, writes nothing of that twin, and names the word and its code files. `npm run check` names them too.
  - The lock comes off by itself when a later batch takes the code places out of `source.also`.
- 270 words of 32 variables are locked (S1 185, S2 37, S3 48). The editable words in the twins go from 8,089 to 7,819. The exact-place copy check stays as a second guard.
- The templates README has a new item 11 with the rule. The twin tool and the sync pass the lock to the twin.

Proof (`lock/`):
- `lock-proof.out.txt` (`scripts/lock-proof.sh`, run on a scratch worktree): edits to FAMILY/root.md `fn_word` (S1), tpl_depth.md `stars_claim.single` (S2) and tpl_domains.md `frames.read` (S3) are all refused.
  - Each is named with its file: chaptersResolve.js, depthResolve.js, and DepthViews.jsx with JourneyStage.jsx.
  - The station keeps the three old words.
  - In the same run, an edit to GOD/bijian.md `decade_lines` (no lock) is written.
- `lock-proof-alone.out.txt`: that unlocked edit alone syncs with exit 0. `npm run check` then stays red only on its generated module, as B30 does.
- `proof-S1/S2/S3.out.txt`: the units are unchanged against the code (S1 185 of 185, S2 37 with 0 differences, S3 48 of 48).
- `union.out.txt` PASS: 270 units added, main's 7,610 unchanged.
- `hand-kept.out.txt`: 38 of 39 files equal their batch's head. The 39th, `sync-md-to-station.mjs`, differs only by this commit.
- `copies-regress.out.txt`: 0 judgements lost, 0 false differs.
- `prove-tools-S2.out.txt`: 45 of 45 pass.
- `prove-tools-S3.out.txt`: the same as before, except that its sync step now finds no editable `frames.read` row and writes nothing. That is the lock working.
- Gates on 8b9cd52e:
  - eslint: 0 errors, 91 warnings.
  - `npm run check`: exit 0.
  - The four map steps: wrote 0.
  - The content check: current.
  - The sync check: 259 twins agree.
  - The build: exit 0.
  - The live dist: byte for byte main's. No DevBar, data-devbar or dataVarMap.

Weak:
- When one twin holds both a locked edit and an unlocked edit, B30 refuses that whole twin, so neither edit syncs until the locked line is put back.
- After a mixed run (the 3 refusals and the free edit), the twin tool stops after the sync, as B30 does for any read-only edit.
- The four older station variables with code copies (STEM.archetype_name, STEM.dm_claims, STEM.dm_mechanism, tpl_type · circle) keep B30's behaviour: editable, and red until the director writes the copy.

## The round 2 check's mends (work/24check/CHECK.md, PASS WITH NOTES)

The stack was rebased on origin/main dd8d1bcc, which adds notes only. Not pushed. Hashes now:

| Batch | Commits |
|---|---|
| S1 | d3cc1719, e65eb85e |
| S2 | 9f8c99a9, 6b78335e |
| S3 | f2c10adf, 92ff744a |
| the lock | ffa86af3 |
| the mends | 24c63495 |

1. **The lock holds from the JSON side.**
   - Each of the 32 records keeps `lock_base`: a hash of each of its 270 words as moved from code, by station file and key, written by `node tools/datamap/lockBase.mjs --write <ids>`.
   - Drift is a locked word that is not its base: a hand edit of the JSON, a key renamed, or a word with no base. On drift:
     - `build-reading-content.mjs` refuses to write, and its `--check` fails.
     - The sync names the drift first, and its content step then refuses.
     - `sync --check` fails, and so does `npm run check`.
     - Each message names the word, its variable and the code file that still shows it.
   - The map fails on a lock base with no lock, so a screen batch that takes the code places out of `source.also` takes `lock_base` out with them. `shownFromCode` now lives in `load.mjs`.
2. **One flag rule.** `NOT_IN_STATION` comes off all 32 records (22 still carried it). The words are in the station, and `source.also` with the lock says the app still reads code.
   - The flag's definition in the map documents (`docs.mjs`) now says this.
   - Page fields keep the flag while their page draws the words from code. Their screen batches take it off.
3. **`build-stars-content.mjs --adopt`** keeps an existing station's header as it is, every `sources` path included. The handoff is named in the provenance row, as the chapters tool does. A new file still gets the tool's header.

The templates README item 11 adds the JSON side of the lock. The mends left the content file unchanged.

Proof (`mend/`):
- `json-door-proof.out.txt` (`scripts/json-door-proof.sh`, the checker's case on a scratch worktree): `FAMILY/core.json` `fn_word` changed by hand to "your own energy, checker".
  - The sync named it and exited 1 at the content step.
  - The content file is byte for byte as before: hash cca1bd1acbde6fac before and after, and the unit is still "your own energy".
  - `build-reading-content.mjs --check`, `sync --check` and `npm run check` each exit 1 and name the word with `chaptersResolve.js`.
  - With the code places taken out of that record and `lock_base` left in, the map fails: "a lock base with no lock".
- `lock-proof.out.txt`: the three md edits (S1, S2, S3) are refused and named, and the unlocked edit is written. `lock-proof-alone.out.txt`: the unlocked edit alone syncs with exit 0.
- The batch proofs: S1 185 of 185, S2 0 differences, S3 48 of 48.
- `union.out.txt` PASS: 270 units added, main's 7,610 unchanged.
- `records-after-mend.out.txt` PASS: all 33 records equal their batch's record, less the mend (the lock base added, the flag taken off).
- `hand-kept.out.txt`: the station JSON equal their batches. `sync-md-to-station.mjs` and `build-stars-content.mjs` differ from their batch heads only by the R2 commits.
- `copies-regress.out.txt`: 0 lost, 0 false differs.
- `prove-tools-S2.out.txt`: 45 of 45 pass.
- `prove-tools-S3.out.txt`: every mode byte for byte the same. Stars `--adopt` now changes only `$provenance`, and `sources` keeps its path.
- Gates on 24c63495:
  - eslint: 0 errors, 91 warnings.
  - `npm run check`: exit 0.
  - The four map steps: the third writes 0.
  - The content check: current.
  - `lockBase.mjs --check`: 270 words as moved.
  - The build: exit 0.
  - The live dist: byte for byte main's (`dist-diff.txt` empty). No DevBar, data-devbar or dataVarMap.

## For the J batches: words still only in code that the map never counted

The checker found these. They were not moved now. Each screen batch adds them to the map and the station when it switches the screen.

- `Elementum_App/src/components/journey/EnergyJourney.jsx:193`, RelationMark `said`, the case where neither energy is the core: "{El} feeds {El2}" and "{El} shapes {El2}". It is not a FAMILY member. It belongs with `code.EnergyJourney.RelationMark`.
- `Elementum_App/src/components/journey/EnergyJourney.jsx:187`, RelationMark core form, the aria-label "{El} is your own energy", with the fallback "This energy is your own energy".
- `Elementum_App/src/content/dailyGuidance.js:45, 64, 82, 100, 118`, the RELATIONS tone tags "companion", "expression", "acquisition", "pressure" and "nourishment". `components/dashboard/consultantPayload.js:105` sends them to the Mentor. They belong with `code.dailyGuidance.RELATIONS`.
- `Elementum_App/src/components/reading/domainsResolve.js:45`, GATE_SPAN, the age words "birth to 15", "16 to 34", "35 to 47" and "48 on". They fill `seat_meta` (`depthResolve.js:362`) and the seat lines of `domainsResolve.js:145`.
- With no map variable at all:
  - `Elementum_App/src/components/journey/DomainsViews.jsx:74 to 76`, the "parts" sentences of the domains claim.
  - `Elementum_App/src/components/journey/DepthViews.jsx:404 and 457`, the stars Seeker lock line "Every guest’s reading, and the guests your decades bring, open with Seeker."
  - `Elementum_App/src/components/journey/DepthViews.jsx:367`, "Its full reading opens with Seeker."

## Notes left from the check

- One locked edit still holds back every edit in the same md file (B30's rule for read-only parts). No word is lost, and the held-back word syncs once the locked line is put back.
- `code.AlmanacYearB2.lock_whole_year` stays code-held. It goes to S4, as its record says.
