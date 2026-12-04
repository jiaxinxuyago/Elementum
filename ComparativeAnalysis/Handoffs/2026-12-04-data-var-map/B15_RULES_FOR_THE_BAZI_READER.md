# The day measures and the pair measures: the rules, for a BaZi reader to check

Backlog item B15. Written 2026-12-04 for the owner of Elementum. It serves the owner's rulings Q15 and Q14 of that day. Every rule below was read from the code as it stands on 2026-12-04, and every worked number was produced by running the app's own engine.

## To the reader

Elementum is an app that reads a person's BaZi chart (八字, 子平) in plain English. It draws twelve measures that no classical text gives as a number: five for one day in a person's life and seven for two people side by side. Each is worked out from the chart by a fixed rule. The rules were written by the app's builders. No practitioner has checked them. The owner has ruled that none of the twelve reaches the public site until one has. You are that check.

What is asked of you. For each measure, three questions:

- a. Is this a sound reading of the classics?
- b. Is any weight or threshold arbitrary?
- c. What would you change?

Each section adds the points the builders are least sure of under the same three letters.

How to answer. Answer by the number of the measure and the letter of the question, for example "3b". One word is enough where a rule is sound. Where it is not, write the rule as it should read and name the text or the school you rest on (子平真诠, 滴天髓, 渊海子平, 三命通会, 穷通宝鉴). Mark an answer "school" where good practitioners disagree, and "wrong" where the rule breaks a principle every school shares. The last section holds one question the owner asks you to settle between two rules the app holds today.

How a measure is shown. A level measure shows one of five levels, 1 the lowest and 5 the highest. A thread measure shows a place between two ends, and neither end is the better one. The person sees the name and the level. The person never sees the numbers below.

No code is needed to read this document. The code paths are in the appendix, for whoever applies your answers.

## What every measure borrows

Nine readings sit under the twelve measures. S1 to S4 are already in use across the public app. The same three questions apply to each: answer as "S3b".

S1. The chart. Four pillars by true solar time (真太阳时), the month from its 节, the year from 立春. A birth hour that is not known leaves the Hour pillar out of every rule.

S2. The share of each element (五行). Seat weights: 年干 0.05, 年支 0.05, 月干 0.15, 月支 0.40, 日支 0.20, 时干 0.10, 时支 0.05. The Day stem (日主) itself is not counted. A stem counts its weight times 1.30 when it is rooted (通根) in the branch of its own pillar, 1.15 when rooted in another branch, 0.85 with no root, and times a season factor from 0.6 to 1.3 set by the month branch. A branch's weight is split over its hidden stems (藏干): 0.6, 0.3 and 0.1 for 本气, 中气 and 余气. 子, 卯 and 酉 hold one stem at 1.0. 午 and 亥 hold two at 0.7 and 0.3. A combination (合) moves weight only when it truly transforms (合化): the two sit in neighbouring pillars, the month branch commands the new element, and no clash breaks the month branch. A full 三合 of three branches needs only the last of these. The five scores are shown as percents that add to 100.

S3. Strength (旺衰). Three tests. 得令, 4 points: the 本气 of the month branch is the Day Master's element or the element that feeds it. 得地, 2 points: a branch hides the Day Master's element and is not clashed (冲) by a heavier seat. 得势, 1 point: among the Year, Month and Hour stems, 比劫 and 印 outnumber the rest. 7 points is very strong, 5 or 6 strong, 3 or 4 balanced, 1 or 2 weak, 0 very weak. The app names three conditions: Overfueled (身强, 5 points or more), Balanced (中和, 3 or 4) and Underfueled (身弱, 2 or fewer). A chart of 3 or 4 points stays Balanced only when no element other than the Day Master's own holds 40 percent or more. With such an element it reads Overfueled when that element is 印, and Underfueled otherwise.

