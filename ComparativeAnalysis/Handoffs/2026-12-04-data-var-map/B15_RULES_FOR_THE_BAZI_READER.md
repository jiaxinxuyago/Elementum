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

Nine readings sit under the twelve measures. S2, S3, S4, the lift of S5 and the star tables of S8 are in use on the public site today, as written here. S1 is in use there in an older form, told under S1. S6, S7 and S9 serve the twelve measures only. The same three questions apply to each: answer as "S3b". Where a reading has a question of its own, it follows the reading under the next letter.

S1. The chart. Four pillars, the month from its 节 and the year from 立春, each taken at its exact instant. A birth hour that is not known leaves the Hour pillar out of every rule.

The birth time is the clock time of the birthplace corrected for longitude only, 4 minutes a degree. No equation of time (均时差) is applied. The code calls the result 真太阳时. In the strict sense it is 平太阳时.

The birth day turns at 23:00 of that solar time. 子时 is not split into 早子时 and 晚子时: a birth from 23:00 takes the pillar of the next day, and its Hour stem follows that day.

The day being measured (流日) turns at midnight on the person's clock, with no correction for longitude.

On the public site today an older form runs: the same longitude correction, with every clock taken as Beijing time (UTC+8) and the date left as it is when the correction crosses midnight. The form above runs on the development link and reaches the public site with the next release.

- S1d. Is a correction for longitude with no 均时差 sound, or must the equation of time be added?
- S1e. Is 23:00 the right turn of the birth day, with 子时 not split?
- S1f. The birth day turns at 23:00 and the measured day at midnight. Should the two turn at the same hour?

S2. The share of each element (五行). Seat weights: 年干 0.05, 年支 0.05, 月干 0.15, 月支 0.40, 日支 0.20, 时干 0.10, 时支 0.05. The Day stem (日主) itself is not counted. A stem counts its weight times a root factor times the season factor of its element. The root factor is 1.30 when the stem is rooted (通根) in the branch of its own pillar, 1.15 when rooted in another branch, 0.85 with no root. A branch's weight is split over its hidden stems (藏干): 0.6, 0.3 and 0.1 for 本气, 中气 and 余气. 子, 卯 and 酉 hold one stem at 1.0. 午 and 亥 hold two at 0.7 and 0.3. Each hidden stem's part is also multiplied by the season factor of its element. The season factor is set by the month branch:

| Month branch | Wood | Fire | Earth | Metal | Water |
|---|---|---|---|---|---|
| 寅, 卯 | 1.3 | 1.1 | 0.6 | 0.7 | 0.9 |
| 辰 | 0.8 | 0.9 | 1.3 | 1.1 | 0.8 |
| 巳, 午 | 0.9 | 1.3 | 1.1 | 0.6 | 0.7 |
| 未 | 0.7 | 1.0 | 1.3 | 0.9 | 0.6 |
| 申, 酉 | 0.6 | 0.7 | 0.9 | 1.3 | 1.1 |
| 戌 | 0.6 | 0.8 | 1.3 | 1.2 | 0.8 |
| 亥, 子 | 1.1 | 0.6 | 0.7 | 0.9 | 1.3 |
| 丑 | 0.9 | 0.6 | 1.3 | 1.0 | 0.9 |

A combination (合) moves weight only when it truly transforms (合化). 天干五合 and 地支六合 transform when the two sit in neighbouring pillars, the 本气 of the month branch is the new element, and no clash (冲) breaks the month branch. 80 percent of what each of the two holds in other elements then moves to the new element. The Day stem can be one of the two, and its own weight is never counted. Two branches of a 三合 trio (半合 or 拱合) transform on the same three conditions and move 55 percent. A full 三合 of three branches needs only that no clash breaks the month branch, and moves 90 percent. The new element: 甲己 Earth, 乙庚 Metal, 丙辛 Water, 丁壬 Wood, 戊癸 Fire. 子丑 Earth, 寅亥 Wood, 卯戌 Fire, 辰酉 Metal, 巳申 Water, 午未 Earth. 寅午戌 Fire, 申子辰 Water, 亥卯未 Wood, 巳酉丑 Metal.

When a stem or a branch of a transforming pair stands in two pillars, the code moves one of them only: the first pillar that holds that letter, counted from the Year. That pillar is not always the one beside its partner, and the other pillar with the same letter never moves. A stem that has the same letter as the Day stem is not moved at all. Example, an invented set of pillars: 乙未 癸未 辛亥 辛卯, a full 亥卯未 with 未 in the Year and in the Month. The code moves the Year 未 (weight 0.05), 亥 and 卯, and leaves the Month 未 (weight 0.40): Wood comes to 30.8 percent and Earth to 34.9. With both 未 moved, Wood comes to 73.8 percent and Earth to 3.9. The builders did not choose this as a rule. They suspect a fault in the code. By the buddy check's count it touches 27 charts in 1,000.

- S2d. When a letter of a 合化 stands in two pillars, which pillar moves: the one beside its partner, the heavier one, or both?

Each share is rounded to a tenth of a percent. The five are then shown as whole percents that add to 100: each is rounded down, and the points left over go to the largest remainders. The code holds no rule for a tie between two remainders: the last digits of its arithmetic decide.

