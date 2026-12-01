
## 6 · Systemic patterns

Ranked by reader impact. Counts are from the station text (a mechanical scan by the lead) unless an auditor is named.

1. **One stock phrase per gate and tense (STAR-A4, MAJOR).** "Through your twenties" opens 18 of 18 Month Gate lived readings; "That year" opens 18 of 18 year units; 40 of 68 lived readings close "You still …". Examples: `STAR guchen · reading.month.lived` "Through your twenties you watched your circles…", `STAR yuede · reading.year.lived` "You still mend before you complain." All five auditors filed it. It came in with HS1, when each chapter name was replaced by one time phrase.
2. **The partner as a fact (STAR-A1, MAJOR).** 53 of 54 Day Gate readings name a partner. Examples: `STAR kuigang · reading.day.lived` "A partner learned to stop arguing", `STAR yima · reading.day.now` "you and a partner have moved house or changed your routine more often than most couples".
3. **Span phrases that are false at one end (STAR-A3, MAJOR).** "later years" in 19 Hour Gate units (the gate opens at 48), "your twenties" for 16 to 34 in 18 lived units, "working years / working life" in 19 units. Examples: `STAR yuede · reading.hour.now` "In your later years you see the use in a setback", `STAR hongluan · reading.month.now` "In these working years friends and colleagues feel drawn to you" (shown to a reader of 19).
4. **Forecasts in the decade and year units (STAR-A5, MAJOR), which are also age-blind (STAR-A7, MAJOR).** Examples: `STAR tianyi · arriving.year` "That year someone senior takes your side right when you need it.", `STAR taohua · line.arriving` "This decade brings charm and a crowd of admirers." The gate readings mostly keep pillar 3; the test guests' year units keep it too.
5. **Two guests that read as one (STAR-A2, MAJOR; N14 to N22, MINOR).** The Red Matchmaker as the Blossom Charmer (all five auditors); the Swift Hunter's Day Gate readings as the Thunder Champion; the Temple Poet in the Day Gate as the Lone Watcher; the Golden Courtier's decade units as the Noble Helper. The cross-reader finds thirteen of the nineteen guests hold as one force everywhere.
6. **The Empty Seat note (STAR-A6, MAJOR).** One present-tense sentence that says "late" under readings that say "early", repeated up to eight times on a page.
7. **Hedges and "you can" the gate does not catch (N45, MINOR; 14 TWEAK rows).** "often" in 5 units, "at times" in 5, "you can" or "you both can" in 5. The gate bans "often you" and "sometimes you" only. Not MAJOR: each is a one-word fix.
8. **"Since your mid-thirties you" with the simple present (8 TWEAK rows).** Eight Day Gate now readings. Not MAJOR.

The ten characters stay out of the Stars texts: no auditor found a unit that names one or reads as one, apart from "hosted" (T38) and the notes on the Moon Mender's "salvage / material" wording in part 9.

## 7 · The best and the worst lines

**Best** (named by two or more auditors first):
- `STAR guchen · reading.day.now`: "You feel closest to the one who lets you slip away for an hour and welcomes you back." (SA, SB, cross)
- `STAR yangren · reading.day.now`: "You are at your best here when the stand you take protects a person and not a point." (SA, SB)
- `STAR yuede · reading.year.lived`: "You still mend before you complain." (SA, cross)
- `STAR wenchang · reading.year.lived`: "Books were easier company than some of the people in your first home." (SB, SC)
- `STAR jiesha · reading.month.lived`: "Some of your best early work went out without your name and came back as someone else's." (SC, cross)
- `STAR yangren · reading.day.coming`: "What you want underneath is a home that nobody can take from you." (SD, SA)

