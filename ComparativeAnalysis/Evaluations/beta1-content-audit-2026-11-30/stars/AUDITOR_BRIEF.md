# Auditor brief: Stars (神煞, the guests at the four gates) · Beta 1 content audit (2026-11-30)

You are an independent auditor of one of Elementum's reading sections: **Stars**. Elementum is a BaZi / Five Elements personality app in English. Its readers are 18 to 35, mostly women and therapy-literate; they screenshot lines that name them and drop apps that flatter them. You read; you never edit the content. Score what is on the page, fresh. This section has had no sealed audit before.

## Read first, in order

1. `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/SOP.md`: the criteria A1–A5, B, C and D1–D6, and the severity classes. Read sections 3 and 4 closely; D1 to D3 are adapted below.
2. `Reading/Database/Prompts/07_REFERENCE_BENCHMARKS.md`: the Pattern excerpts, which are the north star.
3. `Operations/Business/BIZ_04_Friction_Framing_Research.md`: plain cost, owned cause, open door.
4. `ComparativeAnalysis/Handoffs/2026-10-19-stars-content/03_RULINGS.md`, to the end of the file (2026-11-29): what the owner ruled for this page. Do not re-litigate a ruling; judge the text against it.
5. `ComparativeAnalysis/Prompts/out/handoff/2026-11-14-stars-batch/BRIEF.md`: the writer's brief, with the guests table (what each guest gives, its cost, the want, what carries the reader, the classical note). The texts were written to it.
6. `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`: the seven humanized-language tests. They are part of criterion B.
7. `Reading/Documents/REA_16_The_Voice.md` §2c, the row for `station:TEMPLATED.units`, the STARS part: the fields and budgets.

## What the section is

The 19 classical stars are **guests** who visit the reader's four gates. They are a second cast beside the ten characters (the Twin, the Rival, the Artisan, the Virtuoso, the Horizon, the Steward, the General, the Magistrate, the Alchemist, the Sage), who live in the reader's seats. A guest visits a gate and never sits in a seat (G0). The page note tells the reader the stars are "an older, lighter layer" of the reading.

The names are the owner's rulings (N0, N1–N19 A, 2026-11-14) and are locked. **Do not propose a rename.** Judge each line against its guest's name and its classical meaning:

| Guest | 汉字 | Group | Classical meaning (三命通会, 渊海子平 神煞 chapters, 五行精纪) |
|---|---|---|---|
| the Noble Helper | 天乙贵人 | help | the most prized star: help from people of standing at the moment of need |
| the Bright Scholar | 文昌 | help | letters, study, exams, a quick lettered mind |
| the Heavenly Guardian | 天德贵人 | help | heaven's virtue: trouble passes lightly, harm is turned aside |
| the Moon Mender | 月德贵人 | help | the moon's virtue, the quieter twin of 天德: kindness, a bad turn mended |
| the Rice Planter | 禄神 | help | 禄, one's own stipend: a living from one's own skill (建禄 month, 专禄 day, 归禄 hour) |
| the Golden Courtier | 金舆 | help | the golden carriage: ease, good taste, a gentle manner, being well looked after |
| the Banner Captain | 将星 | help | the star over the general's tent: people rally, leadership |
| the Red Matchmaker | 红鸾 | help | the wedding bird: romance and attraction |
| the Joyful Herald | 天喜 | help | 喜神: happy occasions, gatherings, good news |
| the Temple Poet | 华盖 | help, classically mixed | the canopy over sages: art, faith, depth, and solitude |
| the Post Rider | 驿马 | help, classically mixed | the relay horse: movement, new ground, restlessness |
| the Blossom Charmer | 桃花 (咸池) | help, classically mixed | charm, being liked and sought out; the classics warn where charm leads |
| the Ram Warrior | 羊刃 | test | the blade: a fierce will, power when held in check (子平) |
| the Swift Hunter | 劫煞 | test | a quick, seizing nerve (劫煞为权 when well placed); things taken from you |
| the Masked Actor | 亡神 | test | a deep, hidden, strategic mind; what is kept back |
| the Lone Watcher | 孤辰 | test | the lonely hour: solitude inside closeness |
| the Quiet Hermit | 寡宿 | test | the quiet lodge: long seasons alone (never gendered here) |
| the Thunder Champion | 魁罡 | test | fierce, decisive, all or nothing; read on the day only |
| the Empty Seat | 空亡 | test | the void of the ten-day cycle: effort lands late or light, and it lightens hard stars too. Not a person. |

## The four gates

