# B26 S3 summary: tpl_domains, tpl_stars and tpl_year keys

Builder of batch S3, 8 December 2026. Worktree `scratchpad/wtS3` from origin/main fbedeb41. Ledger: `PROGRESS.md`. Evidence: `scripts/`.

## What is done

10 of the 11 variables have their words in the station and their map record switched from code to the station. 48 units, every one read from the code by a script, never typed.

| Variable | Station key | Units (forms) |
|---|---|---|
| `code.DomainsViews.claim` | `tpl_domains.json` `candidates.claim` | 3 (single, pair, even) |
| `code.depthResolve.domain_intro` | `tpl_domains.json` `candidates.domain_intro` | 9 (rules_one, rules_many, rules_none, sits_one, sits_both, sits_all, split_first_one, split_first_many, split_next) |
| `code.DepthViews.seatHead` | `tpl_domains.json` `candidates.seat_head` | 3 (one, many, none) |
| `code.depthResolve.seat_meta` | `tpl_domains.json` `candidates.seat_meta` | 6 (from, from_year, plain_view, tense_coming, tense_now, tense_lived) |
| `code.depthResolve.gap_label` | `tpl_domains.json` `candidates.gap_label` | 1 |
| `code.depthResolve.period_label` | `tpl_domains.json` `candidates.period_label` | 3 (decade, decade_now, year) |
| `code.domainsResolve.notes` | `tpl_domains.json` `candidates.notes` | 6 |
| `code.DepthViews.domain_frames` | `tpl_domains.json` `candidates.frames` | 11 |
| `code.depthResolve.star_where` | `tpl_stars.json` `candidates.star_where` | 5 (gate, gate_now, gate_from, decade, decades) |
| `code.DepthViews.stars_years_lock` | `tpl_stars.json` `candidates.years_lock` | 1 |

- Address: `unit(<variable>, 'one', <form or '-'>)`. Fill-ins are `{name}` tokens for what the code computes (names, numbers, years, the article). A choice the code makes between typed phrases is a form of its own. Each key has a `$provenance` row (batch `B26 S3`) with the code lines, what each fill-in stands for, and the glue the code keeps (", " and " and " between split clauses, " · " between meta parts).
- `variables.json`: the 10 records point at the station (`kind station`, path, key), `forms`, `units`, `written` count the units held, `form_axis` PART where forms > 1. `source.also` lists every code place that still holds the words, as the director asked: file:line, the name on that line where there is one, then in brackets the function and the forms it holds (41 places). A name after the line number is checked to be on that line, so the recount gives no warning. `NOT_IN_STATION` stays, with a new flag note: no code reads the station yet.
- Station files made: none new. Two changed: `TEMPLATED/tpl_domains.json`, `TEMPLATED/tpl_stars.json`, and their md mirrors by the twin tool.

## code.AlmanacYearB2.lock_whole_year: the fallback

The year voice gate refused the line (`build-year-content.mjs --gate`, `scripts/gate-lock.out.txt`: unknown family "lock", slot {year} not allowed). By PLAN S3 the line goes to `tpl_almanac` in S4. It is not written here. Its record stays on code, with a note that names the gate and S4.

## Why not `candidates.units` (as the audit named for tpl_stars and tpl_year)

`build-stars-content.mjs` and `build-year-content.mjs` copy the whole `candidates.units` into `depthStars.js` and `year.js`. A new unit there makes `npm run check` fail on a stale module, or changes an app file. The words sit in keys of their own beside `units`, which no generator reads. `build-domains-content.mjs` reads only named keys, so `domains.js` is unchanged too.

## Found on the way

- `domain_frames` gains 2 forms the map did not list, on the live page: `eyebrow_caps` "THE DOMAINS · {DOMAIN}" (DepthViews.jsx:293) and `seat_lock` "This seat’s {domain} reading opens with Seeker." (:315). The map said 9, the record now says 11.
- The claim is drawn without a full stop at DepthViews.jsx:117, V5Views.jsx:164 and JourneyStage.jsx:598. The station holds DomainsViews.jsx:72 (with the full stop). The live door adds " ›" (DepthViews.jsx:322). Named in `source.also` and the provenance note.
- Lock lines near the S3 words that are no variable of the map: "Every guest’s reading, and the guests your decades bring, open with Seeker." (DepthViews.jsx:404, a fixed label of a page in pages.json) and "Its full reading opens with Seeker." (:367). They stay in code.

## Proof

`scripts/proof.mjs` (out: `scripts/proof.out.txt`), exit 0:
- 48 of 48 units read back with `unit()` from the built content file equal the code words. Each source piece is found in the code file, and the app source files are main's (0 differ).
- 48 of 48 rendered: the code's own expression, run on test values with its helpers taken from the code (NUMW, pl, an, CHAPTER, GATE_START, list, gateTense), equals `fill(unit, values)`.
- Content file: 7,658 units of 204 variables (main 7,610 of 194). Main's units changed 0, removed 0. 48 added, all in the spec. Bag of words equal for every old variable. `out_of_reach` equal.

## Gates

- The four map steps: map exit 0, twins exit 0, map again wrote 0, `--check` exit 0. `qa-data-var-map`: no warning of the recount. `build-reading-content.mjs --check` current.
- `npm run check` exit 0, eslint 0 errors (91 warnings, the baseline) (`scripts/check.out.txt`).
- `npm run build` exit 0. Live dist against main's (origin/main 148eb38e, notes only past fbedeb41): `diff -rq` empty (`scripts/dist-diff.txt`). No DevBar, data-devbar or dataVarMap.

## Frozen

Two local commits in `scratchpad/wtS3`, f6c96f19 (the station words) and fe1bfd58 (the stars tool mend), rebased on origin/main fd3f7f8c (main moved by notes only since fbedeb41). Not pushed. After L0 lands: rebase, keep main's side of every generated file, rerun the twin tool, the four map steps, `build-reading-content.mjs` and `--check`, `scripts/proof.mjs`, and the dist compare.

## The tools that write tpl_stars.json or tpl_domains.json (coordinator, after the first report)

- `build-stars-content.mjs --adopt` dropped the S3 keys: it rebuilt `candidates` as `{ units, __ore }` (`scripts/tools-proof/prove-tools-before-mend.out.txt`). Mended (commit fe1bfd58): it keeps every key it does not own, in the candidates and at the top level, in its place. It still writes its own header fields and a `$provenance` row, as before.
- Every mode, each on a clean scratch worktree (`scripts/tools-proof/prove-tools.sh`, out `prove-tools.out.txt`): stars default, `--check`, `--adopt` (a handoff of the station's own 287 units: the S3 keys byte for byte the same, units and `__ore` equal). Domains default and `--check`: tpl_domains.json and tpl_stars.json byte for byte the same (the tool writes only domains.js). Year default, `--check`, `--gate`, `--adopt`: both files byte for byte the same, and a probe key planted beside `units` in tpl_year.json is kept. `sync-md-to-station.mjs --dry` writes nothing, and the sync of an edit to `frames.read` writes that word, keeps the old word in `__ore`, and leaves the other S3 keys and the key order as they were.
- Other writers: the one-off batch landers under `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/{stars,domains}/` and `section-audit-2026-10-21/domains/apply-tweaks.mjs` load the whole file and write it back with their edits. None rebuilds `candidates`. They land finished batches and were read, not run.
- Gates after the mend: `npm run check` exit 0 (eslint 0 errors, 91 warnings), map `--check` and content `--check` pass, build exit 0, the live dist byte for byte main's (`scripts/dist-diff.txt` empty), no DevBar, data-devbar or dataVarMap.
