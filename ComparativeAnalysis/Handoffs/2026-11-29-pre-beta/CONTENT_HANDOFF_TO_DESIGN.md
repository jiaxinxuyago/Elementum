# Content handoff to the design pass

> **From:** the Day Master session (coordinator), 2026-11-30. **To:** the design director (session_01KJDZ1kMntpuhi1pR192vYL).
> **Why:** the owner, 2026-11-30: "Archive the four content sessions now, and send all the updates to the working design session to make sure the content are queued up for implementation."
> **State:** every reading section's content is written, ruled, humanized and in the station; the four content sessions (Domains, Life Chapters, Stars, Your Almanac) are archived. Their records are in the repo. Wording questions come to the coordinator.

## 1 · Where every word lives

The app reads its reading content from `Elementum_App/src/content/`, built or transcribed from the station at `Reading/Database/templates/by_axis/json/`. Do not edit a content module by hand: a line that needs changing goes through the station (ask the coordinator), and `npm run check` fails if the two drift.

| Section | Station | App module | Read by |
|---|---|---|---|
| The revelation, the Day Master page, the type | `TEMPLATED/tpl_ladder`, `tpl_type`, `STEM/*` (`ladder`, `manifesto`, `inscription`, `dm_overview`, `yourNature_desc`, `dm_claims`) | `ladder.js`, `mergedReading.js`, `archetypeSource.js`, `reading/readingContent.js` | `LadderViews.jsx`, `MergedViews.jsx`, `V5Views.jsx` |
| How am I running? | `STEM_BAND/*` (30 paragraphs), `CONDITION/*`, `tpl_codex_tests` | `stemVariants.js`, `mergedReading.js`, `journeyData.js` | `MergedViews.jsx` (RunPage) |
| Energy sheet and energy pages | `ELEMENT_PAIR/*` (head, story and their `_yin`; mechanism; carry; function), `ELEMENT_GOD/*` (fn_reading, k2_functional, k2_domain_readings, edge), `tpl_now_line`, `tpl_ladder` (the five-rung card) | `mergedReading.js`, `pairs.js`, `k2.js`, `ladder.js` | `MergedViews.jsx` (EnergySheet, EnergyRungs), `EnergyJourney.jsx`, `JourneyStage.jsx` |
| Domains and the seat readings | `POSITION/*`, `TEMPLATED/tpl_domains`, `TG_PATTERN/*` | `positions.js`, `domains.js`, `tgPatterns.js` | `DomainsViews.jsx`, `DepthViews.jsx` |
| The Energy Blueprint | `TEMPLATED/tpl_depth` and the season tables | `depth.js` | `DepthViews.jsx` (BlueprintPage) |
| Life Chapters | `TEMPLATED/tpl_chapters` | `depthChaptersEnergy.js` | `ChaptersViews.jsx` |
| Stars | `TEMPLATED/tpl_stars` | `depthStars.js` | `DepthViews.jsx` (StarsPage) |
| Your Almanac | `TEMPLATED/tpl_almanac` | `almanac.js`, `workers/push/almanacCopy.js` | `dashboard/almanac/AlmanacViews.jsx` |
| Compatibility result | `TEMPLATED/tpl_compat` | `compatContent.js` | `dashboard/tabs/CompatScreen.jsx` |
| Elemental Draw | `TEMPLATED/tpl_elemental_draw` | `elementalDraw.js` | `dashboard/ElementalDrawScreen.jsx` |
| Self-Report | `TEMPLATED/tpl_self_report` | `selfReportContent.js` | `dashboard/SelfReportScreen.jsx` |

## 2 · What changed, per section, since 2026-11-14

Everything below is on main and live on both sites. Text only unless marked.

### Day Master, the type, the energy pages
- The type is live: the type line and four chips on Your reading, the Day Master page on the ladder, the type share card (e48a66df).
- "Try this" can be a bridging sentence plus a step, up to about 30 words, on about 70% of charts (4b6405b0). It fits on the revelation card at 390×667; other placements unchecked.
- Balanced charts show the circle tile and line: "Your chart is even. {Bond} is your closest match".
- Every stem has its own energy-sheet headline and one-sentence story, the Yin stems included (0c0a488). 50 cells.
- The 30 "How am I running?" paragraphs are rewritten, 50 to 75 words each.
- Each energy page has a five-rung card under its cover (`EnergyRungs`). **Layout: placed with existing styles; yours to refine.**
- 495 lines humanized: the energy one-liners (now two sentences), the life-area readings, the relation turns and carry lines, the pairing texts, the definitions (`DEFLINE`, `FAMILY_LINE`: three sentences where there was one) (23c5518). The ten "Your nature" paragraphs (35f307e).
- The birth chart screen no longer shows the fixed "Patterns" line; the layer is hidden until a real per-chart line exists (d657ff4). **A gap on that screen.**
- Dashes and semicolons are out of 53 interface strings (d657ff4).

