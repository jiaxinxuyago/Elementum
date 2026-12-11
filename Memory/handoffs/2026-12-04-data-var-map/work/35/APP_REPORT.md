# Q49 app batch: builder's report (work/35/APP_REPORT.md)

Saved by the director, 11 December 2026, from the builder's final message, unchanged.

Branch `q49-app` in S/wtQ49A has one commit: fd9ae406 "Q49 ruling 2: remove the draft lines", on 97e07a65. Nothing was pushed, and nothing was written to /home/user/elementum. The tree is clean. S = /tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad.

**Only ruling 2 is done. I stopped rulings 1 and 4 under the brief's stop rules. Nothing was changed for either, so the branch has no commit for them.**

## Ruling 1 ("Keep the mix." with the capital): stopped, nothing changed
- **The code already reads the station.** `journeyData.js:855` and `:857` (characterLine) read `code.journeyData.keep_line` from the content file. Batch G5 moved that word into `TEMPLATED/tpl_journey.json` `keep_line` = "Keep the mix." The words typed at "lines 785 and 787" in the brief are gone.
- **The other station word is printed mid-sentence, so I stopped.** `CONDITION/balanced.json` `fold_verdict` = "keep the mix." Two places print it mid-sentence:
  1. **The word sheet of the condition word on a Balanced chart.** `journeyData.js:273` fills the frame `tpl_journey` `words_sheet.cond_balanced` = "{defline} Nothing to force; {balanced_line}". The screens print "…Nothing to force; keep the mix." With the capital it would read "Nothing to force; Keep the mix." B31's captures show this on 9 screens, live and dev: case `balanced`, every tier, reached by tapping the "Balanced" pill on `reveal`, `app-reading` and `app-daymaster`.
  2. **`JourneyStage.jsx:848`, the Energy Manual tile on a Balanced chart.** It prints "Nothing to force — {m.foldVerdict} The map below is yours to wander." (`m.foldVerdict` comes from `journeyData.js:546`.) No captured screen shows it.
- No screen changed.

## Ruling 4 (delete calculator.js PATTERNS): stopped, nothing deleted
`engine/calculator.js:688` sets `patternKey`. `PATTERNS` (lines 689 to 693) feeds `pattern:` at `:759`. The values outputCt, wealthCt, officerCt and tgMap (lines 684 to 687) feed only patternKey.

These read `chart.pattern` or carry it:
- **Screens: none.** The `pattern` fields in `depthResolve.js`, DepthViews, DomainsViews and positionsResolve are another thing: the domain page's pair line.
- **The Mentor: none.** `consultantPayload.js:78` sends `pattern: chart.tgPattern`. The field has the same name, but its value is tgPattern, not chart.pattern. `workers/` and the other tools do not read chart.pattern.
- **Stored records (this is why I stopped):**
  - `store/chartContext.jsx:277` writes the whole chart object, `pattern` included, to localStorage `elementum_chart_v1` on every device. The app reads it back at `:123`. No code reads `pattern` from it.
  - The prompt harness `ComparativeAnalysis/Prompts/chart.mjs:98` copies `chart.pattern` into the harness chart. `describeChart` (`:107`) prints "pattern {name}" in the chart sheet. `handoff.mjs:155` writes that sheet and JSON into Handoffs folders, for example `ComparativeAnalysis/Handoffs/2026-10-01-geng-golden-v07/chart/golden.md` line 7 "pattern 通关格", and `golden.json`. `assemble.mjs` reads it too. chart.mjs is broken today (Q48 N8). I did not run it.
  - `Memory/handoffs/2026-12-04-data-var-map/work/5/qa/live.json` holds a stored localStorage chart that includes pattern.

## Ruling 2 (remove the draft lines): done, commit fd9ae406
**Resolvers.** A unit the station does not hold now has `text: null`, and `draft: true` stays as the flag the coverage tools read. A unit that is a whole optional block becomes null through `said()`. A list row whose unit is missing is dropped.
- **depthResolve.js**
  - `unit` and `fill` are at `:54` and `:57`, `said` at `:63`.
  - Removed: GLOSS, STAR_GLOSS, GATE_LIFE (life_draft), SEASON_PHRASE, BREAKER, RESCUE, BREAKER_V2, rescueText, ruleText, statusText, statusText2, `bare`, and every draft argument (stars, structure, status, rescue, strongest, missing, season, bridge, needs, seen, pairs, bonds, none_hard, byYear).
  - Lists filtered at `:257`, `:270`, `:276` to `:277`, `:369` and `:372`. Optional blocks made null at `:234`, `:258`, `:264`, `:305` and in voidNote at `:97`.
  - Bonds stay in the model for the ties figure.
- **chaptersResolve.js:** `unit` at `:39`, `said` at `:46`, `pair` at `:50`. Removed dChapter, dGround, dDomain and dDecade (old lines 70 to 74) and the inline drafts (old lines 161, 195, 202). Grounds become null at `:138` and `:151`, favours are filtered, and `land` is null when its line is missing.
- **almanacResolve.js:** `unit` and `depthUnit` at `:69` and `:70`, `headline` at `:93`. Removed LAND_PHRASE, GROUND, MARK_HEAD and the drafts of headline, energyLine, ruleLine, groundLine and landing.
  - A headline needs the energy clause. A missing lead clause is left out.
  - A year row gets `line` only when the station holds it.
  - `ahead` and `marked` drop rows with no headline.

