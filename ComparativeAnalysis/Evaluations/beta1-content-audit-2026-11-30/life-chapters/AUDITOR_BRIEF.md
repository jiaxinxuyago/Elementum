# Auditor brief: Life Chapters · Beta 1 content audit (2026-11-30)

You are an independent auditor of Elementum's **Life Chapters** page. Elementum is a BaZi (Five Elements) personality app in English. Its readers are 18 to 35, mostly women and therapy-literate; they screenshot lines that name them and drop apps that flatter them. You read; you never edit the content. You write one file, your own report, and nothing else. You never commit.

Score these pages fresh, on their own merits. Do not open any earlier audit report or score for this section (anything under `ComparativeAnalysis/Evaluations/section-audit-2026-10-21/` or `ComparativeAnalysis/Evaluations/humanized-2026-11-29/`), and do not open another auditor's report in `audit/`.

## Read first, in order

1. `ComparativeAnalysis/Evaluations/final-audit-2026-10-17/SOP.md`: the criteria A1–A5, B, C and D1–D6, and the severity classes. Read sections 3 and 4 closely. D1 to D3 are adapted below.
2. `Reading/Database/Prompts/07_REFERENCE_BENCHMARKS.md`: the Pattern excerpts, which are the north star.
3. `Operations/Business/BIZ_04_Friction_Framing_Research.md`: plain cost, owned cause, open door.
4. `Reading/Database/Prompts/04_READING_SYSTEM_PRIMER.md` §1–3.
5. `ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/CHECKLIST.md`: the seven humanized-language tests. They are part of criterion B in this run.
6. `ComparativeAnalysis/Handoffs/2026-10-19-life-chapters-content/03_RULINGS.md`, to the end of the file (the rulings of 2026-11-29), and `04_OPEN_ITEMS.md` beside it. Do not re-litigate an owner ruling. Judge the text against it.
7. `Operations/Business/BIZ_07_Product_Pillars.md`, Pillar 3: a period reads as which energies are in play and how to use them, never as events that will happen.

## What the page is

The page reads a life as four chapters, one per gate of the birth chart:

| Chapter | Gate | Ages | Life area |
|---|---|---|---|
| Early | Year | birth to 15 | the first home, the family the reader came from |
| Rising | Month | 16 to 34 | work and study |
| Home | Day | 35 to 47 | the self, a partner, the home |
| Late | Hour | 48 on | "the people after you" (children, younger relatives, someone the reader trains) |

**Energy first (owner 2026-10-21).** Every chapter, every ten-year decade and every year opens on the **energy** it carries: an element (Wood, Fire, Earth, Metal, Water) and the **function** that element plays for this reader. The function is the element's relation to the reader's own element, the Day Master:

| Function | Relation to the Day Master (生克) | What it is |
|---|---|---|
| Body | the same element (比劫) | the reader's own energy, equals and peers |
| Mind | the element that generates the Day Master (印) | thinking, support, shelter, being looked after |
| Expression | the element the Day Master generates (食伤) | voice, making, appetite |
| Action | the element the Day Master controls (财) | reach, money, practical life |
| Order | the element that controls the Day Master (官杀) | structure, duty, pressure |

The generating cycle: Wood → Fire → Earth → Metal → Water → Wood. The controlling cycle: Wood → Earth → Water → Fire → Metal → Wood.

**Grow or release.** The reader's chart either **grows** an energy (it helps the chart: a gift, read as welcome) or **releases** it (the chart already has too much: a cost, then what carries the reader through). Which energies a chart grows follows its condition:
- **Underfueled** (a weak Day Master, 身弱): grows Body and Mind; releases Expression, Action and Order.
- **Overfueled** (a strong Day Master, 身强): releases Body and Mind; grows Expression, Action and Order.
- **Balanced:** take the direction printed on the page as given.

The direction printed in each label comes from the app's Energy Map (the chart's own catalysts and frictions), which is engine code and not content. Judge every line against the direction printed in its label. Where a printed direction goes against the rule above (for example Mind as release on an Underfueled page), or one element reads as grow in one place and release in another on the same page, do not file a content finding: list the page id, the label and the AUDIT DATA line in part 5 of your report, under the engine.

A "release" is a direction, not an amount (ruling AM3): the chart's balance works against that energy. It does not mean the reader has a large quantity of it.

