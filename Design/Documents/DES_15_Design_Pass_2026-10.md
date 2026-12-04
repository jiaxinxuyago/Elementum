# DES_15 — Design Pass, October 2026 (four full-app variants)

> Status: **SHIPPED 2026-10-21.** V5 The Combination is live on elementum.life. Owner: "Build it directly into Elementum life in one shot" (no viewers yet). The switch is `V5_LIVE` in `Elementum_App/src/liveFlags.js`; the locked rules are DES_04 §AM.12. N4 and N2 are done; N1 is waiting on the art; N3 is blocked on the vault.

## Brief

The owner asked for a design pass over all content now in the app (verbatim brief in the session record). Hard constraint, verbatim: "Do not deviate from our current aesthetic, do not change our background arts, five element signs, current iconographies, stem signs and the dominance wheel design."

Every variant below changes only layout, information architecture, the teaser-tile system, navigation, motion and interaction, typographic hierarchy, and how text gives way to visuals. The art, the marks, the stem seals and the wheel are reused exactly as they ship:
- the wheel is captured from the live component (`.mg-wtile .wheel`, both views, golden and Underfueled charts);
- element signs come from the journey sprite (`journeyDefs.js`), with the ink dots (`concept-arts/dots/dotf-*`);
- stem seals come from `concept-arts/stems/proc`;
- backgrounds and plates come from `public/backgrounds` and `concept-arts/library`.

No italic is used anywhere. The relation labels stay locked.

## Artifacts

| What | Link |
|---|---|
| Research and principles | https://claude.ai/artifact/VwfAJhcvsAJpAkBsf87qB3 |
| V1 The Handscroll | https://claude.ai/artifact/VS7q4K3h66N6GCy3EGi6Rk |
| V2 The Album | https://claude.ai/artifact/Q5o395Dp21HtcMBDjrWX3o |
| V3 The Almanac Home | https://claude.ai/artifact/YH9NpghZ82RmKvvTqa5Zhh |
| V4 The Five Gates | https://claude.ai/artifact/D9Kdo4mSKm7Rf1pxUTCjz2 |
| V5 The Combination (recommended) | https://claude.ai/artifact/Tja5Ak53p4dW8Vq3GKQGtB |
| Comparison and ruling sheet | https://claude.ai/artifact/ChLJ9EGXRFtErjBPs8WSWW |

All content comes from the running app: the golden chart (庚 The Blade, 1995-04-29 18:00 Beijing, Overfueled) and an Underfueled sample (乙 The Vine, 1990-09-17 05:00). Almanac ribbon values were read from the live DOM on 2026-10-21.

## The ten principles (from the research)

1. A conclusion on every tile face.
2. A picture before a paragraph.
3. Three depths, one rule each: tile, then sheet (one energy or word, under 80 words), then page (a section). Never a sheet on a sheet.
4. Long sections read in leaves, with visible progress and reading time.
5. Always a next step at the end of a page.
6. Know where you are: a map of the reading, read state, no percentage scores.
7. One dense object per screen, the rest open paper (留白, 虚实; DES_14 one raster focal point).
8. Time is horizontal, the self is vertical (平远).
9. The seal signs completion; chop-red once per screen.
10. Free conclusions, paid depth (DES_04 §19).

References studied: Co-Star, The Pattern, CHANI, Nebula, Sanctuary, Headspace, Calm, Finch, Stoic, Medium/Substack, Apple Books; ink-wash 留白, 三远, 手卷, 印章, 虚实; NN/g on carousels and bottom sheets; WCAG 1.4.8 line length.

## The four variants

| | Thesis | Tap / scroll model |
|---|---|---|
| **V1 The Handscroll** | One unrolling reading with a seven-knot rod; depth beats become painted tiles that push full pages. | Tiles push pages; sticky anchors inside pages; a Next tile ends every page. |
| **V2 The Album** | A hub of teaser tiles under the wheel; every section reads as leaves, like the first reading. | Tap the right two-thirds to go on, the left third to go back; "Read it all as one page" option; a seal stamps a read tile. |
| **V3 The Almanac Home** | The app opens on Today; Your reading is a book with a contents page and seven chapters. | Contents opens chapters; a reading bar shows the minutes left; Continue reading on Today. |
| **V4 The Five Gates** | The five energies index everything; a five-sign rail lights one energy across pages. | Scroll down for the self; swipe sideways between energies; the rail filters pages. |

## The recommended combination ("V5")

Rows R1 to R11 on the ruling sheet, option A each. The full table is in `Design/Library/Design_Pass_2026-10/README.md`.

- **Hub (V2):** identity strip, wheel, a weighted tile grid.
- **Tile faces (V1 + V3):** painted band, claim, one visual, reading time.
- **Long sections (V2 + V1):** leaves by default; "Read it all as one page" opens V1's anchored page.
- **Energies (V4):** sheet, then the energy page; swipe sideways between the five; each page ends on "{Energy} across your chart".
- **How am I running? (V4 + V2):** the balance graphic first, then leaves; Codex folded; Blueprint door last.
- **Progress (V2 + V3 + V1):** unread dot, seal stamp, "2 of 7 read", a Next tile at every end.
- **Landing (V3):** first visit on Your reading, later visits on Today with Continue reading.
- **Almanac (V2 + V3):** painted today card, week ribbon, month and year tiles; time runs sideways.
- **Birth chart (V3):** one page.
- **Phase 2 (V4):** the lens rail.

## Library copy

`Design/Library/Design_Pass_2026-10/` holds the research page, the four variants and the comparison and ruling sheet, with all the assets they use. Open the files offline.

## Ruling sheet (rows)

R1 base · R2 long sections · R3 landing tab · R4 progress cues · R5 energy navigation · R6 lens rail · R7 Almanac hub · R8 depth tile face · R9 sheet picture until pair art · R10 reading time · R11 how the run page opens · N1 the 25 pair illustrations · N2 portrait crops · N3 mirror the yin-stem plates · N4 fix live defects now.

The owner answers in codes, e.g. "R1 A, R2 B". Rulings get recorded below, row by row.

| Row | Ruling | Date |
|---|---|---|
| R1 | A · V2 album hub (strip, wheel, weighted tiles) | 2026-10-21 |
| R2 | A · card runs, with "Read it all as one page" | 2026-10-21 |
| R3 | A · first visit on Your reading, later visits on Today with Continue reading | 2026-10-21 |
| R4 | A · unread dot, seal stamp on a finished tile, "2 of 7 read" | 2026-10-21 |
| R5 | A · swipe sideways between the five energy pages | 2026-10-21 |
| R6 | A · lens rail held for phase 2 | 2026-10-21 |
| R7 | A · Today: painted card, week ribbon, month and year tiles | 2026-10-21 |
| R8 | A · tile face: painted band, claim, one picture, reading time | 2026-10-21 |
| R9 | A · existing element plate in the sheet's picture slot until the pair art lands | 2026-10-21 |
| R10 | A · reading time on tiles and sections | 2026-10-21 |
| R11 | A · V4 balance picture opens "How am I running?" | 2026-10-21 |
| N1 | A · commission all 25 pair illustrations. Brief: `Design/Library/Design_Pass_2026-10/N1_Pair_Illustrations_Brief.md`. Waiting on the owner's image pipeline | 2026-10-21 |
| N2 | A · DONE: 15 portrait crops `t_{el}_{3,4,5}_p.png` (720×960, ≤257 KB) in `public/concept-arts/library`, cut from existing plates; no new painting | 2026-10-21 |
| N3 | A · BLOCKED: the yin-stem paintings are in the vault (`D:\Elementum\Art_Library`), which a cloud session cannot reach. The owner copies them into the repo or uploads them | 2026-10-21 |
| N4 | A · DONE: italic removed from the four live sites. The wheel-label issue was a contrast problem, not clipping: grey text sat on the center painting's ink ring. Fixed with a paper-coloured text halo on `.fnlab`/`.mg-rv` in `journey.css`; the wheel's design is unchanged | 2026-10-21 |

## New art (proposal only; not used in any variant)

**N1. 25 pair illustrations for the energy sheet (PM_02 GO-2).**
- One painting per pair of core element × energy element (5 × 5), each showing the locked relation the sheet names.
- Format 1100 × 733, matching `concept-arts/library`. House ink-wash, using the core's stem motif (DES_14 §1).
- Mist fades to paper on the bottom third. Only the two elements' pigments; no text and no seal.
- Yin and yang stems share a painting.
- The full motif table is on the ruling sheet (for example, Metal × Fire "a blade laid in the forge", Earth × Water "terraced paddies holding water").

