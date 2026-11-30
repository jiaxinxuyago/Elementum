# Life Chapters · Beta 1 content audit · the cross-reader (2026-11-30)

Sealed and independent. I read the brief and everything under "Read first", the whole catalogue (442 distinct units), the 42 unreached units, and ten whole pages. I opened no other report in `audit/` and no earlier audit.

**The ten pages**

| page | Day Master | condition | age | covers |
|---|---|---|---|---|
| L089 | Yang Wood | Balanced | 14 | under 16, Balanced |
| L033 | Yin Wood | Overfueled | 27 | no birth hour |
| L003 | Yang Fire | Underfueled | 35 | Home Chapter just begun |
| L066 | Yin Fire | Overfueled | 62 | Late Chapter, `.late` lines |
| L110 | Yang Earth | Underfueled | 71 | over 70 |
| L084 | Yin Earth | Overfueled | 39 | one function at four stations |
| L082 | Yang Metal | Balanced | 45 | Balanced, all grow |
| L096 | Yin Metal | Underfueled | 12 | under 16 |
| L100 | Yang Water | Underfueled | 80 | over 70 |
| L019 | Yin Water | Overfueled | 31 | Rising Chapter |

**What holds.** On all ten pages every printed function follows 生克 against the Day Master (渊海子平 "论十神"), every printed direction follows the condition (扶抑, 滴天髓 "衰旺"), every UNDERNEATH line fits the relation of its two elements and follows M3, every `.early` decade starts at 10 or younger and is lived (M9), every `.late` line sits on a decade from 55 or a landing for a reader of 55 or over (M5), and the favours skip the chapter's domains (M6). I found no banned punctuation, no digit, no hedge from the list, no "you can", no fate word, no gendered word, no named parent or sibling. The five functions are five forces in the cost half of every line, and the two poles of each function agree. The year landings are the best-built set in the section: six bond kinds stay six, and four gates stay four.

**What does not hold.** A reader under 16 reads about a career, bills, a household budget and "at work" (XR-001 to XR-003). Fifteen Day-Gate lines state as fact that the reader has a partner (XR-005). The relief half of the release lines converges on a few acts and a few stock clauses across functions (XR-006, XR-009, XR-010). The ten pages are ten arrangements of ten voices, and the Day Master leaves no trace in the words beyond the element name (part 3, pattern 1).

## 1 · Scores

| page | A1 | A2 | A3 | A4 | A5 | B | C | D | verdict |
|---|---|---|---|---|---|---|---|---|---|
| L089 | 2.5 | 4 | 3.5 | 4 | 3 | 3 | 2.5 | 3 | The logic is right, but a reader of 14 is told about work, a title and paying the bill. |
| L033 | 4 | 4 | 3.5 | 4 | 3.5 | 3.5 | 2.5 | 3.5 | A clean page, with the manual against its own chapter and one landing printed twice. |
| L003 | 4 | 4 | 3.5 | 4 | 3.5 | 3.5 | 2.5 | 3.5 | Accurate and readable, with "than your chart can use" five times. |
| L066 | 4.5 | 4 | 4 | 4 | 3.5 | 3.5 | 3 | 4 | The best of the ten: Order reads as one force at the Home and Late gates and the ages fit. |
| L110 | 4 | 3.5 | 3.5 | 4 | 3.5 | 3.5 | 3 | 3.5 | A sound page for a reader of 71, with one broken idiom. |
| L084 | 4 | 4 | 2.5 | 4 | 3.5 | 3 | 2 | 3 | Body release at five stations says "give way" eight times. |
| L082 | 4 | 3.5 | 4 | 4 | 3.5 | 3.5 | 3 | 3.5 | A warm page that asserts a partner and has one clumsy ground line. |
| L096 | 2 | 3.5 | 2.5 | 4 | 2.5 | 2.5 | 2 | 2.5 | A reader of 12 gets bills, a budget, an income, a career and five landings about work and a partner. |
| L100 | 3.5 | 4 | 3.5 | 4 | 3 | 3 | 3 | 3 | The lived chapters fit a reader of 80, the current decade is missing and the Late lines ask for contests. |
| L019 | 4 | 4 | 3.5 | 4 | 3.5 | 3.5 | 2.5 | 3.5 | Accurate, with "hands" five times and a walk for the surplus twice. |

Mean B 3.3. Mean A1 3.65. Mean C 2.6.

## 2 · Findings

