# Work 10: questions for the director

## Open: one new question, from the second round

### Q6 (F7). The clock title draws "11" as "ıı"

With ruling Q1 A the clock window is the title, in the title's own face (Cormorant Garamond, 26 px). That face draws old-style figures, and its 1 looks like a small capital I. So "11am–1pm" reads "ııam–ıpm", and "9–11am", "11pm–1am", "1–3am" and "1–3pm" have the same trouble. 16 of the 64 answer sets land on 11am–1pm. The look was not to change, so it is left as built. Sample: `shots/F7_figures_three.png` (as built, option A, option B). The small line used EB Garamond, which is why the figures read well there today.

- A (recommended). Lining figures on that one title: `fontVariantNumeric: 'lining-nums'` on `ChartResonanceScreen.jsx:147`, behind `DP2`. Same face, size and colour. Tried in the browser, not in code: it reads "11am–1pm".
- B. The title in the small line's face (EB Garamond) at the title's size.
- C. Leave it.

## Ruled by the director on 4 December (second round), and what was done

- Q1 (F7): A. The clock window is the title for all twelve hours, the small line is dropped, the big character stays. `pinyin.js` is folded back: `depthResolve.js` is untouched again and no file is added. The runner chips stay sign and clock. Done.
- Q2 (F9): B. The privacy notice is left exactly as it is. Nothing done.
- Q3 (F9): A, at the release. The worker is left alone. Nothing done.
- Q4 (F6): the line names the year: "The reading for the Fire Horse year is being written." The sign row stays whole. Done.
- Q5 (map): the director takes all three with the map after this batch lands. No new variable for the hour's name. Nothing done.

The questions as first asked are kept below for the record.

## Q1 (F7). The romanised names read badly for three of the twelve hours

Built as the brief rules: the app holds a table of romanised branch names (PINYIN, the key table of `depthResolve.js`, now `components/reading/pinyin.js`), so the title is "The Si Hour" with the clock window under it. The table has no tone marks and is lower case, so the twelve titles are: Zi, Chou, Yin, Mao, Chen, Si, Wu, Wei, Shen, You, Xu, Hai.

Three of them can mislead a reader: "The Yin Hour" (寅, read as the Yin of Yin and Yang, which the profile prints as "Inward / Yin"), "The You Hour" (酉, read as the English word) and "The Wu Hour" (午). 16 of the 64 answer sets give 午, 7 give 酉 and 5 give 寅.

- A (recommended). The clock window is the title for all twelve and the small line is dropped. It is the brief's own fallback and the owner's words for Q9: "Sign and clock, no animal". Two lines in `ChartResonanceScreen.jsx` (148 and 150), and `pinyin.js` can fold back into `depthResolve.js`.
- B. Keep the romanised names as built.
- C. Names with tone marks (Yín, Yǒu, Wǔ). Needs a new table, which this batch may not add.

The two runner chips already read by sign and clock ("also resonant · 酉 5–7pm"). A chip has one line, so the romanised name alone would tell the reader nothing ("also resonant · 酉 You").

## Q2 (F9). The Mentor's privacy notice still says "life context"

`AIConsultantScreen.jsx:273`, the first-use notice: "your chart and life context are sent to our AI provider (Anthropic)". "Life context" was the Self-Report. On the design pass nothing of it is sent now: the request carries the chart context and the messages. The notice does not claim the Mentor has read a Self-Report, and it is a consent text, so it is left as it is.

- A (recommended). On the design pass: "your chart and your messages are sent to our AI provider (Anthropic)". One line, behind `DP2`. The owner or whoever keeps the privacy policy should see it first.
- B. Leave it. It promises more than is sent, never less.

## Q3 (F9). The worker still tells the model about the Self-Report

`workers/llm/index.js` lines 58 and 60 (the voice charter): "If their Self-Report context is present, read their situation through it" and "…and their composed Self-Report". Worker code is outside this batch. With the two keys gone from the context the first sentence never applies and the second names a text that is not there.

- A (recommended). Take both mentions out of the charter in the release that turns `DP2_LIVE` on, when elementum.life stops sending the Self-Report too. Until then elementum.life still sends it and needs the sentences.
- B. Leave them for good.

## Q4 (F6). Two choices on the "being written" page

- The line is the owner's, word for word: "This year's reading is being written." It also shows when the reader picked the year before. A (recommended): keep it. B: "That year's reading is being written." for a lived year, as the page says "That year's energy" elsewhere.
- Under the name the page shows the sign row of a written year as it stands: the ink dot of the year's element and "Fire is your Order". The sentence is worked out by the engine, not written. A (recommended): keep the row whole. B: the dot alone (drop the template string at `AlmanacYearB2.jsx:345`).

## Q5 (map). Three things the map session should know

- `Reading/Database/datamap/FOUND_ON_THE_WAY.md` is a hand-finished list ("Nothing here is fixed in this task"). Its rows 1, 2, 4, 5, 6 and 9 of the first group and rows 1 to 3 of the last are now fixed on the dev link. It is not edited. A (recommended): the map session marks them when this batch is pushed.
- The Flags view lists 86 variables under "not in the station" and the map counts 88. Three flagged variables are dormant and drawn by no field (`code.depthResolve.STAR_GLOSS`, `code.depthResolve.GLOSS`, `code.journeyData.REL_HEAD_FALLBACK`), and one listed variable carries the flag on a binding and not on itself (`tpl_type · circle`). The fold now says so in one line. A (recommended): flag `tpl_type · circle` in `variables.json`, or take the flag off its binding.
- The hour's name is read from PINYIN. The map keeps the field bound to `code.ChartResonanceScreen.HOURS` and says so in the notes. A (recommended): no new variable until Q1 is ruled. B: add `code.pinyin.PINYIN` (BRANCH × 12, text held in code).
