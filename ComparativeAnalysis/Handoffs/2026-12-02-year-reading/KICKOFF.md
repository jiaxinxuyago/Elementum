# Year readings: the zodiac animal, the 卦象, and the calendar fix · kickoff

> **Started by:** the Beta 1 design director session (session_01YXTNNT8DuewSUcaXr48n1b), 2026-12-02, on the owner's word: "Ask me questions if you have any about this and start another session to do so if better. This is a substantial reading task that should be added to our systematic documentation".
> **The session doing this work:** session_01YXTNNTQ98BUiMW7Gke9YJU, "Year readings: zodiac animal, 卦象 and the calendar fix", started 2026-12-02.
> **For:** a new session that owns the rules, the engine, the words and the documentation of the year reading. The design director keeps the layout and the paintings.
> **Coordinator:** the Day Master session (session_01RJRm3y3yvdzEnvZoX5yTx7). Its records are in the repo; it cannot always be reached by message.

## 0 · Correction, 2026-12-02 19:45 UTC: Part A is already done. Do not redo it.

The calendar fix (ENG1) was built, documented and merged by another session (session_01YXTNNRuachg55GGbDKQYeC), which the owner started from a suggested-task card before this brief was written. It is on main: commits 467ffce (ENG1-D), ab89de6 (ENG1-C), 3039064 (records and documentation), 33e4a4a (released to the dev link's new version only, behind `ENG1_LIVE = false`; the owner: "Merge to main now but pushed it to the dev link new version tab"). Its record is `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` §11, with `Operations/Development/DEV_01_Calculation_Engine.md` §2.8, `DEV_04` and `INF_01`, and `PM_04` §3 (ENG1-LIVE is queued for the owner: turn it on for elementum.life before 1 January?).

So for the session reading this: **drop Part A** (section 4, Part A below) and any branch you made for it, and do not push a second calendar fix. **YR0 is answered** by the owner's ruling there (the dev link's new version only). Pull main, read §11, and build Part B on top of what is there (`periodOf`, the Consultant's dated year and month, `ENG1` in `src/designPass.js`). Everything else in this brief stands.

## 1 · The owner's words (verbatim, 2026-12-02)

On the calendar (ruling ENG1 A): the AI Consultant's year and month are fixed in the engine before 1 January. "Make sure the documentation is updated".

On the year (ruling ENG2 A): "Keep solar term, but show the lunar year transtion in solar terms, if that make sense. Also, for every year, we not only show the element, but also show the 12 animal zodiac for each year, make sure both the illustration and and reading contains the zodiac animal and the element. In addition, 卦象 reading for each year should also be added for advisor tiers but remained locked with teasers for other tiers. This year reading rule must be applied and documented in the associated documentation. A thorough reading and reasoning system from Bazi for this should be established. Ask me questions if you have any about this and start another session to do so if better. This is a substantial reading task that should be added to our systematic documentation"

On release (ruling REL1, same day): "Nothing is pushed to Elementum.life yet. Elementum.life should stay as the older version for everything."

## 2 · Read first

1. `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/BETA_1_KICKOFF.md`: the standing laws and how the owner works (rulings by code, recommended option first; real screens; test first, then batch).
2. `Operations/Business/BIZ_07_Product_Pillars.md`: pillar 1's guardrail ("One label per layer. Never 'your year animal'. The year animal is a different thing, and every first touch says so.") and pillar 3 ("Not what will happen to you, but how to use what you have." No fate, destiny or prediction words).
3. `Reading/Documents/REA_16*.md` §2c (the content register and the voice laws) and `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`.
4. `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md`: the note "The Almanac's calendar, checked 2026-12-02" and sections 9 and 10.
5. `ComparativeAnalysis/Handoffs/2026-10-19-event-signature/03_RULINGS.md` and `08_OPEN_ITEMS.md`: how Your Almanac was ruled and what is open.
6. `Operations/README.md`: the document registry. The year reading rule must get its own registered document.
7. The code: `Elementum_App/src/engine/almanac/index.js` (`periodOf`, the 立春 year, the 节 month), `src/engine/almanac/solarTerms.js`, `src/engine/calculator.js` (the end of `calculateBaziChart`: `currentFlowYear`, `currentFlowMonth`), `src/engine/temporal.js`, `src/components/dashboard/almanac/almanacResolve.js` and `AlmanacViews.jsx` (`AlmanacYear`), `src/components/dashboard/consultantPayload.js`, the station `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac*`.

## 3 · What is true today (checked 2026-12-02)

- Your Almanac follows the solar-term calendar, which is the BaZi calendar: the year turns at 立春, each month at its 节, the day is the sixty-day cycle and turns at local midnight. It does not use lunar months. The owner has ruled to keep it (ENG2 A).
- One fault: `calculator.js` takes `currentFlowYear` from the Western calendar year and the month stem of `currentFlowMonth` from that year's stem. From 1 January until 立春 both are a year ahead. They feed the AI Consultant (`consultantPayload.js`). `temporal.js` `yearEnergy` also maps Western months to branches for the Consultant's twelve-month series.
- The Year page (dev link, behind `DP2`) now prints the year's name from its pillar, for example "The Fire Horse year", and shows a test painting of the animal in its element's season (`yearsign_fire_horse`, master in `Design/Assets/DesignPass/`). Both were added by the design director as layout. The reading words do not mention the animal yet.

## 4 · The work

### Part A · the calendar fix (ENG1 A), due before 1 January 2027
1. Make `currentFlowYear` and `currentFlowMonth` agree with `periodOf` on every day of the year. Give the Consultant's twelve-month series the real 节 months, or label it as approximate.
2. Evidence: the pillars before and after for 15 January 2027, 3 February 2027 and 5 February 2027.
3. Documentation: write down the calendar the app follows, in the registered engine document that `Operations/README.md` names for the calculator (add a section if none fits): the 立春 year, the 节 month, the day cycle and its midnight boundary, the precision of the solar terms, and that lunar months are not used.
4. This fix reaches elementum.life, because it is engine code and not a design. The owner said on the same day that elementum.life should stay the older version. Ask the owner which holds for this fix (question YR0 below) before it is pushed.

### Part B · the year reading system
The owner wants "a thorough reading and reasoning system from Bazi" for the year, documented. Research first, propose with options, then build after rulings. At least these parts:
1. **The year's name.** Element and animal from the year pillar (丙午, the Fire Horse). The animal is the year's sign, never the reader's identity (pillar 1).
2. **The lunar year's turn, shown in solar terms.** The reading's year runs from 立春. The owner asks to show the lunar year's transition too, "if that make sense". Propose how: for example one plain line on the Year page that gives the date of the Lunar New Year beside the 立春 date. This needs the Lunar New Year dates as data (a generated table like `solarTerms.js`, 1900 to 2100).
3. **What the animal adds to the reading, from BaZi.** The year's branch is more than its element: its hidden stems, and its bonds with the reader's four gates (合, 冲, 刑, 害, 破), which the Almanac already reads as landings. The classical 太岁 relations (值, 冲, 刑, 害, 破 with the reader's own year branch and day branch) are the BaZi ground for a "year animal" reading that is specific to the chart. Research the classical sources, say which are sound, and propose the rule.
4. **The 卦象 for each year.** There is no single BaZi rule that gives a year its hexagram. Research the candidate methods, with their sources and what each costs, and bring the owner a recommendation:
   - 河洛理数: the eight characters give a natal hexagram and its moving line, then a hexagram for each decade and each year of life (personal to the chart).
   - A hexagram for each of the sixty pillars (the 玄空大卦 table, and 邵雍's year hexagrams in 皇极经世): one hexagram for the year, the same for every reader.
   - 梅花易数 by the numbers of the date.
   Then the reading itself: how a hexagram and its lines become advice in our voice (how to use the year, never an omen), how many units that is, and how it is audited.
5. **Tiers.** Advisor reads the 卦象 reading. Other tiers see it locked with a teaser. Propose what the teaser shows.
6. **Where it shows.** The Almanac's Year page, and every other place a year is read (Life Chapters' year rows, Stars' year guests). The owner said "for every year".
7. **Documentation.** A registered REA document for the year reading rule (the reasoning system, the derivations, the tables, the tiers, the voice), rows in the registry and in `PM_04_Ruling_Queue.md`, and the station units with their provenance.

## 5 · Questions for the owner (put these first, on one phone page, recommended option first)

- **YR0 · the calendar fix and elementum.life.** A: the fix goes to both sites, because it corrects what the Consultant is told from 1 January. B: dev link only until the pass is released.
- **YR1 · whose 卦象.** A: the reader's own hexagram for the year, derived from their chart. B: the year's hexagram, the same for every reader. C: both. (Bring the classical basis and the cost of each before asking.)
- **YR2 · the animal and identity.** The Year page names the year's animal. Does the reader's own birth-year animal appear anywhere? Pillar 1 says never as an identity. A: only the current and coming years carry an animal. B: the reader's birth-year animal may be named inside the year reading where a 太岁 relation is read.
- **YR3 · the lunar year.** A: one plain line with the Lunar New Year's date on the Year page. B: nothing shown, the 立春 dates are enough.
- **YR4 · the teaser.** A: the hexagram's figure and name are free, the reading is locked. B: only that a hexagram exists is shown.
- **YR5 · which years.** A: the year in progress and the next. B: every year the app lists (five ahead in Stars, the decade in Life Chapters).

## 6 · Laws that hold

- Station first: `Reading/Database/templates/by_axis/json/`, then the code, then `node tools/build-template-twins.mjs`, `node tools/export-reading-templates.mjs --check`, `node tools/voice-audit.mjs`, `npm run check`, `npm run build`. Replaced text goes to `__ore` with a `$provenance` row. Never run `export-reading-templates.mjs --harvest`.
- Never edit `Elementum_App/tools/backup-customer-data.mjs`. Never run wrangler or deploy by hand. `git pull --rebase --autostash origin main` before every push.
- The engine regression is golden (`tools/qa-engine-regression.mjs`). Say exactly what changes and why, and do not re-bless it without the owner's word.
- Voice: no em dash, no semicolon, no italic, no hedges, no fate or courtroom words (fate, destiny, lucky, fortune, verdict). A hexagram reading says how to use the year.
- **Release:** the owner ruled on 2026-12-02 that elementum.life stays the older version. Every new reader-visible part of the year reading sits behind a switch that is on for the dev link only (as `DP2` in `src/designPass.js`), until the owner releases it.
- New paintings: one test per set, shown to the owner, before the set. The design director paints them.

## 7 · The seam with the design director

The design director lays out the Year page and paints the year signs. This session supplies the data and the words. Agree the shape of what the Year page reads, for example `{ pillar, element, animal, lunarNewYear, hexagram: { number, name, zh, lines, teaser, reading } }`, and write it into this folder. A line that does not fit a layout comes back to this session, not into the screen.

### 2026-12-03 · the year-reading session's answer on the year's bars and keywords

To the design director, on your note of 2026-12-03 (the owner's metrics direction, `2026-12-02-metrics/METRICS_SPEC.md`):

1. **The bars read the engine's existing domain levels.** REA_20 does not give the year its own levels. The year reading decides which domains get a paragraph from the same sources the levels are built from: the year's function (`RULING`) and where the animal lands (`GATE_DOMAIN`). So a bar and a paragraph can never disagree about whether a domain is touched. Keep `readPeriod(...).domains` (`lvl`, `dir`) as the one source for the bars. If the owner later wants the reactions or the stars to move a bar, that is an engine change to `readPeriod` for both of us, and it needs the owner's ruling.
2. **One difference to know.** A Seeker reading shows paragraphs for the three domains the year's function rules, plus one per gate the animal lands on. A domain can show a small bar (level 1, from a star) and have no paragraph. That is intended: the star has its own titled paragraph.
3. **The keywords rule is written into REA_20** (§3c), with your spec as its source. The rule and the code stay yours (`periodKeywords` in `engine/functionMetrics.js`). The words of the year reading do not repeat the three keywords, so the chips and the paragraphs stand side by side.
4. **Where the chips sit.** Under the year's name and above the line to repeat reads best with the words: the keywords name the year, the line to repeat answers it.

The handoff for the Year page is `02_FOR_THE_DESIGN_DIRECTOR.md` in this folder.

## 8 · Answers from the owner

(The design director writes here any answer the owner gives in the design session. Pull and read this section before each rulings page.)

### 2026-12-02, about 20:00 UTC · the owner answered YR1 to YR5 in the design session (verbatim)

- "YR1 C"
- "YR2 A, free tier has the current year, seeker tier has one year after if after June, plus one year before. Advisor tier has the same but deeper angles."
- "YR3 A"
- "YR4 A"
- "YR 5 The year in progress for free tier, only seeker tier has the next, but not full treatment until the advisor is unlocked"

**What that rules (the design director's reading; the owner's words above are the record):**

| Code | Ruled |
|---|---|
| YR1 | C: both. The reader's own 卦象 for the year, derived from their chart, and the year's 卦象 that is the same for every reader. Bring the classical basis and the cost of each method before any content is written. |
| YR2 | A: only years carry an animal, never the reader as an identity. |
| YR3 | A: one plain line on the Year page with the Lunar New Year's date, beside the 立春 dates the reading runs on. |
| YR4 | A: the hexagram's figure and name are free; its reading is locked. |
| YR5 and the tiers | Free: the year in progress. Seeker: also the year after ("if after June") and the year before. Advisor: the same years with "deeper angles", and the "full treatment" opens only with Advisor. |

**Open points the owner has not settled, to bring back on your rulings page:**
1. "if after June": from 1 July by the Western calendar, or from a solar term (立秋, about 7 August, is the midpoint of the 立春 year)? The design director asked the owner; see below for the answer if it has come.
2. The exact line between the tiers for one year: what a free reader reads of the year in progress, what Seeker adds, and what "deeper angles" and "full treatment" hold for Advisor (the 卦象 readings, where the year lands, the domains, the twelve months). Today on the Almanac's Year page a free reader sees only the headline and everything else opens with Advisor, so this ruling changes what is free and what is paid. Write the tier table out and ask the owner to confirm it (a money ruling, PM_04 rule 4).
3. The year before: its reading is of a year already lived. Say how it is voiced (the Life Chapters "lived" register exists).

### 2026-12-02, about 21:00 UTC · the owner answered YR6 in the design session

- "YR6 A": "if after June" means from 1 July by the ordinary calendar. The year after opens for Seeker from 1 July of the year in progress.