**Views.** These guards draw nothing in place of a missing unit, and they remove the dev "draft" tags, which only showed beside a draft:
- `DepthViews.jsx`: U at `:35`. `shown` at `:358` now needs text. Rule, status and strongest are guarded in 3 layouts. Bonds are filtered at `:514`, `:591` and `:626`.
- `ChaptersViews.jsx`: energy guarded, lines filtered at `:165` and `:249`, favour tags removed.
- `AlmanacViews.jsx`: T at `:66`, Hero h1, hub h1 and h2 guarded.
- `AlmanacDayB1.jsx` and `AlmanacMonthB1.jsx`: tags removed.
- `AlmanacHubB1.jsx`: head at `:42`, and aria-labels drop "null".

**Map.** I updated the six engine_keys lines of `code.almanac.BOND_KIND` and seven cited lines in variables.json and pages.json, so the recount still shows 0 stale and 0 moved. `code.depthResolve.GLOSS` and `STAR_GLOSS` now say no code reads them. Their words stay in the station. I kept the line counts of the chaptersResolve and almanacResolve headers, so their citations hold.

**Kept, not removed: the dev row in `AlmanacViews.jsx:215` ("{domain} · {cue}" with "pair to write").** It is drawn today on the dev site's "before" design view, which is set from the DevBar in localStorage `elm.dev.design`. It shows for lit rows that have no line or pair, mostly year rows lit by a landing or star. My proof counted 3,846 such rows, so removing it would change words on a screen. The capture never walks that view.

## The draft-hit proof
The script is S/Q49A/drafthits.mjs. It never computes 1995-04-29 (there is a guard). It runs every resolver over:
- the 27 capture cases, each at its own day plus 4 more dates;
- 3,000 invented charts, covering all 10 stems × the 50 condition and band pairs that exist, all 120 season cells and every gate.

A load hook counts each pass through the draft branch.

Before the change:
- **0 drafts reached a page model**, among 565,714 units walked.
- 0 bad strings.
- 3,465 drafts were built and then thrown away: `tpl_depth` `year_bond` was the inner fallback of the year landing, and the Life Chapters line won every time.

After the change:
- 0 reached a page model.
- **The 57,756 page models hash the same on main and on the branch (sha1 e6a58e98).**

With every unit forced missing (SANITY=all, 327 charts): 0 throws and 0 strings containing {token}, "null", "undefined" or "NaN".

The result files are in S/Q49A: drafthits_before.json, drafthits_base.json, drafthits_after.json and drafthits_sanity_all.json.

## Screens whose text changed
None. The capital was not applied and nothing else changed.

## Capture compare and rewalks
Capture logic 6, all 27 cases and 3 tiers, the same options as B31. The live and dev captures are W1/gate/Q49AL and Q49AD. A container restart at 01:09 stopped them, and they resumed from jobs 22 and 21. The compare outputs are in S/Q49A/cmp.

**Live** (B31/live against Q49AL):
- 23,905 screens in both, 23,890 the same. 15 differ, 2 are only in A and 1 only in B.
- Every one is a known timing type:
  - the "N min left" label on 9 app-pillars screens;
  - the Life Chapters paged reader on or off, on 4 screens (app-pillars, and c02 seeker app-today);
  - the month paged reader on or off on 3 seeker app-month screens, with their "> next" screens.
- Rewalk with side A = Q49A/base_live (origin/main, 25ec03ae) and B = the branch, shots none, W1/gate/Q49R{A,B}1..5: 73 screens, 70 the same. The 3 left (c10 free pillars "5 min left", and c07 and c11 seeker Life Chapters reader) were walked twice more on both sides (Q49R{A,B}{1,2}r{1,2}): 9 of 9 the same each time.
- **Live passes.** The 4 screenshots over 1% are the same timing screens.

**Dev** (B31/dev against Q49AD):
- **30,475 screens in both, all 30,475 the same, 0 only on one side.**
- Pixels: two screenshots over 1%, both c13 seeker app-draw (Domains Family 24.60%, Health 13.13%).
- Rewalk of c13 seeker app-draw on both sides with shots (Q49DR{A,B}, A = Q49A/base_dev 9d77e766): 120 of 120 text the same, and the largest pixel difference was 0.07%. That is timing.
- **Dev passes.**

## Gates on the final tree (all green)
- `npx eslint .`: 0 errors, 90 warnings (the same as main).
- `npm run check`: passes.
- The map steps, in order: first `build-data-var-map` wrote 11; `build-template-twins` ok; second `build-data-var-map` writes 0; `--check` ok.
- `build-reading-content.mjs --check`: ok.
- `sync-md-to-station.mjs --check`: ok.
- Both builds pass.

## Dist sha1s
| Build | Branch fd9ae406 | origin/main 97e07a65 |
|---|---|---|
| live | **94f5effbe00c7fda9c6aef36f147b41e500824de** (S/Q49A/dist_live) | 25ec03ae (S/Q49A/base_live) |
| dev | **86725a78f60f4cb9921c01b938eda9698db73bf9** (S/Q49A/dist_dev) | 9d77e766 (S/Q49A/base_dev) |

The live dist changes because the code changed. The screens are proved the same above.

## Not done
- **Ruling 1** (capital in the station's "keep the mix."): stopped, the mid-sentence places are above.
- **Ruling 4** (delete PATTERNS): stopped, chart.pattern reaches stored records (above).
- **The AlmanacViews dev "before" draft row**: stopped, it is drawn today.

**Other notes:**
- **Disk filled early on.** The disk was full at the start, so I briefly kept dists in /dev/shm. A mistake there lost the first base dev build. I rebuilt it from origin/main in a second worktree, S/wtQ49Abase.
- **Two dev-only files remain.** The `dp-draft` tag of `MergedViews.jsx:584` (the dev "The sign" and "Your type" cards) and the old `al-draft` and `dp-draft` CSS were not part of this ruling.