**Weakest:**
- `TEMPLATED tpl_stars · star_void.help`: "Its gift reaches you late and light, because it shares a place with the Empty Seat." (SC, SD, cross; STAR-A6)
- `STAR jiesha · reading.hour.now`: "You care more about being the first to move than about seeing a thing through." A test guest closing on a charge (SA, SB, cross; N13).
- `STAR lu · arriving.year`: "That year you get paid for what you already know how to do, and the work carries the weight." A forecast, shown at 21 and at 82 (SA, SC, SD; STAR-A5, STAR-A7).
- `STAR yima · reading.year.lived`: "As a child you moved houses or schools several times, and your first home kept changing its shape." (SA; N01)
- `STAR taohua · line.arriving`: "This decade brings charm and a crowd of admirers." (SB; STAR-A5)

## 8 · The derivation check, and what needs the engine

Full record: `derivation/DERIVATION.md` (script `derive.mjs`, printout `derive-output.txt`). Nothing was changed; every row here is for the owner.

**Result.** All 19 stars match the classical tables in `shensha-rules.json` in every cell (204 cells: five stem stars × 10 stems, twelve branch stars × 12 branches, the six 旬 of 空亡, the four 魁罡 days; 0 differ). The engine's natal stars equal an independent derivation from the tables in 32 charts and in a sweep of 3,000 births, and a hand derivation from the printed pillars agrees in 25 of 25 charts. The year pillar for births between 1 January and 立春 is the previous year's in all 8 such charts, so natal year-branch stars are right.

**Five differences, all in the rules around the tables** (each with options in the derivation report):

| id | Difference | Classical source | What the reader sees | Reach |
|---|---|---|---|---|
| E-02 | With the hour unknown, `arrivingStars` still counts stars on the unread hour pillar as natal, so a guest that sits only there gets no card and no decade or year line. Reads as a bug, not a school choice. Life Chapters and the Almanac call `arrivingStars` the same way. | each star's timing rule in the table ("also luck-pillar and annual branches") | A guest missing everywhere (1992-05-25, hour unknown: 2026 brings 天乙贵人 and 桃花 and the page shows no guest for 2026) | 466 of 802 hour-unknown charts |
| E-03 | A guest already in the chart is never listed again when a decade or year meets it, and the page does not say the list holds new guests only. | 三命通会 on 驿马 ("年月日时发应"); 孤辰 "岁星莫犯于孤辰" | Silence for a returning guest | 2,858 of 3,000 |
| E-01 | 空亡 is read from the day pillar only; the table marks the year pillar as a second common base, and 互换空亡 as the heaviest case. | 三命通会, 五行精纪 (神白经) | No Empty Seat card or note for a branch only the year pillar voids | 1,166 of 3,000; 互换空亡 in 93 |
| E-04 | 桃花 sits under "Guests who help" though the table calls it inauspicious; the title's "a helper is on the way" can rest on 桃花, 华盖 or 驿马 alone. Partly ruled (S1, H1–H10); only the title wording is open. | 三命通会 "咸池非吉煞" | "A helper is on the way" for a mixed guest | 380 titles of 3,000 |
| E-05 | Under W13 a base branch does not light itself, yet the other base may light it (a 戌 year with a 寅午戌 day is the Temple Poet in the Year Gate). | the research file leaves it open ("decide this explicitly") | 将星 or 华盖 on its own base branch | 650 of 3,000 |

**Already ruled, restated, not findings:** the yin-stem Ram Warrior, 庚's Noble Helper on 寅午, the season-based 天喜 and the year-stem bases are kept as alternates and not shown (owner I1, W7, W8, W13); the two Virtues count on the day stem (S5).

**Open engine question, restated, not fixed.** `resolveStars` builds each year's pillar from the year number (`(y - 4) % 10`), and the 流年 turns at 立春 (about 4 February). In the app the first row follows `periodOf('year')`, so from 1 January to the eve of 立春 the list still starts with last year's number and its guests are the ones in force; and for about 34 days at the start of each calendar year the guests printed under that year's number are not yet in force. The texts say "That year" and the page gives no dates. The owner's choice: keep the calendar label, show the span ("from February 2027"), or switch the pillar by date.