**The order of a chapter (ruling L1):**
1. **CHAPTER.** The energy line: the element of the gate's stem, its function, grow or release. The Home Chapter reads the energy under the Day Gate, because the Day stem is the reader.
2. **UNDERNEATH.** One line on the energy of the branch below it, by its relation to the energy above: the ground **feeds** it (the ground generates it), **draws off** from it (it generates the ground), is **held down** by it (it controls the ground), **pushes back** against it (the ground controls it), or **matches** it (the same element).
3. **WHERE IT LANDS.** Up to three domain lines, each saying what the chapter favours in one domain (Love, Family, Career, Wealth, Social, Mind, Growth, Health). Not shown on a lived chapter (L6: no advice for lived chapters).
4. **WORKING WITH IT.** The Energy Manual line, on the chapter the reader is in now only, with the Seek chips.
5. **DECADE.** The ten-year luck periods (大运) that start in the chapter. The current decade is read in full, with its own UNDERNEATH line and up to three DECADE FAVOURS pairs ("X over Y").
6. **YEAR** (Advisor readers). This year and the next five. Each has an energy line and, where a bond exists, a YEAR · LANDS line: where the year meets the chart (a gate) and how.

A reader with no birth hour has a closed Late Chapter: no energy line for it, decades still shown.

Texts are keyed by energy, never by chart. `{el}`, the element name, is filled per chart, so one text serves every chart in the same state. A page is one composed reading for one real birth chart in 2026, as an Advisor reader sees it. Texts carry no character names (the Twin, the Steward and so on) and no Chinese (ruling L2).

## The parts, their keys and their budgets

| Part | Key | Words | Sentences |
|---|---|---|---|
| chapter energy line | `ENERGY <fn> · chapter.<year/month/day/hour>.<grow/release>.<lived/now/coming>` | 30–60 | 2–3 |
| underneath (ground) | `TEMPLATED tpl_chapters · ground.<feeds/drains/presses/resists/matches>.<grow/release>[.lived]` | 12–26 | 1 |
| domain line | `ENERGY <fn> · chapter_domain.<Domain>.<grow/release>` | 14–34 | 1 |
| manual | `ENERGY <fn> · chapter_manual.<grow/release>` | 14–36 | 1–2 |
| decade | `ENERGY <fn> · decade.<grow/release>.<early/lived/coming>.<a/b>` and `decade.<dir>.late.<lived/coming>.<a/b>` | 14–38 | 1–2 |
| decade now | `ENERGY <fn> · decade.<dir>.now` and `decade.<dir>.late.now` | 30–60 | 2–3 |
| favours pair | `ENERGY <fn> · favours.decade.<Domain>.<dir>` | a lean phrase and an over phrase | a chip, not a sentence |
| year | `ENERGY <fn> · year.<state>[.b]` | 20–42 | exactly 2 |
| year landing | `TEMPLATED tpl_almanac · land.year.<bind/clash/punish/harm/frame/repeat>.<gate>[.late]` | 12–30 | 1, with "this year" |

The year and landing lines are shared with Your Almanac's Year page. The `.b` lines are the second of two units of one kind on a page (decades), or the second year of a pair of one element (years).

Not content, so not scored as prose: the CLAIM line, the part labels and sub-labels (chapter name, "lived / now / coming", the element, function and direction, "ages 31 to 40 · from 2022", "Strikes your Month Gate"), and the AUDIT DATA line under each page title, which the reader never sees. The AUDIT DATA line gives the Day Master, the gender and each gate as "stem element over branch element", so that you can check every function and every ground relation yourself.

## The laws in force

Every finding against a law quotes the words.

- **Punctuation:** periods and commas only, at most two commas a sentence. No em dash, no semicolon, no colon, no italic. B1–B2 British English.
- **No hedges:** may, might, perhaps, probably, likely, tends to, sometimes, often.
- **No "you can".**
- **No fate or courtroom words:** fate, fated, destiny, lucky, luck, fortune, verdict. No "expect" as a forecast.
- **Absolutes (never, always, nothing, nobody) are "checklist shorthand, not law" (owner 2026-11-29).** File one only when it makes a false or unkind claim.
- **The prediction law:**
  - definite past patterns tied to a gate's ages, future trajectories with ages;
  - never a single dated event, a place or a named person;
  - no digits in the text (ages and years live in the labels);
  - hard news only with what carries the reader through;
  - never illness, death, divorce, bankruptcy, accidents or sums of money.