S4. What a chart grows and what it releases (喜忌), by 扶抑 alone. Overfueled: grow 食伤, 财 and 官杀, release 比劫 and 印. Underfueled: grow 印 and 比劫, release 食伤, 财 and 官杀. Balanced: grow two elements from a fixed table, which are 官杀 and 印 for every Day Master (庚 and 辛 grow Fire and Earth, 甲 and 乙 Metal and Water, 壬 and 癸 Earth and Metal, 丙 and 丁 Water and Wood, 戊 and 己 Wood and Fire), and release nothing. In every condition an element other than the Day Master's own that holds 40 percent or more is released (太过). No 调候, 通关, 从格 or 专旺 enters this reading.

S5. The lift of a day (the 喜忌 of 流日). The day's pillar counts as half its stem and half its branch, the branch split over its hidden stems by the weights of S2. Each element counts +1 when the chart grows it, -1 when the chart releases it, and 0 otherwise. The Day Master's own element counts -1 in an Overfueled chart, +1 in an Underfueled chart and 0 in a Balanced chart. The lift is the sum, from -1 to +1.

S6. How two branches stand (the tie). Each relation found adds to one value:

| Relation | Value |
|---|---|
| 六合 | +2 |
| 三合, any two branches of one trio | +1 |
| The same branch, other than 辰 午 酉 亥 | +0.5 |
| The same branch, one of 辰 午 酉 亥 (自刑) | 0 |
| 六冲 | -2 |
| 刑: 寅巳, 巳申, 寅申, 丑戌, 戌未, 丑未, 子卯 | -1 |
| 六害 | -1 |

Relations stack. 寅申 is 冲 and 刑, -3. 丑未 is 冲 and 刑, -3. 寅巳 is 刑 and 害, -2. 巳申 is 合 and 刑, +1. No 三会, 暗合 or 破 is read.

S7. 十二长生. The Day Master's stage on a branch, 阳顺阴逆: 甲 is born at 亥, 丙 and 戊 at 寅, 庚 at 巳, 壬 at 申, 乙 at 午, 丁 and 己 at 酉, 辛 at 子, 癸 at 卯. Each stage has a value: 帝旺 2, 临官 1.75, 冠带 1.25, 长生 1.25, 沐浴 0.25, 养 0.25, 衰 0, 胎 -0.25, 病 -0.75, 墓 -0.75, 死 -1.5, 绝 -1.75.

S8. The stars of a day (神煞), read on the day's stem and branch:

| Star | Read from | Table |
|---|---|---|
| 天乙贵人 | the Day stem | 甲戊庚 丑未, 乙己 子申, 丙丁 亥酉, 辛 寅午, 壬癸 卯巳 |
| 文昌 | the Day stem | 甲巳, 乙午, 丙申, 丁酉, 戊申, 己酉, 庚亥, 辛子, 壬寅, 癸卯 |
| 天德 | the Month branch | 寅丁, 卯申, 辰壬, 巳辛, 午亥, 未甲, 申癸, 酉寅, 戌丙, 亥乙, 子巳, 丑庚 |
| 月德 | the Month branch | 寅午戌 丙, 申子辰 壬, 亥卯未 甲, 巳酉丑 庚 |
| 桃花 | the Year branch and the Day branch | 申子辰 酉, 寅午戌 卯, 巳酉丑 午, 亥卯未 子 |
| 红鸾 | the Year branch | 子卯, 丑寅, 寅丑, 卯子, 辰亥, 巳戌, 午酉, 未申, 申未, 酉午, 戌巳, 亥辰 |
| 空亡 | the 旬 of the Day pillar | the two branches the 旬 leaves out |

S9. From a sum to a level. A level measure adds its parts into one sum. Four thresholds cut the sum into five levels. A sum at or above a threshold takes the higher level. "Spread" under each measure is how often each level came up, level 1 to level 5, measured on 2026-12-04 over 7,200 days of 300 charts for the day measures and 2,994 pairs for the pair measures.

## The two charts of the worked examples