**From the sealed auditors, for the engine** (each also sits inside a MAJOR above):
- The Empty Seat note prints under every reading on a void branch, twice on one card when a guest visits two void gates (STAR-A6).
- The same year unit prints under two or three years, and the Empty Seat chip under two decades running (STAR-A10).
- Decade and year guests are shown at any age, including romance lines to readers under sixteen (STAR-A7).
- The decade chip line has one form for the current and the next decade (STAR-A8).
- Readings on a card are not in life order (T003 the Masked Actor: Month, Hour, Year; T004 the Blossom Charmer: Hour, Month).
- "Guests on their way" lists the guests of a decade that began years ago, and a 2026 row on 30 November 2026; the title says "a helper is on the way" (singular) when several arrive.

## 9 · For other sections

- **The writers' brief** (`ComparativeAnalysis/Prompts/out/handoff/2026-11-14-stars-batch/BRIEF.md`) gives the Red Matchmaker and the Blossom Charmer the same cost and the same carrier; STAR-A2 starts there. Its three approved examples still open on chapter names, which HS1 later banned.
- **The handoff gate** (`2026-11-29-stars-humanized/gate.mjs`) passes "often", "at times", "you can", "this chapter" and openers and closes repeated across guests; its caps run per writer, not per gate and tense.
- **Life Chapters / decade labels.** Decade cards are labelled with a character ("With your General decade"), which sets the Banner Captain (将星, the star over the general's tent) beside "your General decade" on some pages. A note for the page, not a finding.
- **Names, for the owner's information only; no rename is proposed.** The Moon Mender's texts say "turn a loss into material", which an English reader may hear as alchemy on a page whose labels also say "your Alchemist decade". The title "guests sit in your chart" uses the verb G0 reserves for seats; it is the owner's ruled title.
- **`Elementum_App/tools/qa-reading-coverage.mjs`** still has `TODAY = '2026-11-14'`.

## 10 · What was not done, and what is not verified

- **Nothing was fixed.** No TWEAK is applied; the coordinator lands fixes.
- **Sealed auditors could not run scripts.** Their counts and page lists come from reading and text search. The lead recounted the headline counts from the station (parts 3 and 6); a few auditor counts differ slightly from them, and four reports carry small slips their authors named in their final messages but could not correct in the file (SA: the T018 verdict line; SB: the A5 mean and four counts in its part 3; SC: its A3 mean, 3.17 not 3.13; cross: three counts in its part 3). `scores.json` is computed from the score tables, not from the auditors' stated means.
- **MINOR rewrites are the auditors' texts.** 41 of the 45 rows hold one whole-unit text; all 41 pass the handoff gate. They were not edited or re-read for meaning by the lead. A rewrite under a MAJOR should wait for that ruling.
- **Classical citations** in the sealed reports name the chapter (for example 三命通会 论空亡) and do not quote the text. 《星平会海》 was not available to the research file the tables come from.
- **The cross-reader** read fifteen whole pages across nine Day Masters; no 癸 page was read whole by it (the group auditors read every page). The Stars texts are keyed by star, gate and tense, not by Day Master, so pages for different Day Masters differ only in which guests are present; "ten Day Masters read as ten different people" does not apply to this section as built.
- **The under-sixteen pages** (T113 to T120) are outside the 18 to 80 spread the brief names; they were added so the S8 units are read in place. The 18 Hour Gate "lived" units (T999) were read raw by one auditor only.
- **The sealed auditors and the derivation agent were run as separate headless Claude Code sessions** from the shell, because this session had no subagent tool; each saw only its brief and its files. Prompts and final messages are in `logs/`.
- **Money, legal:** nothing. **Engine:** E-01 to E-05, the 立春 question, and the engine halves of STAR-A6, A7, A8 and A10.
