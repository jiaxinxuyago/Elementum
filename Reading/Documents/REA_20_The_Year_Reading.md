# REA_20 · The Year Reading

| | |
|---|---|
| **Scope** | What a year says to one reader: the year's name (element and animal), how it meets the reader's chart, the domains it moves, its turning points, and its 卦象. The reasoning system from BaZi, the tiers, the voice, the tables and where the words live. |
| **Version** | 0.1 · 2026-12-02 (born on the owner's rulings of the day: ENG2 A, YR2 to YR5, YT1 to YT6, YD1, YD2). The rule is set. The words and most of the engine are not built yet (§9). |
| **Owner rulings** | ENG2 A: "for every year, we not only show the element, but also show the 12 animal zodiac for each year, make sure both the illustration and and reading contains the zodiac animal and the element. In addition, 卦象 reading for each year should also be added for advisor tiers but remained locked with teasers for other tiers. This year reading rule must be applied and documented in the associated documentation. A thorough reading and reasoning system from Bazi for this should be established." The later words are in §6 and in `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/01_RESEARCH_AND_RULINGS.md` §0b and §0d. |
| **Station** | `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json` (§8), built and gated by `Elementum_App/tools/build-year-content.mjs`, transcribed to `src/content/year.js`. |
| **Engine** | `Elementum_App/src/engine/almanac/yearSign.js`, `heluo.js`, `lunarNewYear.js` (built, wired to no page). The calendar is `DEV_01` §2.8. |
| **Record** | `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/` (the kickoff, the research with its sources, the samples, the rulings in the owner's words). |

## §1 · What the year reading is

A year is read for one person. It answers three questions in three tiers, and each tier is a complete reading of its own.

| Tier | The question | What is read |
|---|---|---|
| Free | How will this year feel for me? | The portrait: a line to repeat, how the year feels, how its energy meets the reader's own makeup, what the animal brings, how the year changes by season, a closing line, and one teaser for Seeker. |
| Seeker | What does it do in my life? | A line to repeat, the reactions between the year and the chart, the domains the year moves most, the turning points with dates, and one teaser for Advisor. Conclusions only. |
| Advisor | What is the year for the world, and for me inside it? | Everything above, the world's 卦象 with its reading of the year for everyone, the reader's own 卦象 for the year, the month ribbon and the decade strip. |

**Years by tier (YT5 A, YT6 A).** Free reads the year in progress. Seeker also reads the year before, in full and in the past tense, and the year after as a portrait only, from 1 July. Advisor reads all three in full with the 卦象.

**The year** is the 立春 year (`DEV_01` §2.8). The Lunar New Year is shown as one plain line beside the 立春 date (YR3 A) and no pillar depends on it.

## §2 · The name and the guardrail

The year is named by the element of its stem and the animal of its branch: 丙午 is the Fire Horse year. Sixty names. Both the painting and the words carry the element and the animal (ENG2 A). The name goes on every year the app lists.

**The animal is the year's sign and never the reader's (YR2 A, BIZ_07 pillar 1).** No reading names an animal for the reader. Where the year's branch meets the reader's birth-year branch, the reading speaks of the reader's first home and family.

## §3 · The reasoning system

The classics read a year stem first and branch second (三命通会 "岁用天元", 渊海子平 "岁君看干", 任铁樵 "然地支不可不究"). The element leads and the animal is the second voice. Every sentence of a year reading must trace to one of the eight layers below. The reader is shown the conclusion and never the layer.

| # | Layer | The rule | Engine |
|---|---|---|---|
| 1 | The year's energy | The stem's element, and the function it is for this reader (its ten god to the Day Master, as one of the five functions). | `readPeriod` (`energy.fn`) |
| 2 | The reader's makeup | How that energy sits in the chart: an energy the chart lacks, one that serves it, one it has too much of, or the core itself (`need`, `grow`, `heavy`, `even`, the three core states), read against the chart's dominance and band. | `energyState`, `buildEnergyChart` |
| 3 | What the animal carries | The branch's hidden stems (渊海子平 地支藏遁歌), the main one as a second function under the first, and whether the two agree. How the stem sits on its branch (matches, feeds, drains, presses, resists). | `yearSign().carries`, `groundRelation` |
| 4 | The reactions | The named patterns the year's ten god forms with the gods already in the chart and in the current decade (§3a). | `reactions` in `yearReactions.js` |
| 5 | Where the animal lands | The year's branch against the four gates: 合, 三合 and 半合, 冲, 刑, 害, and the same branch again. 破 is not read (任铁樵: "尤属不经，削之可也"). | `branchBonds` |
| 6 | The year and you | Four rare meetings read against the day pillar and the decade, as the 子平 books do: the year equals the day pillar, the year opposes the day pillar in stem and branch (天克地冲), the year equals the decade pillar (岁运并临), the year equals the birth-year pillar (真太岁). | `yearSign().meetings` |
| 7 | The stars | The stars the year's pillar brings that the chart does not already hold (天乙贵人, 将星, 空亡 and the rest of the Stars section's set). | `arrivingStars` |
| 8 | The turning points | The three months of the year that move this chart most: the month that doubles the year's branch, the month that clashes it, and the loudest month for the chart, each with its 节 dates. | `turningPoints` in `yearReactions.js` |

The folk 犯太岁 list by birth-year animal is not in 三命通会, 渊海子平 or 滴天髓 and is not used by name. Its branch cases are layer 5 on the first-home gate.

### §3a · The reactions (layer 4)

A reaction is read when the year's stem god meets a god that stands in the chart (a visible stem, or the main hidden stem of a branch) or in the current decade. Each is written twice where the Day Master's strength changes its meaning.

| The year brings | Meets in the chart | Classical name | The conclusion it gives |
|---|---|---|---|
| 七杀 | 食神 | 食神制杀 | the reader's own craft and pleasure take the heat out of pressure |
| 七杀 | 正印 or 偏印 | 杀印相生 | pressure turns into learning and standing |
| 七杀 | 羊刃, a strong Day Master | 羊刃驾杀 | strength meets its match and becomes command |
| 七杀 or 正官 | the other of the two, in chart or decade | 官杀混杂 | two authorities at once, and a choice between them |
| 七杀 or 正官 | 正财 or 偏财 | 财生官杀 | what was built is spent on the challenge |
| 正官 | 伤官 | 伤官见官 | the urge to speak out against the rule that binds |
| 正官 | 正印 or 偏印 | 官印相生 | duty brings trust and a place |
| 食神 | 偏印 | 枭神夺食 | overthinking takes the joy out of making |
| 食神 or 伤官 | 正财 or 偏财 | 食伤生财 | talent finds its market |
| 食神 | 七杀 | 食神制杀 | the reader gets the better of an old pressure |
| 伤官 | 正印 | 伤官配印 | a sharp voice gains a discipline |
| 正财 or 偏财 | 比肩 or 劫财 | 比劫夺财 | gains are shared, contested or lent away |
| 正财 or 偏财 | 正印 or 偏印 | 财坏印 | wanting more pulls against rest and study |
| 正财 or 偏财 | 食神 or 伤官 | 食伤生财 | effort turns into income |
| 正印 or 偏印 | 食神 | 枭神夺食 | caution quiets the reader's own voice |
| 正印 or 偏印 | 七杀 or 正官 | 杀印相生, 官印相生 | support arrives through the people above |
| 正印 or 偏印 | 正财 or 偏财 | 财坏印 | practical demands interrupt recovery |
| 比肩 or 劫财 | 正财 or 偏财 | 比劫夺财 | peers arrive, and so do rivals for the same prize |
| 比肩 or 劫财 | a weak Day Master | 比劫帮身 | allies give the reader their footing back |
| any | the year feeds an element the chart has too much of | (the element cycle) | where the year costs |

Sources: 子平真诠 and 滴天髓阐微 for the pattern names, 三命通会 卷二 for the year against the chart. This table is the rule, and `reactions` follows it. `tools/qa-heluo.mjs` pins the reference chart's Fire Horse year: 羊刃驾杀, 食神制杀, 杀印相生, 官杀混杂 (from the decade), 财生官杀, and the cost through Earth.

### §3b · From layers to domains

A domain is read when one of layers 1, 4, 5, 6 or 7 points at it: the year's function rules it (the Almanac's `RULING` table), a gate the animal lands on stands for it (`GATE_DOMAIN`), or an arriving star belongs to it. The Seeker reading shows the domains the year moves most, at most five, each as one paragraph that folds together everything that points there.

