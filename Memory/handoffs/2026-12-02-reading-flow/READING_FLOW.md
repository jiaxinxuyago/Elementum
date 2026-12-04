# The reading flow: one page, one job

> **From:** the design director (session_01YXTNNT8DuewSUcaXr48n1b), 2026-12-02. **State:** the Almanac is rebuilt to these rules on the dev build. The other features are diagnosed here and not yet changed. The owner's words are in `ComparativeAnalysis/Handoffs/2026-11-29-pre-beta/DESIGN_PASS_PLAN.md` (UX, UX-R5).

## 1 · The rules (the owner's, 2026-12-02)

- **UX-R1.** The reading about the person comes first and speaks to them. A reading page does not explain the BaZi system, decode the chart or give the reasoning behind a line.
- **UX-R2.** At most two data marks in view at one time. A set of five to eight is cut to the ones that matter.
- **UX-R3.** One page at a time, each with one job. Each page leaves a reason to tap on.
- **UX-R4.** Free: a personal portrait of at least two paragraphs, two thirds of a phone screen, and one teaser. Seeker: the period's energy, then the parts of life it touches most, read through the ten gods, the clashes and the stars, given as conclusions only.
- **UX-R5.** A technical reading is kept. The general part is a Codex entry. The part read from this chart is Advisor content. A reading page carries a door to each.

## 2 · What other products do (research, 2026-12-02)

Gathered by a research sub-agent from public pages. "Sourced" means the page was opened.

| Pattern | Seen in | Source |
|---|---|---|
| One plain theme first, short lists second, no scores on the first screen | Co-Star | screensdesign.com/showcase/costar-personalized-astrology |
| A card titled as a feeling, a free summary, one "go deeper" button | The Pattern | screensdesign.com/showcase/the-pattern |
| At most three scores on top, the contributors behind a tap | Oura | support.ouraring.com/hc/en-us/articles/360057791533 |
| "Today" as an edited front page with one thing to focus on | Oura | ouraring.com/blog/new-oura-app-experience |
| No more than two levels of disclosure, and an obvious way forward | Nielsen Norman Group | nngroup.com/articles/progressive-disclosure |
| Tap-through pages of about 280 characters, each pulling to the next | Google's story guidance | developers.google.com/search/docs/appearance/web-stories-creation-best-practices |
| A finite, counted set with a visible end | Blinkist, Duolingo | search excerpts only |
| One recommended next step, not a menu | Headspace (course starts 31% to 63%) | irrationallabs.com/case-studies/headspace-doubled-course-starts |
| The free tier is a real, lasting portrait. Depth is what is sold | TimePassages, CHANI | App Store listings (excerpts) |
| The paywall sits on the locked item, at the moment of intent | The Pattern, RevenueCat | revenuecat.com/blog/growth/freemium-tier-design |

Numbers to design against: about 280 characters a tap-through page (Google), three to six items held in mind (NN/g, chunking), 57% of viewing time above the fold and 74% in the first two screens (NN/g, desktop, 2018), three scores at once at most (Oura, WHOOP, Apple rings). No source gives a words-per-card figure for reading apps. 40 to 60 words a card is an estimate.

Not to copy: a long quiz into a paywall before any value (Nebula), six metrics on one home screen (WHOOP, called "daunting" by a reviewer), cues so quiet they vanish (a Pratt critique of Co-Star), auto-advancing timers and streak pressure.

Not verified: Co-Star's current first screen, The Pattern's words per card, CHANI's and Nebula's daily screens, Spotify Wrapped's slide count.

## 3 · How crowded each page was (measured on the dev build, golden chart, 390x844)

The most data marks and the most words a reader faces in one view.

| Page | Marks in one view | Words in one view | Note |
|---|---|---|---|
| Almanac, day | 10 | 138 | rebuilt, see section 4 |
| Almanac, month | 9 | 134 | rebuilt |
| Almanac, year (one-page view) | 9 | 340 | measures cut to two. Still 31 cards for Advisor |
| Compatibility reveal | 7 | 61 | not yet changed |
| Energy page, first card | 5 | 81 to 145 | not yet changed |
| Domain page, first card | 4 | 91 | not yet changed |
| Almanac hub | 2 | 84 | within the rule |
| Your reading hub, Guidance hub, Life Chapters, Stars, Blueprint cards | 0 to 2 | 45 to 117 | within the rule |

## 4 · The Almanac, rebuilt (dev only)

Each page reads one card at a time. After the rebuild no card carries more than two marks, and a Day card holds 65 to 89 words.

**Day.** 1 Today: the lift (one mark), what happens to you today, the advice. 2 Where today lands in your life: the two parts it touches most, one stroke each, with what to lean into. The other six are named in one line and not drawn. 3 This week. 4 Days to plan around (Advisor). 5 Behind this reading: two doors.

**Month.** 1 The lift, what the month brings (Seeker), the advice. 2 The two parts of life it touches most. 3 Behind this reading.

**Year.** The year reading as before, with the lift on the first card, the eight bars cut to two, and the Codex door at the end.

**The two doors (UX-R5).** "How today was read from your chart" opens the Advisor layer in place: the energy and the energy under it, where it lands on the gates, the five energies. The other tiers see it locked with one line. "The terms, in the Codex" opens the Codex at the entry that fits the day: clashes and combinations, Void days, or the five elements.

**Moved to the Advisor layer:** the energy rows and the function names, the line under the energy, the map of the gates and its clause, the five energies with what the period adds, the season card.

**Card counts:** Day 3 (Free), 5 (Seeker), 5 (Advisor). Month 3. Year 9 (Free), 20 (Seeker), 31 (Advisor).

## 5 · Content this needs, for the coordinator

The layout stopped showing the decoding lines. It did not rewrite any. Three things are missing or wrong in the words themselves:

1. **A Free portrait for a day and for a month.** A Free reader of the Month page now gets a headline, three keywords, the lift and one line of advice. A Free reader of the Day page also gets what happens today. Neither has the two personal paragraphs the owner asks for (UX-R4). The year reading is the model.
2. **Energy lines that open by decoding.** `tpl_almanac` energy lines begin with the system and end with the person, for example "Metal brings more Body, the energy you are made of, when it weighs on you. You take on more than your share, while the people near you carry the extra load." They now sit in the Advisor layer. If the second sentence is to be read by everyone, the line needs to stand without the first.
3. **Landing clauses and quiet days.** "The day's Earth strikes the Earth in your Month Gate, which stands for your work." is in the Advisor layer. "Nothing touches your gates, and the time is yours to spend." is still shown to everyone on a quiet day and names the gates.

## 6 · Proposed for the other features (not built, for the owner's ruling)

- **Compatibility reveal (7 marks):** the number, then the two measures that say most (the strongest and the one that takes work). The other four inside the reading, one a card.
- **Energy page (5 marks on the first card):** the three keywords and the two character bars on the first card. The style bar and what the chart asks on the next.
- **Domain page (4 marks):** Weight and This year on the first card. How it comes with the reading.
- **Year page (31 cards for Advisor):** four chapters with their own counted sets: your year, in depth, your turning points, the two signs.
- **The same two doors** on every reading that has a technical layer: energy pages, the Blueprint, Stars.

## 7 · The card kinds

| Kind | Holds | Marks |
|---|---|---|
| Glance | a headline, one mark, one line to act on | 1 |
| Story | one titled paragraph, a painting if the page has one | 0 |
| Measure | one or two marks, each with one line | 2 at most |
| List | dated items | 0 or 1 |
| Door | one teaser and one button, or the two doors behind a reading | 0 |

A page alternates story and measure cards and ends on a door.