| id | severity | criterion | page id(s) | station key | quoted words | what is wrong | fix |
|---|---|---|---|---|---|---|---|
| XR-001 | MAJOR | A1 tense and age (M9) | L089, L096 (all 15 under-16 pages L085 to L099 are exposed) | `ENERGY mind · chapter_domain.Career.grow`, `ENERGY action · chapter_domain.Career.release`, `ENERGY action · chapter_domain.Wealth.release`, `ENERGY action · chapter_domain.Family.release` | "In Career, you get further this chapter on good advice than on a bigger title" (age 14). "In Wealth, you rest easier this chapter with a clear budget than with a bigger income, once every bill has a name and a date." (age 12). "by turning up and helping than by putting money toward it" (age 12) | The Early Chapter of a reader under 16 shows adult domain lines, so a child reads about a title, an income and bills. | Rule: on a `chapter.year.*.now` chapter show only Family, Mind, Growth, Social and Health, and write under-16 variants of those five domains for each function and direction (50 lines), or hide WHERE IT LANDS for a reader under 16. |
| XR-002 | MAJOR | A1 tense and age (M9) | L089, L096 (the under-16 pages) | `ENERGY body · decade.grow.now`, `ENERGY action · decade.release.now`, `ENERGY body · favours.decade.Wealth.grow` | "You stand straighter at work and among peers" (ages 6 to 15). "with money to manage and a household that leans on it … keep a clear count of what your life costs to run" (ages 3 to 12). "Paying your own way over someone else picking up the bill" (age 14) | The current decade of a child has only the adult `decade.<dir>.now` line and adult favours, because the child lines exist only for lived decades. | Rule: add `decade.<dir>.early.now` for the five functions and two directions (10 lines), used when the current decade started at 10 or younger and the reader is under 16, and keep Career, Wealth and Love out of that decade's favours. |
| XR-003 | MAJOR | A1 tense and age (M5 has no young side) | L096 (2026 to 2031, five of six landings), L089 (2028, 2029, 2031) | `TEMPLATED tpl_almanac · land.year.frame.month`, `land.year.harm.month`, `land.year.punish.month`, `land.year.clash.month`, `land.year.clash.day`, `land.year.bind.day`, `land.year.repeat.year` | "You start something at work this year" (age 13). "something at work souring quietly this year, a colleague or an arrangement" (age 14). "You change something at home this year, an address" (age 15). "You draw a partner or the household closer" (age 16). "You go back over something from your first home this year … one memory at a time" (age 12, living in it) | The landings switch at 55 but not for the young, so a schoolchild reads about a colleague, a partner and a first home that is still the present home. | Rule: add `.early` landings for the Year, Month and Day Gates (6 kinds by 3 gates, 18 lines) for a reader under 18 in the year shown: school and class at the Month Gate, the family the reader lives with at the Year and Day Gates. Your Almanac reads the same module and gains the same lines. |
| XR-004 | MAJOR | Pillar 3, AM1, the prediction law | L003, L019, L033, L082, L084, L089, L096 (catalogue: clash.day 53 pages, clash.month 35, frame.month 21, frame.day 18, bind.month 13) | `TEMPLATED tpl_almanac · land.year.clash.month`, `land.year.clash.day`, `land.year.bind.month`, `land.year.frame.month`, `land.year.frame.day` | "You leave a role or a team you have outgrown this year, by your choice or by theirs". "You change something at home this year, an address or the way the household runs". "You tie yourself to a workplace or a team this year, by contract". "You open your home to more people this year, friends who become regulars or family who come to stay" | The "You" spine turned what the year brings into what the reader does, so five keys state one dated event as a fact, and "by your choice or by theirs" forecasts a dismissal. | Rule: in a landing the reader's verb is one of meeting (meet, face, feel a pull, come under) and the event stays a pressure with two outlets, as the `.late` twins already do ("You meet a sharp change in your work … and let a settled place go one step at a time"). Rebuild these five on that model. |
| XR-005 | MAJOR | A1, a claim the chart cannot know (a marriage) | L003, L066, L082, L100, L110 | 15 of the 20 `chapter.day.*.lived` and `chapter.day.*.now` keys, for example `ENERGY expression · chapter.day.grow.now`, `ENERGY expression · chapter.day.release.now`, `ENERGY mind · chapter.day.grow.lived`, `ENERGY order · chapter.day.grow.lived`, `ENERGY body · chapter.day.grow.now` | "You make things with a partner, and they spread through the house." "are learning to let a partner have the last word". "A partner looked after you". "You and a partner kept the agreements you made". "A partner backs you as a true equal" | "A partner" is the ruled word for the Day Gate, but in the past and present tense it is a statement that the reader has or had one, which is false for a single reader in the chapter they are living now. | Rule: in lived and now Day-Gate lines the person is "a partner or the people you live with" (the landing `land.year.bind.day` already writes "a partner or the household"), or the home is the subject of the middle sentence. The coming lines may keep "a partner". |
| XR-006 | MAJOR | C, shared clause | L003 (five times), L096, L110, L100 | 43 keys: "than your chart can use" in 16 (for example `ENERGY order · decade.release.now`, `ENERGY expression · year.heavy`, `ENERGY action · year.heavy`, `ENERGY expression · chapter_manual.release`), "works against your chart" in 14 (for example the four `decade.release.late.now` lines, `ENERGY mind · year.heavy`), "does better without" in 13 (for example `ENERGY action · chapter.year.release.now`, `ENERGY action · chapter.day.release.coming`) | "which your chart cannot use in full", "than your chart can use", "more Order than your chart can use", "more of it than your chart can use", "more Action to chase than your chart can use" (all on L003) | Three stock clauses mark every release line, so an Underfueled page says the same clause up to five times, and the first of them reads as an amount, which AM3 rules out. | Rule: the release mark sits once in the chapter line, and decades and years name the cost without a chart clause ("This decade you live with deadlines and people who judge your work under {el}"). Allow at most two of the three clauses on one page. |
| XR-007 | MAJOR | C, shared frame | all ten pages (every page with six years) | all 34 reached `year.*` keys and the 4 unreached | "For a whole year you…", "You spend a whole year…" (17 of 17 first-year keys). "For a second year running…" (15 of 17 `.b` keys). "last year" (16 of 17 `.b` keys) | Years come in pairs of one element, so every page reads "a whole year", "a second year running" and "last year" three times each in six cards. | Rule: the label carries the year, so drop the time phrase from the first-year lines, and let half the `.b` lines mark the second year by content alone ("The frame holds, and the duties settle into habit"). |
| XR-008 | MAJOR | A2, B (humanized tests 2 and 4) | all ten pages, three or four lines each | all 20 `TEMPLATED tpl_chapters · ground.*` keys | "You put the Wood down and it comes back, because the Water underneath keeps feeding it." "You had the Fire with work attached". "You receive the Earth a little lighter". "You met less of the Wood in those years, since it paid in force to hold down the Earth beneath it." | Every ground line treats the element as a thing the reader carries, with "the" in front of it, so the line has to be decoded and "put the Wood down" reads as a joke. | Rule: the ground line says what the reader notices and names the two elements once as the cause, for example feeds.release: "You find this pull comes back each time you ease it, because {g} underneath keeps feeding {e}." Rebuild the 20 on that model, and write the `.b` set in the same pass. |
| XR-009 | MAJOR | D2, energy truth | L003, L096, L110 (and any page with two release functions, for example L006) | 16 keys, for example `ENERGY expression · chapter_domain.Career.release`, `ENERGY action · chapter_domain.Career.release`, `ENERGY order · chapter_domain.Career.release`, `ENERGY action · favours.decade.Career.release`, `ENERGY expression · favours.decade.Mind.release`, `ENERGY mind · favours.decade.Growth.release`, `ENERGY body · decade.release.lived.a` | "you earn more trust by finishing one piece than by starting three". "you earn more this chapter from one role done well than from several begun". "you work best this chapter with one commitment rather than several". "One notebook filled over five begun". "One skill used daily over three half-learned" | "One finished over several begun" serves Action, Expression, Order, Mind and Body, and the three Career release lines could swap labels unnoticed. | Rule: the idea belongs to Action (saying no and fewer things, POL A). Expression Career release turns on saying less about the work, Order on fewer people to answer to, Mind on starting before ready. Rewrite the 9 keys outside Action. |
| XR-010 | MAJOR | D2, POL A | L003, L019, L084, L110 | "an hour alone or quiet" in 13 keys, for example `ENERGY body · decade.release.late.now`, `ENERGY expression · decade.release.late.now`, `ENERGY order · chapter.day.release.lived`, `ENERGY action · chapter.hour.release.now`. "a walk" in 15 keys, for example `ENERGY body · decade.release.coming.a`, `ENERGY mind · chapter.hour.release.coming`, `ENERGY order · decade.release.late.now`. "hands" in 20 Mind release keys | "With an hour to yourself each morning" (Body). "after an hour of quiet each day" (Expression). "You kept an hour each evening for yourself" (Order). "You keep the first hour for a walk" (Action). L084 and L019 each print "hands" five times | The carry families of Body (time apart), Expression (quiet) and Order (time that is theirs) all resolve to one act, an hour alone, often on a walk, so the relief of three functions is the same sentence, and the Mind family is one noun. | Rule: give each family one act that only it owns and keep the hour and the walk out of the other families. Body gives way to a person, Expression listens to a person, Order sets a pace or refuses a claim, Mind makes or mends a named thing. Cap "hour", "walk" and "hands" at one key in five. |
| XR-011 | MAJOR | C, shared frame | all ten pages, five to nine decade cards each | 62 of the 101 reached `decade.*` keys (Action 16 of 21, Expression 14 of 20, Order 12 of 20, Mind 11 of 20, Body 9 of 20) | "In these years you met Wood in a teacher or a book". "You met Wood in these years through a job that paid for effort". "This decade you meet Metal as pressure you put to use". "This decade you live with Earth as a restless wish" | The gate asks for the reader and the energy in the first sentence, and the writers met it with one frame: a time phrase, "you meet {el} as, in or through", then a list. The element is a bare name the reader "meets". | Rule: the decade line may name the element once in either sentence, and the verb must be something a person does ("You found a teacher or a book in these years that opened the world to you, under {el}"). Hold the "meet {el} as" frame to one decade in four. |
| XR-012 | MINOR | D1, POL A | L033, L084 | `ENERGY body · chapter_manual.release` | "You are at your best spending it on hard work and on people who need what you know." | The manual tells the reader to spend the strength on hard work, while the chapter above it names "you push harder than any job needs" as the cost, and the carry is outside the Body family. | "This chapter pushes you to use your own strength further than your chart wants. You are at your best when you give way on small points and keep some time to yourself." |
| XR-013 | MINOR | D2, POL A | L084 | `ENERGY body · decade.release.lived.a` | "You kept level by finishing what you started and letting the results speak for you." | The carry is Expression's (finished work in place of talk) and not Body's. | "You had {el} to spare in those years, along with peers who wanted the same things as you. You kept level by letting some contests go and taking time away from the race." |
| XR-014 | MINOR | A1, the line fits its function (印 is received) | L096 | `ENERGY mind · chapter.hour.grow.coming` (the same drift in `ENERGY mind · chapter.hour.grow.now`, `ENERGY mind · decade.grow.late.coming.a`, `ENERGY mind · decade.grow.late.now`, `ENERGY mind · year.need.b`) | "the people after you come to you for advice. You become the one others think things through with." | At the Hour Gate Mind as a welcome energy turns into giving advice, which is how Order and Expression read there, and "at last" claims a lack (N3 A). | "From your late forties you take in {el}, the energy of Mind, and your chart opens to it. You have time to learn for pleasure, and the people after you look in on you and lend a hand. You let yourself be helped, and your thinking grows clearer for it." |
| XR-015 | MINOR | C | L019 (also L012) | `ENERGY body · decade.release.late.coming.a` | "You burn off the surplus on an early walk" (the decade before it reads "You spend the surplus on a walk alone each evening") | Two decades in a row carry the reader with the same surplus and the same walk. | "This decade {el} gives you the urge to carry every load and win every point. You hand the heavier jobs to someone close and save your strength for the tasks you choose." |
| XR-016 | MINOR | C | L089 | `ENERGY order · chapter.day.grow.coming` (against `ENERGY body · chapter.month.grow.coming`) | "and your chart is ready for it" | Two chapters in a row on one page close their first sentence on the same six words. | "From your mid-thirties you meet {el} at home, the energy of Order, and your chart leans into it. You give the household a firmer shape, with a partner who keeps you to your word and duties that frame the week. You settle into it, and the relief surprises you." |
| XR-017 | MINOR | A2 | L096 | `ENERGY action · chapter_domain.Health.release` | "you find your appetite this chapter once the list stops growing and you take a slower pace over one more errand" | "Appetite" is Expression's word, and "take a slower pace over one more errand" has to be read twice. | "In Health, you have more energy this chapter once the list stops growing, and a slower pace does more for you than one more errand." |
| XR-018 | MINOR | A1 tense and age | L066 | `ENERGY body · decade.release.early.a` | "When you were small you had more Fire than a child could hold" (ages 9 to 18) | The line serves a decade that can run to 18, and "when you were small" fits only its first years. | "In your school years you had more {el} than you could hold, and every game turned into a contest. You worked off the extra in hours outdoors on your own and learned to win without a fight." |
| XR-019 | MINOR | A1 tense and age | L019 | `ENERGY action · chapter.month.grow.now` | "a first wage or a venture that pays its way" (age 31) | The now line serves readers of 16 to 34, and "a first wage" fits only the youngest. | "Since your late teens you have taken hold of {el}, the energy of Action, and your chart puts it to good use. Work and study keep handing you things to grasp, a wage of your own or a venture that pays its way. You stretch a little further each year and learn as much from the misses as from the catches." |
| XR-020 | MINOR | A1 tense and age | L100 | `ENERGY body · chapter_manual.grow` | "in teams and friendly contests where you see how you measure up" (age 80) | The manual serves every chapter, and at 80 it sends the reader to teams and contests. | "This chapter adds to the strength you were born with, a gift your chart welcomes. You get the most from it among equals, with people who meet you level and say what they think." |
| XR-021 | MINOR | A1 direction, A1 age | L089 | `ENERGY body · decade.grow.now` | "You pay for it by sharing credit with equals, a price worth paying." | A grow line closes on a price, and "at work" in the middle sentence shuts out the young reader. | "You live this decade with {el}, your own energy, and your chart is glad of it. You stand straighter among peers and hold ground you once gave away. You share the credit with equals and lose nothing by it." |
| XR-022 | MINOR | the law (the reader is the subject of the last sentence), N1 A | L019, L033, L066, L082, L084, L096, L100, L110 | 8 of the 34 `year.*` keys: `ENERGY mind · year.heavy`, `ENERGY mind · year.grow`, `ENERGY mind · year.need.b`, `ENERGY expression · year.grow`, `ENERGY action · year.grow.b`, `ENERGY action · year.need`, `ENERGY action · year.need.b`, `ENERGY action · year.even.b` | "What you have planned stays on paper until you put your hands to one plain task at a time." "Your words and your work land where you aim them, and the making pleases you as much as the result." "A plan you started last year pays its way" | The last sentence of eight year lines has a plan, a payment or the reader's words as its subject, and three of the Action lines state a payoff, which is how the year ends. | mind.year.heavy: "You spend a whole year with {el}, the energy of Mind, as thought that works against your chart. You leave your plans on paper until you put your hands to one plain task at a time." expression.year.grow: "{el} gives you a whole year of Expression, a voice your chart welcomes. You land your words and your work where you aim them and enjoy the making as much as the result." The other six take the same turn. |
| XR-023 | MINOR | M8, N3 A | L003, L096, L110 (38 pages in the catalogue) | `ENERGY body · year.core_under` | "a strength your chart runs short of" | The Body year uses the "need" wording on every Underfueled page, so L096 reads two energies as scarce (Mind in 2028, Body in 2030), which M8 keeps for one. | "Over a whole year you meet {el}, the energy of Body, a strength your chart welcomes. You stand your ground more easily as equals begin to treat you as one of them." |
| XR-024 | MINOR | A1 direction | L110 | `ENERGY mind · chapter.day.grow.lived` | "as fully as your chart allowed" | A welcome energy is read as rationed by the chart. | "Between your mid-thirties and your late forties you lived on {el}, the energy of Mind, and your chart took in all of it. A partner looked after you, and home was the quiet place where you read and got your strength back. You left those years able to say what you need without apology." |
| XR-025 | TWEAK | A2, broken idiom | L110 | `ENERGY order · decade.release.lived.b` | "You talked things over with a friend who listened, and kept your own counsel." | To keep your own counsel is to tell no one, so the sentence contradicts itself. | "You lived with {el} through obligations you did not choose, roles that others expected you to fill. You talked things over with a friend who listened, and kept your own pace." |
| XR-026 | TWEAK | A2, word clash | L082 | `TEMPLATED tpl_chapters · ground.matches.grow.lived` | "because the Metal below matched the Metal and doubled it" | The element is named against itself, and "the gift" stands where the element should be named. | "You had the whole of the {e} to use, because the {g} below was the same energy and doubled it." |
| XR-027 | TWEAK | the law (the reader is the subject of the last sentence) | L003 | `ENERGY expression · chapter_manual.release` | "Your standing holds when you use fewer words, since each one lands harder." | The subject of the last sentence is the reader's standing. | "You find your tongue and your appetite looser this chapter than your chart can use. You keep your standing when you use fewer words, since each one lands harder." |
| XR-028 | TWEAK | N3 A | none of my ten (catalogue: L078) | `ENERGY order · chapter.day.grow.now` | "which your chart had needed for years" | A grow line claims a lack. | "Since your mid-thirties you have kept house with {el}, the energy of Order, which your chart welcomes. You hold a clear place there, with a partner who counts on you and habits that hold the week together. Each morning you know what the day asks of you, and the week stands straighter for it." |
| XR-029 | TWEAK | N3 A | L003, L110 (24 pages in the catalogue) | `ENERGY mind · decade.grow.lived.a` | "a training that finally fitted" | "Finally" says the reader waited for it. | "{el} came to you in these years through study, a course or a training that fitted. You picked up a way of thinking that you still use." |