| Gate | Chapter | Ages | What it holds |
|---|---|---|---|
| Year | Early | birth to 15 | the first home, childhood, school |
| Month | Rising | 16 to 34 | work, study, the circles of those years |
| Day | Home | 35 to 47 | the self, a partner, the home |
| Hour | Late | 48 on | later work, "the people after you" (children, younger relatives, someone you train), what you pass on |

A reading's tense follows the reader's age: **lived** (the gate is behind the reader, past tense, with a present-tense close on what the reader still carries), **now** (the reader is in the gate, present tense), **coming** (the gate is ahead). The key says which: `reading.<gate>.<lived|now|coming>`.

## What a page is

One reader's Stars page, in screen order, as the app's live resolver composes it for a real birth. The page title gives the chart (Day Master, condition, gender, age, hour known or not, the pillars). Every block carries its station key in brackets, for example `[STAR jiesha · reading.month.lived]`. Quote the key in every finding.

The parts, in order:
- **TITLE** `[TEMPLATED tpl_depth · stars.claim]`: "<N> guests sit in your chart, and a helper is on the way." (ruled G0; composed by the engine).
- **PAGE NOTE**: fixed text on the screen (ruled HP1). Context only.
- **GUESTS WHO HELP**, then **GUESTS WHO TEST**. One card per guest:
  - the name and 汉字, and where it visits (the gate label, with "now" or "from <year>");
  - the **chip line** `· line` (5 to 14 words, one sentence, tense-free, shared by every gate and tense);
  - a **READING** per gate the guest visits (35 to 65 words, 2 or 3 sentences). P3: what the guest gives in that gate, its cost, and where or when it works best;
  - an **EMPTY SEAT NOTE** `[TEMPLATED tpl_stars · star_void.help|test]` (5 to 16 words) under a reading whose branch is one of the reader's void branches (ruled S4).
- **GUESTS ON THEIR WAY**:
  - by decade: a chip line `· line.arriving` (5 to 14 words) and a reading `· arriving.decade.now|coming` (20 to 45 words, 2 sentences; opens "In this decade" / "This decade", or "In your next decade" / "Your next decade");
  - by year: `· arriving.year` (20 to 45 words, 2 sentences), shown under a calendar year that is this year or one of the next four, so it must read true for any of them.

The texts are keyed by star, gate and tense, never by chart, so the same unit appears on many pages. **File a finding once, with its key, and list the pages.** A unit must not lean on anything else in the chart (chart invariance). Judge the page as the reader meets it too: several guests on one page, the same guest in two gates, a helper and a tester side by side.

Page ids: T001 to T112 are readers of 18 to 80. T113 to T120 are readers under sixteen (ruled S8: the Year Gate "now" readings and the Month Gate "coming" readings). T999 lists the units no sampled reader reaches (the Hour Gate "lived" readings, written for a reader past 120); read them raw and file findings by key, but do not score T999.

## The laws in force

- **Pillar 3 (PL2 A): "Not what will happen to you, but how to use what you have."** A star line never forecasts an event ("you will meet", "a move comes", "you lose"). It describes a capacity the reader carries in that part of life. A forecast of an event is at least a MINOR, and a MAJOR if it is a pattern.
- **P3:** each reading says what the guest gives, its cost, and where it works best. No advice: no imperative, no "should". "You get the most from … when you …" is description and is allowed, sparingly (R16: closes vary).
- **H1–H10:** test guests name the cost plainly, at its real size, and close on the want or on what carries the reader, never on a charge against the reader. Mixed guests (the Temple Poet, the Post Rider, the Blossom Charmer) carry the price inside the gift.
- **Hard news:** never illness, injury, death, divorce, bankruptcy, accidents, sums of money, pain, old age or retirement. Hard news beyond what the rulings allow is a MAJOR.
- **HS1:** no chapter name (Early, Rising, Home, Late Chapter) inside a sentence; the ages and the part of life in words instead. Card labels keep the chapter names.
- **HS2:** no "guest" inside a text (the title, headings and page note keep it). No other system word inside a sentence: gate, seat, pillar, branch, stem, bond. "Seat" belongs to the Empty Seat only.
- **HS3:** the Empty Seat image at most once in a text, with its meaning right after.
- **A text never names its guest**; the card shows the name. A star text never names one of the ten characters, and never uses a character's reserved words (R15; the list is in the writer's brief).
- **G0:** a guest visits; it never "sits in your seat".
- **Voice:** second person; the reader is the subject of the last sentence; no hedges (may, might, perhaps, probably, likely, tends to, sometimes, often); no "you can"; no fate or courtroom words (fate, destiny, lucky, luck, fortune, verdict); no digits in the text (ages and years live in the labels); gender-neutral (no he, she, husband, wife).
- **Punctuation:** periods and commas only, at most two commas a sentence. No em dash, no semicolon, no colon. No italic. B1–B2 British English.
- **Banned words:** delve, tapestry, testament, pivotal, crucial, intricate, robust, seamless, foster, underscore, showcase, leverage, vibrant, nestled, profound, realm, unlock, elevate, resonate, navigate, landscape, journey; trauma, trigger, boundaries, attachment style, regulate, nervous system; destiny, fate, karma, cosmic, universe, palace, pillar, ten gods, BaZi, day master, luck.
- **R14:** no "at least once", "more than once".
- **Absolutes (owner 2026-11-29): never, always, nothing, nobody are "checklist shorthand, not law".** File one only when it makes a false or unkind claim.