S3. Strength (旺衰). Three tests. 得令, 4 points: the 本气 of the month branch is the Day Master's element or the element that feeds it. 得地, 2 points: a branch hides the Day Master's element and is not clashed (冲) by a heavier seat. 得势, 1 point: among the Year, Month and Hour stems, 比劫 and 印 outnumber the rest. A stem that has truly transformed (S2) into the Day Master's element or its 印 counts with them. 7 points is very strong, 5 or 6 strong, 3 or 4 balanced, 1 or 2 weak, 0 very weak. The app names three conditions: Overfueled (身强, 5 points or more), Balanced (中和, 3 or 4) and Underfueled (身弱, 2 or fewer). A chart of 3 or 4 points stays Balanced only when no element other than the Day Master's own holds 40 percent or more. With such an element it reads Overfueled when that element is 印, and Underfueled otherwise. With two such elements the larger decides.

S4. What a chart grows and what it releases (喜忌), by 扶抑 alone. Overfueled: grow 食伤, 财 and 官杀, release 比劫 and 印. Underfueled: grow 印 and 比劫, release 食伤, 财 and 官杀. Balanced: grow two elements from a fixed table, which are 官杀 and 印 for every Day Master (庚 and 辛 grow Fire and Earth, 甲 and 乙 Metal and Water, 壬 and 癸 Earth and Metal, 丙 and 丁 Water and Wood, 戊 and 己 Wood and Fire), and release nothing. In every condition an element other than the Day Master's own that holds 40 percent or more is released (太过). No 调候, 通关, 从格 or 专旺 enters this reading.

S5. The lift of a day (the 喜忌 of 流日). The day's pillar counts as half its stem and half its branch, the branch split over its hidden stems by the weights of S2. Each element counts +1 when the chart grows it, -1 when the chart releases it, and 0 otherwise. The Day Master's own element counts -1 in an Overfueled chart, +1 in an Underfueled chart and 0 in a Balanced chart. The lift is the sum, from -1 to +1, rounded to two decimals.

S6. How two branches stand (the tie). Each relation found adds to one value:

| Relation | Value |
|---|---|
| 六合 | +2 |
| 半合 or 拱合: two branches of one 三合 trio, with the middle branch (申子, 子辰) or without it (申辰) | +1 |
| The same branch, other than 辰 午 酉 亥 | +0.5 |
| The same branch, one of 辰 午 酉 亥 (自刑) | 0 |
| 六冲 | -2 |
| 刑: 寅巳, 巳申, 寅申, 丑戌, 戌未, 丑未, 子卯 | -1 |
| 六害 | -1 |

Relations stack. 寅申 is 冲 and 刑, -3. 丑未 is 冲 and 刑, -3. 寅巳 is 刑 and 害, -2. 巳申 is 合 and 刑, +1. No 三会, 暗合 or 破 is read. A tie is read between two branches only, so a full 三合 never enters it. The code counts 半合 and 拱合 alike, at +1.

- S6d. Should 拱合, where the middle branch is missing, count the same as 半合?

S7. 十二长生. The Day Master's stage on a branch, 阳顺阴逆, with 戊 following 丙 and 己 following 丁 (火土同宫): 甲 is born at 亥, 丙 and 戊 at 寅, 庚 at 巳, 壬 at 申, 乙 at 午, 丁 and 己 at 酉, 辛 at 子, 癸 at 卯. Each stage has a value: 帝旺 2, 临官 1.75, 冠带 1.25, 长生 1.25, 沐浴 0.25, 养 0.25, 衰 0, 胎 -0.25, 病 -0.75, 墓 -0.75, 死 -1.5, 绝 -1.75.

S8. The stars of a day (神煞). Each star is found from the birth chart and then looked for on the stem and the branch of the day:

| Star | Found from | Table |
|---|---|---|
| 天乙贵人 | the birth Day stem | 甲戊庚 丑未, 乙己 子申, 丙丁 亥酉, 辛 寅午, 壬癸 卯巳 |
| 文昌 | the birth Day stem | 甲 at 巳, 乙 at 午, 丙 at 申, 丁 at 酉, 戊 at 申, 己 at 酉, 庚 at 亥, 辛 at 子, 壬 at 寅, 癸 at 卯 |
| 天德 | the birth Month branch | 寅丁, 卯申, 辰壬, 巳辛, 午亥, 未甲, 申癸, 酉寅, 戌丙, 亥乙, 子巳, 丑庚 |
| 月德 | the birth Month branch | 寅午戌 丙, 申子辰 壬, 亥卯未 甲, 巳酉丑 庚 |
| 桃花 | the birth Year branch and the birth Day branch | 申子辰 酉, 寅午戌 卯, 巳酉丑 午, 亥卯未 子 |
| 红鸾 | the birth Year branch | 子卯, 丑寅, 寅丑, 卯子, 辰亥, 巳戌, 午酉, 未申, 申未, 酉午, 戌巳, 亥辰 |
| 空亡 | the 旬 of the birth Day pillar | the two branches the 旬 leaves out |