Counts: 11 MAJOR, 13 MINOR, 5 TWEAK.

## 3 · Systemic patterns

**1. Ten Day Masters, ten arrangements of ten voices. Not filed, because texts are keyed by energy by design.**
- **What makes the pages differ:** which function sits at which gate, the direction, the reader's age (the tense family), and the order of the decades. L096 reads Action release at three gates and still gives three chapters: the child "chasing one new thing after another", the worker with "offers on every side", the householder with "bills to meet and plans to fund".
- **What makes them alike:** the Day Master enters the words only as an element name. Yang and Yin of one element never differ. One sentence serves three Day Masters with the name swapped: "In these years you met Wood in a teacher or a book that opened the world to you" (L003, Yang Fire), "…met Fire in a teacher or a book…" (L110, Yang Earth), "…met Metal in a teacher or a book…" (L100, Yang Water).
- **Whole blocks repeat across people.** The Home Chapter of L089 (Yang Wood, 14) and of L019 (Yin Water, 31) is the same four units: "You settle into it, and the relief surprises you", then the same Love, Career and Health lines. The Late Chapter of L003 (Yang Fire, 35) and of L100 (Yang Water, 80) carries the same three domain lines, "seek out peers who challenge you" among them.
- **Pages of one condition rhyme.** The three Underfueled adults (L003, L110, L100) share "You answered to Water from above in these years, a boss or a set of rules", the same Mind child decade and the same year pairs. The Overfueled pages share "contest of wills" and "with your hands".
- **Verdict:** they read as ten lives only where the gates differ. A reader comparing pages with a friend of the same condition will see the template. The count: 442 distinct units serve all 111 pages.