### §3c · The year's keywords and bars (the design director's, on the owner's metrics direction)

The owner, 2026-12-02: "A year can be measured in: Career, Health, Finance, Family, Love, etc. Year should also include 2-3 keywords that echos with what we have for each energy readings, for example, for a fire year for me (1995/04/29 18:00 Beijing), the year could mean leadership, motivation to me."

- **Keywords.** Three chips under the year's name: the energy-page bar names of the two characters the year brings (its stem, and its branch's main hidden stem, which are layers 1 and 3 above), then the name of the function. The Fire Horse year for a Yang Metal reader gives Leadership, Responsibility, Order. Rule and code: `periodKeywords` in `Elementum_App/src/engine/functionMetrics.js`, specified in `ComparativeAnalysis/Handoffs/2026-12-02-metrics/METRICS_SPEC.md`. They belong to the design director's session. The reading's paragraphs do not repeat them.
- **Bars.** The eight domains as bars read `readPeriod(...).domains` (`lvl`, `dir`). The year reading gives the year no levels of its own. It takes its domain paragraphs from the same sources (§3b), so a bar and a paragraph agree.

## §4 · The 卦象

Two are read, both for Advisor (YT4 B). Neither reading describes the figure or explains how it is found (owner: "we do not want any explanation on how the 卦象 looks, just show what it is and what it represents").