**N2.** Three more 3:4 crops per element, taken from the existing plates.

**N3.** Mirror the yin-stem plates that already sit in the vault (DES_14 §5 gap 2).

**N4.** Seven chapter marks, needed only if V3's contents page is adopted.

## Live defects found during the pass (not fixed; for the owner to route)

- Italic is still set in four live places, against DES_04 §AM.10 v3: `components/guidance/InkTile.jsx:156` (the Guidance tile subtitles), `components/dashboard/tabs/CompatScreen.jsx:56` and `:80`, and `components/reading/DayMasterCta.jsx:38`.
- The wheel's function label under a left-hand disk was hard to read (golden "Action · you shape it"; Vine "Action"). Corrected diagnosis: the label is on top, but grey on the ink ring. FIXED (N4) with a text halo.

## Follow-up · the Naming page (owner question 2026-10-21, RULED AND SHIPPED)

The owner finds today's plate overwhelming at first glance (six text pieces under the painting). Three directions built as real frames: https://claude.ai/artifact/Q42LUgZBg8ypUruLiPDX8J (library copy: `Design/Library/Design_Pass_2026-10/RV_The_Naming_Directions.html`).

| Direction | What the plate carries | Recommendation |
|---|---|---|
| 1 · The sign alone | Seal, name, a small vertical inscription at the side (stem line + cast line) | **Recommended.** One concept on screen; the first reading's cards do the telling; the dissolve has one object. |
| 2 · Sign + five energies | Seal, name, stem line, the five ink dots sized by presence with percentages | Not recommended: shows the distribution before the energies have names (DES_04 §0 ladder), and the wheel repeats it one screen later. |
| 3 · Today | Seal, name, thesis, edge line, stem line, cast line | The current page. |

Rows: RV1 direction · RV2 where the stem and cast lines sit · RV3 where the thesis and edge line go (A: open card 1 of the first reading above the paragraph). No content changes in any option; the thesis and edge line already live on the Your reading hero.

| Row | Ruling | Date |
|---|---|---|
| RV1 | B · the sign with the five-energy distribution (the owner chose over my Direction 1 recommendation) | 2026-10-21 |
| RV2 | A · the stem line and the cast line as a vertical inscription at the plate's side | 2026-10-21 |
| RV3 | B · the thesis and the edge line leave the first run; they stay on the Your reading hero | 2026-10-21 |

Built straight into elementum.life (same release rule as V5). The plate now reads: YOU ARE · seal · name · YOUR FIVE ENERGIES · five ink dots sized by presence with % and name (first-reading order) · the inscription 「庚 · YANG METAL · 1995 · APRIL 29 · 17–19 CST」 vertical at the right · Swipe up. The name's h2 margin is halved at every height so the swipe affordance fits (checked at 390×844 and 375×667). Code: `JourneyStage.jsx` (rvl-dist, rvl-inscr), `journey.css`.

## Follow-up · the revelation sequence (owner feedback 2026-10-21, RULED AND SHIPPED)

The owner's feedback on the first reading's eight cards (screenshots of cards 1, 2 and 3): a paper gap above every card at the top edge; the cards' flat colours (ink, walnut, five tints) are new colours on top of the original background design; each energy should carry the wheel's ink dot sign, integrated into the background; each energy card's title should say "{Energy} is your {Function} energy" and reveal the function reading's teaser.

**Fixed and live (bug):** the cards sat inside the stage under the 48px status strip. `.mg-fr` now takes the Naming overlay's inset (`-48px 0 0`, padding-top 48px) and paints to the top edge; the progress bar and Skip moved down by the same 48px. Commit `3dd9f64`.

**Three directions built as real frames:** https://claude.ai/artifact/AJbo7tbpCjz8yTfQDQar14 (library copy: `Design/Library/Design_Pass_2026-10/RS_The_Revelation_Sequence_Directions.html`). All three share the ground (the Naming's paper, distant peaks, floating island, fog, plus a paper veil from mid-height for the words), the order, and the words. No new colours, no new art, no new text.

| Direction | What changes | Recommendation |
|---|---|---|
| 1 · One ground | The painting never moves; the Naming's seal gives way to the energy's ink dot in the same place, sized by presence (96–168px). Centred, like the Naming. | **Recommended.** One grammar from the Naming to the dissolve; one object, one title, one paragraph, one state per card. |
| 2 · The wash | One-corner composition: the energy's dot washed under the paper at the top left (multiply, 34%), a 72px sign heading a left-hand column, the painter's inscription at the right with "金 · 23% · OVERFUELED". Two paragraphs (the function's opening, then today's verdict line). | The strongest "sign in the background" answer and the best single card; costs a second layout grammar inside one sequence. Its wash or inscription can be pulled into Direction 1 by rows RS2 / RS5. |
| 3 · The rail | The Naming's five-dot row stays on screen through cards 3–7; the energy being read swells, the other four ghost to 38%. Card 8 resolves the row into Release and Grow. | Answers "where am I among the five", but puts five numbers on every card, which the Naming re-ruling just moved off the first glance. |

**The words (all from the corpus, nothing new):** card 1 `STEM.who`; card 2 "You run Overfueled." over the run line (`CONDITION.run_headline` split at its colon; today the card says only "Overfueled."); cards 3–7 the pair head as eyebrow (`ELEMENT_PAIR.head`), the title "{Energy} is your {Function} energy." (the locked function bijection), THE FUNCTION's first two sentences as the teaser (`ELEMENT_PAIR.definition`, the head the energy page already renders), the CHARACTER panel's state "23% · Overfueled · Release it"; card 8 `tpl_rx_ribbon` with the five dots in two groups (Release, Grow) as its picture.

Rows: RS1 direction · RS2 the energy's sign · RS3 the title and teaser · RS4 card 2's words · RS5 the number and the state · RS6 card 8's picture · RS7 the ground under the cards. The owner answers in codes.

| Row | Ruling | Date |
|---|---|---|
| RS1 | A · Direction 1, One ground. Owner: "Direction 1 is the best, Direction 2 technically has the best aesthetics, however there is too much written text that would compact the reading experience of the revelation sequence, plus compromise the actual reading content where we land the actual content." | 2026-10-21 |
| RS2–RS7 | A each, taken at the recommended option: they are Direction 1 exactly as shown (one dot sized by presence; function title over THE FUNCTION's opening; "You run Overfueled." over the run line; the state line; the two dot groups on card 8; the Naming's ground) | 2026-10-21 |

Built straight into elementum.life (same release rule as V5 and the Naming). Code: `MergedViews.jsx` (FirstReading), `merged.css` (the first-reading block), `journeyData.js` (`fnHead` on each merged row), `JourneyStage.jsx` (passes InkDot). Gates: eslint 0 errors, engine golden match, build, journey sweep 17/17; no overflow at 375×667.

## Follow-up · the visual pass and the energy journey (owner 2026-10-22, RULED AND SHIPPED)

**The visual pass (shipped, `db7da27`).** All 36 live screens captured at 390×844 and 390×1700 with alignment, gap and image metrics. Fixed: one 18px gutter on every tab page (Compat and Chart Resonance padded 22; Codex, Draw, Self-Report, Consultant and the Manual fallback padded 20) and the hero header's default bleed set to 18 so the Guidance and Codex bands no longer overhang the viewport; the album tile "How am I running?" no longer wraps its minutes into a second column; painted album tiles carry the paper halo on eyebrow and claim; the balance box's captions balance. Correction the same day (owner screenshot): the shrink rule for that tile's claim also caught the first child of the other tiles' footers, stretching the Domains, Chapters and Stars arrows and the Advisor pill across the tile on real phones; the rule now targets the claim alone, and arrows and pills are fixed-size. Re-audited the deployed build on dev.elementum.life at 390 and 360 wide: no other stretched, distorted or overflowing asset.

**The dissolve under V5 (owner recording 2026-10-22, fixed).** After the first reading the seal descended onto a blank page and the wheel popped in with every dot already drawn: the pad's pre-reveal rule hid everything but the old beat-2 wheel, and under V5 the wheel lives inside the album hub, which that rule hid whole. The hub and its wheel tile now stay visible through the dissolve (the tile's card transparent, so the wheel sits alone on paper), the five dots ink in one by one in the first reading's order, and the identity strip, the read line and the tiles emerge after. Verified frame by frame; journey sweep 17/17. Not defects, noted: the onboarding progress bar reads as a dark strip at the top in tall captures; the hero equation thumbnail on the energy page is the darkest object in the journey (addressed by EJ4 below).