Chart A, the reader of the app, called "you": born 1995-04-29 at 18:00 in Beijing. 乙亥 庚辰 庚寅 乙酉. 日主 庚, yang Metal. 得令 yes (辰, Earth feeds Metal). 得地 yes (酉). 得势 no (one 庚 against two 乙). 6 points: strong, Overfueled (身强). Shares: Earth 33, Wood 33, Metal 23, Water 6, Fire 5. It grows Water, Wood and Fire and releases Metal and Earth. 空亡: 午 and 未.

The day: 2026-12-04, 壬子. To 庚, 壬 is 食神 and the hidden 癸 is 伤官. 庚 on 子 is 死, value -1.5. Lift: Water in the stem and Water in the branch, and the chart grows Water, so +1.0. Ties: 子 with 寅 (Day) none, 0. 子 with 辰 (Month) 三合, +1. 子 with 亥 (Year) none, 0. Stars: 天德 and 月德 (a 辰 month gives 壬 for both) and 桃花 (the Year branch 亥 gives 子). The day is not in 空亡.

Chart B, the other person, called "them": born 1995-05-05 at 12:00 in Beijing. 乙亥 庚辰 丙申 甲午. 日主 丙, yang Fire. 得令 no. 得地 yes (午). 得势 yes (乙 and 甲 against 庚). 3 points: Balanced (中和). Shares: Earth 33, Metal 30, Wood 24, Water 10, Fire 3. It grows Water and Wood, by the table of S4.

## The five day measures

Each is worked out for one person and one day, from the day's pillar (流日) against the person's chart. In these five rules "the day's god" is the god (十神) of the day's stem to 日主. The month and the year in force (流月, 流年) and the decade (大运) are not read.

### 1. Drive

- On screen: "Drive", a level of 1 to 5.
- It claims to tell the person how much push they have on this day to start things and carry them through.
- Rule: the sum is the stage value of 日主 on the day's branch (S7) times 0.8, plus the lift (S5) times 1.0, minus 0.5 when the day's branch clashes (冲) the Day branch (日支), minus 0.5 when the day's branch is in the person's 空亡.
- Levels: 2 from -1.5, 3 from -0.6, 4 from 0.45, 5 from 1.5. Spread: 11, 24, 30, 25, 10 percent.
- Example: 死 gives -1.5 times 0.8, which is -1.2. The lift gives +1.0. No clash, no 空亡. Sum -0.2. Level 3.
- 1a. Is 十二长生 of 日主 on the branch of 流日 a sound base for a day's drive, and is 阳顺阴逆 the right method for the yin stems here?
- 1b. The twelve stage values, the 0.8 against the 1.0, and the two cuts of 0.5 are the builders' own. Which of them is arbitrary?
- 1c. What would you change? The example shows the tension: 日主 is at 死 and the day still reads level 3, because 食神 Water is welcome to a strong 庚.

### 2. Mood

- On screen: "Mood", a level of 1 to 5.
- It claims to tell the person how light or heavy their spirits run on this day.
- Rule: the sum is the tie (S6) of the day's branch with the Day branch times 0.6, with the Month branch times 0.3 and with the Year branch times 0.15. Plus the value of the day's god: 食神 +1, 正印 +0.8, 正财 +0.5, 正官 +0.4, 偏财 +0.3, 比肩 +0.2, 偏印 -0.3, 劫财 -0.5, 伤官 -0.7, 七杀 -1. Plus 0.5 when the day's stem combines with the Day stem (天干五合). Minus 0.5 when it clashes the Day stem (天干冲: 甲庚, 乙辛, 丙壬, 丁癸). Plus 0.4 for 天乙贵人. Plus 0.3 for 天德 or 月德, counted once. Plus the lift times 0.4.
- Levels: 2 from -1.3, 3 from -0.45, 4 from 0.45, 5 from 1.4. Spread: 9, 19, 29, 32, 12 percent.
- Example: Day tie 0. Month tie +1 times 0.3 is 0.3. Year tie 0. 食神 +1. No 五合, no 冲 of stems. 天德 and 月德 +0.3. Lift 1.0 times 0.4 is 0.4. Sum 2.0. Level 5.
- 2a. Is it sound to read mood from the god of the day's stem with one fixed value a god, whatever the chart welcomes? The 喜忌 of the chart enters only through the lift, at 0.4.
- 2b. The ten god values and the seat weights 0.6, 0.3 and 0.15 are the builders' own. The stem that combines with 日主 is always its 正财 or 正官, so that day is counted twice. The stem that clashes 日主 is 七杀 or 偏财 for eight Day Masters and does not exist for 戊 and 己. Which of these is arbitrary?
- 2c. What would you change?

