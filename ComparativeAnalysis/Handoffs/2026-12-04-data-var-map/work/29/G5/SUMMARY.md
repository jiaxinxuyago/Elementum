# B26 G5 summary: J1 (the Reading screens) and J2 (the Guidance screens)

Builder of G5 (the second: the first stopped after reading), 9 December 2026. Worktree `scratchpad/wtG5`, eight local
commits on origin/main 533dbb9c (rebased from 6416a8e6 when wave 1 landed: the app tree is the same), head `9cd19836`,
clean. Not pushed. Ledger `PROGRESS.md`, scripts `scripts/`, evidence beside this file.

First lines, as the brief asks: one tool file outside the plan's list changed, `tools/export-reading-templates.mjs`
(5 lines): its check reads the relation sentence from the JSX of six screens and counts a screen in step only when it
imports the loader; the journey screens now read it through `journeyWords.js`, so `npm run check` said OWED. A screen
that imports `journeyWords.js` and no longer types the sentence now counts the same. No loader file, no `vite.config.js`,
no `qa-words-same.mjs`, no `build-reading-content.mjs` changed. Nothing joins the list EAGER: no unit of G5 is read
before the app core (the journey screens and the resolvers live in the app core).

| Commit | What |
|---|---|
| b5f8bf62 | J1: the eight Reading files print through the new `components/journey/journeyWords.js` (helpers, no words) |
| 1d87edb1 | J2: the five Guidance files |
| 21384ce9 | the locked copies the wave 1 check named, in G2's resolvers: `depthResolve.js:32`, `chaptersResolve.js:54, 60, 62, 64` |
| e1d5cb94 | the J list words to the station (40 words, 12 new variables, 3 records extended), the map records, generated files |
| d3092c0b | two cited lines of almanacWords.js (wave 1's mend moved them; the recount warned) |
| 6236c8ff | JourneyStage no longer imports `content/domains.js` (PLAN J1) |
| 907a37d6 | the tool line above |
| 9cd19836 | the mend after the report: the live seat head prints the same text nodes as the typed JSX (seatHeadParts) |

## Variables switched, and the part each lives in

All in the live part (`reading-content.json`) unless named. The 22 with code places in G5 files: `tpl_relation_row · pattern`,
`code.journeyData.words_sheet`, `code.positions.GATES`, `code.k2.K2_FUNCTIONS`, `code.MergedViews.pillOf`,
`code.journeyData.EL_HZ`, `code.RunSequence.body_mind_line`, `code.DomainsViews.claim` (its `even` and six new sub line
forms: dev part, read through `readingContentDev.js` in DomainsViews.jsx, which main's live build drops),
`code.EnergyJourney.RelationMark`, `code.V5Views.AcrossChart` (four new forms; "Age" stays live: main's live build holds
it in the same chunk that draws both designs), `code.archetypeSchema.ELEMENTS`, `code.positions.DOMAIN_TAXONOMY`,
`code.depthResolve.need_label`, `code.BlueprintFigures.TIE_ZH`, `code.ChaptersViews.year_head`, `.years_lock`,
`code.DepthViews.seatHead`, `.domain_frames`, `.stars_years_lock`, `code.JourneyStage.v5Next`,
`code.AlmanacViews.CODEX_NOTE` (door label), `code.AlmanacViews.CUE` (one new form, label.year).
New variables (J lists, words read from the code of 6416a8e6 by `scripts/jwords.mjs`, `jwords.out.txt`): live
`code.EnergyJourney.relation_words`, `tpl_relation_row · aria_tail`, `code.JourneyStage.decade_clause`,
`code.EnergyJourney.chart_asks`, `code.DepthViews.stars_seeker_lock`, `code.BlueprintFigures.CAP`, `.TIE_WORD`,
`.row_label`, `code.depthResolve.blueprint_title`, `code.chaptersResolve.land_label`, `code.journeyData.keep_line`;
dev only and dormant `code.DomainsViews.life_key` (DOMAINS_V2 off). Content file: 8,773 units (main 8,733): 7,438 live,
1,335 dev. Against main: changed 0, removed 0 (`proof3/proof3-g3-jproof.out.txt`).

Engine keys stay keys (Q35): chaptersResolve keeps the engine's element key for every lookup and prints the station
word of it; depthResolve's STEM_EL is now the engine table; ChaptersViews prints each element by its key.

## Locks

`scripts/switch-records.py`: 122 code places of G5 files out of `source.also`. Off (14): words_sheet, claim,
RelationMark, AcrossChart, DOMAIN_TAXONOMY, need_label, TIE_ZH, year_head, years_lock, seatHead, domain_frames, v5Next,
stars_years_lock, CUE. A search of the whole of src (`scripts/copies-left.mjs`, read by hand) found two more printed
copies of the core mark's words, switched (`EnergyJourney.jsx:189`, `MergedViews.jsx:395`), and printed copies outside
G5 that keep two locks on, now listed: ELEMENTS (`CodexScreen.jsx:26`, G4; `ElementalDrawScreen.jsx:25`, no batch) and
EL_HZ (`ElementalDrawScreen.jsx:24`). Kept for files of no batch or of G4: tpl_relation_row, pillOf, body_mind_line,
K2_FUNCTIONS (`ReadingDayMasterCard.jsx`, `FnMark.jsx`), GATES (`chartDepth.js`), CODEX_NOTE (`CompatB1.jsx`).
Locked words 466 to 385.

## Proofs (head 9cd19836 unless said)

1. Values. JSX: a static render (`scripts/ssr/render.mjs`: a vite SSR server of each tree, `react-dom/server`
   renderToString so a text node split otherwise is seen; JourneyStage with its first state set from outside, 68 states
   (album with every jscreen, the five sheets, share card, the manual and its footnotes, the element pages and their
   three sections, the keyword sheet, run, daymaster, the guidance hub, the four sections, the eight domain pages and their
   two tabs, the chapters expanded, the first reading's nine cards) and the DomainsViews leaves, 27 cases of the proof
   tool, three tiers, both designs: 8,019 renders a tree and design), head against 6416a8e6: markup the same, 8,019 of 8,019 on live and
   8,019 of 8,019 on dev, 0 threw, 0 console lines (`render-j5.out.txt`). Before the mend of 9cd19836 the live seat head
   (`DepthViews.jsx:307`) was printed in other text nodes on 1,218 renders (`render-j3.out.txt`, `render-j4.out.txt`). Resolvers: G2's dump 117 cases, 1,439,844 leaves,
   0 differences, byte for byte; keys 74,815 checks 0; wide 3,000 and 600 unwritten 0 (`proof3/`).
4. G1 exports 72 of 72 and the Mentor payload with the resolvers on 27 cases byte for byte; G3 values 12,114 outputs 0;
   frames 0; goldens in `npm run check`; `datamap:engine --quick` exit 0; `almanacCopy.js` sha1 7edf06b0 = main.
5. Planted break, no browser: "When it comes" to "When it arrives" in the station, content rebuilt, c08 rendered: live
   84 renders differ (the five element pages, keyword sheets, sections), dev 12 (`planted-static-*.out.txt`). Reverted.
6. Gates (`gates.txt`): eslint 0 errors 91 warnings; `npm run check` exit 0, tree clean after; map steps wrote 0, 0, check
   0; content, md, lock checks 0; recount no warning; both builds exit 0 with `sizes`; DevBar, data-devbar, dataVarMap in
   the live dist: 0 files. Dists: `scratchpad/G5/dist_g5_live` (334 files, tree sha1 21cada89048d…), `dist_g5_dev`
   (339 files, ca4a4fb1bdb3…).
7. Live word test exit 0: 7,438 units ship, 7,152 strings, 73 templates, 213 on the list, 0 not held, 0 dev only
   (`proof7.out.txt`). One entry added for relation_words feeds and shapes, in `scripts/live-words-explained.json`
   (the kit's file with it; the kit's own file is untouched).
8. Withheld part run (`proof3/proof3-withheld.out.txt`, run on 907a37d6: the mend after it changes one JSX line no value proof loads): with the dev part withheld, G1 exports 72 of 72, G1 resolvers
   live byte for byte, G2 values 0 of 1,439,844, the Almanac 0 of 9,225 of the live design, the year reading null as it
   must. Console misses of a dev build: 0 at load and over every value run (`proof3/proof3-misses.out.txt`), 0 in the
   SSR renders. The dev part is in no chunk of the live dist (`sizes`), so DomainsViews' dev reads are dropped there.

## Sizes, live build (wave 1 stack against G5)

Start-up load 808.14 KB raw and 808.14 KB (243.06 gzip). Cold open 870.54 to 826.11 KB gzip, the app core's part 627.48
to 583.04 KB gzip. The old `content` chunk 537.48 to 376.27 KB raw (content/domains.js left the bundle). reading-content
1,038.19 to 1,039.71 KB raw. Dev build: the app core's part 736.62 KB gzip (wave 1 781.06), `sizes` warns over 730.

## For T

`src/content/domains.js` is imported by no file under src now (tools still read it). The harness imports it for leaves.

## Not done, or weak

- No browser run (the slots): the screens of `reading`, `reveal`, `daymaster`, `guidance`, `decade` routes are to walk.
- The static render sets JourneyStage's first state; screens behind a tap of a child's own state beyond those listed
  (for example a FirstReading card picked by a tap on the live album, a stars tab) are read only in the walk.
- The new variables drawn only on the older live design are bound beside their sibling's field of the new design.
- Left in `work/CLEANUP.md` (12 lines, G5): the MetricBars frame of `JourneyStage.jsx:1375, 1417` and `DepthViews.jsx:223`
  (G4's file holds the same frame), GATE_ZH (read by no file), the draft lines, the number words NUMW and NUM, the two
  files no batch owns, the " Gate" cut, more uncounted words of DomainsViews and the J1 files.