### §4a · The world's sign (YT2 A)

From 邵雍's 皇极经世 as it is commonly reconstructed: the sixty-year hexagram 鼎 opens on 甲子 1984, and the years walk the 先天 circle one hexagram a year, passing over 乾, 坤, 坎 and 离.

| Year | Pillar | Sign | Year | Pillar | Sign |
|---|---|---|---|---|---|
| 2024 | 甲辰 | 丰 | 2029 | 己酉 | 节 |
| 2025 | 乙巳 | 革 | 2030 | 庚戌 | 中孚 |
| 2026 | 丙午 | 同人 | 2031 | 辛亥 | 归妹 |
| 2027 | 丁未 | 临 | 2032 | 壬子 | 睽 |
| 2028 | 戊申 | 损 | | | |

Two published lists agree on every year from 2020 to 2032, and a Taiwan column names 同人 for 丙午 2026. The yearly step is a later popular reconstruction and no classical commentator was found for it. Lists diverge after 2043. The table is entered by hand for the years in scope and is not computed.

It is read with the age it stands in: 九紫离火运, 2024 to 2043.

**The reading** is how the year changes the world and what it is like for everyone (owner: "a higher-level, universal reading on how the year will impact the world and people as an entirety … Do a overall psychic prediction here and avoid concrete event predictions"). Ten short parts, the same for every reader: the sign, the mood, what comes to light, what ends, work and money, who gathers, who is heard, the body of the world, how the year turns, what it asks of you. It is written fresh for each year from three grounds, and each claim must stand on at least one: the hexagram's own judgment, image and lines in the 周易; the year's pillar and its age (the elements that rise and fall, the 纳音, the traditions attached to the pillar); and published readings of the year by BaZi and feng shui practitioners and by Western astrologers. No event, place, person, date or market is named.

### §4b · The reader's own hexagram (YT4 B)