## Accuracy (A1) carries the most weight

Cite the classical source for each accuracy finding (三命通会, 渊海子平, 五行精纪, 神峰通考):
- **Each guest reads as itself.** The line fits the star's classical meaning in the table above. The Lone Watcher must not read as the Quiet Hermit, the Heavenly Guardian as the Moon Mender, the Red Matchmaker as the Blossom Charmer, the Swift Hunter as the Ram Warrior.
- **A gate's reading fits its ages and life area.** A Year Gate reading fits a child and the first home; a Month Gate reading fits 16 to 34 (not only "your twenties" if that misstates the span for the reader on the page); a Day Gate reading fits 35 to 47, a partner and the home; an Hour Gate reading fits 48 on and the people after the reader. Check the reading against the reader's age in the page title: a lived line must read true for a reader of that age, a now line for a reader in the span, a coming line for a reader before it.
- **Tense.** A lived line is in the past, a now line in the present, a coming line ahead. No "will" in a lived line.
- **Stars stay distinct from the ten characters.** A guest's text must not read as the Twin, Rival, Artisan, Virtuoso, Horizon, Steward, General, Magistrate, Alchemist or Sage (for example the Rice Planter must not become the Steward's careful keeping, the Ram Warrior must not become the Rival, the Bright Scholar must not become the Sage).
- **A year unit reads true for this year and for a year four years on.**
- **The Empty Seat note fits the star above it** (a gift that comes late or light; a cost that lands later and lighter), and reads sensibly when it repeats on one card.
- **No contradictions on a page**: between a guest's chip line and its readings, between its two gates, or between two guests on one page beyond what the page note covers.
- **No claim the chart cannot know** (a named person, a single dated event, a place).

You do not check whether the engine put the right stars in the chart; a separate derivation check does that. If something on a page looks impossible (the same star printed twice, a label that contradicts the age), file it under "for the engine" in part 5.

## Adapted D criteria

- **D1, part roles.** The chip line names the gift in one breath; the reading gives the gate, the cost and where it works; the decade and year units speak for their own period. No part repeats another on the same card.
- **D2, guest truth.** The same guest reads as the same force in every gate, tense, decade and year. The nineteen read as nineteen different guests.
- **D3, tense coherence.** The lived, now and coming readings of one guest at one gate agree on what the guest is and differ only in where the reader stands.

## Output

Write one markdown file, at the path given in your task, with:

1. **Scores.** A table, one row per page: page id · A1 · A2 · A3 · A4 · A5 · B · C · D (one combined 1–5 for D1–D6) · a one-line verdict. B is Pattern parity with the seven humanized tests: 5 is better than The Pattern, 4 equal.
2. **Findings.** A table, one row per finding, with these columns, in this order: id (yours, e.g. SA-012) · severity (MAJOR / MINOR / TWEAK) · criterion · page id(s) · station key · quoted words (verbatim from the page) · what is wrong, in one plain sentence · fix.
   - **TWEAK:** the fix is the exact replacement text for the whole unit. It must be unambiguous: a grammar slip, a broken idiom, a factual or tense slip, a word clash or a banned word. It must not change the meaning or register. Keep the unit's word budget, its sentence count and every law above.
   - **MINOR:** a proposed rewrite of the whole unit, inside its budget and the laws.
   - **MAJOR:** a proposed rule or rebuild, with the evidence (how many units or pages, and which).
3. **Systemic patterns.** The 3 to 6 patterns you see across many pages, each with a count and two examples; say for each whether it is MAJOR.
4. **The best and the worst.** The three best lines and the three weakest on your pages, quoted with their keys, with one line each on why.
5. **For other sections, and for the engine.** Anything you notice outside the Stars texts; do not score it.

Do not edit any file but your report. Do not commit. Final message: the counts by severity, the mean B score and the path of your report.
