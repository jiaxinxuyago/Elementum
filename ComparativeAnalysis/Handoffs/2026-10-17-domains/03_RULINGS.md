# THE DOMAINS: the owner's rulings

## Round 1 (owner 2026-10-17): "Q1 A … Q15 A, S1 A … S8 A"

Page: https://claude.ai/artifact/Vz38yjKw7uDv3CtkpDfq2r

| Row | Ruling |
|---|---|
| Q1 | A chart-wide hub of all eight domains on Your Reading. The energy page's THE DOMAINS card lists the domains its seats rule. Both open the same chart-wide domain pages. |
| Q2 | The hub is a fourth beat after YOUR ENERGY MAP, with a bridge line ("See where your life is ruled"). |
| Q3 | An EDGE domain tile opens that domain's page directly. The domain sheet retires, and its "$9.99/mo" line with it (D2 in full, S1 closed). |
| Q4 | A domain with no seat keeps a dashed tile. Its page is read from the decades that rule it. |
| Q5 | No birth hour: the Hour Gate shows closed on the life line, with a link to the hour discovery. The closed note shows only on domains an Hour seat could rule. |
| Q6 | A teaching beat at the top of the hub: the claim, three sentences, and the life line with "you · {age}". The ten are called "characters". |
| Q7 | Three labelled steps (How you are · What has already happened · What is coming), then the seats. |
| Q8 | Ages come from the gates and calendar years from the decades. Both live in the labels; the text carries no digits. |
| Q9 | **The domain-only law, the past.** Definite past patterns tied to an age span. Never a single dated event, a place or a named person. This replaces the master prompt's no-biography rule on this surface only. |
| Q10 | **People.** The Day Gate may name "a partner". The Hour Gate names "the people after you", with a range (children, younger relatives, someone you train). |
| Q11 | **Hard news.** Allowed when tied to a decade or a gate, and the same beat says what carries the reader through. Never illness, death, divorce or sums of money. |
| Q12 | Free: the hub, the life line and step 1 on every domain page. Seeker: steps 2 and 3 and the seat readings. |
| Q13 | WHO RUNS IT and the 150 god-noun K2 domain readings leave the page and stay in the station as ore. Each seat card keeps a one-line "About the …". |
| Q14 | The 70 seat readings and deflines are rewritten in the current voice: 60 to 80 words, no "spouse palace", no imperative closes. |
| Q15 | No advice on the domain pages. Advice stays on THE REMEDY. |
| S1–S8 | The sample texts are approved as written. They are the calibration. |

## How a page is composed (domainsResolve.js)

**The lead seat.** The highest-ranked seat (SLOT_RANK) among those whose gate the reader has reached. The Day Gate counts as always reached, because it is the self.

**Step 1.** The lead seat's recognition. If a classical pair (TG_PATTERNS, in priority order) has both sides present and targets this domain, its per-domain line follows, plus the fused line when the pair shares a gate.

**Step 2:**
- the lived beat of each seat whose gate has opened (Hour from 48);
- a Day seat's lived beat as "the pattern so far" while the reader is under 35;
- the last fully past decade whose character rules the domain;
- the gap line when the gate the reader lives in holds no seat in this domain.

**Step 3, in time order:**
- the current decade, when its character rules the domain;
- the ahead beats of the Day seats (under 48) and the Hour seats (under 48);
- the next two decades that rule the domain. The first decade whose character matches one of this domain's seats is the strongest window (helping) or the heaviest window (heavy). The match names the seat in the latest gate.

**Notes:**
- "Your later gates hold no X seat …"
- "Love has no decade of its own …"
- the closed Hour Gate.

**A decade's pole:** helping when its element is a catalyst for the chart, or the core of an Underfueled chart. Heavy otherwise.

## Round 2: the golden template (waiting)

- Page: https://claude.ai/artifact/YSEbBsneiSwky8sC1t9F7Z (source: `round-2/`).
- Content: `ComparativeAnalysis/Prompts/out/handoff/2026-10-17-domains-template/template.json` (120 units, gate 0 failures).
- Gate: `gate.mjs` in the same folder.

## Round 2 rulings (owner 2026-10-17): "T0 A … T10 A, P1 A, P2 A"