**The energy journey (ruled EJ1 C, EJ2–EJ8 A; shipped).** Owner brief: redesign one journey, the energy reading, from the catalogue page; fold sections into boxes or teasers; curate each page so the reader ramps (name → relation → function → what it means → domains); refer to the app and the station for every word. Owner answers to the four questions: the sheet stays as the cover; the ladder order name → relation → function → character → state → domains; boxes against teaser cards to be compared and decided later; derive and retitle, no new corpus.

Artifact: https://claude.ai/artifact/JVfHjUarh8Jaf2dHNFQVvN (library copy: `Design/Library/Design_Pass_2026-10/EJ_The_Energy_Journey_Directions.html`).

| Variation | What it is | Note |
|---|---|---|
| A · Boxes in place | Rung 1 (the name) open; five closed boxes, one derived line each (the relation as a miniature equation, the claim and verdict, the three keywords, the pill and the carry clause, one domains sentence); tapping opens the reading under the line. | Three taps from the wheel to the domains door; the whole ladder visible on arrival; a new grammar beside the card runs. |
| B · Teaser cards | Rung 1, then four teaser cards in the ladder's order, each pushing its page (relation, function with the character and the remedy, domains with the seat and who runs it). | Today's grammar; the page stays short; every rung costs a push and a back. |
| C · Hybrid | The short rungs (relation, what it means now) open in place; the long readings (function, domains) push. | |

Shared by all three: the sheet trimmed to the hook (sign, head, function, state, plate, the pair story, the cycle image line, Read); the name rung as the plate band with the dot, Earth · 土, "Earth is your Mind energy.", the head and the cycle line, the presence bar; the 生 equation drawn on paper (two dots, the law glyph and arrow, = Friction); the character as its own rung (the god's functional line, the Mind metrics, the keywords); the domains rung ending on the three tiles and the seat; Earth across your chart and Next unchanged.

Sources, all existing: `ELEMENT_PAIR 金_土` (head, story, mechanism, function, cta_verdict, carry), `tpl_cycle_line.image_lines`, `tpl_now_line`, `ELEMENT_GOD 土_偏印` (k2_functional, adj_chips, edge), `FUNCTION_METRICS Mind`, `GOD pianyin`, the live diagnosis, domain lines, seat and across-your-chart. The Domains pages themselves are another session's and are not redrawn.

**Imagery (owner 2026-10-22: "think about what can be better illustrated… leave spaces and placeholders").** Reviewed rung by rung. Three slots want new imagery and are drawn as dashed placeholders with a spec in the frames, listed as briefs, not used as art: P1 the pair painting on the relation rung and in the sheet's plate slot (the N1 brief, GO-2; the element plate until it lands), P2 one vignette per function (5, 1:1, house ink-wash spot register, subjects: a standing stone, a bowl of still water, a brush leaving the paper, a hand on a plough, a weight on a balance), P3 ten persona seals for the seat row (round, ink-and-paper, one object per persona). Two pictures need no art and are drawn in the frames from the existing signs: the domain map (eight domain glyphs, the energy's three lit) on the domains rung, and the remedy diagram (Earth stores → 克 → Wood spends it, with the locked cycle image line) in the remedy box.

Rows: EJ1 the folding · EJ2 the cover · EJ3 the name rung · EJ4 the relation picture · EJ5 the character · EJ6 the domains rung · EJ7 across your chart and Next · EJ8 the imagery (all three slots · the pair paintings only · none yet).

