# Beta 1 content audit · the engine and code batch (2026-12-01)

The owner ruled every row with option A on 2026-12-01 (`../RULINGS.md`). This batch carries out the bug rows and the
code-only behaviour rows. Ten items, ten commits on `main`, each pushed (a push deploys both sites).

**Status: 6 done, 4 partly done (the code half is done and the part that needs new reading text is left alone), 0 stopped.**
No reading text was written or changed. No engine golden file was re-blessed.

## 1 · The items

| # | Item | Status | Commit | Test chart, before → after | Seen in a browser? |
|---|---|---|---|---|---|
| 1 | **E-1** unknown hour counted as natal | done | `bf179b9c` | 1992-05-25, hour unknown (壬申 乙巳 辛丑): 2026 showed no guest → **the Noble Helper, the Blossom Charmer**; the current decade gains the Noble Helper | no, resolver only |
| 2 | **DM-4** code half | partly done | `cc11c92a` | 1962-04-17, hour unknown: Water led with the Alchemist (偏印, from the unread hour's 癸) → **the Sage (正印)**. The allies line still reads "Two of your three other signs" (text unchanged, slot added) | no, resolver only |
| 3 | **E-2** current decade past 75 | done | `123a5ee0` | 1949-11-20 (aged 77): no Now decade, strip ended at 66 → **decade from 76 shown as Now**, strip `… 66 76(now)` | no, resolver only |
| 4 | **ALM-9** the rows confirmed in code | partly done | `3a52da72` | 1966-06-15, Year page: "once in 12 years" on an exact repeat → **"once in 60 years"**. 2012-04-12 (aged 14): "Your Day Gate opens, at 35" → **"Your Month Gate opens, at 16"**. 1979-06-14: "2027 · A new decade" sorted first → **after "2027-02-04 · A Fire year begins"** | no, resolver only |
| 5 | **DM-9** cover headline | done | `014e0822` | 1995-04-29 18h, Fire page: "· THE FORGE SOFTENS THE BLADE" alone → **"Fire forges the Blade"** above it | **yes**, before and after |
| 6 | **ALM-3** favours pair follows its row | done | `bcd983e8` | 1962-04-17, 2 Dec 2026: Career, tested, showed the god's helping pair "Keeping a promise over starting a new one" → **the landing's pair "One clear reason over three defences"**. 1 Dec 2026 (Earth, even): three god pairs → **none** | no, resolver only |
| 7 | **DOM-4** health line on a Health seat | done | `f657c95c` | 1995-04-29, the Artisan inside the Year Gate (rules Family, Health): Health paragraph and "The body." → **Health paragraph only**; the other six seats keep the line | **yes**, after |
| 8 | **ST-6** one row per guest | done | `742a7c1b` | 1995-04-29: the Temple Poet under 2027 and again under 2030 → **"2027 and 2030 · the Temple Poet"**, once. 1977-05-09: two Empty Seat cards → **one, "2026 to 2045"** | **yes**, after |
| 9 | **P-3** code half | partly done | `228f8433` | 2012-04-12 (aged 14): Career line and chip, Wealth favour, a 2027 landing → **none of them**; 2015-08-20 (aged 11): the Blossom Charmer under 2029 (age 14) → **not listed**; 6 Dec 2026 led "work pushes back" (Month Gate) → **leads on the Hour Gate, no Career pair** | Life Chapters **yes**; Stars and the Almanac resolver only |
| 10 | **DM-1 step 1** | partly done | `19c7d90a` | 1951-02-23, no hour, Water 0%: "release Water through Earth" and ribbon "Release Wood and Water" → **no remedy block, "Release Wood."**; 2003-04-08 (Balanced, Metal 0%): "Feed the self. Borrow ground and practice." → **no step line** | **yes**, after |

Scripts and outputs are in this folder, one set per item: `NN-*.mjs`, `NN-*.before.txt`, `NN-*.after.txt`, and
`*-browser.mjs` with a `.png` where a screen was looked at. `_lib.mjs` builds a chart the way the app does.

## 2 · What each change is, and where

**1 · E-1.** `arrivingStars` built its natal set with the hour pillar always read. It now takes `hourUnknown` (default
the chart's own flag) and hands it to `starsOf`. Stars, Life Chapters and the Almanac pass it. The Almanac never used
the natal flag, so its pages do not change. Files: `src/engine/depth/stars.js`, `src/components/reading/depthResolve.js`,
`chaptersResolve.js`, `src/engine/almanac/index.js`.

**2 · DM-4.** `buildEnergyChart` leaves the hour pillar out of `resolveElementFaces` when `chart.meta.hourUnknown`. The
consultant payload made the same call with the same bug, so it gets the same one-line guard (not named in the brief;
same defect). `buildMergedModel` passes the engine's count as `{Of}` ("two" or "three"). Files:
`src/engine/buildEnergyChart.js`, `src/components/dashboard/consultantPayload.js`, `src/components/journey/journeyData.js`.

**3 · E-2.** Life Chapters reads decades up to the later of `DEC_MAX` and the current decade's start, for the chapter
and the strip. A lived decade between 75 and the current one shows too (a reader of 88 gets 70, 80, not a gap).
`DEC_MAX` is unchanged. File: `chaptersResolve.js`.

**4 · ALM-9.** A 伏吟 lead reads "once in 60 years" (year) or "once in 5 years" (month). `['month', 16]` joins the gate
rows. Year-only rows sort by the birthday. Files: `src/engine/almanac/index.js`,
`src/components/dashboard/almanac/almanacResolve.js`.

**5 · DM-9.** One line in `JourneyStage.jsx` where `NameRung` is mounted: the row passed in carries the merged row's
`head`. Nothing else in that file or in `EnergyJourney.jsx` changes.

**6 · ALM-3.** In `domainBoard`: the god's pair shows only where the row reads as the energy alone marks it (open on a
helping energy, tested on a heavy one). A row a landing has turned shows that landing's pair. On an even energy no god
pair shows: a row with a landing shows the landing's pair, a row with none shows nothing. `AlmanacViews.jsx` gets one
filter so a row held by rule is not listed as "pair to write" on the dev site. The engine's weights and directions are
unchanged.

**7 · DOM-4.** One condition in the seat card (`JourneyStage.jsx`): `p.healthLine && !p.domainReadings?.Health`.
13 of the 70 seats rule Health.

**8 · ST-6.** `resolveStars` groups the year rows by guest (`when`, `label`, `years`) and merges a guest that comes
with this decade and the next into the current decade's card. `DepthViews.jsx` prints one row per guest with the same
classes as before. `ComparativeAnalysis/Prompts/audit/pages.mjs` prints the new label.

**9 · P-3.** Shared constants in `domainsResolve.js` (`MINOR_AGE`, `ADULT_DOMAINS`, `ROMANCE_GUESTS`). Life Chapters:
no Career, Wealth or Love line, board chip or decade favour for a reader under 16; no year landing and no romance
guest chip under a year lived under 16. Stars: neither romance guest with a decade the reader is in or enters under
16, nor under a year lived under 16. Almanac: for a reader under 16 the Month Gate's bonds are dropped in `readPeriod`
(no lead, no mark on the map, no domain weight, no reminder), and the Career and Wealth rows show no pair.

**10 · DM-1 step 1.** All in `buildElementScreen` and `buildMergedModel` (`journeyData.js`); no screen file is touched.
The remedy and its advice paragraph are held on a thin or absent energy to release; the edge on an absent energy; the
ribbon's Release list and sentence leave out an absent energy; a Balanced page drops the unrooted carry line.
In a sweep of 1,500 charts the Release list never came out empty.

## 3 · New reading text the skipped parts need

Nothing below was written. Each is for the owner's sample-first method.

| From | Station key or place | What is needed |
|---|---|---|
| DM-4 | `TEMPLATED tpl_codex_tests · allies.pass` and `· allies.fail` | The two lines with the `{Of}` slot in place of the fixed "three", and a plain word for "signs". Today: "{N} of your three other signs back {Core}." and "{N} of your three other signs backs {Core}. It takes two." The slot is live; the text is unchanged, so a no-hour page still says "three" |
| DM-4 | the run page | One line that the chart is read without a birth hour (the report's third line) |
| ALM-9 (E2) | `AlmanacViews.jsx` line 200, screen text | "A Void day: what starts today arrives late or light." needs station wording with no colon, shown only when the void does not lead. Not touched |
| ALM-9 (E5) | `almanacResolve.js`, the rows ahead | "Another {El} year begins" when next year's element repeats this year's. Only the sort was fixed |
| DM-1 (DM-M04) | THE EDGE on a thin energy | A "latent" lead ("When {El} reaches you, it shows in…"). A thin energy's edge still shows as before |
| DM-1 (DM-M06) | `tpl_ladder` | The absent form of the bridge and a keep bridge for a Balanced page (step 2 of the ruling, about 12 lines) |
| P-3 | Life Chapters | 10 child "decade now" lines and 18 school-and-home landings (the ruling's writing half). Until then a reader under 16 still reads the adult "decade now" line ("You stand straighter at work and among peers", seen at 14) |

## 4 · Choices made inside a ruling, for the owner to check

- **ALM-3.** The ruling names rows "the landing marks tested or mixed". On a heavy energy a row is already tested by
  the energy, so it keeps the god's heavy pair; a row a landing lifts to mixed or open shows the landing's pair. With
  several landings on one row, the one against the energy's direction leads, then the heavier kind.
- **ALM-3, even energy.** The row still reads "Open" on the ring, because the engine treats even as helping. Only the
  pair is held, as ruled.
- **ST-6.** The merged Empty Seat card carries a label built from the existing one: "With your Horizon and Steward
  decades, 2026 to 2045". It keeps the current decade's reading ("This decade…"); the "next decade" reading is not
  shown. Year readings open "That year" under a label that may hold two years.
- **P-3, Life Chapters.** With the three domains out, a chapter fills its two or three lines from the other five
  (Family, Social, Health, Mind, Growth), by the existing ranking.
- **P-3, Stars.** A decade guest is held when the reader is under 16 and the decade begins before 16. It shows from
  the birthday at 16.
- **P-3, Almanac.** The Month Gate is dropped whole for a reader under 16, so the map shows no mark there. Love pairs,
  the Hour and Day Gate landings, and the Year page's Career and Wealth lines (Domains-owned) still show to a reader
  under 16: the ruling names only the Month Gate landings and the Career and Wealth pairs.
- **DM-1.** On a Balanced page whose core is at 0% the "What it means now" box has nothing left and does not show.

## 5 · Gates

Run before every commit, from `Elementum_App`: `npm run check` exit 0, `node tools/qa-reading-coverage.mjs --n 1200`
"PASS: every line on every section is written" (0 failing lines), `npm run build` exit 0. All ten runs passed.
`node tools/voice-audit.mjs` after the last commit: clean (71 registry rows enforced).

**Golden files.** `tools/qa-golden/engine-accuracy.json` did not move (its six cases have a known hour). New cases
were added to `tools/qa-depth-golden.mjs` (E-1, DM-4, E-2, DM-9, DOM-4, ST-6, P-3, DM-1) and
`tools/qa-almanac-golden.mjs` (ALM-9, ALM-3, P-3). One case was changed after it was written: the ALM-9 month-repeat
example moved from a child born 2021 to an adult born 2001-12-20, because P-3 holds back a child's Month Gate.
The E-1 and DM-4 cases fail on the code as it was before each fix (checked for E-1 by stashing the fix).

## 6 · Not verified

- Items 1, 2, 3, 4 and 6, and the Stars and Almanac parts of 9, were seen through resolver calls only, not on a screen.
- The browser checks used the dev server with seeded births, advisor tier. elementum.life itself was not opened.
- `tools/qa-reading-coverage.mjs` builds its no-hour charts without the calculator's `hourUnknown` flag, so it does
  not exercise the DM-4 god pick. The golden case does.
- The Domains "By decade" tab and the Blueprint still stop at `DEC_MAX = 75` (Domains-owned). E-2 was fixed in Life
  Chapters, where the finding is.
- The push worker's reminder copy was not checked against the P-3 change; reminders are off until that worker is
  deployed by hand.