- **The golden template:** approved.
- **Sealed writers:** wrote the rest. 849 units landed, gated.
- **First audit:** mean B 2.79. The majors were mostly composition; fixes went into the resolver.
- **Revision round 2:** written and gated (out-1 to out-6 in `ComparativeAnalysis/Prompts/out/handoff/2026-10-17-domains-r2/`). Not landed.

## Owner feedback 2026-10-17 (after the journey map): pause and redesign

> "the domain section should be separated from the life chapter (pillar reading section), thus, the additional section revealed from the catalogue page should include: 1. A domain page 2. Life chapter page. A. Domain page can show each 8 life domain as icons, and when tapping into each icons leads into each domain reading dissected by the ten-god positioning as the first reading angle. (we could add in other reading angle for higher pricing tiers) B. The life chapter page is the page dedicated to pillar readings". The owner keeps the four ways in, including THE EDGE icons from each energy page.

**Done:** the screens are paused (`DOMAINS_V2 = false` everywhere; code kept).

**Redesign page:** https://claude.ai/artifact/TSnLeJvnmD1awD4eLwKghQ (source: `round-3/`). It covers:
- beat 4 YOUR DOMAINS and beat 5 YOUR LIFE CHAPTERS;
- the Domains page (eight icons);
- a domain reading with angle tabs: By position, and By decade for a higher tier;
- the Life Chapters page: four chapter cards, each with its seats, chapter readings, domain chips and decades.

**Open:** Q1–Q10 and S1–S2. The main one is the name clash, because the Today tab already says "Life Chapter" for the decades.

## Owner feedback 2026-10-17: four in-depth sections

**Three sections, plus a fourth:**
- **Your People:** dropped, because it is the relationship domain and already exists.
- **Domains:** kept.
- **Life Chapters:** the pillars, with 大运 folded in.
- **Energy Blueprint:** top tier. It holds the deep decoding: the structure (格局), seen and unseen, god pairings and clashes, strongest vs missing (调候 and 用神).
- **Stars (神煞):** added as the fourth section.

**My evaluation:**
- Domains: the conversion engine. Free entry, Seeker readings, Advisor angles.
- Life Chapters: the predictive spine. Free glimpse, Seeker chapters and decades, Advisor years.
- Stars: high pull, low classical weight, a fate risk. Free badges, Seeker readings.
- Blueprint: Advisor only. Highest classical weight and the biggest accuracy risk: the structure rule (golden: Steward structure 正财格 by the revealed-stem rule, Alchemist structure 偏印格 by the main stem).

**Questionnaire:** https://claude.ai/artifact/TpNPDwa9BZ5FGvFPPgvvHs (source: `round-4/`). 34 rulings (A placement, B Domains, C Life Chapters, D Stars, E Blueprint, F tiers, G content law) and 6 write-ins. It supersedes the round-3 questions.

## Round 4 rulings (owner 2026-10-17): A1–G2 all A

**Write-ins:**
- I1: "All of them". Follow every classical text and note where they disagree.
- I2, I3, I4: TBD.
- I5: "I want to see the catalogue mock up and how the user journey maps out with the new sections add in, then we sort out details".
- I6: "Not yet".

**What the rulings settle:**
- **Order on Your Reading:** Domains → Life Chapters (with 大运) → Stars → "Going deeper" → Energy Blueprint. Each beat is a live preview card.
- **Doors:**
  - Pillar chart positions → Life Chapters.
  - Today tab tile → "This Decade" → Life Chapters. Its old page and the unlinked "Life Chapters · Your decades" screen retire.
  - Day Master page → Blueprint.
  - The Guidance tab's Energy Manual retires into Domains and Life Chapters.
- **Tiers:**
  - Free: each section's hook.
  - Seeker: the Domains readings, the chapters and decades, the Stars readings.
  - Advisor: the Blueprint, the years, the domain angles By decade and By year.
- **Blueprint:**
  - Structure by the 子平真诠 revealed-stem rule. Golden: Steward structure 正财格.
  - Formed or broken.
  - 穷通宝鉴 season.
  - Four parts.
  - Combinations, clashes, punishments and harms.
- **Stars:**
  - About 16 classical stars, hard stars included with friction framing.
  - Common calculation bases.
  - Stars that arrive with decades (Seeker) and years (Advisor).
  - A lighter layer.
  - English names with 汉字. 羊刃 becomes "the Ram's Edge".
- **Content law:** the prediction law extends to Life Chapters and Stars. Readings are gender-neutral.