Every base in this table is the birth chart's. 天德 and 月德 are taken from the month the person was born in, and the month in force (流月) is not read. 天乙 for 庚 follows the verse that gives 丑未. The verse that gives 庚 and 辛 to 寅午 is kept in the code as an alternate and is off.

- S8d. For the reading of a day, are 天德 and 月德 rightly taken from the birth month, or must they be taken from the month in force, as day selection (择日) takes them?

S9. From a sum to a level. A level measure adds its parts into one sum. Four thresholds cut the sum into five levels. A sum at or above a threshold takes the higher level. "Spread" under each measure is how often each level came up, level 1 to level 5, measured on 2026-12-04 over 72,000 days of 3,000 charts for the day measures and 59,971 pairs for the pair measures.

## The charts of the worked examples

All three births in this document are invented. None belongs to a real person. Charts A and B serve the twelve measures. Chart C serves the last question.

Chart A, the reader of the app, called "you": an invented birth, 1984-09-13 at 16:00 in Beijing. 甲子 癸酉 庚戌 甲申. 日主 庚, yang Metal. 得令 yes (酉, Metal). 得地 yes (酉, and 戌 and 申 hide Metal too). 得势 no (甲, 癸 and 甲: no 比劫 and no 印). 6 points: strong, Overfueled (身强). Shares: Metal 58, Water 24, Earth 10, Wood 7, Fire 1. Worked by hand from S2 the tenths are Metal 57.8, Water 23.7, Earth 10.2, Wood 6.9 and Fire 1.3. It grows Water, Wood and Fire and releases Metal and Earth. 空亡: 寅 and 卯.

The day: 2026-12-07, 乙卯. To 庚, 乙 is 正财, and the hidden 乙 of 卯 is 正财 too. 庚 on 卯 is 胎, value -0.25. Lift: Wood in the stem and Wood in the branch, and the chart grows Wood, so +1.0. Ties: 卯 with 戌 (Day) 六合, +2. 卯 with 酉 (Month) 冲, -2. 卯 with 子 (Year) 刑, -1. The day's stem 乙 combines with the Day stem 庚 (天干五合). Stars: 桃花 (the birth Day branch 戌 gives 卯) and 红鸾 (the birth Year branch 子 gives 卯). 天德 and 月德, found from the birth month 酉, are 寅 and 庚, and the day carries neither. The day is in 空亡.

Chart B, the other person, called "them": an invented birth, 1991-04-28 at 16:00 in Beijing. 辛未 壬辰 戊辰 庚申. 日主 戊, yang Earth. 得令 yes (辰, Earth). 得地 yes (辰 and 未, and 申 hides Earth too). 得势 no (辛, 壬 and 庚: no 比劫 and no 印). 6 points: strong, Overfueled (身强). Shares: Earth 46, Metal 21, Water 19, Wood 13, Fire 1. It grows Metal, Water and Wood and releases Earth and Fire.

## The five day measures

Each is worked out for one person and one day, from the day's pillar (流日) against the person's chart. In these five rules "the day's god" is the god (十神) of the day's stem to 日主. The month and the year in force (流月, 流年) and the decade (大运) are not read.

### 1. Drive

- On screen: "Drive", a level of 1 to 5.
- It claims to tell the person how much push they have on this day to start things and carry them through.
- Rule: the sum is the stage value of 日主 on the day's branch (S7) times 0.8, plus the lift (S5) times 1.0, minus 0.5 when the day's branch clashes (冲) the Day branch (日支), minus 0.5 when the day's branch is in the person's 空亡.
- Levels: 2 from -1.5, 3 from -0.6, 4 from 0.45, 5 from 1.5. Spread: 11, 24, 31, 23, 11 percent.
- Example: 胎 gives -0.25 times 0.8, which is -0.2. The lift gives +1.0. No clash on the Day branch. 空亡, -0.5. Sum 0.3. Level 3.
- 1a. Is 十二长生 of 日主 on the branch of 流日 a sound base for a day's drive? Is 阳顺阴逆 the right method for the yin stems here, and 火土同宫 for 戊 and 己?
- 1b. The twelve stage values, the 0.8 against the 1.0, and the two cuts of 0.5 are the builders' own. Which of them is arbitrary?
- 1c. What would you change? In the example 日主 is at 胎 and the day is in 空亡, and the day reads level 3.

### 2. Mood