**2. Age fit fails at both ends, and badly for the young. MAJOR (XR-001, XR-002, XR-003).**
- The under-16 work covered 20 chapter keys. It did not cover the domain lines, the current decade, the favours or the landings. Count: 2 of my 2 under-16 pages, 9 stations on L096 and 6 on L089.
- Examples: "once every bill has a name and a date" (L096, age 12). "You come under closer scrutiny at work this year" (L089, the year the reader is 16).
- At the other end the harm is small: "gaining nerve from every friendly contest" and "hard tests" for a reader of 80 (L100, XR-020).

**3. The cost half tells the functions apart; the relief half does not. MAJOR (XR-009, XR-010).**
- D2 holds for what each force is. Action is offers, errands and bills. Body is equals and contests. Expression is the tongue and the appetite. Mind is study and being looked after. Order is rules, titles and duty. No two swap in the first half of a line.
- The relief converges: an hour alone (13 keys), a walk (15 keys), "one finished over several begun" (16 keys across five functions), "hands" (20 Mind keys).
- Examples: "You get your patience back after an hour of quiet each day" (Expression) against "With an hour to yourself each morning" (Body).
- D3 holds for all five functions. The best pair: Order at the Hour Gate, "the one whose word decides" (grow) against "a freedom in no longer having the final word" (release). Mind in Love: "you let a partner look after you" against "giving care rather than waiting for it".