### 3. Stamina

- On screen: "Stamina", a level of 1 to 5.
- It claims to tell the person how much their body holds on this day, rest against strain.
- Rule: the sum is the stage value (S7) times 0.5, plus the value of the day's god for the chart's condition (the table below), minus the strain, plus 0.5 for 天德 or 月德, minus 0.3 when the day's branch is in 空亡. The strain reads the day's branch against the Day branch, taken as the seat of the body: 冲 1.2, 刑 0.8, 害 0.5, 自刑 0.3. It adds 0.4 when the day's branch clashes the Month branch.

| The day's god | 正印 | 偏印 | 比肩 | 劫财 | 食神 | 伤官 | 正财 | 偏财 | 正官 | 七杀 |
|---|---|---|---|---|---|---|---|---|---|---|
| Overfueled (身强) | -0.2 | -0.3 | -0.3 | -0.4 | +0.8 | +0.5 | +0.3 | +0.3 | 0 | -0.5 |
| Balanced (中和) | +0.8 | +0.5 | +0.4 | +0.2 | +0.2 | -0.4 | -0.2 | -0.4 | -0.4 | -1 |
| Underfueled (身弱) | +1 | +0.7 | +0.6 | +0.4 | -0.3 | -0.7 | -0.5 | -0.6 | -0.6 | -1.2 |

- Levels: 2 from -1.3, 3 from -0.5, 4 from 0.35, 5 from 1.1. Spread: 14, 24, 34, 19, 9 percent.
- Example: 死 gives -1.5 times 0.5, which is -0.75. 食神 for an Overfueled chart +0.8. No strain. 天德 and 月德 +0.5. Not 空亡. Sum 0.55. Level 4.
- 3a. Is the Day branch the right seat for the body, and is it sound that a strong chart is rested by what spends it and a weak chart by what feeds it?
- 3b. The thirty values of the table and the five strain values are the builders' own. The Balanced row reads a 中和 chart as a mild weak chart. 七杀 strains every chart, a strong one too. Which is arbitrary?
- 3c. What would you change? Nothing here reads the element of an organ or the season.

### 4. Intimacy

- On screen: "Intimacy", a level of 1 to 5.
- It claims to tell the person how open this day is to closeness with a partner.
- Rule: the sum is the seat value, plus 1.5 when the day's stem combines with the Day stem (天干五合), minus 0.5 when it clashes it, plus 1 for 桃花, plus 0.8 for 红鸾, plus the value of the day's god: 正财 +0.5, 正官 +0.5, 偏财 +0.3, 七杀 +0.3, 食神 +0.3, 正印 0, 偏印 -0.1, 比肩 -0.1, 伤官 -0.2, 劫财 -0.5. The seat value reads the day's branch against the Day branch (日支, the partner's palace): 六合 +2, 三合 +1, the same branch +0.3, 冲 -2, 刑 -1, 害 -1.3, 自刑 -0.4.
- Levels: 2 from -1.5, 3 from -0.3, 4 from 0.75, 5 from 1.5. Spread: 10, 13, 37, 21, 19 percent.
- Example: seat 0. No 五合. 桃花 +1. No 红鸾. 食神 +0.3. Sum 1.3. Level 4.
- 4a. Is this a sound reading of 夫妻宫 and of the partner stars? The rule does not read gender: 财 and 官 count the same for a man and a woman.
- 4b. 害 on the Day branch weighs more than 刑 here (1.3 against 1), and the 五合 of stems (1.5) weighs close to the 六合 of branches (2). Which weight is arbitrary?
- 4c. What would you change? 天喜 is not read. 桃花 is read from the Year branch and the Day branch alike.