- **A period is energies in play, never events (Pillar 3, PL2).** "Not what will happen to you, but how to use what you have." A year or landing line names what the reader meets, never how it ends (AM1, N1).
- **Gender-neutral.** People: someone in the first home or an older relative at the Year Gate; "a partner" at the Day Gate; "the people after you" at the Hour Gate. No he, she, husband, wife.
- **Statements, not instructions.** Advice is allowed on this page, but only as what a period favours, never as an imperative, and never on a lived chapter (L5, L6).
- **The reader is the subject of the last sentence.** The first sentence has "you" in it and names the energy (F A, S3 A).

The rulings to judge against (do not file a ruling as a finding; do file a line that breaks one):
- **M2:** few ", and you" closes.
- **M3:** the underneath line follows the relation and the direction. Feeding an energy the chart releases is a cost, not a gift.
- **M4:** in release and heavy lines, what carries the reader is a neutral act (rest, pace, one thing at a time, help from someone close), never an energy's own image.
- **POL A, one carry family per function in release lines:** Mind, something done with the hands; Expression, listening and quiet; Action, saying no and fewer things; Order, the reader's own pace and time that is theirs; Body, yielding and time apart. No possession tails ("within reach", "stay open to you", "yours to call on"). "but" only for a real turn.
- **M5:** people and roles fit the reader's age. `.late` lines serve decades from 55 on, and Year- and Month-Gate landings for a reader of 55 or over. No parents, grandparents or siblings named; no "your partner" in landings.
- **M6:** the current decade's favours skip the domains its chapter already read.
- **M7:** Love lines favour a way of being with a partner, never one kind of partner over another.
- **M8:** only the scarcest welcomed energy reads as a "need"; no line ranks one energy above another (AM2).
- **M9:** child lines (`decade.*.early`) appear only on a decade that starts at age 10 or younger and is already lived. The under-16 lines (`chapter.year.*.now`, `chapter.month.*.coming`) are written for a reader under 16.
- **N3 A:** grow lines use welcome words; they do not claim the reader lacked something ("short of", "hungry for", "gone without", "waited for").
- **P1 A:** the age frames ("Since your late teens", "From your mid-thirties", "From your late forties") stay.
- **AM4:** no ", and you" and no "you feel" in the year and landing lines.
- **N5 A:** every line stays on the page; its length is a design matter, not a finding.
- **Chapter names** (Early, Rising, Home, Late Chapter) pass as a time phrase when the reader is the subject, and fail when the chapter is the subject.

## Known and open: not a new finding unless you show reader harm

These are already on the open list. Do not file them as new. You may file one only if you can show a specific reader harm on a specific page, and then say so.
- **A ground or landing line repeated on one page.** The same underneath line (or year landing) can appear twice on one page, word for word apart from the element names, because the `.b` variants are not written. **Count it:** in your systemic patterns, give the number of your pages on which any UNDERNEATH or YEAR · LANDS key appears more than once, and list the page ids and keys. This count sizes the `.b` work.
- **The domain chips** "In Career," and "In Love," open the domain lines as if they were places. The chip labels are app names and the owner keeps them.
- **Decade labels** ("from 2022") are accurate to about a year.

## Accuracy (A1) carries the most weight

Check each page against its AUDIT DATA line, and cite the classical source for each accuracy finding (渊海子平, 三命通会, 子平真诠, 滴天髓, 穷通宝鉴).

- **The function is right.** For every CHAPTER, DECADE and YEAR, the function printed in the label follows the element's relation to the Day Master in the table above (十神 by 生克, 渊海子平 "论十神"). A Fire decade for an Earth Day Master is Mind; for a Wood Day Master it is Expression.
- **The line fits its function.** A Body line reads as the reader's own strength and equals; Mind as study, shelter and support; Expression as voice, making and appetite; Action as work, money and practical reach; Order as rules, duty and pressure. A line that reads as another function is an A1 finding.
- **The line fits its direction for the chart's condition.** A release line must not read as a gift; a grow line must not read as a burden or as a lack. For an Underfueled chart, Body and Mind are the grow energies; for an Overfueled chart, Expression, Action and Order are (扶抑, 滴天髓 "衰旺"; 子平真诠 "论用神"). A label that departs from this goes in part 5, as said above; a line whose words do not fit its own label is a content finding.
- **The underneath line fits the relation** of the two elements in the AUDIT DATA line (feeds, draws off, holds down, pushes back, matches), and names both elements.
- **Tense and age.**
  - A lived line is in the past tense and fits the ages the reader lived it at.
  - A now line is in the present and fits the reader's age today. A reader of 12 does not read about a career, a partner or a mortgage; a reader of 78 does not read about a first job.
  - A coming line is in the future and fits the ages it will arrive at.
  - A child line appears only for a decade that started at age 10 or younger.
  - A chapter line fits its gate's life area and ages.