**4. Shared frames and tics. MAJOR as a set (XR-006, XR-007, XR-008, XR-011).**

| frame or tic | count | keys (examples) |
|---|---|---|
| "a whole year" | 17 of 17 first-year keys | `action · year.grow`, `mind · year.heavy` |
| "a second year running" | 15 of 17 `.b` keys | `body · year.core_under.b`, `order · year.heavy.b` |
| "last year" | 16 of 17 `.b` keys | `action · year.heavy.b`, `mind · year.need.b` |
| "you meet {el} as, in or through" plus a list | 62 of 101 decade keys | `order · decade.grow.coming.a`, `expression · decade.release.lived.b` |
| "the {el}" as a thing carried | 20 of 20 ground keys | `ground.feeds.release`, `ground.presses.grow.lived` |
| "than your chart can use" | 16 keys | `order · decade.release.now`, `action · chapter_manual.release` |
| "works against your chart" | 14 keys | `mind · year.heavy`, `order · chapter.day.release.lived` |
| "does better without" | 13 keys | `action · chapter.year.release.lived`, `mind · chapter.day.release.coming` |
| "this chapter", in most lines with "than, rather than, over, instead of" | "this chapter" in every reached domain line of Action, Body, Mind and Order (59 of 59); Expression drops it in 13 of 15 | `body · chapter_domain.Social.grow`, `order · chapter_domain.Career.release` |
| ", and your chart" plus a welcome verb, closing sentence one | every grow chapter line; "ready for it" in 3 keys, "glad of it" in 4, "takes to it gladly" in 3 | `body · chapter.month.grow.coming`, `order · chapter.day.grow.coming` |
| "every X turns into a contest" | 6 Body release keys | `body · chapter.day.release.now`, `body · decade.release.now` |
| "what you built" at the Hour Gate | 13 keys | `body · chapter.hour.grow.now`, `action · decade.grow.late.coming.a` |
| "the people after you" | 19 of 20 Hour chapter keys (ruled wording, counted only) | `order · chapter.hour.release.now` |
| "you are learning" | 4 release now keys | `body · chapter.day.release.now`, `mind · chapter.month.release.now` |
| "stayed with you" | 5 keys | `action · decade.grow.early.a`, `mind · chapter.year.grow.lived` |
| "pays its way" | 4 keys | `action · year.grow.b`, `expression · year.grow.b` |