### 5. Instinct vs Intellect

- On screen: "Instinct vs Intellect", a thread with five places between the two ends. Places 1 and 2 read "Leans Instinct", place 3 "Between the two", places 4 and 5 "Leans Intellect".
- It claims to tell the person whether they act on quick instinct or on measured thought on this day.
- Rule: the ten gods are split into two sides. Measured, +1: 正印, 食神, 正官, 正财, 比肩. Quick, -1: 偏印, 伤官, 七杀, 偏财, 劫财. The sum is the side of the day's god times 1.0, plus the side of the hidden stems of the day's branch (their average by the weights of S2) times 0.8, plus the lean of the person's own chart times 0.4, plus 0.5 when the day's branch is 文昌. The lean is the average side over the natal Year, Month and Hour stems (weight 1 each) and every hidden stem of the four branches (by the weights of S2). The Day stem is not counted.
- Places: 1 at -1.2 or below, 2 at -0.4 or below, 3 between -0.4 and 0.4, 4 below 1.2, 5 from 1.2. Spread: 22, 15, 28, 13, 23 percent.
- Example: 食神 is measured, +1.0. The hidden 癸 is 伤官, quick, -1 times 0.8 is -0.8. The natal lean is +1.0 over a weight of 7, which is 0.14, times 0.4 is 0.06. No 文昌. Sum 0.26. Place 3, "Between the two".
- 5a. Is the split of the ten gods into 正 and 偏 a sound base for measured against quick? 食神 and 比肩 are placed with the 正 gods, 伤官 and 劫财 with the 偏 gods.
- 5b. The weights 1.0, 0.8, 0.4 and 0.5 are the builders' own. 文昌 pushes toward Intellect only. Which is arbitrary?
- 5c. What would you change? One point to judge: 偏印 is placed on the Instinct side, and many read it as the star of unusual study.

## The seven pair measures

Each is worked out from two whole charts, in the manner of 合婚. The app shows the same seven for any person the reader adds. The rules read neither gender nor the kind of bond, so a partner and a friend are measured alike.

Four terms used below. Feeds: one Day Master element generates (生) the other. Checks: one Day Master element controls (克) the other. Supply: the percent of one chart's element shares (S2) that sits in the elements the other chart grows (S4). Mutual: the mean of the two supplies.

The facts of the example pair, A with B: 庚 and 丙, Fire checks Metal, so their element checks yours. Both are yang. The Day stems do not combine. Ties of the same seats: Year 亥 with 亥, 自刑, 0. Month 辰 with 辰, 自刑, 0. Day 寅 with 申, 冲 and 刑, -3. Hour 酉 with 午, none, 0. Supply: B carries for A Wood 24, Water 10 and Fire 3, which is 37. A carries for B Wood 33 and Water 6, which is 39. Mutual 38.

### 6. Chemistry

