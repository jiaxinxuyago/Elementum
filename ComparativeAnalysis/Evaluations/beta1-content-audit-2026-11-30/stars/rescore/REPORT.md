# Stars re-score · consolidated report and the corrective batch (2026-12-04)

Four sealed auditors re-scored the Stars pages rebuilt after the 2026-12-03 rewrite batch (`audit/group-SA.md` to `group-SD.md`; 120 pages scored). Full data: `scores.json`, `findings.json`, `batch-measures.json`, `batch-page-check.json`. The corrective batch is `batch.json` (169 rows).

## 1 · Scores
| Criterion | First audit | Re-score | Same 40 charts, first → re-score |
|---|---|---|---|
| A1 | 3.12 | 3.80 | 2.95 → 3.83 |
| A2 | 3.70 | 3.98 | 3.75 → 4.03 |
| A3 | 3.42 | 3.63 | 3.17 → 3.75 |
| A4 | 4.00 | 4.28 | 4.00 → 4.08 |
| A5 | 3.72 | 3.92 | 3.65 → 3.95 |
| B | 3.54 | 3.73 | 3.48 → 3.70 |
| C | 2.59 | 2.73 | 2.45 → 2.85 |
| D | 3.33 | 3.62 | 3.08 → 3.65 |

By group, B (first audit in brackets): SA 3.87 (3.50) · SB 3.67 (3.87) · SC 3.80 (3.40) · SD 3.57 (3.40). Under sixteen: B 3.38 (3.38). B passes 3.5; eight MAJORs were filed, five carried out by the corrective batch, three need the owner or the engine (section 4).

## 2 · Findings
174 raw findings (8 MAJOR, 129 MINOR, 37 TWEAK), merged to six systemic findings and 91 units (`findings.json`).
1. The joint ", and you": about a third of all sentences. → batch, rule 1.
2. Year units on four time openers. → batch, rule 2.
3. Forecasts left in decade and year units and chips. → batch, rules 3 and 6.
4. Lived readings that report an event or another person: 13 of 42. → batch, rule 5.
5. The Joyful Herald beside the Quiet Hermit or the Lone Watcher. → C1.
6. One guest printed as a decade row and a year row. → C2.