- The domain frame means a page with three chapters shown reads up to nine sentences of one shape: "you [do] more this chapter [with X] than [with Y], [because Z]".
- Words outside the hedge list that do the same job, noted and not filed: "usually" (`mind · chapter.year.grow.now`), and "often" as a comparison in four keys (`action · chapter.month.release.coming`, `body · decade.grow.coming.b`, `mind · chapter.month.release.coming`, `expression · chapter_domain.Wealth.release`).

**5. One function at many stations says one thing many times. Not MAJOR; it follows from the keying.**
- L084 carries Body release in the Home Chapter, its three domain lines, the manual, the current decade, the Late Chapter and two years. The page says "give way" in eight forms: "you rarely give way first", "who gave way", "let someone else be right", "test of will", "give way in the small fights", "contest of wills", "letting minor points go", "giving ground first".
- L096 carries Action release at five stations: "say no", "one plan is finished", "finish one thing before the next", "take on fewer of the jobs".
- Count: 2 of my 10 pages. A3 and C fall to 2 to 2.5 on both.

**6. The repeated-line count (known and open).**
- Pages of my ten on which an UNDERNEATH or YEAR · LANDS key appears more than once: **2 of 10.**
  - L033: `land.year.frame.year` in 2027 and 2031. The same page has four Year-Gate landings in five years, all about older relatives.
  - L096: `land.year.frame.month` in 2027 and 2031.