- On screen: "Mood", a level of 1 to 5.
- It claims to tell the person how light or heavy their spirits run on this day.
- Rule: the sum is the tie (S6) of the day's branch with the Day branch times 0.6, with the Month branch times 0.3 and with the Year branch times 0.15. Plus the value of the day's god: 食神 +1, 正印 +0.8, 正财 +0.5, 正官 +0.4, 偏财 +0.3, 比肩 +0.2, 偏印 -0.3, 劫财 -0.5, 伤官 -0.7, 七杀 -1. Plus 0.5 when the day's stem combines with the Day stem (天干五合). Minus 0.5 when it clashes the Day stem (天干冲: 甲庚, 乙辛, 丙壬, 丁癸). Plus 0.4 for 天乙贵人. Plus 0.3 for 天德 or 月德, counted once. Plus the lift times 0.4.
- Levels: 2 from -1.3, 3 from -0.45, 4 from 0.45, 5 from 1.4. Spread: 8, 18, 30, 32, 12 percent.
- Example: Day tie +2 times 0.6 is 1.2. Month tie -2 times 0.3 is -0.6. Year tie -1 times 0.15 is -0.15. 正财 +0.5. 五合 with the Day stem +0.5. No 天乙, no 天德, no 月德. Lift 1.0 times 0.4 is 0.4. Sum 1.85. Level 5.
- 2a. Is it sound to read mood from the god of the day's stem with one fixed value a god, whatever the chart welcomes? The 喜忌 of the chart enters only through the lift, at 0.4.
- 2b. The ten god values and the seat weights 0.6, 0.3 and 0.15 are the builders' own. The stem that combines with 日主 is always its 正财 or 正官, so that day is counted twice, as in the example (正财 +0.5 and 五合 +0.5). The stem that clashes 日主 is 七杀 or 偏财 for eight Day Masters and does not exist for 戊 and 己. Which of these is arbitrary?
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

- Levels: 2 from -1.3, 3 from -0.5, 4 from 0.35, 5 from 1.1. Spread: 14, 24, 34, 19, 10 percent.
- Example: 胎 gives -0.25 times 0.5, which is -0.125. 正财 for an Overfueled chart +0.3. Strain: the 六合 on the Day branch is no strain, and the 冲 on the Month branch is 0.4. No 天德, no 月德. 空亡, -0.3. Sum -0.525. Level 2.
- 3a. Is the Day branch the right seat for the body, and is it sound that a strong chart is rested by what spends it and a weak chart by what feeds it?
- 3b. The thirty values of the table and the five strain values are the builders' own. The Balanced row reads a 中和 chart as a mild weak chart. 七杀 strains every chart, a strong one too. Which is arbitrary?
- 3c. What would you change? Nothing here reads the element of an organ or the season.

### 4. Intimacy

- On screen: "Intimacy", a level of 1 to 5.
- It claims to tell the person how open this day is to closeness with a partner.
- Rule: the sum is the seat value, plus 1.5 when the day's stem combines with the Day stem (天干五合), minus 0.5 when it clashes it, plus 1 for 桃花, plus 0.8 for 红鸾, plus the value of the day's god: 正财 +0.5, 正官 +0.5, 偏财 +0.3, 七杀 +0.3, 食神 +0.3, 正印 0, 偏印 -0.1, 比肩 -0.1, 伤官 -0.2, 劫财 -0.5. The seat value reads the day's branch against the Day branch (日支, the partner's palace): 六合 +2, 半合 or 拱合 +1, the same branch +0.3, 冲 -2, 刑 -1, 害 -1.3, 自刑 -0.4.
- Levels: 2 from -1.5, 3 from -0.3, 4 from 0.75, 5 from 1.5. Spread: 9, 13, 38, 21, 18 percent.
- Example: seat +2 (六合). 五合 +1.5. 桃花 +1. 红鸾 +0.8. 正财 +0.5. Sum 5.8. Level 5.
- 4a. Is this a sound reading of 夫妻宫 and of the partner stars? The rule does not read gender: 财 and 官 count the same for a man and a woman.
- 4b. 害 on the Day branch weighs more than 刑 here (1.3 against 1), and the 五合 of stems weighs 1.5 against 2 for the 六合 of branches. Which weight is arbitrary?
- 4c. What would you change? 天喜 is not read. 桃花 is read from the Year branch and the Day branch alike.

### 5. Instinct vs Intellect

- On screen: "Instinct vs Intellect", a thread with five places between the two ends. Places 1 and 2 read "Leans Instinct", place 3 "Between the two", places 4 and 5 "Leans Intellect".
- It claims to tell the person whether they act on quick instinct or on measured thought on this day.
- Rule: the ten gods are split into two sides. Measured, +1: 正印, 食神, 正官, 正财, 比肩. Quick, -1: 偏印, 伤官, 七杀, 偏财, 劫财. The sum is the side of the day's god times 1.0, plus the side of the hidden stems of the day's branch (their average by the weights of S2) times 0.8, plus the lean of the person's own chart times 0.4, plus 0.5 when the day's branch is 文昌. The lean is the average side over the natal Year, Month and Hour stems (weight 1 each) and every hidden stem of the four branches (by the weights of S2). The Day stem is not counted.
- Places: 1 at -1.2 or below, 2 at -0.4 or below, 3 between -0.4 and 0.4, 4 below 1.2, 5 from 1.2. Spread: 21, 14, 28, 14, 23 percent.
- Example: 正财 is measured, +1.0. The hidden 乙 is 正财, measured, +1 times 0.8 is 0.8. The natal lean is -5.0 over a weight of 7, which is -0.71, times 0.4 is -0.29. No 文昌. Sum 1.51. Place 5, "Leans Intellect".
- 5a. Is the split of the ten gods into 正 and 偏 a sound base for measured against quick? 食神 and 比肩 are placed with the 正 gods, 伤官 and 劫财 with the 偏 gods.
- 5b. The weights 1.0, 0.8, 0.4 and 0.5 are the builders' own. 文昌 pushes toward Intellect only. Which is arbitrary?
- 5c. What would you change? 偏印 is placed on the Instinct side.