**Round 5 (catalogue, journey and unfolded pages):** https://claude.ai/artifact/XMRqiN4ab81FBLQDAyFxAe (source: `round-5/`). Golden stars, hand-computed:
- Scholar's Star in the Year Gate, Red Phoenix in the Month Gate, Lonely Star in the Day Gate, Ram's Edge in the Hour Gate, Robbery Star in the Year Gate, Lost Spirit in the Day Gate.
- The Nobleman arrives with the decade 丁丑 (2023–2032) and in 2027.
- Peach Blossom arrives with the decade 丙子 (2033–2042).

## Rounds 5 to 7 rulings (owner 2026-10-18): R1–R5 all A, then P1–P6 all A

- **Round 6 (R1–R5):** the seat dots stay; a tile opens its page; the words note gains Seat, Gate, Decade and Star; the star chip colours stay; no extra divider after the wheel.
- **Round 7 (P1–P6):**
  - P1: two columns of domain cards.
  - P2: free readers see the seat blocks, locked.
  - P3: all four chapters open, the current one outlined.
  - P4: stars grouped as help, test and arriving.
  - P5: the Blueprint's name plus four locked rows for free and Seeker readers.
  - P6: next, the engine and the writing plan, with golden templates first.

**Round 8:** https://claude.ai/artifact/J5JMZEioCtMy3x7dadZkVN (source: `round-8/`). It covers:
- the engine (structure, bonds, profile, years, stars, season);
- the research tables;
- 70 golden units, gated;
- a writing plan of about 712 units;
- open questions W1–W15.

## Round 8 rulings (owner 2026-10-18): the mockup approved, W1–W15 all A, build now

> "I approve this mock up and would like to see how things look from the app. We don't need fleshed out content now, but we need templated content to fulfill a full user journey with all the proposed sections"