- No ground key repeats on any of my ten pages.
- **My count of keys that need a `.b` variant: 32**, against the 56 on the open list.
  - Ground: all 20. A page shows up to four ground lines, and any relation and direction can fall on two of them.
  - Landings: 12, the six `frame` keys and the six `punish` keys (day, hour, month, month.late, year, year.late). In six consecutive years one gate branch meets two branches of its trine four years apart (三合, 半合), and two branches of a three-way punishment three years apart (寅巳申, 丑戌未).
  - Not needed: the 24 bind, clash, harm and repeat keys. Each gate branch has one partner for 六合, 六冲, 六害 and 自刑, and that partner comes once in twelve years, so the key cannot return inside the six years shown (三命通会 "论支元六合", "论冲击", "论六害").
  - This rests on the engine using the classical single-partner tables. If it does, the `.b` work is 32 lines, not 56.

**Each chapter as itself.** The four chapters hold under every function.
- Early: the first home, "children your age", "an older relative", "the grown-ups", school.
- Rising: work and study, friends who are peers, "managers, tutors and deadlines".
- Home: the household and a partner.
- Late: "the people after you" and "what you built".
- Where it slips: the domain lines are not gate-aware, so Career and Wealth appear on the Early Chapter (XR-001), and the Home Chapter states a partner as fact (XR-005).

**Tense families.**
- Lived lines are in the past tense everywhere, and each chapter frame fits its ages.
- Now lines are in the present perfect and present. Two serve too wide a span: "a first wage" (XR-019), and the adult `decade.*.now` on a child (XR-002).
- Coming lines use the present for the future ("From your late forties you live with…"), which reads as a scheduled future under the label. Every coming decade opens "This decade", so a page of six coming decades says "this decade" six times about six different decades.
- Early lines: all ten reached fit a child. "When you were small" overreaches on a decade to 18 (XR-018).
- Late lines: fit from 55 across all five functions. The people are friends, younger relatives and the people after you, with no parent named.
- Under-16 lines: the 20 chapter keys fit. "You slow down when an older relative sits with you until one plan is finished" is a good line for a reader of 12. Everything around them does not fit (pattern 2).

**The year and landing lines.**

| bond kind | reads as | holds at every gate |
|---|---|---|
| bind | drawing closer, committing | yes |
| clash | a sharp change | yes, softer at the Year Gate ("bend old arrangements", "a shift in an old tie") |
| punish | scrutiny, grinding friction | yes |
| harm | something cooling without a word | yes |
| frame | people gathering round a plan | yes |
| repeat | old ground come back | yes |