- On screen: "Chemistry", a level of 1 to 5.
- It claims to tell the two how strong the pull between them is.
- Rule: the sum is 3 when the two Day stems combine (天干五合), or else 1.5 when one element checks the other (each is then the other's 财 or 官). Plus 1 when the two Day Masters are of opposite polarity (阴阳). Plus 桃花: 1 when the other's Day branch or Year branch is the 桃花 of your Day branch or Year branch, and 1 for the same the other way, the two together capped at 1.5. Minus 0.5 when both have the same Day stem.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 2.5, 5 from 3.5. Spread: 18, 23, 27, 16, 15 percent.
- Example: no 五合. Fire checks Metal, 1.5. Both yang, 0. No 桃花 between them (A's are 卯 and 子, B's are 酉 and 子, and neither sits in the other's Day or Year branch). Sum 1.5. Level 3.
- 6a. Is 天干五合 of the two Day stems, then 克 between the two elements, a sound base for attraction?
- 6b. The values 3, 1.5, 1, the cap of 1.5 and the cut of 0.5 are the builders' own. Which is arbitrary?
- 6c. What would you change? B's 桃花 branch 酉 sits in A's Hour branch and is not read, because only the Day branch and the Year branch of the other person are searched.

### 7. Comfort

- On screen: "Comfort", a level of 1 to 5.
- It claims to tell the two how naturally they get on.
- Rule: the sum is 2 when one element feeds the other, 1.5 when the two are the same element, 0 when one checks the other. Plus the tie (S6) of the two Year branches times 0.75. Plus 0.5 when the two Day Masters share a polarity.
- Levels: 2 from 0, 3 from 1, 4 from 2, 5 from 3. Spread: 10, 29, 16, 37, 8 percent.
- Example: Fire checks Metal, 0. Year tie 0. Both yang, +0.5. Sum 0.5. Level 2.
- 7a. Is it sound that 生 between two Day Masters reads as more ease than 比和, and 克 as none?
- 7b. The Year branch is read as the outer, social self, at 0.75. Level 1 needs a sum below 0, which only a 冲, 刑 or 害 of the Year branches gives. Which is arbitrary?
- 7c. What would you change?

### 8. Trust

- On screen: "Trust", a level of 1 to 5.
- It claims to tell the two how the bond holds at close range, at home.
- Rule: the sum starts at 1.5. The tie (S6) of the two Day branches (日支) is added: a tie above zero counts as its value plus 1, a tie below zero counts as its value. Plus 1 when the two Day stems combine. Plus 0.5 when the mutual supply is 45 or more.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 3, 5 from 4. Spread: 9, 9, 48, 17, 16 percent.
- Example: 1.5. The Day branches 寅 and 申 are 冲 and 刑, -3. No 五合. Mutual 38, under 45. Sum -1.5. Level 1.
- 8a. Is the pair of Day branches the right place to read trust between two people?
- 8b. With no relation between the two Day branches and no 五合 of the Day stems the measure reads level 3, which is close to half of all pairs. 冲 alone gives level 1. 刑 or 害 alone gives level 2. Which is arbitrary?
- 8c. What would you change?

### 9. Growth

- On screen: "Growth", a level of 1 to 5.
- It claims to tell the two how much each helps the other grow.
- Rule: the sum is the supply points, plus the tie (S6) of the two Month branches times 0.75, plus 0.5 when one element feeds the other. Supply points by the mutual supply: 3 from 55, 2.5 from 45, 2 from 35, 1 from 25, 0.5 from 15, 0 below 15.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 2.5, 5 from 3.5. Spread: 9, 21, 18, 29, 23 percent.
- Example: mutual 38 gives 2 points. Month tie 0. No feeding. Sum 2. Level 3.
- 9a. Is 喜用互补, measured as the share of one chart that sits in the elements the other grows, a sound reading of the classics?
- 9b. The six steps of the supply points and the Month branch at 0.75 are the builders' own. Which is arbitrary?
- 9c. What would you change? The supply counts element shares only. It does not ask whether the stem that carries the element is exposed (透干), rooted or clashed.

### 10. Lasting

- On screen: "Lasting", a level of 1 to 5.
- It claims to tell the two how the bond holds over the years.
- Rule: the sum starts at 1.5. Plus the ties (S6) of every same seat, Year with Year, Month with Month, Day with Day and Hour with Hour, added together and times 0.5. The Hour is left out when either hour is not known. Plus 0.75 for each of the two charts that the pair makes more even. Minus 1 when two or more seats clash (冲). A chart is made more even when the two charts' element shares, averaged, lie closer together than its own: the gap between the highest and the lowest share is smaller.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 3, 5 from 4. Spread: 4, 7, 40, 31, 18 percent.
- Example: 1.5. The ties add to -3, times 0.5 is -1.5. The gap is 28 in A, 30 in B and 29 averaged, so B alone is made more even, +0.75. One clash, no cut. Sum 0.75. Level 2.
- 10a. Is it sound to read only the same seats of the two charts against each other, and not Day with Year or Day with Month?
- 10b. The half weight of a tie, the 0.75 and the cut for two clashes are the builders' own. Levels 1 and 2 together hold 11 percent of pairs. Which is arbitrary?
- 10c. What would you change? The decades (大运) of the two people are not read, so the measure does not move with time.

### 11. Who gives

- On screen: "Who gives", a thread from "You" to "Them" with five places.
- It claims to tell the two whose chart carries more of what the other needs.
- Rule: take the supply you carry for them, less the supply they carry for you, in percent points. 20 or more is place 1, clearly You. 8 or more is place 2. Between -8 and 8 is place 3, even. -8 or below is place 4. -20 or below is place 5, clearly Them.
- Spread: 27, 14, 20, 13, 27 percent.
- Example: 39 less 37 is 2. Place 3, even.
- 11a. Is the one who carries the other's 喜用 soundly read as the one who gives?
- 11b. The thresholds 8 and 20 are the builders' own. More than half of all pairs land on an end place. Is that arbitrary?
- 11c. What would you change?

### 12. Who leads

- On screen: "Who leads", a thread from "You" to "Them" with five places.
- It claims to tell the two who sets the direction between them.
- Rule: the sum is +14 when your Day Master element checks theirs and -14 when theirs checks yours. Plus half the gap in fuel, yours less theirs, where fuel is the percent share of the Day Master's own element and of the element that feeds it (比劫 and 印 together, by S2). Plus 3 when you are yang and they are yin, minus 3 the other way. 15 or more is place 1, clearly You. 6 or more is place 2. Between -6 and 6 is place 3, even. -6 or below is place 4. -15 or below is place 5, clearly Them.
- Spread: 23, 15, 22, 17, 23 percent.
- Example: their Fire checks your Metal, -14. Fuel is 56 for A (Metal 23, Earth 33) and 27 for B (Fire 3, Wood 24). Half the gap is +14.5. Both yang, 0. Sum 0.5. Place 3, even.
- 12a. Is it sound that the one whose element 克 the other leads, and that the stronger chart leads?
- 12b. The 14, the half weight of the fuel gap, the 3 for yang over yin and the thresholds 6 and 15 are the builders' own. Which is arbitrary?
- 12c. What would you change? Yang over yin gives the lead to a polarity. The rule does not read gender.

### The number in the ring

The pair also shows one number in a ring. It is not a thirteenth rule. It starts at 50 and adds 2 for every level above the first on each of the five level measures (6 to 10). Five measures at level 1 give 50. Five at level 5 give 90. The two threads do not move it. In the example the levels are 3, 2, 1, 3 and 2, which gives 62.

- Ra. Is one number for two people a sound thing to show?
- Rb. The five measures weigh the same and the floor is 50. Is that arbitrary?
- Rc. What would you change?

## The last question, from the owner (Q14)

A Balanced chart (中和) meets a period whose stem is of the Day Master's own element: a 比肩 or 劫财 decade, year, month or day. The app holds two rules for which side that period is on, and they disagree.

Rule one, for a decade (大运). A decade is read by the element of its stem. It is helping when that element is one the chart grows. When it is the Day Master's own element, it is helping only in an Underfueled chart (身弱) and heavy in an Overfueled chart (身强) and in a Balanced chart (中和). Any other element is heavy when the chart releases it and helping when it does not. So for a Balanced chart a decade of its own element reads heavy. This rule picks the heavy or the helping line of a decade on the pages of the parts of life (Career, Wealth, Love and the rest).

Rule two, for a day, a month or a year (流日, 流月, 流年). The period is read by the element of its stem. The chart gives each element a sign: +1 to grow, -1 to release, 0 for neither. The Day Master's own element is -1 in an Overfueled chart, +1 in an Underfueled chart and 0 in a Balanced chart. The period is helping when the sign is 0 or above and heavy when it is below 0. So for a Balanced chart a day, month or year of its own element reads helping. This rule marks the three parts of life the period's god rules as opened or as tested.

One more place agrees with rule two. The Life Chapters reading of a decade takes the same sign and reads 0 with the grow side.

Chart B of the examples is such a chart: 丙, Balanced, with Fire at 3 percent of its shares. A 丙 or 丁 decade reads heavy for it under rule one, and a 丙 or 丁 year reads helping under rule two.

- Q14a. Which rule is right for a 中和 chart: heavy, as rule one has it, or helping, as rule two has it?
- Q14b. Or is neither right? Say what the reading should rest on (for example the real 用神 of the chart, the season, or whether 比劫 breaks 财), and whether a decade and a year should be read by one rule.
- Q14c. Should a period be read by its stem alone, as both rules do, or by its stem and its branch?

## Appendix: the code paths, for whoever applies the answers

All paths are under `Elementum_App/src/`. Line numbers are those of 2026-12-04.

| What | Where |
|---|---|
| The five day measures | `engine/dayMetrics.js`. Stage table `STAGE_V` line 59. God tables `MOOD_GOD` 77, `BODY_GOD` 79 to 83, `CLOSE_GOD` 84, `MIND_SIDE` 86. Sums: Drive 112, Mood 116 to 117, Stamina 121 to 123, Intimacy 129 to 130, Instinct vs Intellect 135 to 145. Thresholds 153 to 156 |
| The seven pair measures | `engine/compatMetrics.js`. Comfort 113, Growth 116 to 118, Chemistry 121 to 124, Trust 128, Lasting 131 to 137, Who gives 140 to 141, Who leads 146 to 151 and `LEAD_STEPS` 180. Thresholds 157 to 161. Supply, function `supply` 85 to 90 |
| The number in the ring | `engine/compatMetrics.js`, `ringNumber`, lines 169 to 176 |
| S2, element shares | `engine/calculator.js`: `POS_WEIGHTS` 186, `getRootMod` 188, `SEASONAL_PHASE` 170, `HIDDEN_STEMS` 154, `computeElementComposition` 202, `applyBondModifiers` 241. Percents: `engine/buildEnergyChart.js` `roundTo100` |
| S3, strength and condition | `engine/calculator.js` `computeDMStrength` 351 to 393, `getEnergyBand` 404. `engine/energyRoles.js` `resolveBand` |
| S4, grow and release | `engine/energyRoles.js` `classifyEnergyRoles`, `BAND_FAVOR`. `engine/calculator.js` `CATALYST_MAP` 396. The signs: `engine/almanac/index.js` `almanacContext` 103 to 120 |
| S5, the lift | `engine/almanac/index.js` `energyMix` 131, `liftOf` 138 |
| S6, the tie of two branches | `engine/compatMetrics.js` `branchTie` 68 to 78 |
| S7, 十二长生 | `engine/dayMetrics.js` `lifeStage` 70 to 74, `BORN_AT` 56 |
| S8, the stars | `engine/depth/stars.js` `STARS`, `arrivingStars` 113, `voidOf` |
| The ten gods | `engine/calculator.js` `getTenGod` 103 |
| The tests that lock the levels | `tools/qa-measures-spread.mjs` and `tools/qa-golden/measures.json`. A changed weight or threshold fails there until the golden set is blessed again |
| Q14, rule one | `components/reading/domainsResolve.js` `decadePole`, lines 75 to 82 (the rule and its comment). Called at line 131 and at `components/reading/depthResolve.js` line 88 |
| Q14, rule two | `engine/almanac/index.js` line 225 (`pole`), with the sign set at line 111. Read at `components/dashboard/almanac/almanacResolve.js` lines 104 and 118 |
| Q14, the place that agrees with rule two | `components/reading/chaptersResolve.js` line 55 |

The worked examples were produced by a node script that imports the engine: `calculateBaziChart` for the two charts (Beijing, clock time), `dayMetrics(chart, { date: '2026-12-04', birthDate: '1995-04-29' })` and `compatMetrics(chartA, chartB)`. The pair result does not change with the gender given to either chart.

Could not be confirmed. The claim sentences ("It claims to tell") are the builders' reading of each measure's name and of the comments in the two files. No line of the app states them to the person yet, because the lines of the measures are not written.