**W1–W15, all A (by the owner's choice "Take your recommendations"):**
- W1: each seat writes its own part of a chapter.
- W2: every tense a reader can be in.
- W3: the current decade in full, plus one line for each other decade.
- W4: a year line plus its strongest bond line.
- W5: the old seat-sheet chapter lines retire.
- W6: star readings by star, gate and tense.
- W7: the Nobleman and Scholar's Star come from the day stem.
- W8: the 19 sourced stars, with the Taiji Nobleman out.
- W9: three states, formed, under strain and broken.
- W10: one seen and unseen line per character.
- W11: 120 season readings, plus 30 need lines.
- W12: new lines for the Blueprint's pairings and bonds.
- W13: no star on its own base.
- W14: the season text over the summary table.
- W15: next, the batch, the engine in the app, then the screens.

**The build (owner answers 2026-10-18):**
- **B1, where:** the dev site only. The new sections sit behind the dev flag, and elementum.life is unchanged until the real content lands.
- **B2:** W1–W15 as recommended.
- **B3, fill text:** the golden units where they exist. Everywhere else, a plain templated sentence built from the chart, tagged "draft" on the dev site.
- **B4, doors:** the round-4 doors and retirements apply on the dev site only:
  - pillar positions → Life Chapters;
  - the Today tab's "This Decade" → Life Chapters;
  - the Day Master page → Blueprint;
  - the Guidance Energy Manual retired.

**Built (2026-10-18):**
- `a7168c3`: the engine, content and resolvers.
- `4240214`: the screens, the catalogue beats and the doors.

All of it is behind `DEPTH_V1 = IS_DEV_TOOLS`, so it shows on the dev site only.

## R2 step 1: the Domains write-first rulings (owner, 2026-10-21)

Asked on https://claude.ai/artifact/GFYPtjewVXaFc6bDdWopgh and answered "Y1 A, Y2 A, S1 A, T1 A".

- **Y1 A, the By-year lines:** thirty lines, one for each year character in each of its three ruling domains (`GOD <god> · year_domain.<Domain>`). The line is the same whether the year helps or weighs. The domain pages' By-year tab and the Almanac's Year page both read them.
- **Y2 A, their tone:** the seven sample lines as written. The other twenty-three were written in that tone by a sealed writer (`2026-10-21-domains-blueprint/out-6.json`), which passed the gate.
- **S1 A, Twin and Rival months (子平真诠 论建禄月劫 · 论杂气):**
  - A Twin or Rival on show never names the structure. The next hidden stem on show decides; failing that, the month branch's main stem.
  - When that main stem is itself the Twin or Rival, it reads as 建禄格 (Self-made) or 月劫格 (Rival). A 劫财 main stem outside the four store months is 月劫格 directly, as 月刃 is for a yang Day Master.
  - Built in `chartDepth.structureOf`, with three new cases in `qa-depth-golden`: 1988-02-10 is 月劫格, 1985-02-09 is 正官格 by the main stem, and 1986-01-15 is 建禄格 in a store month.
  - Of 3,000 random charts, every one now gets a named structure. Before this, about ten per cent read "劫财 · 劫财" or had no structure line.
- **T1 A, the engine-composed lines:** the slot templates (`structure_rule.*`, `rescue.*`, `strongest.*`) are approved as worded. The new rule paths got three lines in the same shape: `structure_rule.middle`, `.own` (a store month whose main stem is the Twin) and `.passed` (only a Twin or Rival shows).

**Landed:** the station `TEMPLATED/tpl_depth.json` now holds 362 units. On 3,003 charts, `qa-domains-coverage` reports 0% placeholder lines on every Domains and Blueprint surface.

## Section audit rulings (owner, 2026-11-14): "R1 A … R17 A, G1 A, MN A"

These were asked on the audit report, https://claude.ai/artifact/NzAHZwFbSjWRdRoQeRLigR (records in `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/`). The owner also asked: "After these rulings are applied, show me a side by side comparison of the domain reading so that I can tell the difference". The before snapshot is `domains/compare/before.json`: 11 charts, one for each change.

**Blueprint engine:**
- **R1 A, the state reads strength and the cure:** rebuild the state rules on 子平真诠 with strength, a cure already seated, and the 伤官 exceptions (金水伤官见官). Each rule gets a golden case. A sample comes back to the owner before it ships, so it runs on the dev site until then: the comparison page is that sample.
- **R2 A, conditions on the pairings:** each pairing gets its classical condition (strength, and the cure that lifts it), and a pairing the STATE already names is skipped. This holds in both Blueprint part 4 and the Domains PATTERN step. The condition table goes to the owner with its sources first, so it also runs on the dev site until approved.
- **R3 A, the bonds:** one line per pair of gates, by the strongest relation (clash, then punish, then harm, then bind), and a full 三刑 printed once. The seven dated bond lines get a lived and a coming version.
- **R4 A, the season table:** conditional stems are marked from the 穷通宝鉴 text, and each prints only when its condition holds.
- **R5 A, no birth hour:** MISSING names only what the three known pillars lack, and says the Hour Gate could hold it. STRONGEST reads three pillars, which E3 (2026-10-22) already does.

**Content and composition:**
- **R6 A:** the 30 need lines are rewritten without public or private traits.
- **R7 A:** state notes are keyed by structure.
- **R8 A:** the rescue templates end "in {when}".
- **R9 A:** with no seat in a gate the reader has reached, How you are reads the unruled line, and the seat shows as coming.
- **R10 A, the writing rule:** the headline makes the claim, How you are says how it works now, and the lived beat says what that gate's years built.
- **R11 A:** the gap lines claim no loss. The seat map is kept.
- **R12 A:** the Love ahead beats describe the kind of bond, never a shared home stated as fact.
- **R13 A:** past versions of the Month and Day lived beats, chosen by age.
- **R14 A:** no "at least once" or "more than once"; past beats are definite patterns tied to their span.
- **R15 A:** a character-distinct round at the Day and Hour Gates, the Horizon and Rival in Wealth, and the Social closes, with a table of each character's own verbs checked by the gate.
- **R16 A:** at most one ", and you" close per unit family on a page; decade lines drop "these years"; the missing and need lines get distinct frames. The gate and a page check enforce it.
- **R17 A:** age is read from the birth date.
- **G1 A:** the ten slips in approved texts are fixed.
- **MN A:** one polish round for the MINORs, with the units a MAJOR touches folded into that MAJOR.

**Ship decision (owner, 2026-11-14), after the side-by-side (https://claude.ai/artifact/Nz5b8qS7rUs5EmR62Kqw45):**
- **S1 A:** R1 (the STATE rules) and R2 (the pairing conditions) ship to elementum.life. `BLUEPRINT_RULES_LIVE = true` in `src/liveFlags.js`.
- **DOM-P1 A** (PM_04): the lived beats keep their span and drop the age hook. 48 Domains lived beats and 6 Blueprint bond lines now open on the chapter ("In your Late Chapter …", "By your Late Chapter …"), old text in `__ore.retired_2026-11-14_dom_p1`. Queued next: DOM-P2, the "ahead" beats.
- **DOM-P2 A** (owner 2026-11-29): the forward Late Chapter lines open on the chapter and say what the reader does with that chapter's energy, each keeping its best image. 60 lines (48 forward beats, 7 empty-seat lines, 3 position readings, a bond line, a chapter line), shown before and after on https://claude.ai/artifact/5kAWzAfDZrZhGhMmwNQJta, gated, landed with the old text in `__ore.retired_2026-11-29_dom_p2`.
- **DOM-FW2 A** (owner 2026-11-29): the 7 "luck" lines in the seat readings (under DM-FW2 A) shipped as shown; old text in `__ore.retired_2026-11-29_dom_fw2`.
- **DOM-H1–H6 A, DOM-L1–L19 A** (owner 2026-11-29, relayed by the coordinator): the humanized-language pass (H1 A, H2 A) for the seat readings, the Blueprint season readings and the rest of Domains, on the six batch rules and 19 lines of the sample page (https://claude.ai/artifact/MwfijzHzjXUTDqHypTuU55, version 2: L14 without "luck"). The batch: 624 lines rewritten by sealed writers and gated, 16 H6 lines rewritten after a second read, the 19 sample lines as shown; old text to `__ore.retired_2026-11-29_humanized`. Record: `ComparativeAnalysis/Prompts/out/handoff/2026-11-29-domains-humanized/`.
- **Absolutes** (owner 2026-11-29, in this session, on the Gate 1 note): "Absolutes are checklist shorthand, not law." Never, always, nothing and nobody are not banned by the voice laws; the 271 shown lines that use them stay. The batch gate kept new text free of them, which stands as style, not law. Owner, same message: "Do the ten remain[ing] items now and make sure the design pass is kicked off as well."
- **R4-1 B, R4-2 A, R4-3 A, R4-4 A, R4-5 A, R4-6 A, R4-7 B, R4-8 A, R4-9 A, R4-10 A, R4-11 A, R4-12 A, R4-13 A, R4-14 A, R4-15 B** (owner 2026-11-29, in this session; packet `r4-doubtful-2026-11-29/`): 丁 becomes a general second need for 甲 born in 卯; 戊 is a need for 丁 born in 亥 or 丑 only when two 壬 show; where the text names two stems for one condition (甲申 戊, 乙子 戊, 庚辰 壬) either counts. The other twelve stay as coded.
- **AU-1 A … AU-16 A** (owner 2026-11-29, in this session; the re-audit's sixteen decisions, `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/rulings.json`): every state and pairing rule reads the band the reader sees (AU-1); a lived or past beat says what those years built (R10 extended, AU-2); R12 and Q10 cover every Day and Hour unit on every surface (AU-3); no death, estate, inheritance, grief or lifespan framing (Q11 for the seat readings, AU-4); the decade lines take the reader as subject, and a decade lived mostly before 16 is not shown on Career, Wealth and Love (AU-5); the season-need lines rebuilt (AU-6); the structure notes keyed by classical path (AU-7); the no-hour missing line is the plain line under the label (AU-8); R16 covers the repeated frames (AU-9); the gap row shows unless the reader's tier shows the decade line (AU-10); the composer joins two seats in one gate and lets a seat beat give way to a heavy decade in the same years (AU-11); the seat readings' second pass with a seat gate in npm run check (AU-12); bond lines touching the Day or Hour Gate get lived and coming versions, and DOM-P2 covers the forward bond lines (AU-13); a bridge line where the season warns against the structure's element (AU-14); the WHY templates stay (AU-15); the deflines keep the naming as two whole sentences (AU-16). The MINOR findings ride with each batch.
- **AU timing and the Day deflines** (owner 2026-11-30, in this session: "All sixteen now, keep the naming"): all sixteen land now, none waits for Beta 1 (this settles the coordinator session's AU-PLAN A, which had carried twelve to Beta 1); the ten Day seat deflines keep "the seat of your partner" (AU-16's naming holds over AU-3 there: it names the seat, it does not tell the reader a partner exists).