- Each gate reads as itself under every kind: older relatives or the family the reader came from (Year), work (Month), home and a partner (Day), the people after you (Hour).
- AM4 holds: no ", and you" and no "you feel" in any year or landing line.
- The faults are the event stated as the reader's act (XR-004) and the missing young variants (XR-003).

## 4 · The best and the worst

**Best**
1. `ENERGY action · decade.grow.lived.a` (L066, L082): "You learned to handle money, and it stayed handled." A plain fact about the reader that only this function could say, with a close a reader would keep.
2. `ENERGY order · chapter.day.grow.coming` (L089, L019): "You settle into it, and the relief surprises you." It names the feeling under the structure, which is the Pattern move.
3. `ENERGY order · chapter.hour.release.now` (L110): "You turn down the smaller claims and find a freedom in no longer having the final word." A cost and its open door in one sentence, and the exact mirror of the grow line.

**Weakest**
1. `ENERGY action · decade.release.now` on L096: "with money to manage and a household that leans on it … keep a clear count of what your life costs to run." Said to a reader of 12.
2. `TEMPLATED tpl_chapters · ground.feeds.release` (L033, L084, L096, L110): "You put the Wood down and it comes back, because the Water underneath keeps feeding it." Nobody would say it, and the reader has to decode what was put down.
3. `ENERGY order · decade.release.lived.b` (L110): "You talked things over with a friend who listened, and kept your own counsel." The idiom undoes the sentence before it.

## 5 · For other sections

**The engine**
- **L100, no current decade.** CLAIM: "You are in your Late Chapter, carrying Water, in an Earth decade." The page lists decades to "ages 66 to 75 · from 2012" and stops. The reader is 80. There is no DECADE Now, no DECADE · UNDERNEATH and no favours. AUDIT DATA: "Day Master Yang Water · male · Year Gate Fire over Earth · Month Gate Metal over Wood · Day Gate Water over Earth · Hour Gate Water over Wood."
- **Balanced pages, one element as "grow" in chapters and decades and "even" in years.**
  - L089: "The Late Chapter · coming · Earth, Action, grow" and both Earth decades as grow, against "YEAR 2028 · Earth, Action, even" and 2029. AUDIT DATA: "Day Master Yang Wood · female · Year Gate Water over Earth · Month Gate Wood over Fire · Day Gate Wood over Metal · Hour Gate Earth over Fire."
  - L082: "The Early Chapter · lived · Metal, Body, grow", "The Late Chapter · coming · Metal, Body, grow" and both Metal decades as grow, against "YEAR 2030 · Metal, Body, core_even" and 2031. AUDIT DATA: "Day Master Yang Metal · female · Year Gate Metal over Metal · Month Gate Water over Fire · Day Gate Metal over Water · Hour Gate Metal over Fire."
  - The reader is told "your chart takes to it gladly" and "at an even level for your chart" about the same energy.
- **No printed direction on my ten pages goes against the condition rule.**
- **Domain choice (L4)** gives Career and Wealth to the Early Chapter of a reader under 16 (XR-001). A resolver filter would fix most of it without new text.
- **M9** admits a decade of ages 9 to 18 as a child decade (L066, L084). The words "when you were small" then cover a reader of 18.
- **The `.b` table** (pattern 6): if clash, bind, harm and repeat cannot recur inside six years, the resolver needs `.b` only for frame and punish.

**Your Almanac**
- The landing lines are shared, so XR-003 and XR-004 apply to the Year page as they stand: a reader under 18 reads "at work" and "a partner" there too, and "You leave a role or a team you have outgrown this year, by your choice or by theirs" is a dated event on both surfaces.
- XR-007 ("a whole year", "a second year running") shows on the Year page in the same pairs.

**Layout**
- L033 (no birth hour): the page shows no Late Chapter heading and no note that it is closed. The decades from 46 to 75 sit under the Home Chapter with nothing to say why.
- A page with six year cards shows up to six landing lines of one sentence shape. The shorter view (N5 A) would help here more than new text.

**Day Master pages**
- Life Chapters has no line that ties a chapter to the Day Master's nature, and Yang and Yin read the same. If the reader comes from a Day Master page that named them, this page reads as written for someone else of the same condition. A single bridging line per Day Master above the first chapter would carry the person across. It would be a new ruling, so I only note it.

**Domains**
- "In Career," on a Late Chapter at 71 and 80 (L110, L100) meets Domains' own Career reading for a retired reader. The two should be read side by side for one such chart.