| Row | Ruling | Date |
|---|---|---|
| EJ1 | C · the hybrid: the relation, the character and what it means now open in place; the function and the domains push their pages | 2026-10-22 |
| EJ2 | A · the sheet trimmed to the cover: sign, head, function, state, plate, the pair story, the law's picture line, Read | 2026-10-22 |
| EJ3 | A · the name rung: the plate as a band, the dot, the name and 汉字, "{Energy} is your {Function} energy.", the head, the picture line, the presence bar | 2026-10-22 |
| EJ4 | A · the 生/克 equation on paper (two dots, the law glyph and arrow, = the state); a core reads "= 主 your core · {Condition}" | 2026-10-22 |
| EJ5 | A · the character as its own rung (the god's functional line, the state row, the metrics, the keywords; a keyword opens its sheet) | 2026-10-22 |
| EJ6 | A · the domains rung ends on the three tiles and the seat (on the domains page, with the domain map leading); the card carries the sentence and the map | 2026-10-22 |
| EJ7 | A · across your chart and the pager kept as today | 2026-10-22 |
| EJ8 | A · all three slots commissioned: P1 the pair paintings (N1, GO-2), P2 the five function vignettes (GO-4, brief `P2_Function_Vignettes_Brief.md`), P3 the ten persona seals (GO-5, brief `P3_Persona_Seals_Brief.md`). Each slot renders its asset from its path and shows nothing until it lands; the relation box shows the element plate until the pair painting lands | 2026-10-22 |

Built straight into elementum.life. Switch: `EJ_LIVE` in `src/liveFlags.js`. Code: `components/journey/EnergyJourney.jsx` (NameRung, Equation, Box, TeaserCard, DomainMap, Relay, ArtSlot, the ladder), `energy.css`, `JourneyStage.jsx` (the element page under the switch; the function page keeps the definition and the keywords; the domains page leads with the map and the tiles), `MergedViews.jsx` (the cover), `journeyData.js` (the law's picture line on the mechanism and the merged rows), `content/cycles.js` (`CYCLE_IMAGE_LINES`, transcribed from tpl_cycle_line). The journey sweep's anchor moved to the name rung.

## Follow-up · card 8 and the share card (owner 2026-10-22, RULED AND SHIPPED)

Owner: card 8 should be solely for entering the reading; the shareable card stays on the album (catalogue) so the reader can share it at every revisit; reconsider the card's design for the current app; replace the grow/release sentence on card 8 with something else; two to three variations of each.

Found first: under V5 the album has no share entry at all (the wheel's centre seal opens "How am I running?"), so card 8's ghost button was the only way to the card. The card itself is still the A1 "tiles" card from the September share flow (its own wheel drawing, Seek and Skip columns, the platform rail).

Page: `Design/Library/Design_Pass_2026-10/SC_Card_8_and_the_Share_Card.html` · https://claude.ai/artifact/1pUBv5azMG6BSZ2NpKt6MQ. Golden chart. Every line is the app's or the station's: `tpl_rx_ribbon` (the start line, promoted to the title), `ELEMENT_PAIR.head`, `tpl_now_line`, `CONDITION_READING.verb` and `helps`, `STEM.who`, `identity.manifesto`, the Naming's inscription, the album's section titles and read line.

**Card 8 (the door; the share button and the grow/release sentence leave; the sentence stays on the album's "What does my chart ask for?" tile and the How-you-run ribbon).**

| | Picture | Words |
|---|---|---|
| 8A · Where to begin (recommended) | The Naming's five dots return, the start energy lit, the other four ghosted, "Start here" under it | "Start with Fire, your Order." · "Fire forges the Blade. It gives your surplus a shape and a use, and you have very little of it." · Enter your reading |
| 8B · What helps | The seal, the condition's verb with its glyph | "Give your extra force a place to go — aim it, don't store it." · "Start with Fire, your Order." · Enter |
| 8C · The contents | The seal, the album's six sections as a table of contents with minutes | "Start with Fire, your Order." · the six titles · Enter |

8A lands on the album's own "Start here" tile (same dot, same head), and its five dots are already on screen for the dissolve onto the wheel's disks.

**The share card (9:16, 540 × 960 as today; the A1 "tiles" card retires to `__ore`).**

| | Ground | Content |
|---|---|---|
| S-A · The Naming plate (recommended) | The Naming's: peaks, island, fog, veil | ELEMENTUM · You are · seal 150px · The Blade · the manifesto · the five dots with their shares · the inscription 庚 · YANG METAL · 1995 · APRIL 29 · 17–19 CST at the right · elementum.life |
| S-B · The wheel | Rice paper | You are · The Blade · the dominance wheel as the album draws it (locked design, relation labels) · Overfueled · "Your Metal takes in more than it spends." |
| S-C · The first card | The mist veil | The seal · "You are The Blade." · the who line · the five dots small |

S-A is the screen that named the reader, made portable; it reads at thumb size (seal and name) and all its assets ship today. S-B's wheel labels fall below legibility at story size.

**Where it lives on the album:** E-A the app's own 32px round share button in the identity strip, between the name and Birth chart / Overfueled (recommended) · E-B a wide "Your identity card" tile with the card's thumbnail in the bento · E-C the share button on the wheel tile's corner (only makes sense with S-B).

**The tray:** T-A the rail as today (Instagram, TikTok, X, Save, Copy link) · T-B one Share button to the phone's own sheet (Web Share on the PWA; the native sheet once the store build ships, wired on `capacitor-shell`) with Save and Copy link beside it. A 1:1 crop is drawn on the export shelf for SC5.

Rows: SC1 card 8's direction (8A/8B/8C) · SC2 card 8's button ("Enter your reading" / "Open your reading" / "Start with Fire", opening Fire's sheet first) · SC3 the share card (S-A/S-B/S-C) · SC4 the album entry (E-A/E-B/E-C) · SC5 formats (9:16 only / 9:16 and 1:1) · SC6 the tray (T-A/T-B). Recommended: SC1 A, SC2 A, SC3 A, SC4 A, SC5 A, SC6 A.

| Row | Ruling | Date |
|---|---|---|
| SC1 | A · card 8 is "Where to begin": the five dots with the start energy lit ("Start here") and the other four ghosted, "Start with {El}, your {Function}.", the pair head and the now line. A Balanced chart (no start) keeps all five lit under the ribbon's Keep line | 2026-10-22 |
| SC2 | A · one button, "Enter your reading"; the share button leaves card 8 | 2026-10-22 |
| SC3 | A · the share card is the Naming plate: the Naming's ground, the stem plate, You are · {archetype}, the manifesto, the five dots with their shares, the inscription at the right, elementum.life. The A1 "tiles" card stays in the code behind the switch | 2026-10-22 |
| SC3, revised | Owner 2026-10-23, from S-C's frame: the first card's layout on the mist veil (the stem plate, "You are {archetype}.", the who line), then what the card must also carry: a core line "{Core} is your core" with the condition pill, and the five energies re-grouped as the ribbon's Release and Grow (Keep, all five, when Balanced), each dot with its share and name. elementum.life at the foot. Supersedes the Naming-plate card of the day before | 2026-10-23 |
| FN1 | A · each energy on the share card carries its function noun under its name (Body, Mind, Order, Action, Expression), the locked §5f label; Release and Grow as before. Page: https://claude.ai/artifact/Se2o4ugLwU6dKNJNbwTz8G (B the ledger, C the ribbon not taken) | 2026-10-25 |
| SC4 | C · the album's entry is the round share button at the head of the wheel tile (YOUR FIVE ENERGIES), right of the wheel-view switch | 2026-10-22 |
| SC5 | A · 9:16 only: the card is 306 × 544 and exports at 1080 × 1920 | 2026-10-22 |
| SC6 | A · the tray as it ships: Instagram, TikTok, X, Save, Copy link | 2026-10-22 |

Built straight into elementum.life. Switch: `SC_LIVE` in `src/liveFlags.js` (off restores card 8's two buttons and the A1 card). Code: `FirstReading` takes `door` (`MergedViews.jsx`, `.mg-dist` in `merged.css`); the card is `.share-card[data-var="naming"]` in `JourneyStage.jsx` with its styles in `merged.css`; the wheel tile's `.mg-wshare` button opens it.

**The Day Master line (owner 2026-10-25, PROPOSED, awaiting ruling).** Owner: instead of the manifesto or the who line, what best tells the person and their audience about the Day Master; keywords, metrics, phrases or plain sentences; research, rewrite, deliver before designing. Page: https://claude.ai/artifact/DfoHiqGxxi9GH3RLZGurHi. Finding: the two forms that travel on a shared card already exist in the station for all ten stems and have never been rendered: `STEM.inscription` (locked ×10, the trait and its cost) and `STEM.dm_claims` (drafted ×10, pending lock; one line about the person, one about how people use them). Keywords were retired 2026-09-10 as generic; the manifesto L1 re-cut to adjectives (2026-10-14) is still pending in the station; a stem metric would be invented. Forms ranked: R1 the claim pair (recommended) · R2 the inscription · R3 keywords over the social claim · R4 three facets (new writing). Rewrites proposed for the Day Master session (DM2): a social second claim for 乙 and 壬, the 辛 dash to a comma. Rows DM1 (R1–R4), DM2. Owner 2026-10-25/26: the identity zone compared against five chart-level trait words (page https://claude.ai/artifact/RJtktfWVXCDNKYtC8cVmfx: E1 one sentence, E2 five words each wearing its sign, E3 words under the dots); ruled **DM1 E1**: one sentence, the Day Master's social claim ("People come to you when they need the unsoftened truth."), with the Friction pill on Release and the Catalyst pill on Grow. Built 2026-10-26: the line is the stem's claim from the app's `DM_READING` (the station's `dm_claims`, pending lock); claim 2 for most stems, claim 1 for 乙 and 壬 (no social claim yet) and 辛 (its second carries a dash), the pick kept in `SHARE_CLAIM_PICK` until the Day Master session re-cuts the pairs (DM2 open). The station's STEM fields belong to the Day Master session.

Owner 2026-10-26, the group headers (page https://claude.ai/artifact/NtmPLDZkZFz2bDPxu1k5qh: G1 word and pill, G2 one pill, G3 ink only): ruled **G2**, one pill per group in the role's colour, carrying the action verb alone (Release with the down arrow, Grow with the up arrow), per REA_02 §5c: Grow / Release are the locked action labels for the Catalyst / Friction roles, so the role noun does not repeat on the card. Built 2026-10-26 (`.sn-gpill`).

Owner 2026-10-26, the alignment pass (page https://claude.ai/artifact/VnxBZ2rK4hPgqyk7ou7UME: L1 the grid, L2 the panel, L3 the corner): "L3 looks better in terms of alignment, L2 looks better in terms of sections; blend the two." Built 2026-10-26 as the blend: the identity in a left column on the mist veil (ELEMENTUM, the plate at 118px, "You are {archetype}.", the social claim) with the Naming's inscription running down the right; the chart block on a translucent cardstock panel anchored low: the core capsule full width, the five energies on one grid (each dot in a 44px well so the shares, names and nouns align across the row), the Release pill centred over the columns it governs and the Grow pill over the rest with a hairline at the split (Keep over all five when Balanced), elementum.life inside the panel.

**The type card, validated and polished (owner 2026-10-27).** The Day Master session built the Elementum Type on the dev site (`TYPE_LIVE = false`; `TYPE_V1 = TYPE_LIVE || IS_DEV_TOOLS`, so dev.elementum.life shows it and elementum.life does not): the type line in place of the social claim, four chips (Archetype, Run, Mode, Needs), "your mode" and "you need" tags on the grid, a Fuel / Bond / Mirror row. Validated on the dev domain and the export; four things fixed by the design session: (1) the exported Run chip lost the dial's coloured zones (html-to-image drops the stylesheet's stroke rules on those paths), so the dial's paths now carry their stroke, width and fill as attributes beside the classes; (2) the full inscription ran 299px down the side, past the chips and 4px into the panel's corner, so on the type card it is the stem line alone (庚 · YANG METAL), ending above the chips, and the chips take the panel's full width instead of dodging it by 12px; (3) the ARCHETYPE chip label touched its chip's edges (56 of 58px), so the chip labels sit at 1.1px letter-spacing and the chips at a 5px gap; (4) the type line wraps balanced into three even lines, and the grid's mode and need tags rise from 6px to 7px, the chip labels' size. Design notes for the owner, not changed: the plate at 60px duplicates the Archetype chip's plate, and the card now carries three stacked sections where the alignment blend had two. Also found: the journey sweep's step 4b (the Run reader) failed on main under the type, because the album's Run tile steps down and the Run chip is the door; the sweep now clicks the Run chip when present (17/17 again). Second pass (owner 2026-10-27, "make the font size a bit smaller so it has better alignment"): the grid never had five equal columns. The hairline spans both rows in the split column, so the auto-placed cells skipped past it into an implicit sixth track (tracks measured 36 · 36 · 36 · 36 · 36 · 47), which is why the Grow side sat off-centre on every card since the blend. Each cell now names its column and the tracks are `minmax(0, 1fr)`: five equal columns of 46px. Type stepped down only where the column is narrow: the function nouns 12.5 → 11.5px with tight tracking ("Expression" fits its column), the shares 11 → 10.5px, the chip words 12.5 → 12px, the circle names 11.5 → 11px, the mode and need tags sized to their columns; the name and the type line keep their size. The panel's side padding 10 → 8px and the column gap 4 → 3px give the grid 246px.

**The type card re-cut (owner 2026-10-27, three rounds).** The owner found the card said things twice (the plate as the title sign and in the Archetype chip; the condition in the Run chip and the capsule; the mode and the need in the chips and the grid tags) and asked for only the necessary sections, concise, built to travel. Pages: three concise cards https://claude.ai/artifact/Jabyv1enw6vVadcwz1U4qG (C1 chips and the five · C2 the panel card · C3 the circle card); then, owner "remove the text explanations, must show the compatible signs, a hybrid of C1 and C3", three sentence-free compositions https://claude.ai/artifact/LZ1FH7wfgNqAkbWskEU7tk (H1 chips, the five, the signs · H2 no chips · H3 the signs lead); ruled **H2**, "iterate to highlight the most important and the most viral information, less compact": https://claude.ai/artifact/68ZMuMpwkMrNnt5qANXRhH (I1 the signs at the foot · I2 the signs lead · I3 two panels); ruled **I1**, "work on the alignment". Built 2026-10-27 on the type card (`data-type="1"`, dev site): the identity column on the mist (ELEMENTUM, the plate at 124px, "You are {archetype}.", the condition pill; no sentence) with the stem line at the right; the panel with the five on equal columns (the mode and need tags), a hairline, Fuel · Bond · Mirror at 46px, elementum.life. The chips and the type line stay on the album hero. Alignment measured, not eyeballed: one left edge at 22px for the eyebrow, the plate's ink (the plate pulled back 7px, its ink begins 5.7% in), the name and the pill; the inscription's top on the eyebrow's top; the panel 22px from both sides and 20px from the foot, matching the top; five columns of 45.6px; each pill's centre on its span's centre; three sign columns of 73.3px; the foot on the card's centre line; 12px between the panel's blocks.

**The illustration commission, folded (owner A1 A, A3 A in the Day Master session, 2026-10-27).** The N1 brief is now the one commission for all 55 images: Part A the 25 pair paintings as ruled, Part B the 30 Day Master page images (D1 the sign 16:9, D2 your nature 4:5, D3 your edge 1:1, per stem), drafted by the Day Master session from the stations and folded in verbatim; the house spec holds, with the ratio, the stem's own pigment and no people as the differences. The 30 subjects stay draft until the owner rules them row by row (D-{stem}-{n}). PM_02 GO-2 carries the 55.

The tray's Instagram, TikTok and X marks are the platforms' own glyphs (`IgGlyph`, `TtGlyph`, `XGlyph`, unchanged); the proposal page's "Ig / Tt / X" discs were mockup placeholders only.

Found and fixed while building: exported share cards lost every element sign. html-to-image copies a sprite symbol into the image only when the `<use>` names it through `xlink:href`, and the app writes `href`. The card's dots now set both (`UseX`). The A1 card had the same gap. `cardExport.js` now takes an optional `pixelRatio`, so the 306px card reaches the 1080-wide story canvas; other callers keep the default.

Gates: eslint 0 errors, engine regression matches golden, build, route sweep clean, journey sweep 17/17; the export probe saves a 1080 × 1920 PNG with all five signs.

## Follow-up · the painted revelation (RS2, owner 2026-11-05 via the Day Master session, BUILT ON DEV)

The owner ruled RS2 A with changes in the Day Master session and handed the brief (`Design/Library/Design_Pass_2026-10/RS2_Revelation_Painted_Brief.md`) to this session to build on the dev link at once, before the Blade strip iteration settles. Built behind `TYPE_V1` (so dev.elementum.life only; `TYPE_LIVE` stays off and production is unchanged), on the real paintings in `public/concept-arts/stems/dm/` and `public/concept-arts/pairs/`:

- **The Naming** stands on the stem's stage painting (`dmStage`) instead of the two reveal backgrounds; the plate, the five ink dots with their glyphs and the inscription are untouched (`.rvl-stage`, multiply, masked from the top).
- **Card 1 · The sign:** D1 bleeds off the top (16:9, cropped from 40% to 82% of the painting so the Blade's sword sits centred with the moon window at the right edge), the stage faint at the foot with a breath of paper behind the words; heading is the first sentence of the stem's who line, the body the rest. Eyebrow "The sign" is a draft (`dp-draft`).
- **Card 2 · How you run:** the dial stays; D3 closes the bottom of the frame, fading up.
- **Cards 3–7:** the stem's scroll strip (`stripArt`) runs the full height on the left and dissolves under a text column from 31%; leading 56px InkDot with its glyph, the amount large with "of your chart", the pair head, `{Energy} is your {Function} energy.`, the dominance bar (five segments in the chart's element order, this energy at full wash, the others at 28%), the state and the Grow / Release pill, THE FUNCTION's first two sentences. A stem without strips keeps the centred energy card and shows the dev-only "art to come" marker (`useArtSrc`).
- **Card 8 · Your type:** eyebrow "Your type" (draft), the type name and its line, "Where to begin" with the start line and the start energy's pair head, "Enter your reading" and "Share your type" (the share overlay). The stage returns at 60%.

Every painting multiplies into the paper under a mask; the plates, dots, dial, pills, wheel and signs are the same files. Code: `FirstReading` takes `painted` (`MergedViews.jsx`); styles under `.mg-fr.painted` in `merged.css`; the Naming in `JourneyStage.jsx` / `journey.css`.

**Real screens:** https://claude.ai/artifact/EWpTWFz637KmjwESjaSr5G (library copy: `Design/Library/Design_Pass_2026-10/Ink_Painting_Artifacts/08_revelation-built.html`), the Naming and the eight cards on the golden chart (1995-04-29 18:00, the Blade, Overfueled), chart B (1990-09-17 05:00, the Vine, Underfueled, no strips yet) and the Balanced chart (1995-05-13 16:00, the Oak).

Gates: eslint 0 errors, engine regression matches golden, build, journey sweep 17/17, route sweep clean.

Open for the owner: the two draft eyebrows ("The sign", "Your type"); whether "Swipe up" keeps sitting over the stage on the Naming; the other stems' D1 crops once their compositions are checked; the Blade strip template iteration (Earth and Wood carry much landscape, Water faint), which repaints only the Blade's five.

**Four stems illustrated for review (owner 2026-11-06).** The owner asked for the revelation journey of the Blade, the Jewel, the Oak and the Vine fully illustrated. The 甲 and 乙 strip sets (ten) were painted from the current T-STRIP and built; with the Blade's and the Jewel's that makes twenty strips in the app. All four journeys (the Naming, the eight cards, card 4 of the Day Master page) captured from dev: https://claude.ai/artifact/NM495dzmu5d8C8yJ1Nfyg5 (library copy `Ink_Painting_Artifacts/09_four-stems-revelation.html`). The Jewel, Oak and Vine sets are unapproved. Held per the Day Master session's notice of 2026-11-06 (EV1–EV5 A, the words and order are being rebuilt): no polish on the cards, including the per-stem sign crop the review shows is needed on card 1 (the Jewel's and the Oak's D1 sit further right than the Blade's).

## Follow-up · the revelation on the explanation ladder (RS3, words ruled 2026-11-13, BUILT ON DEV 2026-11-14)

Built from `Design/Library/Design_Pass_2026-10/RS3_Revelation_Ladder_Brief.md` (the Day Master session's brief; owner EV1–EV5 A, V0–V9 A, S1–S7 and P-* A). It replaces RS2's words and order behind `TYPE_V1`; RS2's paintings and slots carry over. Code: `LadderViews.jsx` (`LadderReading`, `Taichi`), mounted in `JourneyStage.jsx` in place of `FirstReading` when the type is on; styles under `.mg-fr.ladder` (`merged.css`) and `.rvl-inner.ladder` (`journey.css`). Every line renders from `content/ladder.js`, the type model or the locked stem lines.

- **The Naming:** eyebrow "Your Day Master", the plate, the name, the element line with the taichi symbol, the recognition line large, the five signs by name only, the Day Master footnote, on the stage.
- **Nine cards:** who the stem is (D1; element heading, as-line, three bullets, contrast, the inscription behind the red rule) · your five energies (the plate with "{Name} · {stem glyph}" at the top, five rows, the full dominance bar) · how you run (dial, heading, body, Try this, D3) · five energy cards, heaviest first and the need last (scroll strip; sign and "{Element} · your {Function}", nature, function, In you with the amount and the bar, You might notice, the Grow it / Release it / Keep pill on the try line) · your type and circle (type name, mode line, need sentence, Start here, the Fuel plates and the circle line, the two buttons).
- **Meaning before numbers:** the amount sits inside the "In you" block under the nature and function lines.
- **Fit:** all nine cards fit one screen at 390×844 and at 390×667 with no inner scroll on the golden chart and chart B; the card scrolls inside itself if a longer line ever needs it.
- **The taichi symbol** (owner 2026-11-13): drawn as one SVG with two states, the reader's half at full ink with a bronze arc, the other half as a faint wash. On dev it sits on the Naming's element line only, for the owner to see before it goes to the Day Master page's stem line and elsewhere.
- **Balanced chart:** no need, so the type card shows the mode line and the Bond plate with the circle's balanced line, which is still marked draft.

Gates: eslint 0 errors, engine regression, build, journey sweep 17/17, route sweep clean. Checked on the golden chart, chart B and the Balanced chart.

**The who card, designed (owner 2026-11-14, relayed by the Day Master session: the core energy's sign is the page's main visual; "put the element sign at the best spot possible and find the fittest design for it and the background and the content").** The Day Master session's placeholder (sign centred over the D1 painting at half strength) is replaced. The sign stands at 156px on clear paper at the upper left with a soft paper halo and the caption "{Element} · your core energy"; the stem's D1 painting keeps its full ink on the right and dissolves toward the sign under a mask, so sign and painting read as one picture. The ruled words sit top-aligned directly under that band, so the gap is the same for every stem and any spare paper falls at the foot. On a short phone (under 720 high) the sign scales to 70% and the type steps down one size. Captured for all ten stems at 390×844 and three at 390×667, no overflow. Styles: `.mg-fr.ladder.t-who` in `merged.css`. Shown to the owner before settling.

**The revelation released to production (owner 2026-11-14: "if A is implemented on Dev push it to Elementum.life").** The owner compared four stagings of the sign and the painting (https://claude.ai/artifact/9WxVVj8JyvE3jiG649mgr7) and released A, the build on dev. The revelation now rides its own switch, `RS_LIVE` in `liveFlags.js`, so the Naming's ladder lines and the nine cards are live on elementum.life while the rest of the Elementum Type (`TYPE_LIVE`: the album's type chips, the Day Master page, the type share card) stays the Day Master session's to release. On production the "Share your type" button opens the current share card, and a Balanced chart's type page leaves out the circle line, which is not ruled yet. Verified on a production build (golden and Balanced charts, no dev markers, the album lands without type chips); journey sweep 17/17.

**The type's pages, design pass (owner 2026-11-14, after the Day Master session released the type, commit e48a66d).** Confirmed live on elementum.life and dev: the album's type line and four chips, the Day Master page, the type share card; no draft tags, no errors. Checked against this session's designs and brought level, layout and imagery only (no words changed):
- **The taichi symbol** now sits before every Yin or Yang on the Day Master page (the sign paragraph and the edge line were missing it; `WithTaichi` in `Taichi.jsx`) and on the share card's inscription.
- **"The sign" card** takes the revelation's staging: the core energy's sign at the left with "{Element} · your core energy", the D1 painting at full ink on the right dissolving toward it.
- **"How your edge is built"** shows D3 as a full-width band under the line instead of a small corner picture on a mostly bare card.
- **"Your type" card** gains the Fuel stems' plates beside the circle line and the stem's stage painting faint at its foot, as on the revelation's last page.
- Already in place and confirmed: the fifty scroll strips on "Through your five energies", D2 on "Your nature".
Gates: eslint 0, regression, build, journey sweep 17/17, route sweep clean.

## Follow-up · the store build (owner question 2026-10-22)

The planned path is the Capacitor wrap (PM_02 STORE-3), under which the React code, the CSS motion and the dissolve carry over unchanged; the browser beneath becomes WebKit on iOS. Prepared now:

- **The device shell** (DevBar · Device shell, dev-only): the installed-app layout inside the desktop frame. Picks iPhone 15 (island, 59 / 34), iPhone SE (20 / 0) or Android gesture bar (24 / 16): the mock status bars hide, the frame pads by the insets, a dynamic island and a home indicator draw on the frame. The four safe-area call sites read a dev override first (`--sai-top` / `--sai-bottom`), the real inset otherwise.
- **A real device bug it found and fixed:** the journey (`.jny`) is absolutely positioned, so the frame's safe-area padding never reached it, and on a notched phone its first row (YOUR READING, the back rows, the pager) sat under the status bar. The journey now draws its own clearance `--st = max(48px, inset)`; the Naming overlay, the first reading's cards and their progress bar are offset by the same variable.
- **The Capacitor scaffold** on branch `capacitor-shell` (not on main): config, the native adapter (status bar, Android back, the share sheet through the native plugins when running native, the web paths otherwise), npm scripts and the Mac steps in `ComparativeAnalysis/Handoffs/2026-10-22-capacitor-shell/STEPS.md` on that branch (the file is not on `main`).

Owner 2026-10-22: the store build is backlogged behind the design polish (PM_02 STORE-3 carries the done-condition and the reminder). Not possible from this container: a WebKit render pass (no WebKit build here; the owner's iPhone on dev.elementum.life is the check), the push transport move (APNs/FCM) and Sign in with Apple (STORE-3, owner accounts).

## Follow-up · tiles and paper (UI-A, owner 2026-12-03, RULED A, BUILT ON DEV)

The owner's rule of thumb, ruled A the same day: a hub is tiles and thumbnails with as little scroll as it can manage and no reading text stacked in boxes. A reading page is paper: the words lie on the ground, the painting melts into it at straight edges, and one box is kept only for a group of data marks. The owner's words and every ruling of the day are in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` (sections dated 2026-12-03). The normative text is DES_04 §4 ("Page kinds: tiles and paper"). The live library page is `Elementum_App/public/Library/Library_Components.html` §11.

- **Vocabulary:** `Elementum_App/src/components/shared/paperPage.css`.
- **Applied, first round (commit ecc3159):** the five energy pages (two tiles, two paper pages each), the Day Master reading (six paper pages), the Almanac day (two tiles, two paper pages), the Almanac year (three tiles, three paper pages).
- **Applied, second round (commits aa6fd5b, 0129207, 4f61866):** the Almanac hub (four tiles, one picture collection from approved paintings: `almanac/periodArt.js`) and month, the domains, the Life Chapters, the Stars, the Energy Blueprint and compatibility. Every hub is tiles and every reading is paper.
- **Icons for the day measures (IC1):** five symbols in the line of the domain icons, in `ReadingSprite.jsx`, `almanac/dayMeasureIcons.js` and the library's iconography page.
- **The remedy on the energy pages (EP5):** the function tile closes on the Grow it or Release it pill and a remedy teaser. The function's page closes on a remedy section placed from the database readings, with no word changed.
- **The tie on the wheel (WM1, ruled A):** played while an energy is lit (`journey/wheelRelation.css`). The resting wheel is untouched.
- **Ruled the same day:** EP5e A (the remedy words stay as written), UX-R1b A (the three intro lines of the Life Chapters, the Stars and the Blueprint sit behind a Codex door), AD4 (a day is measured by Drive, Mood, Stamina, Intimacy, and Instinct vs Intellect), AD5 A, YC4 A (Wealth), DMR5 A (six pages), GD15 A (your Mentor).
- **Reading page by page (LS1, LS2):** no reading scrolls into a new section. On main: the card reader always pages under the switch and has no one-page option, the energy's own reading is three guided pages, the function's reading five or six, compatibility's two readings two and five, and the year's three readings are read through the same reader. The Day Master reading and the four Guidance readings are laid into pages that fit the screen (commit 68e0173). In build and not on main: the day's and the month's readings page by page, and the year's contents page (LS3).
- **The relation mark (EP3, ruled A):** the bleed and the cut, with a loop for each of the ten ties (MO1). The seal, the stroke and the stack were drawn beside it and deleted on the ruling.
- **Open beside it:** YC5 (Growth and Social on the year's measures) and FP1 (the function's reading as guided pages or as pills). DMR5, AD4, AD5, YC4 and GD15 were ruled the same day and are listed above. The whole list of open rulings is in DES_13 §5b.

## Follow-up · the log of 2 and 3 December (every item, in order)

One row for each ruling, direction or delivery of the two days, in the order it came. The owner's words for each are in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md`. The rulings as a ledger are in DES_13 §5. The screens are described in DES_04. File paths are under `Elementum_App/src/components/` unless they start elsewhere.

**State words.** *Built on dev* means built, pushed to main, and showing only behind the dev-only design switch (`DP2` in `Elementum_App/src/designPass.js`). *Ruled* means the owner gave the ruling by code or in words. *Open* means the owner has not ruled and the build stays on the design director's pick. *In build* means a builder has it and it is not on main. Nothing in this log is on elementum.life, which stays the older version until the owner releases the pass (REL1 A).

### 2 December 2026

| # | Code | What | Files | State |
|---|---|---|---|---|
| 1 | IL4 | The Daily Draw removed from elementum.life, then put back the same day under REL1 | `Elementum_App/src/liveFlags.js` (`DRAW_LIVE`) | Ruled, then withdrawn by the owner. Settled by REL1 A |
| 2 | CP1 | The compatibility result stays as built on 1 December: one screen and a button, with the free logic line of CP2 A | `dashboard/tabs/CompatScreen.jsx` | Ruled. Rebuilt on 3 December as tiles and paper (PR1, CM3) |
| 3 | OB2 A | Each birth step's painting lies at the head of the step | `onboarding/OnboardingShell.jsx` | Ruled. Built on dev |
| 4 | OB3, OB4 A | No two birth steps share a subject: a pine, a crescent moon, the rising sun, incense. The whole taichi sign on the gender step | `Elementum_App/public/concept-arts/sections/` (`step_year`, `step_month`, `step_day`, `step_hour`) | Ruled. Built on dev |
| 5 | (question) | Does the Almanac follow the lunar calendar. Checked read only: it follows the solar-term calendar, as the birth chart does. One fault found outside the Almanac's pages and passed on as ENG1 | `Elementum_App/src/engine/almanac/index.js` | Answered |
| 6 | (owner note) | The Guidance scroll keeps reading and sliding apart. The month needs an overview and no calendar view, so the "month, day by day" card is not shown on dev | `journey/GuidanceHub.jsx`, `dashboard/almanac/AlmanacViews.jsx` | Built on dev. The scroll's first buttons were not approved (GD8) |
| 7 | REL1 A | elementum.life is the older version in everything. The Draw is back on the live site and retired on the dev link only | `Elementum_App/src/liveFlags.js`, `Elementum_App/src/designPass.js` (`DRAW_ON`) | Ruled. Built |
| 8 | ENG1 A | The chart's current flow moves to the solar-term calendar, with ENG1-D A and ENG1-C A. Engine work, recorded here because the ruling came in this session | `Elementum_App/src/liveFlags.js` (`ENG1_LIVE`), `Elementum_App/src/designPass.js` (`ENG1`) | Ruled. Built on dev. ENG1-LIVE is open (PM_04 §3) |
| 9 | ENG2 A | A year is named by its element and its animal and shows the animal's painting. The reading and the 卦象 went to the year-reading session (REA_20) | `dashboard/almanac/AlmanacViews.jsx`, `Elementum_App/public/concept-arts/sections/yearsign_fire_horse.png` | Ruled. Built on dev |
| 10 | GD8, GD9 A | The Guidance hub is the handscroll only (GD5 A of 1 December). The scroll's buttons. The first design was not approved. Rebuilt with the app's black arrow button on each scene and tool, the four seals with a chevron either side | `journey/GuidanceHub.jsx` | GD8 not approved. GD9 ruled A. Built on dev |
| 11 | OB5 A | The birth step sequence approved: pine, moon, sun, incense, river crossing, taichi, bell pavilion | No change | Ruled |
| 12 | ART2 A | The four remaining checking pairs painted and placed on the compatibility result | `Elementum_App/public/concept-arts/sections/` (`compat_metal_wood`, `compat_wood_earth`, `compat_earth_water`, `compat_water_fire`) | Built on dev. Approved by ART5 A |
| 13 | ST1 A | Every Stars guest card opens with its family's painting | `journey/DepthViews.jsx` | Built on dev |
| 14 | YR6 A, ART5 A, GD9 A, YS1 A, EN1 A | Five rulings in one message. YR6 went to the year-reading session. ART5: six compatibility pair paintings approved. GD9: the scroll's buttons approved as rebuilt. YS1: the Fire Horse painting approved. EN1: the energy page cover with the Day Master strip as a vertical box | `journey/GuidanceHub.jsx`, `Elementum_App/public/concept-arts/sections/` | Ruled |
| 15 | BP1 A | The Blueprint's paid pages: seven cards, a figure built from the app's own signs opening each part | `journey/BlueprintFigures.jsx` | Built on dev (ee933e7) |
| 16 | GD10 | Self-Report leaves the hub on dev. Under the scroll the consultant is the lead card at about two thirds of the width, the Codex beside it. The consultant takes a human name | `journey/GuidanceHub.jsx`, `guidance/guideName.js` | Ruled. Built on dev (d51969f). The name was left open as GD11 |
| 17 | MET | Measures on compatibility, the Almanac and the domain pages, each from a rule in the engine | `Elementum_App/src/engine/compatMetrics.js`, `dashboard/almanac/AlmanacViews.jsx`, `journey/DepthViews.jsx` | Direction. Built on dev (e40e866, 3e370f9). MET1 to MET7 put to the owner |
| 18 | MAP | The whole app on one page, real screens in journey order | https://claude.ai/artifact/MjSF18ArTXyDNGygSThVmS | Delivered, four versions in the day |
| 19 | RV1, RV2, RV3 | The revelation's energy cards cut to one headline, three keywords, the share, the bars and one teaser. Keywords and bars in view when an energy page opens | `journey/LadderViews.jsx`, `journey/MetricBars.jsx`, `journey/EnergyJourney.jsx` | Ruled. Built on dev. RV4 is open |
| 20 | (year page) | The Year page for three tiers: the portrait for Free, the full year for Seeker, the two 卦象 for Advisor | `dashboard/almanac/AlmanacViews.jsx`, `dashboard/almanac/yearResolve.js` | Built on dev. YP1 is open. Rebuilt as a catalogue on 3 December (YC) |
| 21 | DV | An audit of every data visualizer and a legend of variants | https://claude.ai/artifact/3s874Nn5QCigNnkLNAka7k | Delivered |
| 22 | DV0 A | The whole recommended set of ink marks, DV1 A to DV11 A | `shared/InkMarks.jsx`, `shared/inkMarks.css`, `journey/MetricBars.jsx`, `journey/sectionArt.css` (the wash rules under `.dp2`) | Ruled. Built on dev. Shown on real pages at https://claude.ai/artifact/VXa5kbGRVag7PAEV3ECiKH |
| 23 | UX-R1 to UX-R5 | The Almanac rebuilt: the reading about the person first, at most two data marks in view, one page at a time, the tiers, and the technical readings behind a Codex door and an Advisor door. The brush stroke made subtler | `dashboard/almanac/AlmanacViews.jsx`, `dashboard/CodexScreen.jsx`, `shared/InkMarks.jsx` (`BrushLevel`) | Ruled. Built on dev. UX1 to UX7 put to the owner. Record: `Memory/handoffs/2026-12-02-reading-flow/READING_FLOW.md` |
| 24 | MAP2 | The round's page and the App Map captured again whole | https://claude.ai/artifact/55KHMCEuFN2YC9UrBagcvr, https://claude.ai/artifact/MjSF18ArTXyDNGygSThVmS | Delivered |

### 3 December 2026

| # | Code | What | Files | State |
|---|---|---|---|---|
| 1 | (year page) | The Year page reads the station's label for the line to keep and the sent lines for the world's figure | `dashboard/almanac/AlmanacYearB2.jsx` | Built on dev |
| 2 | (pass) | The onboarding, the revelation sequence and the reading tab's catalogue page passed as ready to implement. Not a release | No change | Ruled |
| 3 | EP1, EP2 | An energy page is two tiles. Each opens its own reading | `journey/EnergyJourney.jsx` (`EnergyTile`, `FunctionTile`) | Ruled. Built on dev (ecc3159) |
| 4 | EP3, EP4 | The relation drawn as a mark. Four variants drawn for the owner to pick from | `journey/EnergyJourney.jsx` (`RelationMark`) | EP3 ruled A later the same day |
| 5 | AD1, AD2, AD3 | The Almanac day as a catalogue of two tiles. A day measured by the person's condition. The chips lose the red | `dashboard/almanac/AlmanacDayB1.jsx`, `dashboard/almanac/almanacDayB1.css`, `Elementum_App/src/engine/dayMetrics.js` | Ruled. Built on dev (ecc3159). The engine is a draft |
| 6 | (verified) | Your Circle opens the compatibility page. The door card for the four Guidance readings opens the Guidance hub | No change | Verified by tapping on the dev build |
| 7 | DMR1 to DMR4 | The Day Master reading as six paper pages in three pairs. The five energy readings leave it | `journey/RunSequence.jsx`, `journey/runSequence.css` | Ruled. Built on dev (ecc3159) |
| 8 | YC1, YC2, YC3 | The Almanac year as a catalogue of three tiles. Six parts of life as bars | `dashboard/almanac/AlmanacYearB2.jsx`, `dashboard/almanac/almanacYearB2.css` | Ruled. Built on dev (ecc3159) |
| 9 | GD15 | The consultant renamed so it does not clash with the Guidance hub. Built as your Mentor | `guidance/guideName.js` | Built on dev. Ruled A later the same day |
| 10 | UI-A | The rule of thumb: tiles on a hub, paper on a reading page. Mocked first on the energy pages, the Day Master reading, the day and the year | `shared/paperPage.css` | Built on dev (ecc3159). Ruled A later the same day |
| 11 | (content asks) | Eight asks for the content side: a line per level for the function, day and compatibility measures, the stem's face through each energy, a line for a catalyst the chart does not hold, a full line for each part of a month, the dashes in the pair readings, and the trim under EP5e if ruled B | No design file | With the coordinator |
| 12 | MAP1 | The App Map as journeys, seventeen of them | https://claude.ai/artifact/2DEuC6VHKX4KPxa3GAQT9J, and the round's page https://claude.ai/artifact/52WJBv4Bi73d7yNQhpMT6C | Delivered |
| 13 | UI-A A, EP3 A | Tiles and paper everywhere. The relation mark is the bleed and the cut. The seal, the stroke and the stack deleted | `journey/relationMark.css`, `journey/EnergyJourney.jsx` | Ruled. Built on dev (ced8874) |
| 14 | MO1 | The relation mark moves in a loop that never ends: ten ties and one breath for the reader's own energy | `journey/relationMark.css` | Ruled. Built on dev (ced8874) |
| 15 | IC1 | Five icons for the day measures | `reading/ReadingSprite.jsx`, `dashboard/almanac/dayMeasureIcons.js`, `Elementum_App/public/Library/Library_Iconography.html` §4 | Ruled. Built on dev (0129207) |
| 16 | AH1 | One collection of fifteen approved paintings for the Almanac hub | `dashboard/almanac/periodArt.js` | Ruled. Built on dev (0129207) |
| 17 | PR1 | The Almanac hub and month, the domains, the Life Chapters, the Stars, the Blueprint and compatibility on tiles and paper | `dashboard/almanac/AlmanacHubB1.jsx`, `dashboard/almanac/AlmanacMonthB1.jsx`, `journey/DepthViews.jsx`, `journey/ChaptersViews.jsx`, `journey/depthPaper.css`, `dashboard/tabs/CompatB1.jsx`, `dashboard/tabs/compatPaper.css` | Ruled. Built on dev (aa6fd5b, 0129207) |
| 18 | WM1 | The tie played on the wheel while an energy is lit. Built as a prototype on the owner's question | `journey/WheelMotion.jsx`, `journey/wheelRelation.css` | Built on dev (0129207). Ruled A later the same day |
| 19 | EP5a to EP5e | Grow or release and a remedy teaser on the function tile. The remedy and the diagnosis on the function's page, placed from the database with no word changed | `journey/EnergyJourney.jsx` (`remedyTease`, `RemedyDeep`) | Ruled. Built on dev (4f61866). EP5e ruled A later the same day |
| 20 | MAP2 | The App Map, second edition, at the same link | https://claude.ai/artifact/2DEuC6VHKX4KPxa3GAQT9J | Delivered |
| 21 | FP1 | The function's reading in two directions: a guided run of pages, or keyword pills | `journey/FunctionReading.jsx`, `journey/functionReading.css` | Built on dev in both directions (373e8c6). **Open.** The build stays on the guided pages |
| 22 | LS1, LS2 | No reading scrolls into a new section. Under the switch the card reader always pages a reading of more than one section and has no one-page option. The energy's own reading is three pages, the function's five or six, compatibility's two readings two and five | `journey/V5Reader.jsx` (`LeafReader`), `journey/FunctionReading.jsx` (`EnergyPages`), `dashboard/tabs/CompatB1.jsx` | Ruled. Built on dev (336e26d, 37cc9f3, f98a1f1) |
| 23 | WM1 A, EP5e A, UX-R1b A, AD4, AD5 A, YC4 A, DMR5 A, GD15 A | Eight rulings in one message. The tie plays on the wheel. The remedy words stay as written. The three intro lines sit behind a Codex door. A day is measured by Drive, Mood, Stamina, Intimacy, and Instinct vs Intellect. The month keeps the parts of life. The money measure is Wealth. The Day Master reading is six pages. The consultant is your Mentor | `Elementum_App/src/engine/dayMetrics.js`, `dashboard/almanac/dayMeasureIcons.js`, `journey/JourneyStage.jsx` (`onCodex`), `Elementum_App/src/App.jsx` | Ruled. Built on dev (336e26d). The Codex door row on the three pages came with 68e0173 |
| 24 | LS3 | The year's three readings get a contents page and a row that says where the reader is | `dashboard/almanac/AlmanacYearB2.jsx` | Ruled. In build |
| 25 | CM1, CM2, CM3 | The compatibility measures. Ruled as Chemistry, Comfort, Trust, Growth, Lasting, plus Who gives and Who leads | `Elementum_App/src/engine/compatMetrics.js`, `dashboard/tabs/CompatB1.jsx` | Ruled. Built on dev (b06c1b9). The engine is a draft |
| 26 | IC2 | Seven icons for the compatibility measures | `dashboard/tabs/compatMeasureIcons.jsx`, `reading/ReadingSprite.jsx`, `Elementum_App/public/Library/Library_Iconography.html` §4 | Ruled. Built on dev (b06c1b9). |
| 27 | CB1 to CB5 | An audit of content coverage for every field the new designs show, with a budget. Paintings and icons are counted as variant sets too (CB5) | No design file | Direction. The audit is running |
| 28 | MM1, MM2 | Every measure's calculation written down, with the methods and the line for each level in the reading database | No design file | Direction. Part of the same audit |
| 29 | DOC1, DOC2 | The documents and the library brought into step now, and a full pass once every new design is in | DES_04, DES_13, DES_14, DES_15, `Design/Documents/DOMINANCE_WHEEL_RULES.md`, REA_19, REA_20, `Elementum_App/public/Library/` | DOC1 done in this pass. DOC2 to follow |
| 30 | (LS, Guidance and Day Master) | The Day Master reading, a domain, the Life Chapters, the Stars and the Blueprint laid into pages that fit the screen. The Codex door row closes the three readings | `journey/paperFit.jsx`, `journey/paperFit.css`, `journey/DepthViews.jsx`, `journey/ChaptersViews.jsx`, `journey/RunSequence.jsx` | Built on dev (68e0173) |
| 31 | LCV1, LCV2 | New marks for the Life Chapters in place of the dashes, and the decades read plainly as ages | `journey/V5Views.jsx` (the decade strip on the energy page), `journey/ChaptersViews.jsx` | Direction. The energy page's strip is built on dev (2979320). The Life Chapters are in build |
| 32 | MAP3 | One more App Map after the day's feedback is addressed and the remaining pages are built | No file yet | Asked. Not delivered yet |
| 33 | IC3 | A second pass on the seven compatibility icons, simpler and more elegant, shown beside the current set | `dashboard/tabs/compatMeasureIcons.jsx` | Direction. Not on main |

**Open after the two days:** FP1, YC5, LCV1 and IC3 (direction given, not built), GD12, GD13, GD14, MET2, MET4, MET5 with YP1, MET6, RV4, UX4, UX5, UX6, UX7, the card counters, and the engine's ENG1-LIVE, ENG3, ENG4 and ENG5 (PM_04 §3). DES_13 §5b says what the dev build shows for each.