## The seven pair measures

Each is worked out from two whole charts, in the manner of 合婚. The app shows the same seven for any person the reader adds. The rules read neither gender nor the kind of bond, so a partner and a friend are measured alike.

Four terms used below. Feeds: one Day Master element generates (生) the other. Checks: one Day Master element controls (克) the other. Supply: the percent of one chart's element shares (S2) that sits in the elements the other chart grows (S4). An Underfueled chart grows its own element too, so that element counts. Mutual: the mean of the two supplies.

The facts of the example pair, A with B: 庚 and 戊, Earth feeds Metal, so their element feeds yours. Both are yang. The Day stems do not combine. Ties of the same seats: Year 子 with 未, 害, -1. Month 酉 with 辰, 六合, +2. Day 戌 with 辰, 冲, -2. Hour 申 with 申, the same branch, +0.5. Supply: B carries for A Water 19, Wood 13 and Fire 1, which is 33. A carries for B Metal 58, Water 24 and Wood 7, which is 89. Mutual 61.

### 6. Chemistry

- On screen: "Chemistry", a level of 1 to 5.
- It claims to tell the two how strong the pull between them is.
- Rule: the sum is 3 when the two Day stems combine (天干五合), or else 1.5 when one element checks the other (each is then the other's 财 or 官). Plus 1 when the two Day Masters are of opposite polarity (阴阳). Plus 桃花: 1 when the other's Day branch or Year branch is the 桃花 of your Day branch or Year branch, and 1 for the same the other way, the two together capped at 1.5. Minus 0.5 when both have the same Day stem.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 2.5, 5 from 3.5. Spread: 19, 24, 27, 14, 15 percent.
- Example: no 五合 and no 克, 0. Both yang, 0. 桃花 one way, 1: B's 桃花 from its Year branch 未 is 子, and 子 is A's Year branch. A's 桃花 are 卯 and 酉, and neither is B's Day branch or Year branch. Sum 1. Level 2.
- 6a. Is 天干五合 of the two Day stems, then 克 between the two elements, a sound base for attraction?
- 6b. The values 3, 1.5, 1, the cap of 1.5 and the cut of 0.5 are the builders' own. Which is arbitrary?
- 6c. What would you change? B's other 桃花 branch, 酉, sits in A's Month branch and is not read, because only the Day branch and the Year branch of the other person are searched.

### 7. Comfort

- On screen: "Comfort", a level of 1 to 5.
- It claims to tell the two how naturally they get on.
- Rule: the sum is 2 when one element feeds the other, 1.5 when the two are the same element, 0 when one checks the other. Plus the tie (S6) of the two Year branches times 0.75. Plus 0.5 when the two Day Masters share a polarity.
- Levels: 2 from 0, 3 from 1, 4 from 2, 5 from 3. Spread: 9, 30, 17, 36, 8 percent.
- Example: Earth feeds Metal, 2. Year tie -1 times 0.75 is -0.75. Both yang, +0.5. Sum 1.75. Level 3.
- 7a. Is it sound that 生 between two Day Masters reads as more ease than 比和, and 克 as none?
- 7b. The Year branch is read as the outer, social self, at 0.75. Level 1 needs a sum below 0, which only a 冲, 刑 or 害 of the Year branches gives. Which is arbitrary?
- 7c. What would you change?

### 8. Trust

- On screen: "Trust", a level of 1 to 5.
- It claims to tell the two how the bond holds at close range, at home.
- Rule: the sum starts at 1.5. The tie (S6) of the two Day branches (日支) is added: a tie above zero counts as its value plus 1, a tie below zero counts as its value. Plus 1 when the two Day stems combine. Plus 0.5 when the mutual supply is 45 or more.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 3, 5 from 4. Spread: 10, 9, 48, 17, 16 percent.
- Example: 1.5. The Day branches 戌 and 辰 are 冲, -2. No 五合. Mutual 61, +0.5. Sum 0. Level 1.
- 8a. Is the pair of Day branches the right place to read trust between two people?
- 8b. With no relation between the two Day branches and no 五合 of the Day stems the measure reads level 3. Level 3 holds 48 percent of all pairs. 冲 alone gives level 1. 刑 or 害 alone gives level 2. Which is arbitrary?
- 8c. What would you change?

### 9. Growth

- On screen: "Growth", a level of 1 to 5.
- It claims to tell the two how much each helps the other grow.
- Rule: the sum is the supply points, plus the tie (S6) of the two Month branches times 0.75, plus 0.5 when one element feeds the other. Supply points by the mutual supply: 3 from 55, 2.5 from 45, 2 from 35, 1 from 25, 0.5 from 15, 0 below 15.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 2.5, 5 from 3.5. Spread: 8, 21, 19, 29, 22 percent.
- Example: mutual 61 gives 3 points. Month tie +2 times 0.75 is 1.5. Earth feeds Metal, +0.5. Sum 5. Level 5.
- 9a. Is 喜用互补, measured as the share of one chart that sits in the elements the other grows, a sound reading of the classics?
- 9b. The six steps of the supply points and the Month branch at 0.75 are the builders' own. Which is arbitrary?
- 9c. What would you change? The supply counts element shares only. It does not ask whether the stem that carries the element is exposed (透干), rooted or clashed.

### 10. Lasting

- On screen: "Lasting", a level of 1 to 5.
- It claims to tell the two how the bond holds over the years.
- Rule: the sum starts at 1.5. Plus the ties (S6) of every same seat, Year with Year, Month with Month, Day with Day and Hour with Hour, added together and times 0.5. The Hour is left out when either hour is not known. Plus 0.75 for each of the two charts that the pair makes more even. Minus 1 when two or more seats clash (冲). A chart is made more even when the two charts' element shares, averaged, lie closer together than its own: the gap between the highest and the lowest share is smaller.
- Levels: 2 from 0.5, 3 from 1.5, 4 from 3, 5 from 4. Spread: 4, 7, 39, 33, 17 percent.
- Example: 1.5. The ties add to -0.5, times 0.5 is -0.25. The gap is 57 in A, 45 in B and 38.5 averaged, so both are made more even, +1.5. One clash, no cut. Sum 2.75. Level 3.
- 10a. Is it sound to read only the same seats of the two charts against each other, and not Day with Year or Day with Month?
- 10b. The half weight of a tie, the 0.75 and the cut for two clashes are the builders' own. Levels 1 and 2 together hold 11 percent of pairs. Which is arbitrary?
- 10c. What would you change? The decades (大运) of the two people are not read, so the measure does not move with time.

### 11. Who gives

- On screen: "Who gives", a thread from "You" to "Them" with five places.
- It claims to tell the two whose chart carries more of what the other needs.
- Rule: take the supply you carry for them, less the supply they carry for you, in percent points. 20 or more is place 1, clearly You. 8 or more is place 2. Between -8 and 8 is place 3, even. -8 or below is place 4. -20 or below is place 5, clearly Them.
- Spread: 26, 14, 21, 13, 26 percent.
- Example: 89 less 33 is 56. Place 1, clearly You.
- 11a. Is the one who carries the other's 喜用 soundly read as the one who gives?
- 11b. The thresholds 8 and 20 are the builders' own. More than half of all pairs land on an end place. Is that arbitrary?
- 11c. What would you change?

### 12. Who leads

- On screen: "Who leads", a thread from "You" to "Them" with five places.
- It claims to tell the two who sets the direction between them.
- Rule: the sum is +14 when your Day Master element checks theirs and -14 when theirs checks yours. Plus half the gap in fuel, yours less theirs, where fuel is the percent share of the Day Master's own element and of the element that feeds it (比劫 and 印 together, by S2). Plus 3 when you are yang and they are yin, minus 3 the other way. 15 or more is place 1, clearly You. 6 or more is place 2. Between -6 and 6 is place 3, even. -6 or below is place 4. -15 or below is place 5, clearly Them.
- Spread: 24, 15, 22, 15, 24 percent.
- Example: neither element checks the other, 0. Fuel is 68 for A (Metal 58, Earth 10) and 47 for B (Earth 46, Fire 1). Half the gap is +10.5. Both yang, 0. Sum 10.5. Place 2.
- 12a. Is it sound that the one whose element 克 the other leads, and that the stronger chart leads?
- 12b. The 14, the half weight of the fuel gap, the 3 for yang over yin and the thresholds 6 and 15 are the builders' own. Which is arbitrary?
- 12c. What would you change? Yang over yin gives the lead to a polarity. The rule does not read gender.

### The number in the ring

The pair also shows one number in a ring. It is not a thirteenth rule. It starts at 50 and adds 2 for every level above the first on each of the five level measures (6 to 10). Five measures at level 1 give 50. Five at level 5 give 90. The two threads do not move it. In the example the levels are 2, 3, 1, 5 and 3, which gives 68.

- Ra. Is one number for two people a sound thing to show?
- Rb. The five measures weigh the same and the floor is 50. Is that arbitrary?
- Rc. What would you change?

## The last question, from the owner (Q14)

A Balanced chart (中和) meets a period whose stem is of the Day Master's own element: a 比肩 or 劫财 decade, year, month or day. The app holds two rules for which side that period is on, and they disagree.

Rule one, for a decade (大运). A decade is read by the element of its stem. It is helping when that element is one the chart grows. When it is the Day Master's own element, it is helping only in an Underfueled chart (身弱) and heavy in an Overfueled chart (身强) and in a Balanced chart (中和). Any other element is heavy when the chart releases it and helping when it does not. So for a Balanced chart a decade of its own element reads heavy. This rule picks the heavy or the helping line of a decade on the pages of the parts of life (Career, Wealth, Love and the rest).

Rule two, for a day, a month or a year (流日, 流月, 流年). The period is read by the element of its stem. The chart gives each element a sign: +1 to grow, -1 to release, 0 for neither. The Day Master's own element is -1 in an Overfueled chart, +1 in an Underfueled chart and 0 in a Balanced chart. The period is helping when the sign is 0 or above and heavy when it is below 0. So for a Balanced chart a day, month or year of its own element reads helping. This rule marks the three parts of life the period's god rules as opened or as tested.

A third treatment sits beside rule two, for a day or a month. On a sign of 0 the Almanac marks the three parts of life as opened and, for a day or a month, writes no line for the god. For a day or a month of any other element the Almanac writes two short phrases for the god in each of those parts of life, in a helping form or in a heavy form, unless a clash or a combination on that day has turned the part of life. For a 比肩 or 劫财 day or month of a Balanced chart it writes neither form, and the line that names the day's energy takes a neutral form of its own. For a year the Almanac writes one line for the god in each of the three parts of life whatever the sign, and that line has one form, with no helping and no heavy side. So for a day or a month the helping of rule two is a mark on the page and never a sentence.

One more place agrees with rule two. The Life Chapters reading of a decade takes the same sign and reads 0 with the grow side.

A Balanced chart is rare in the app: 5 charts in 100.

Chart C serves this question only. Like Charts A and B, the birth is invented and belongs to no real person: a man born 1974-01-14 at 10:00 in Beijing. 癸丑 乙丑 乙卯 辛巳. 日主 乙, yin Wood. 得令 no (丑 month). 得地 yes (坐卯, 禄). 得势 yes (癸 and 乙 against 辛). 3 points and no element at 40 percent: Balanced (中和). Shares: Earth 33, Wood 31, Metal 17, Water 17, Fire 2. No 合化 is counted, and no 冲, 刑 or 害 stands among its branches. It grows Metal and Water, by the table of S4. A classical reader will see three things the engine does not count here. 巳 and 丑 stand as 拱合 for Metal: the engine counts no 合化, because the two are not in neighbouring pillars and the 本气 of the month is not Metal, and it reads a tie (S6) only between a day and the chart or between two charts. 乙 and 辛 clash on the stems, Day against Hour: the engine reads no clash between two stems of one chart, and 辛 counts once, in 得势, as a stem that is neither 比劫 nor 印. 乙 born in 丑 is cold Wood, and no 调候 is read (S4). Its first decade, 甲子, from age 3 to 12, reads heavy under rule one. The year 2034, 甲寅, and the day 2026-12-06, 甲寅, read helping under rule two: Wealth, Social and Career are marked opened, and on the day no line of 劫财 is written.

- Q14a. Which rule is right for a 中和 chart: heavy, as rule one has it, or helping, as rule two has it? Answer on Chart C. If Chart C is not 中和 in your reading, say so, and answer for a chart you call plainly 中和.
- Q14b. Or is neither right? Say what the reading should rest on (for example the real 用神 of the chart, the season, or whether 比劫 breaks 财), and whether a decade and a year should be read by one rule.
- Q14c. Should a period be read by its stem alone, as both rules do, or by its stem and its branch?
- Q14d. For a day or a month on a sign of 0 the Almanac writes no line for the god. Is silence the right reading of a 比劫 day or month for a 中和 chart?

## Appendix: the code paths, for whoever applies the answers

All paths are under `Elementum_App/src/`, but for the two tools named in the row of the tests, which sit in `Elementum_App/tools/`. Line numbers are those of 2026-12-04.

| What | Where |
|---|---|
| The five day measures | `engine/dayMetrics.js`. Stage table `STAGE_V` line 59. God tables `MOOD_GOD` 77, `BODY_GOD` 79 to 83, `CLOSE_GOD` 84, `MIND_SIDE` 86. Sums: Drive 112, Mood 116 to 117, Stamina 121 to 123, Intimacy 129 to 130, Instinct vs Intellect 135 to 145. Thresholds 153 to 156 |
| The seven pair measures | `engine/compatMetrics.js`. Comfort 113, Growth 116 to 118, Chemistry 121 to 124, Trust 128, Lasting 131 to 137, Who gives 140 to 141, Who leads 146 to 151 and `LEAD_STEPS` 180. Thresholds 157 to 161. Supply, function `supply` 85 to 90 |
| The number in the ring | `engine/compatMetrics.js`, `ringNumber`, lines 169 to 176 |
| S1, the birth time and the turn of the day | `engine/calculator.js`: `birthInstantOf` 592 to 602 (the longitude correction at 594, the turn at 23:00 at 599), the older form `legacyBirthInstantOf` 606, the exact 节 at 642. The switch for the public site: `store/chartContext.jsx` 107 with `ENG6_LIVE` in `liveFlags.js` 113. The measured day: `engine/almanac/index.js` 82 |
| S2, element shares | `engine/calculator.js`: `POS_WEIGHTS` 186, `getRootMod` 188, `SEASONAL_PHASE` 170, `HIDDEN_STEMS` 154, `computeElementComposition` 202 (a stem at 214, a hidden stem with its season factor at 228), `applyBondModifiers` 241 (80 percent at 307 and 323, 55 and 90 percent at 338, the pillar that moves at 267 to 271, used at 304, 320 and 340, the Day stem's letter skipped at 303). The tenths: `calculateBaziChart` 673. Percents: `engine/buildEnergyChart.js` `roundTo100` |
| S3, strength and condition | `engine/calculator.js` `computeDMStrength` 351 to 393, `getEnergyBand` 404. `engine/energyRoles.js` `resolveBand` |
| S4, grow and release | `engine/energyRoles.js` `classifyEnergyRoles`, `BAND_FAVOR`. `engine/calculator.js` `CATALYST_MAP` 396. The signs: `engine/almanac/index.js` `almanacContext` 103 to 120 |
| S5, the lift | `engine/almanac/index.js` `energyMix` 131, `liftOf` 138 |
| S6, the tie of two branches | `engine/compatMetrics.js` `branchTie` 68 to 78 |
| S7, 十二长生 | `engine/dayMetrics.js` `lifeStage` 70 to 74, `BORN_AT` 56 |
| S8, the stars | `engine/depth/stars.js` `STARS` (the alternate verse of 天乙 at 30), `arrivingStars` 113, `voidOf` |
| The ten gods | `engine/calculator.js` `getTenGod` 103 |
| The tests that lock the levels | `tools/qa-measures-spread.mjs` and `tools/qa-golden/measures.json`. A changed weight or threshold fails there until the golden set is blessed again |
| Q14, rule one | `components/reading/domainsResolve.js` `decadePole`, lines 75 to 82 (the rule and its comment). Called at line 131 and at `components/reading/depthResolve.js` line 88 |
| Q14, rule two | `engine/almanac/index.js` line 225 (`pole`), with the sign set at line 111. Read at `components/dashboard/almanac/almanacResolve.js` lines 104 and 118 |
| Q14, the third treatment | `components/dashboard/almanac/almanacResolve.js` lines 113 to 118 and 124 for a day or a month, lines 107 to 110 for a year |
| Q14, the place that agrees with rule two | `components/reading/chaptersResolve.js` line 55 |

The worked examples were produced by a node script that imports the engine: `calculateBaziChart` for the three charts (Beijing, clock time), `dayMetrics(chartA, { date: '2026-12-07', birthDate: '1984-09-13' })` and `compatMetrics(chartA, chartB)`. The pair result does not change with the gender given to either chart. The shares of the three charts were also worked by hand from the sentences of S2, in a script that does not import the engine, and came out as printed.

Could not be confirmed. The claim sentences ("It claims to tell") are the builders' reading of each measure's name and of the comments in the two files. No line of the app states them to the person yet, because the lines of the measures are not written.

## Corrections after the check (2026-12-04)

The buddy check is `work/11/CHECK.md`. What changed in this document:

- S2 (must fix): each hidden stem is multiplied by the season factor, and the table of the factor is printed. The rule as written now gives the printed shares of the three charts.
- S2: the weight a 合化 moves is given (80, 55 and 90 percent), with when each applies, and the two rounding steps.
- S1: the birth time is named as a longitude correction with no 均时差. The turn of the birth day at 23:00 and of the measured day at midnight are stated. Three questions added (S1d to S1f).
- The sentence on the public site is corrected: S2, S3, S4, the lift of S5 and the star tables of S8 run there as written, and S1 runs there in an older form.
- S6: two branches of a trio are named 半合 and 拱合. Question S6d added. Measure 4 uses the same names.
- S8: every base of the table is named as the birth chart's. Question S8d on 天德 and 月德 added.
- Q14: the third treatment is told (no line for the god on a sign of 0), with question Q14d. Chart C, an invented birth, is added as a plain 中和 chart.
- Smaller: S3 and S5 each gain a clause (a transformed stem in 得势, the rounding of the lift). 火土同宫 is named in S7 and asked in 1a. The spread is measured again on 3,000 charts and 59,971 pairs. Two questions that leaned are made even (1c, 5c). Two uses of "close to" are replaced by the numbers.

After the second check (`work/11/RECHECK.md`), the same day:

- S2: the case of a letter that stands in two pillars is stated as the code has it, with the example 乙未 癸未 辛亥 辛卯 worked both ways, the builders' doubt, and question S2d. No code was changed.
- S2: the element each 合 turns to is listed, and the tie between two remainders is said to have no rule.
- Q14: the third treatment and Q14d say "for a day or a month", and what a year does is told.
- Chart C: the 巳丑 拱合, the 乙 and 辛 on the stems and the cold Wood are named, with how the engine treats each.

After the owner's ruling of 2026-12-05 (item B24):

- The two example charts of the measures are replaced with invented births, and the document says that all three births are invented. Every worked number, every example sentence and every remark on an example was run again with the engine on the new charts, and the shares were worked by hand again from S2.
- The day of the day measures is now 2026-12-07. Its example shows a 六合, a 冲, a 刑, a 天干五合, two stars and 空亡. The pair shows a 害, a 六合, a 冲, the same branch and 桃花 one way.
- The question that asked whether the earlier second chart was 中和 is gone with that chart. Q14 rests on Chart C alone.
- The S2 example of the doubled letter is named as an invented set of pillars.
- The 文昌 row of S8 is written out, so that a stem and its branch do not read as a pillar.