### Domains, the Blueprint, the seat readings
- 60 forward lines open on the chapter, not an age (5c96e97). 659 lines humanized (9d8de72).
- The re-audit batch (4e39d95, 8e1355a): every seat card on all 70 seats; the Domains beats and decade lines; the Blueprint's season needs, state notes and bond lines. No marriage, children, estates or lifespan stated as fact. The ten Day-seat definitions keep "the seat of your partner" (owner AU-3D A).
- **Reader-visible behaviour, not layout:** the 70 seat definitions are two sentences; a plain line under the no-hour label; a season bridge line on the Blueprint; two seats in one gate show as one block; childhood decades are hidden on Career, Wealth and Love; a Seeker reader sees the gap row; bond lines read lived or coming by the reader's age; some Blueprint pages show a note for their classical route.
- **Engine:** the Blueprint's rules read the strength the reader sees (states and pairings changed on about one chart in eight); three season conditions changed (R4-1, R4-7, R4-15).
- The content ships in its own chunk (main 1.08 MB, content 1.23 MB).

### Life Chapters
- 404 units humanized (bb6a6c3); 27 grow lines (f5d9989).
- **Engine:** the luck start uses the exact instant (`ENGINE_VERSION` 5); about 9% of readers' decade dates moved.
- The shorter page is yours and already built.

### Stars
- 283 units; 182 humanized (aa1541f). Two-word guest names are fixed. No chapter name inside a Stars sentence (ages and the part of life instead). A plain page note.
- **Engine:** Heavenly and Moon Virtue are read on the day stem.
- Eight guest families for the paintings: `ComparativeAnalysis/Handoffs/2026-10-19-stars-content/GUEST_FAMILIES.md`.

### Your Almanac
- 119 units humanized (a2ea74f, 4edd30f). A "Use it" action line on the energy card of the Day, Month and Year pages (845dfc6). **Minimal styling; yours.**
- **Engine:** an exact pillar repeat leads the Month or Year page as a punish.
- Reminders stay off.

## 3 · Rulings you hold

PB-A1 A (scroll strips on the energy sheet) · PB-A2 A (the Blueprint's locked rows stay locked; plain meaning and a painting above) · DP-ART1 A (the eight sets' look; paint the remaining 43) · DP-OB1b C ("Ten signs. Five energies. Which one are you?") · DP-OB2 B (the plates one at a time) · DP-AL1 A (the wheel straight after the type line). Table: `ComparativeAnalysis/Handoffs/2026-11-14-content-compile/TRACKER.md`, "Design pass rulings".

## 4 · Content items the sections left for the design pass

1. The energy pages' five-rung card: layout.
2. The Almanac's "Use it" line: styling. Void days show no favours rows and say nothing about why.
3. The Blueprint's 30 season-need lines are its most compressed text: judge them on the phone. Its route notes add length: check 390×667.
4. Life Chapters' domain chips "In Career," and "In Love," read as places.
5. The birth chart screen's empty "Patterns" layer.
6. Day Master card 4 and the energy cards: the element sign is small and the percentage wraps unevenly (noted 2026-11-14).
7. Three features whose words are now station-backed but still in the old register (compatibility result, Elemental Draw, Self-Report): design them as they read today; their rewrite is a Beta 1 item, so leave room for line lengths to change.

## 5 · How to ask for a wording change

Send the coordinator the station key or the on-screen line, the screen, and what does not fit (length at which width, a break, a clash with a neighbour). The coordinator changes it through the station and tells you the commit. Interface strings you write stay in the screens, inside the voice laws: no dash, no semicolon, no italic.

## 6 · Checks that guard the content while you build

`npm run check` runs lint, the engine regressions, every content generator's `--check`, the station export check, the Domains gate and the seat gate. `node tools/qa-reading-coverage.mjs --n 1200` proves no line is missing on any section. `node tools/voice-audit.mjs` guards the voice laws. All pass on main at 4e39d95.