| unit | severity | auditors | findings | what was wrong (first finding) | batch |
|---|---|---|---|---|---|
| hongluan · line | MINOR | SA SB SC SD | RA-013 RB-007 RC-009 RD-003 | "You draw romance" is the Blossom Charmer's unasked attention, and on T004, T007, T013, T017 and T023 it sits near the Charmer's own "You draw … | SR-018 |
| taohua · reading.hour.coming | MINOR | SA SB SC SD | RA-024 RB-028 RC-028 RD-026 | The first and third sentences say the same thing, and the cost between them is seven words with no size. | SR-086 |
| tianxi · line | MINOR | SA SB SC SD | RA-014 RB-034 RC-010 RD-020 | The only chip with no verb, and "good news that finds you" is an event that arrives. | SR-101 |
| tianyi · reading.day.lived | MINOR | SA SB SC SD | RA-020 RB-017 RC-008 RD-017 | "back your household" is not something a reader can picture, and "you were heard when it counted" is an event the chart cannot know. | SR-115 |
| tianyi · reading.hour.coming | MINOR | SA SB SC SD | RA-012 RB-009 RC-043 RD-010 | "your fifties" is false at both ends of a gate that opens at 48 and has no upper end. | SR-116 · part fixed |
| TEMPLATED tpl_stars · star_void.own | MINOR | SA SB SC SD | RA-026 RB-025 RC-023 RD-014 | It repeats the sentence printed just above it in every Empty Seat reading ("Hard weights sit more lightly on you at this stage too"), and "what … | SR-003 |
| huagai · reading.month.lived | MINOR | SA SB SD | RA-021 RB-016 RD-016 | The close claims a possession that must exist, and it is the flattest close in the set. | SR-028 |
| jiangxing · reading.day.lived | MINOR | SB SC SD | RB-021 RC-026 RD-005 | The Day Gate opens at 35; "late thirties" is false at the gate's near end, and on T055, T056 and T058 it contradicts the card label ("from 2027" … | SR-039 |
| jiesha · reading.month.lived | MINOR | SA SB SC | RA-018 RB-013 RC-006 | It asserts an event and a third person who must have taken the credit. | SR-046 |
| jiesha · reading.year.lived | MINOR | SA SB SD | RA-019 RB-014 RD-019 | The same: an event with third persons, told of a child. | SR-044 |
| jinyu · arriving.decade.coming | MINOR | SB SC SD | RB-019 RC-044 RD-021 | "Slow down" reads as old age for the reader of 81 to 90 on T036 and is false for a reader of 8, it is not 金舆 (the carriage: ease and taste), … | SR-061 |
| jinyu · reading.year.lived | MINOR | SA SB SC | RA-037 RB-042 RC-027 | "into … into" doubled. | left, with the reason |
| kongwang · arriving.decade.coming | MINOR | SA SB SC | RA-028 RB-005 RC-035 | The same two slips in the decade unit. | SR-069 |
| kongwang · arriving.decade.now | MINOR | SA SB SC | RA-033 RB-003 RC-025 | The unit says "This decade" under a label of two decades and twenty years. | SR-068 · part fixed |
| kongwang · arriving.year | MINOR | SA SB SD | RA-027 RB-004 RD-031 | "arrive" survives in a year unit, and the second sentence's subject is "the hard parts". | SR-070 |
| lu · reading.hour.coming | MINOR | SA SC SD | RA-041 RC-030 RD-024 | "them" points at "the years", which nobody notices. | SR-076 |
| taohua · reading.year.lived | MINOR | SA SB SC | RA-025 RB-029 RC-045 | "drew a fuss" is not an English idiom, and the second sentence has the attention as its subject. | SR-081 |
| tiande · reading.year.lived | MINOR | SA SB SC | RA-023 RB-011 RC-047 | It asserts hard times in the first home and other people marked by them, and "you grew" ends one sentence and opens the next. | SR-093 |
| tianxi · arriving.decade.coming | MINOR | SB SC SD | RB-041 RC-034 RD-037 | A knack is had, not carried. | SR-108 |
| wangshen · arriving.decade.coming | MINOR | SA SC SD | RA-005 RC-016 RD-032 | The subject is "your choices" and the verb is "reach", both ruled out for a decade unit. | SR-127 |
| wangshen · arriving.year | MINOR | SA SC SD | RA-007 RC-013 RD-034 | A third person is the subject, and on T011, T019 and T022 it is nearly the same sentence as the decade unit two blocks above ("The people nearest … | SR-128 |
| wangshen · reading.day.lived | MINOR | SA SB SC | RA-034 RB-015 RC-033 | "the household … what you thought" ends two sentences running. | SR-124 |
| wenchang · reading.year.lived | MINOR | SB SC SD | RB-010 RC-004 RD-015 | A household member stands in a past pattern (ruled out), and the line is unkind about the reader's family on a claim the chart cannot make. | SR-131 |
| yangren · arriving.year | MINOR | SA SC SD | RA-009 RC-015 RD-033 | A third person is the subject in a year unit. | SR-144 |
| TEMPLATED tpl_stars · star_void.help | MINOR | SB SC SD | RB-026 RC-022 RD-013 | The now forms give the reasoning behind a line ("because", "since … shares its place"), and "than it reads" talks about the reading itself; the … | SR-001 |
| (several units of one gate and tense) | MINOR | SB SD | RB-035 RD-006 | The Month Gate runs to 34; "study and first jobs" is true at its near end and not at its far end, the same fault the owner ruled out for "your … | fixed on the units it names (rule 4 spans) |
| guasu · arriving.decade.coming | MINOR | SC SD | RC-021 RD-038 | "The hours nobody else is in" does not parse (in what), and "you do your clearest thinking" is also the Bright Scholar's year close, on the same … | SR-012 |
| guchen · arriving.year | MINOR | SA SC | RA-002 RC-014 | A third person acts in a year unit, and "In a year it visits" has an "it" with nothing to point to. | SR-017 |
| jiangxing · reading.day.coming | MINOR | SA SC | RA-010 RC-042 | Nine Day Gate units open on "late thirties", which is false at the gate's lower end (35 and 36 are the mid-thirties); the other nine say … | SR-038 |
| lu · arriving.decade.now | MINOR | SA SB | RA-017 RB-031 | Two helpers state opposite facts about help in the same years on one page. | SR-079 · part fixed |
| lu · reading.day.now | MINOR | SA SC | RA-022 RC-018 | The last sentence's subject is "your evenings", not the reader. | left, with the reason |
| taohua · reading.month.lived | MINOR | SB SC | RB-032 RC-007 | The "you want X, and you have it" close is one of the best turns in the set, but nine units use it and it lands twice on a page, where it reads as … | SR-083 · part fixed |
| tiande · arriving.decade.now | MINOR | SB SC | RB-030 RC-032 | "More lightly than it first looked" does not parse, "take" carries both sentences, and the first sentence is the chip again ("You take the hard … | SR-099 |
| tiande · reading.day.lived | MINOR | SB SD | RB-022 RD-036 | Side by side the Heavenly Guardian reads as the Moon Mender (天德 turns harm aside, 月德 mends it): the same opener, the same hard home, the same … | left, with the reason |
| tianyi · line | MINOR | SA SC | RA-015 RC-011 | Help "reaches" the reader as an event, while every reading under it says the reader asks for it and wins it. | SR-109 |
| wangshen · arriving.decade.now | MINOR | SA SC | RA-006 RC-017 | A third person is the subject in a decade unit. | SR-126 |
| wangshen · reading.year.lived | MINOR | SA SC | RA-035 RC-029 | "stayed with you" reads as "you remembered it", so the sentence has to be read twice. | SR-121 |
| yangren · arriving.decade.now | MINOR | SA SB | RA-008 RB-020 | A third person is the subject in a decade unit. | SR-142 |
| guasu · reading.month.now | MINOR | SB | RB-023 | Two guests in a row close on the same sentence and the same claim, so the Temple Poet (华盖: depth, with solitude inside it) and the Quiet Hermit … | left, with the reason |
| hongluan · reading.day.now | MINOR | SD | RD-004 | "Whoever is closest to you" stands in for "a partner" as the subject of a fact in a Day Gate "now" reading, which the ruling bars. | left, with the reason |
| hongluan · reading.month.coming | MINOR | SD | RD-039 | Over a span of eighteen years "just one person" forecasts a single love, to a reader of 15; the lived sibling says "one person at a time". | SR-019 |
| hongluan · reading.month.lived | MINOR | SD | RD-035 | Three Month Gate lived readings share one closing frame, and with "You came away with" (`tiande · reading.day.lived`, `kongwang · … | left, with the reason |
| hongluan · reading.month.now | MINOR | SB | RB-008 | The gate frame puts the romance in the classroom or the office, and the close is circular (the heart is given once it is given). | SR-020 |
| huagai · arriving.decade.coming | MINOR | SA | RA-003 | A third person is the subject in a decade unit. | SR-033 |
| huagai · arriving.year | MINOR | SA | RA-004 | A third person is the subject in a year unit (15 pages). | SR-034 |
| huagai · reading.month.coming | MINOR | SD | RD-029 | "The cost is" and "The risk is" show the writer's template (gift, cost, close) instead of saying what the reader does. | left, with the reason |
| jiangxing · reading.hour.lived | MINOR | SD | RD-007 | A lived reading closes in the present on what the reader still carries; these three close in the past on what the reader "left", which reads as if … | SR-041 |
| jiesha · arriving.decade.coming | MINOR | SC | RC-031 | The second sentence is about sent-out work, which does not hold for a reader of 8 or for T080, who is 90 to 99 in that decade; "Work" is also its … | SR-051 |
| jinyu · reading.day.lived | MINOR | SA | RA-030 | The corpus is at the cap (6 of 18 Day Gate lived units), but T015 gets four in a row, two of them on one card. | SR-056 |
| jinyu · reading.month.coming | MINOR | SD | RD-009 | "Through your twenties" misstates a span that ends at 34, and "you coast" is a charge where the cost should be stated at its size. | SR-054 |
| jinyu · reading.year.now | MINOR | SD | RD-025 | It tells a ten-year-old how the household treats them, which the chart cannot know and which stings where it is false; the reader is not the one … | SR-053 |
| kongwang · line | MINOR | SB | RB-006 | The chip's subject is a thing that "arrives", and "here" points at nothing when the card holds two gates (T034). | SR-063 |
| kongwang · reading.month.coming | MINOR | SD | RD-012 | A test guest closes on the want or on what carries the reader; this closes on the cost alone, and all three readers who see it are children being … | SR-066 |
| kongwang · reading.month.lived | MINOR | SC | RC-005 | Two of three sentences have results and knocks as their subject, where the Year Gate version of the same guest keeps the reader as subject. | SR-067 |
| kuigang · reading.day.now | MINOR | SA | RA-031 | 8 of 18 Day Gate now units close "You want X, and you Y", and 7 of 18 Hour Gate coming units close "You are … in these/those years"; on T001 the … | SR-072 |
| lu · arriving.year | MINOR | SC | RC-036 | "It" has no antecedent in the text and means the guest, so the opener is system talk with the banned word swapped for a pronoun; with "In a year … | SR-080 |
| taohua · reading.day.lived | MINOR | SB | RB-024 | The Joyful Herald and the Blossom Charmer make the same claim about the same house on one page; 桃花 is being liked and sought out, not hosting. | SR-085 · left, with the reason |
| taohua · reading.hour.now | MINOR | SB | RB-027 | "People" three times, "keep" twice and "younger" twice in 46 words, and other people lead the first two sentences. | SR-087 |
| tiande · arriving.year | MINOR | SB | RB-012 | It forecasts near misses in the year ("how close each one came"), and "little lasting harm" and "without much of a mark" say one thing twice. | SR-100 |
| tiande · line | MINOR | SC | RC-012 | Trouble is the subject and it "reaches" the reader; the decade chip of the same guest ("You take the hard turns lightly and recover fast.") shows … | SR-092 |
| tiande · reading.hour.now | MINOR | SA | RA-011 | "Since your late forties you have come through setbacks" claims years that a reader of 48 (T006) or 49 (T015) has not yet lived in this gate. | SR-097 |
| tianxi · arriving.year | MINOR | SD | RD-030 | The unit has no anchor to its year, so it reads as a second chip line and not as that year's reading; it is the only year unit without one. | left, with the reason |
| tianxi · reading.month.now | MINOR | SA | RA-032 | One card states the same cost twice in the same words; 6 of the 10 Herald readings and decade or year units name the cost as the "plain", … | SR-103 |
| tianyi · arriving.decade.now | MINOR | SB | RB-018 | "With little to show yet" is false for the reader of 54 on T052 and for a reader of 86; "are able to do" is a stiff way round "can". | SR-119 |
| tianyi · arriving.year | MINOR | SA | RA-029 | "it" has no noun in the text, the verb "visits" leans on the guest frame the texts are told not to use, and "In a year" opens 8 of the 18 year … | SR-120 |
| tianyi · reading.month.coming | MINOR | SD | RD-008 | The Month Gate runs from 16 and the card label says "from 2030" (age 16), so "your twenties" misses the start of the span; "a manager or tutor" is … | SR-111 |
| wenchang · arriving.decade.now | MINOR | SB | RB-033 | "Lettered" is above B1 to B2 and not a word a friend would say; "a lettered edge" is not a phrase at all. | SR-136 |
| wenchang · line | MINOR | SA | RA-016 | "lettered" is above B2 and bookish, and it is the first word many readers meet on the card. | SR-129 |
| wenchang · reading.hour.coming | MINOR | SC | RC-020 | Same slip in the coming tense of the same guest and gate. | SR-133 |
| wenchang · reading.hour.now | MINOR | SC | RC-019 | The last sentence has "What you write" as its subject and a third person doing the act. | SR-134 · left, with the reason |
| yima · arriving.year | MINOR | SD | RD-040 | "A new address" and "the roots you planned to put down" do not hold for a reader of 12 (T116) or 82 (T092), and the roots are the subject. | SR-151 |
| yima · reading.day.lived | MINOR | SD | RD-018 | "A home that travels well" does not parse on first read and claims a present possession for a reader of 80; the middle sentence has the years … | SR-147 |
| yima · reading.year.now | MINOR | SD | RD-041 | The reading gives the gift twice and no cost, and "settling in" comes easily here while every other Post Rider unit has the reader settle less (驿马 … | SR-145 |
| yuede · reading.month.coming | MINOR | SD | RD-011 | These readers are 8 to 12 and already at school, so "when study begins" is false for them, and the phrase covers only the start of an … | SR-153 |
| TEMPLATED tpl_stars · star_void.own.lived | MINOR | SC | RC-024 | "Took in less of what stood beside this seat" has to be decoded and is not clearly about size. | SR-004 |
| taohua · arriving.decade.coming | TWEAK | SA SC SD | RA-040 RC-048 RD-023 | "it" has no noun to point to. | SR-090 |
| yangren · reading.month.now | TWEAK | SA SB SD | RA-036 RB-040 RD-022 | The pair reads as "what is yours and [what is] your people". | SR-140 |
| guasu · arriving.decade.now | TWEAK | SB SC | RB-039 RC-039 | It reads "nobody calls you" before the sentence turns. | SR-011 |
| jiesha · reading.day.coming | TWEAK | SA SC | RA-039 RC-046 | Not an English idiom. | SR-047 |
| guasu · reading.month.lived | TWEAK | SB | RB-044 | The reading repeats the chip's own word on the same card. | SR-007 |
| guchen · reading.day.coming | TWEAK | SB | RB-043 | "A partner" ends one sentence and opens the next, as if a second partner had come in. | SR-015 |
| hongluan · reading.hour.coming | TWEAK | SB | RB-038 | The same garden path. | SR-022 |
| huagai · reading.day.lived | TWEAK | SC | RC-040 | The Day Gate opens at 35, which is the mid-thirties; the phrase is not true at the start of the span. | SR-029 |
| huagai · reading.hour.coming | TWEAK | SB | RB-037 | Without a comma it reads "after you put", and the reader has to start again. | SR-030 |
| jiangxing · reading.hour.now | TWEAK | SB | RB-036 | "Still" twice in one reading. | SR-040 |
| jinyu · reading.hour.coming | TWEAK | SA | RA-038 | Told to a reader about life after 48, "a slower pulse" reads as the body. | SR-057 |
| kongwang · reading.year.now | TWEAK | SD | RD-028 | "At school" twice in a row. | SR-065 |
| tiande · reading.hour.coming | TWEAK | SC | RC-037 | Without a comma it reads as "after you meet". | SR-096 |
| wangshen · reading.day.coming | TWEAK | SC | RC-041 | Same span slip. | SR-123 |
| wenchang · reading.year.now | TWEAK | SD | RD-027 | "Games" in two sentences running. | SR-130 |
| yuede · reading.hour.coming | TWEAK | SC | RC-038 | Same slip: it reads as "after you have". | SR-155 |

## 3 · The corrective batch, measures before → after
- ", and you" in the station's sentences: 28.2% → 13.2%. Across the 120 assembled pages: 33.4% → 10.9% (pages above 25%: 106 → 0).
- "You" openers across the pages: 39.5% → 45.2% (19 pages above 50%, 2 before). Check on the next re-score.
- Pages where one opener leads more than a third: 6 → 1. Year units with a time opener: 17 → 0.
- Gate: `gate.mjs batch-overlay.json --all` PASS, 287 units.
Left out: owner-approved lines whose fix falls under no ruling (`jinyu · reading.year.lived`, `lu · reading.day.now`, `hongluan · reading.day.now`, `wenchang · reading.hour.now`, `hongluan · reading.month.lived`, `yima · arriving.decade.coming`, RD-029 on three units).

## 4 · Needs a ruling or the engine (not fixed)
- **C1** Guests that contradict when they share a gate, decade or year: 天喜 with 寡宿 (巳, 亥 years) and with 孤辰 (辰, 戌 years), about one reader in three (RA-001); three blurs (RB-022, RB-023, RB-024). Recommended: rewrite the three guests so each holds beside the other, and a gate check that pairs them.
- **C2** One guest as a decade row and a year row saying the same thing (52 doubles on 25 of 30 pages). Recommended: the engine drops the year text for a year inside a decade already shown.
- **C3** "This decade" under a label that joins two decades; the fixed decade openers lead 14 and 18 of 18. Recommended: one decade per card, and decade units may drop the opener.
- **C4** The title clause "a helper is on the way" is missing or wrong on five pages and is the last forecast on the page. Recommended: drop it.
- **C5** Page length and the on-the-way block on small charts (1,181 words; two chart guests and 20 units on the way). Recommended: C2, plus year rows for this year and next only.
- **C6** Gate order on a card is not chronological. Recommended: lived, now, coming.
- **C7** The fixed page note explains the system. Recommended: a Codex door, as UX-R1b A did for the other intros.
- **C8** Smaller: "Guests on their way" heads decades the reader is in; the collapsed Empty Seat note needs a coming form and the names of the cards it covers; decade rows out of range (a reader of 80 shown ages 87 to 96); Hour Gate now readings speak of present work to readers of 74 to 80.
