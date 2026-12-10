# F12: where each block went, and why

Dev link only. Every folded block sits behind `FOLD` in `Elementum_App/src/components/journey/RunSequence.jsx`, which is `DP2` (the reading itself is mounted under `V5_LIVE && DP2` alone). Words and data are read exactly as the seven-section page reads them (`DayMasterPage`, `MergedViews.jsx:107-200`). Nothing was written or edited in a station or in `content/`. The look is this reading's own paper vocabulary (`shared/paperPage.css`, `runSequence.css`): `paper-ey`, `paper-h2`, `paper-p`, `paper-lead`, `paper-rule`, `dmr-claims`, `role-pill`, `mg-link`, `dmr-ground`. The one CSS change gives the new last page the position page 4 already has, so its ground painting sits under the foot the same way (`runSequence.css`, `.dmr-p4, .dmr-ptype`).

The rule that decided the places: LS1 and DMR5 (owner 2026-12-03), no page runs past the screen. At 390 x 844 a page holds about 578 px. Pages 1, 5, 6 and 7 had 9 to 85 px left (tallest 522, 560, 569 and 561 px). So a block joins an existing page only when it fits on every chart tried (20 invented charts, all ten stems, all three conditions: `fit_dev.log`). Otherwise it takes a page of its own in the part of the reading it belongs to.

## The reading on the dev link now (9 pages on every chart tried)

| Page | What | New |
|---|---|---|
| 1 | Your Day Master: painting, name, keywords, overview, inscription | |
| 2 | **Your Day Master in its own lines** (`dmr-pline`): element line, recognition, manifesto, what a Day Master is. A rule. How your edge is built | new page |
| 3 | Its core energy, **what the core element is** (one line under the name and share), its character | one line |
| 4 | **Your nature** (`dmr-pnature`): the as line, You might notice (behaviour and the claims), the contrast | new page |
| 5 | How you are running | |
| 6 | What the condition means, what helps | |
| 7 | Grow | |
| 8 | Release | |
| 9 | **Your type** (`dmr-ptype`): the type label, the mode line, the need line, Start here, the circle, "Who completes your chart?", "Replay your first reading". A Balanced chart shows the type line in place of the need, the step and the circle. Then the next card, Your domains | new page |

## Why each place

- **Element line, recognition, manifesto, what a Day Master is (page 2).** They are the head card of the old page, the Day Master said in its own lines. They follow page 1, which names the Day Master and shows its painting, and come before its core energy. "What a Day Master is" reads best right after the name, and page 1 has no room for it (it holds up to 522 px, and the line takes about 90 with its gap).
- **How your edge is built (page 2, under a rule).** One line on how the Day Master's edge is made, which closes the Day Master's own lines before the reading turns to its core energy. It is too short for a page of its own.
- **What the core element is (page 3).** It names what the core element is in nature, under the element's name, before the headline of what that element does to this Day Master. Page 3 holds it on every chart tried (511 to 566 px).
- **The as line, You might notice, the contrast (page 4).** The old card Your nature. It follows the character on page 3, so the reader reads the Day Master's character, then how it shows in them. The inscription and the nature were already on pages 1 and 3.
- **Recognition and the notice lines show only where page 3 does not already show them.** Page 3 falls back to the claims, the recognition and the behaviour when the stem's baseline nature equals the band's nature (`RunSequence.jsx`, `claimsOnCore`). Then the new pages leave them out, so no line is read twice.
- **Your type (page 9, last).** The old page closed with it, and it gathers the reading: the mode the chart leans on, the energy it needs and the one step to start with, after the reader has seen what to grow and what to release. Its two doors lead out of the reading, so they stand at its end. The next card (Your domains) moves with the end of the reading to this page.

## Not folded, and the question for the owner

1. **The nature painting, the edge painting and the plate.** They are art this reading does not carry, and the rule is no new art. They also do not fit: with the edge painting, page 2 ran 31 to 87 px past the screen on all 20 charts, and with the nature painting page 4 ran 15 to 42 px past on 6 of 20. Question: leave pages 2 and 4 as text on paper, or bring a painting in, which needs room the screen does not have?
2. **The taichi marks** inside the element line, the overview and the edge line. This reading writes Yin and Yang as words and has no inline marks. Question: add the marks to this reading, or let them go?
3. **Through your five energies** (the lead line and five rows of five lines each). Owner DMR1 took the five energies out of this reading on purpose, and each row of pages 7 and 8 opens the energy's own page, which draws the same five lines (`EnergyRungs`, `JourneyStage.jsx:1067`). The lead line "Everyone holds all five elements..." has no place without them. Question: confirm the five energies stay on their own pages.
4. **How you run** (heading, body and "Try this:"). Pages 5 and 6 already say what the heading and the body say, in their own words (the run headline, the condition's meaning, gifts, costs, what helps). The one new thing is the step "Try this:". Page 6 has no room for it: with it the page ran 11 to 52 px past the screen on 14 of 20 charts. Question: let page 6 run a line past the screen for the step, give it a place on page 9 beside Start here, or let it go?
5. **The number of pages.** The reading is nine pages now, not six (three pairs became three parts of three or more). Question: keep nine, or pick what to cut.
6. **A known edge, no chart reaches it today.** When the stem's baseline nature equals the band's nature, page 3 falls back to the claims, the recognition and the behaviour (`claimsOnCore`). With the line on what the core element is, page 3 then runs 49 to 78 px past the screen (the checker forced the branch on 5 charts, work/16check). Today every stem has a nature for every band, so no reader sees it. If a band ever loses its nature, the page runs over. Question: if that day comes, should the core element line leave page 3 in that case?