By 河洛理数, from the eight characters. The method, its source (《河洛真数》, 1592), the worked examples used as tests, and the school choices are in the record §0 and §2a, and in `heluo.js`. In short: the pillars' numbers give a birth hexagram and its ruling line, each line rules six or nine years, and one line moves each year. It needs the birth hour. A reader without one has no hexagram of their own, and the card says so.

The reading is one paragraph for the hexagram and one for the reader's line (64 and 384 units), in the same voice as the rest: what this year is for the reader, drawn from the hexagram's own image, with no account of the figure.

## §5 · Sources

Classical: 三命通会 卷二 (论太岁, 总论岁运), 渊海子平 (论太岁吉凶, 地支藏遁歌), 滴天髓阐微 (岁运, 任铁樵 on 刑, 害 and 破), 子平真诠, 周易, 《河洛真数》 起例. Links and quoted passages: the record §2, §3.

Language: The Pattern (second person, present tense, no astrology words, one tension per passage, a permission at the end), CHANI and Co-Star (one line to repeat). Links: the record §0b.

Not verified: the wording of the 1632 《河洛理数》, the age of the five-fold 犯太岁 list, who fixed the 皇极 yearly step, a verbatim classical sentence for the 立春 year start. No YouTube, TikTok or Instagram transcript could be opened, and several well-known practitioners publish sign-by-sign pieces only.

## §6 · The voice

The owner's law for this section (2026-12-02): "The yearly reading should also be read as daily mantras and mean to be soft, personal, and sometimes inspirational and motivating, most importantly emotionally resonating. NO technical explanations." And: "Do not explain the technicalities and the system, only reveal the readings." And: "A year is a long time that could bring a lot of changes to a person. Dive deeper."

This sets aside, for the year reading only, the earlier line that a reading says how to use a period and never looks ahead. The year reading looks ahead, softly.

**Do**
1. Speak to "you", in the present tense, in plain statements.
2. Open each reading with a line to repeat: one clause, under twelve words, a vow or a permission.
3. Start from a line the reader feels seen by, then hold one tension per paragraph.
4. Name feelings and places in everyday words: sleep, shoulders, the table, the door.
5. Make the year the one that acts: it asks, brings, hands, softens.
6. Pair every hard thing with what eases it.
7. Show change across the year: the seasons, the turning points.
8. End each tier on a permission or an instruction the reader can keep.

**One topic, one titled paragraph (owner, 2026-12-02).** "Add subtitles on each topics you cover. Ie a new star covers a new topic such as a helper, mention it as a separate paragraph. Do not mingle all the content into one paragraph that the reader feels distracting to read." Every paragraph carries a subtitle in plain words and covers one topic. A reaction, a domain, a star, a meeting and a turning point are each a paragraph of their own. A star is never folded into a domain's paragraph. The subtitles are station units (`title.…`).

**Do not**
1. No stems, branches, ten gods, clashes or any mechanism in a sentence. The classical name of a reaction may stand beside a Seeker heading as a small mark, shown and never explained (YD2 A).
2. No concrete event, date of an outcome, sum of money, illness or break-up. The turning points give dates of a mood, never of an event.
3. No fate, destiny, lucky, fortune, verdict. No em dash, no semicolon, no italic, no hedges. The bans of REA_16 stand.
4. No paragraph of praise without friction, and no warning without a way through.
5. No animal for the reader (§2).

The approved exemplar is version 5 of the sample page, kept in the record: https://claude.ai/artifact/VGhDkRPtJqnrZpqhZe9fuu.

## §7 · The page

The design director lays out the Year page and paints the year signs. This document and its engine supply the data and the words. The data one year hands the page (`yearSign`, to be extended as the layers are built): the dates, the pillar, the element, the animal, the Lunar New Year, what the animal carries, the meetings, the reader's hexagram, and for each tier the resolved paragraphs in order. A line that does not fit a layout comes back to the words, not into the screen.

### §7a · Where each unit shows under the Beta 1 design (dev only, 2026-12-03)