- **A year landing fits its gate and its bond kind:** bind (六合) draws closer; clash (六冲) a sharp change; punish (刑) scrutiny or grinding friction; harm (六害) something sours quietly; frame (三合, 半合) people and momentum gather; repeat (自刑) old ground (三命通会 "论支元六合", "论冲击", "论刑", "论六害").
- **No single dated event, place or named person.** A decade or a year reads as a change in which energies are in play, never as an event that will happen.
- **No claim the chart cannot know:** a job title, a degree, a marriage, a child, a house, a diagnosis, a number.
- **No line contradicts another on the same page:** the chapter against its domain lines, the manual, its decades and the years.
- The text uses Your Almanac's locked relation words (feeds, draws off, holds down, pushes back). Never "tames".

## Adapted D criteria

- **D1, section roles:** the energy line sets the era; underneath adds the ground; the domain lines say what the chapter favours in one domain; the manual says how the energy works for the reader; decades and years are their own periods. No part pre-empts or repeats another on the same page.
- **D2, energy truth:** the same function and direction reads as the same force wherever it appears (in a chapter, a decade or a year), and the five functions read as five different forces.
- **D3, pole coherence:** the grow and release versions of one function agree on what the force is and differ only in whether the chart wants it.

## Pages

Your pages are in `ComparativeAnalysis/Evaluations/beta1-content-audit-2026-11-30/life-chapters/groups/` (your file is named in your task). Read every page in full. Each part carries its station key in brackets, for example `[ENERGY action · chapter.month.grow.now]` or `[TEMPLATED tpl_almanac · land.year.clash.day]`. Quote it in every finding.

Page ids are L001 to L111. The spread covers the ten Day Masters, the three conditions, both genders, readers of 10 to 80 and readers with no birth hour.

The same text recurs on many pages, because it is keyed by energy. File a finding once, with its key, and list the pages.

## Output

Write one markdown file, at the path given in your task, with these five parts:

1. **Scores.** A table, one row per page, with these columns in this order: page id · A1 · A2 · A3 · A4 · A5 · B · C · D (one combined 1–5 for D1–D6) · a one-line verdict. Whole or half numbers only, one page id per row.
2. **Findings.** A table, one row per finding, with these columns in this order: id (yours, for example G1-012) · severity (MAJOR / MINOR / TWEAK) · criterion · page id(s) · station key · quoted words · what is wrong, in one plain sentence · fix.
   - **TWEAK:** the fix is the exact replacement text for the whole unit, with `{el}`, `{g}` and `{e}` written back in place of the element names where the unit has them. It must be unambiguous: a grammar slip, a broken idiom, a factual or tense slip, a word clash or a banned word. It must not change the meaning or the register. Keep the unit's opening, its budget and every law above.
   - **MINOR:** a proposed rewrite of the whole unit, under the same laws and budget.
   - **MAJOR:** a proposed rule or rebuild, with the evidence (how many units or pages, and which). An accuracy error in the logic (a wrong function, a wrong direction, a child line on an adult decade) is a MAJOR.
   - Quote the words exactly as they stand on the page. Do not use the character "|" inside a cell.
3. **Systemic patterns.** The 3 to 6 patterns you see across many pages, each with a count and two examples, and whether it is MAJOR. Include the repeated-line count asked for above.
4. **The best and the worst.** The three best lines and the three weakest on your pages, quoted with their keys, with one line each on why.
5. **For other sections.** Anything you notice that belongs to another section (Your Almanac, Domains, Stars, the Day Master pages, the engine or the layout). Do not score it.

Do not edit any file but your report. Do not commit. Final message: the counts by severity, your mean B score and the path of your report.
