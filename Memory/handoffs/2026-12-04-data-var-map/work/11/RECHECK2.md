# Third check: B15 with the new example charts, and the F10 ruling

Checker 11, 2026-12-05. Nothing was written outside this folder, so no worktree was needed. New scripts in `work/11/scripts/`: `ex3.mjs` (the worked numbers), `indep_lib.mjs` (the rules written from the document's sentences), `extra.mjs` (other days for Chart A).

## Verdicts

B15_RULES_FOR_THE_BAZI_READER.md: PASS WITH NOTES (no must fix, no should fix)

F10: the JSON, its `meta` and every table agree (class A 310, class D 2, class E 19, 747 in all), and no step treats the 18 lines as a question.

---

## B15

### 1. No trace of the old charts

None. I read the whole document and searched it. The old births, the old pillars and the old measured day are gone. So are the sentences that only fitted them: the remark on 死 and 食神 in 1c, the 子 with 辰 tie, the 天德 and 月德 of a 辰 month, question B1 and the Q14 paragraph on the old Chart B. Every remark on an example now fits the new charts (1c, 2b, 6c, the ring).

One sentence is stale, not wrong: the first corrections note still says "The examples and measure 4 use the same names" for 半合 and 拱合. No example shows a 半合 now (note N1).

### 2. The new charts

The engine gives what the document prints (`ex3.mjs`).

| | Pillars | Points | Condition | Shares |
|---|---|---|---|---|
| A, 1984-09-13 16:00 | 甲子 癸酉 庚戌 甲申 | 6 (得令, 得地, no 得势) | Overfueled | Metal 58, Water 24, Earth 10, Wood 7, Fire 1 |
| B, 1991-04-28 16:00 | 辛未 壬辰 戊辰 庚申 | 6 (得令, 得地, no 得势) | Overfueled | Earth 46, Metal 21, Water 19, Wood 13, Fire 1 |

- The tenths of A by hand from S2 are Metal 57.8, Water 23.7, Earth 10.2, Wood 6.9, Fire 1.3, as printed and as the engine has them. B's are Earth 45.4, Metal 21.2, Water 19.1, Wood 13.1, Fire 1.2.
- A grows Water, Wood and Fire and releases Metal and Earth. B grows Metal, Water and Wood and releases Earth and Fire. 空亡 of A is 寅 and 卯. All as printed.
- 2026-12-07 is 乙卯.
- Neither birth, nor Chart C's, nor any of the three sets of pillars is in `Elementum_App/src` or `Elementum_App/tools` (searched by date, by `year, month, day` and by pillars).
- The document says all three are invented: once over the charts ("All three births in this document are invented. None belongs to a real person"), and again at each chart.

### 3. Every worked number, run again

From the engine and from the document's sentences (`indep_lib.mjs`). No number differs.

| Measure | Document | Engine | From the sentences |
|---|---|---|---|
| Drive | 0.3, level 3 | 0.3, level 3 | 0.3, level 3 |
| Mood | 1.85, level 5 | 1.85, level 5 | 1.85, level 5 |
| Stamina | -0.525, level 2 | -0.52 (shown to two places), level 2 | -0.525, level 2 |
| Intimacy | 5.8, level 5 | 5.8, level 5 | 5.8, level 5 |
| Instinct vs Intellect | 1.51, place 5 | 1.51, place 5 | 1.514, place 5 |
| Chemistry | 1, level 2 | level 2 | 1, level 2 |
| Comfort | 1.75, level 3 | level 3 | 1.75, level 3 |
| Trust | 0, level 1 | level 1 | 0, level 1 |
| Growth | 5, level 5 | level 5 | 5, level 5 |
| Lasting | 2.75, level 3 | level 3 | 2.75, level 3 |
| Who gives | 56, place 1 | place 1 | 56, place 1 |
| Who leads | 10.5, place 2 | place 2 | 10.5, place 2 |
| Ring | 68 | 68 | 68 |

The facts under them also hold: 胎 at -0.25, lift +1.0, the three ties (+2, -2, -1), the 五合 of 乙 and 庚, 桃花 from 戌 and 红鸾 from 子, no 天乙, 天德, 月德 or 文昌, the day in 空亡, the natal lean of -5.0 over 7. For the pair: the four ties (-1, +2, -2, +0.5), supply 33 and 89, mutual 61, gaps 57, 45 and 38.5, fuel 68 and 47, 桃花 one way. The result is the same for either gender.

### 4. Q14 on Chart C alone

It reads whole. The order is: the case, rule one, rule two, the third treatment, the place that agrees with rule two, how rare a Balanced chart is, Chart C with what a classical reader will see in it, then Q14a to Q14d. Nothing points back to a chart or a question that is gone. It still asks what the owner asked: which side a 比劫 period is on for a 中和 chart, heavy or helping, or neither. Q14a keeps the way out for a reader who does not call Chart C 中和.

### 5. The clauses no example shows now

The document is enough. Each of the four stars enters a rule as one constant added (天乙 +0.4 in Mood, 天德 or 月德 +0.3 in Mood and +0.5 in Stamina, 文昌 +0.5 in Instinct vs Intellect), its table is printed in S8, and Chart A's paragraph still says where 天德 and 月德 come from and that the day carries neither. In Chemistry, "3 for 五合, or else 1.5 for 克" is one clause. An expert judges these from the text.

No real gap, so no line is needed. If the writer wants one, this is the one I would add, because it shows three things at once that no example shows now (天德 found on a branch, 月德 on a stem, the two counted once) and brings a 半合 back into the examples:

- Chart A on 2027-01-11, 庚寅 (the same pillar falls on 2026-11-12). 比肩. 庚 on 寅 is 绝, -1.75. Lift -0.1. Day tie 寅 with 戌, 半合, +1. No tie with 酉 or 子. 天德 (the birth month 酉 gives 寅, on the day's branch) and 月德 (it gives 庚, on the day's stem). The day is in 空亡.
- Mood: 0.6 + 0.2 + 0.3 (counted once) - 0.04 is 1.06, level 4.
- Stamina: -0.875 - 0.3 + 0.5 - 0.3 is -0.975, level 2.
- Drive -2.0, level 1. Intimacy 0.9, level 4. Instinct vs Intellect -0.09, place 3.

Two shorter ones, if wanted, for the other two stars: 2026-12-17, 乙丑, carries 天乙 (Mood 1.52, level 5). 2026-12-27, 乙亥, carries 文昌 (Instinct vs Intellect 1.53, place 5). All numbers are the engine's, and the sentences give the same levels.

### 6. Wording

Clean. No em dash, no semicolon, no italic, no hedge word, none of fate, destiny, lucky, fortune, verdict. The one "close to" left is inside quotation marks in the corrections note.

### Notes

N1. The corrections note of 4 December says the examples use the names 半合 and 拱合. No example holds one now. Drop "The examples and", or add the 庚寅 day above.

N2. Chart B's 得地 names 辰 and 未. 申 hides 戊 too. Chart A's line names all three of its branches.

N3. For the coordinator, not about B15: three of my own scripts still hold the old first chart (`work/11/scripts/ex.mjs`, `s2.mjs`, `s2new.mjs`). The same birth also stands in other files of this handoff folder (`00_BRIEF.md`, `BACKLOG.md`, `work/1a`, `work/1b`, `work/5`) and in the app's own test tools. I changed nothing. Say if my three should be moved to the new charts.

---

## F10

By my own count of the rows: retire 310 units, 7,744 words, 29 files. With code 382. Code only 34. Hold 2 units, 34 words, 2 files. Keep 19 units, 894 words, 2 files. 747 in all, 10,248 words, 94 station files and 2 code files. `meta.totals`, `meta.by_group`, the table of section 1 and the five steps say the same. `map_step` still sums to 310.

The 18 rows read `keep`, `reachable`, with the ruling (Q22, 2026-12-05) and "Nothing to change". In the brief they stand in class E, `tpl_stars.json` is "not touched", and section 6 gives the map's owner the count that follows (190 units, nothing out of reach). The question and its three options are gone. The only mentions of a question are in the corrections notes, in the past tense.
