# B26 S2 summary: tpl_depth and tpl_chapters keys

Builder of S2, 8 December 2026. Worktree `scratchpad/wtS2`, one local commit `357334f3` on origin/main `148eb38e`, not pushed. Ledger: `PROGRESS.md`. Scripts and proof: `scripts/`. Logs: `logs/`.

## Done

- The ten (C) variables of S2 have their words in the station, 37 units:
  - `TEMPLATED/tpl_depth.json`: `stars_claim` (4), `rescue_label` (2), `missing_label` (7), `share` (4), `when` (7).
  - `TEMPLATED/tpl_chapters.json`: `claim` (4), `decade_label` (2), `year_head` (3), `years_lock` (1), `brings` (3).
- The words were read out of the code, never typed: `scripts/s2code.mjs` cuts each expression at its exact place and evaluates it with every name bound to a {token}. `scripts/write-station.mjs` writes the keys and a `$provenance` row per file, and switches the ten records in `variables.json` (source station, forms and units by the station, `NOT_IN_STATION` off). Only those ten records differ from main.
- `source.also` lists every code place that still holds the words, as the audit cites it (the director's note). `years_lock` also lists `ChaptersViews.jsx EnergyChaptersPage lock` (line 187, the same words, not in the audit).
- The md mirrors (`by_axis/md/TEMPLATED/tpl_depth.md`, `tpl_chapters.md`) carry the 37 rows, made by the twin tool.

## Proof

- `scripts/proof.out.txt`: 37 of 37 units read back with `unit()` from the content file, 815 cases where the station unit filled with real values is set against the app code's own expression: 0 differences. Main's 7,610 units of 194 variables unchanged, out of reach list the same. Now 7,647 units of 204 variables.
- `scripts/planted-break.out.txt`: two words changed in the content file give 17 differences and exit 1.
- Gates: the four map steps (second run writes 0, `--check` exit 0), content `--check` exit 0, eslint 0 errors (91 warnings), `npm run check` exit 0, `npm run build` exit 0. The live dist is byte for byte main's (`logs/dist-diff.txt` empty). No DevBar, data-devbar or dataVarMap in it.

## Choices and what did not fit

- Keys beside `units`, not in `units` as the audit suggested: `build-depth-content.mjs` and `build-chapters-content.mjs` copy the whole `units` map into `depth.js` and `depthChaptersEnergy.js`, so a key there changes an app module and the dist.
- Risk: `build-chapters-content.mjs --polish` and `--fix` rewrite `candidates` as `{ units, __ore }` and would drop the five keys of tpl_chapters. Not my file. It moves to `tools/obsolete/` in T, until then the tool needs a fix before its next use.
- Forms grew where the code holds more than one fixed piece: stars_claim 1 to 4, rescue_label 1 to 2, chapters claim 1 to 4, decade_label 1 to 2, year_head 2 to 3. Whole sentences where the cases are few. The middle dot that joins clauses (missing_label, rescue_label) stays a rule of the resolver.
- The map tool rewrites the dev-only `src/components/dev/dataVarMap.generated.json` (generated).
- Near copies, not listed: "You are in your ..." in `JourneyStage.jsx:599`, `V5Views.jsx:173`, `DepthViews.jsx:135` are other sentences (persona decade, middle dot), not the words of the chapters claim.

## Mend: no generator loses words (the director, 8 December 2026)

Commits now `ce8dbff7` (the keys) and `55a6a8c0` (the mend) on origin/main `269fce1e` (main moved by notes only), not pushed.

- `build-chapters-content.mjs` `--polish`, `--fix` and `--adopt` rebuilt `candidates` as `{ units, __ore }` (and `--adopt` the whole header too). Now every key the tool does not own is written back byte for byte: the five S2 keys, the header and the earlier `__ore` and `$provenance` rows. A unit it replaces or leaves out goes to `candidates.__ore.retired` with a reason. If a key it does not own would still change, the tool refuses, writes nothing and names the keys.
- `build-depth-content.mjs` `--adopt` kept the keys beside units, but lost the words of a unit it replaced. Those words now go to `candidates.__ore.retired_<date>_adopt`, behind the same guard. Its other modes write only `depth.js`. No other tool writes these two station files.
- Proof on scratch copies (`scripts/prove-tools.mjs`, `scripts/prove-tools.out.txt`): 45 of 45 pass. Every mode keeps the five keys byte for byte, the header and the earlier rows, and 0 words of the station are lost. Two planted breaks (a key dropped in the keeping code) are refused with exit 1, the key named and the station untouched. On main's tools, `--polish` drops all five keys and depth `--adopt` loses the replaced words.
- Gates: the four map steps (wrote 0, `--check` exit 0), content check current, eslint 0 errors (91 warnings), `npm run check` exit 0, `npm run build` exit 0, live dist byte for byte main's (`logs/dist-diff2.txt` empty), no DevBar, data-devbar or dataVarMap.