This note says where the page shows each unit of this document. It changes no unit, no key and no rule. The page is built behind the dev-only design switch (`DP2` in `Elementum_App/src/designPass.js`) and is not on elementum.life until the owner releases the pass. The owner's rulings behind the layout are YC1 to YC4 and UI-A (DES_13 §5). The screen is described in DES_04 §10.

The Year page is a catalogue: the year switch (the year before, this year, the year after) and three tiles. Each tile opens its own reading, read page by page through the card reader, one topic to a page. The code is `Elementum_App/src/components/dashboard/almanac/AlmanacYearB2.jsx`, which places what `resolveYear` returns and writes no word. Every unit has exactly one home.

| Reading | Units, in the order they are read | Tier |
|---|---|---|
| **The energy** (tile: the year's name, "{Element} is your {Function}", the lift) | The head of the page carries the dates, the year's name, the function line and the three keywords of §3c. Then `mantra` with the lift and `feel` on one page. `makeup`. Any other Free unit the page does not know by name. | Free and up |
| | `react.*`, at most four. Any other Seeker unit that is not a star, a meeting, a domain or a landing. | Seeker and up |
| | `closing`, as the last line of the last of those pages. | Free and up |
| | `world` (the world's sign with its figure, then its parts, one to a page) and `own` (the reader's hexagram, its text and its line). | Advisor |
| | `teaseAdvisor` with the reader's own figure and name, and one button. | Seeker |
| | One lock line for what the year sets off, and the reader's own figure with one button. | Free |
| **The zodiac** (tile: the year's painting, "The zodiac · the {Animal}") | The head of the page carries the painting, the dates, the year's name and `lunar`. Then `animal`. `seasons`. | Free and up |
| | `star.*`, one to a page. `meet.*`. `turns`, the dated turning points. | Seeker and up |
| | The month ribbon and the decade (ten beads and what lies ahead). These are engine marks with no unit in this document. This year only. | Advisor |
| | One lock line for the stars and the turning points. | Free |
| **The measures** (tile: the six bars) | Six parts of life as six strokes in one box: Career, Wealth, Love, Family, Health, Mind (YC2, YC4 A). Then `teaseSeeker` for Free. | Free and up |
| | `domain.*`, strongest first, each under its own stroke. `land.*`. A closing line that names the parts also touched and the quiet ones. | Seeker and up |

**What changed from the page §3c describes.** The eight domain bars are six on the tile. Growth and Social are off the bars and are still read on the measures page when the year has a `domain.` unit for them. Whether that stays is open (YC5). The money part is named Wealth on the page (YC4 A). This document's own block titles are not changed by that ruling.

**In build, not on main.** A contents page for each of the three readings and a row that says where the reader is among its sections (LS3, owner 2026-12-03). This note is to be extended when it lands.

## §8 · Where the words will live

One station file, `TEMPLATED/tpl_year.json`, station first, with these key families. A unit that is written for one year carries the pillar in its key.

| Family | Key | Count |
|---|---|---|
| The subtitles | `title.<family>`, with the pillar or the star's id where the subtitle names it | about 40 |
| The line to repeat | `mantra.<pillar>.<function>.<state>` | about 23 a year |
| How the year feels | `feel.<pillar>.<function>.<state>` | about 23 a year |
| The reader's makeup | `makeup.<pillar>.<function>.<state>.<band>` | about 35 a year |
| What the animal brings | `animal.<pillar>.<landing or none>` | about 25 a year |
| The year by season | `seasons.<pillar>.<function>.<sign>` | about 15 a year |
| The reactions | `react.<name>.<strong or weak>` | about 40, once |
| The domains | `domain.<god>.<Domain>`, `domain.land.<kind>.<gate>`, `domain.star.<id>` | about 180, once |
| The turning points | `turn.<kind>.<sign>` | about 12, once |
| The year and you | `meet.<key>` | 4, once |
| The lunar line, the teasers | `lunar`, `tease.<tier>` | about 6 |
| The world's sign | `world.<pillar>.<part>` | 10 a year |
| The reader's hexagram | `hex.<number>`, `hex.<number>.<line>` | 448, once |

About 130 units a year and about 690 written once. The two years in scope come to about 950 units.

## §9 · Built and not built

Built (engine only, wired to no page): the year's dates and name, the Lunar New Year table, what the animal carries, the four meetings, the reactions of §3a, the turning points, the world's sign table, the reader's hexagram for a year, with their tests in `npm run check`.

Written (station, read by no page yet): the Fire Horse year's Free tier, 100 units (19 lines to repeat, 19 on how the year feels, 19 on the reader's makeup, 25 on what the Horse brings, 15 on the seasons, 3 closing lines), batch 1 of 2026-12-02, gated and voice-audit clean. Also written: the Seeker tier, 190 units used in every year (22 reactions each in two strengths with their subtitles, 30 domain paragraphs, 24 landings, 19 stars with subtitles, 9 turning points, the 4 rare meetings, the plain subtitles and two teasers), batch 2 of 2026-12-02. Also written: the Advisor tier for the Fire Horse year. The world's sign (Fellowship, ten titled parts, batch of 2026-12-02) and the reader's own sign for every hexagram (64 names, 64 sign paragraphs, 384 line paragraphs, batch 3), with a note for a reader with no birth hour. Also written: the Fire Goat year (丁未): its Free tier, 100 units, and its world reading, Approach (临). The Wood Snake year (乙巳) as a year already lived, in the past tense: its Free tier, 100 units, its world reading, Revolution (革), and the Seeker tier's 130 paragraphs turned into the past tense (units under the prefix `lived.`). The lunar year line. The station holds 1,190 units.

Built: `resolveYear` in `src/components/dashboard/almanac/yearResolve.js` joins the words to a chart, one titled paragraph per topic, at most four reactions. `tools/qa-year-coverage.mjs` (in `npm run check`) walks 1,620 charts through the Fire Horse year and fails on any missing unit.

Also built: `yearPlan(today, tier)` gives the years a tier reads and how deep (YT5 A, YT6 A). A lived year resolves its `lived.` units and shows no own sign. Coverage walks 4,860 charts across the three written years.

Not built: the page and its tier gates (the design director's, handed over in `ComparativeAnalysis/Handoffs/2026-12-02-year-reading/02_FOR_THE_DESIGN_DIRECTOR.md`), the own sign for a lived year, any year after 丁未. Nothing a reader sees has changed.

> **Since built on the dev build (2026-12-02 and 2026-12-03):** the page and its tier gates, behind the dev-only design switch. §7a says where each unit shows. Nothing a reader on elementum.life sees has changed.

## §10 · Log

| Date | Change | Ruling |
|---|---|---|
| 2026-12-02 | Born: the three tiers, the eight layers, the two 卦象, the voice, the key families | owner ENG2 A, YR2 A, YR3 A, YR4 A, YT1 A, YT2 A, YT3 A, YT4 B, YT5 A, YT6 A, YD1 A, YD2 A (2026-12-02) |
| 2026-12-03 | §3c: the year's keywords and domain bars recorded (built by the design director on the owner's metrics direction of 2026-12-02). The bars read the engine's domain levels | the design director's note, answered in the kickoff §7 |
| 2026-12-02 | One topic, one titled paragraph: every paragraph has a subtitle, and a star is a paragraph of its own | owner's feedback, 2026-12-02 (§6) |
| 2026-12-02 | No own sign for a lived year. At most four reactions. The 64 hexagram names accepted, 54 renamed The Younger Bride. The Earth Monkey year (2028) to be written in May 2027, before it opens on 1 July 2027 | owner, "Agreed on all five, go ahead" (record §0f) |
| 2026-12-03 | §7a: where each unit shows under the Beta 1 design (the year catalogue of three tiles and three readings, dev only). A note on §9. No unit, key or rule changed | owner YC1 to YC3, YC4 A, UI-A A (2026-12-03), recorded in DES_13 §5 |
