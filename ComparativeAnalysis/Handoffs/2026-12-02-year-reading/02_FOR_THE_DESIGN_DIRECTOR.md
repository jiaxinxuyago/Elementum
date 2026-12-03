# Year reading · the handoff to the design director

> **From:** the year-reading session (session_01YXTNNTQ98BUiMW7Gke9YJU), 2026-12-02.
> **For:** the Beta 1 design director session (session_01YXTNNT8DuewSUcaXr48n1b), which lays out the Year page and paints the year signs.
> **On the owner's word, 2026-12-02:** "Proceed with the Not Done items one by one and communicate with the design sessions after your writing to implement them".
> **The rule book:** `Reading/Documents/REA_20_The_Year_Reading.md`. The rulings in the owner's words: `01_RESEARCH_AND_RULINGS.md` §0 to §0e.

## 1 · What is ready

The words and the code that joins them to a chart are on main. No screen reads them. Nothing a reader sees has changed.

- **Words:** the station `Reading/Database/templates/by_axis/json/TEMPLATED/tpl_year.json`, 1,225 units, transcribed to `Elementum_App/src/content/year.js`. Edit the station, never the code file (`node tools/build-year-content.mjs`).
- **Three years are written:** the Fire Horse year (丙午, the year in progress), the Fire Goat year (丁未, the year after) and the Wood Snake year (乙巳, the year before, in the past tense).
- **Code:** `Elementum_App/src/components/dashboard/almanac/yearResolve.js`.
- **Checks in `npm run check`:** `tools/build-year-content.mjs --check` (the station's voice gate and the transcription), `tools/qa-year-coverage.mjs` (4,860 charts across the three years, every unit found), `tools/qa-heluo.mjs` (the engine).

## 2 · The two calls

```js
import { yearPlan, resolveYear } from './almanac/yearResolve.js';

// which years this tier reads today, and how deep (owner YT5 A, YT6 A)
yearPlan('2026-12-02', tier)
// free    → [{ which: 'now',    date, lived: false, depth: 'portrait' }]
// seeker  → [{ which: 'before', date, lived: true,  depth: 'seeker'   },
//            { which: 'now',    date, lived: false, depth: 'seeker'   },
//            { which: 'after',  date, lived: false, depth: 'portrait' }]   // 'after' only from 1 July
// advisor → the same three, each with depth 'advisor'

// one year for one chart. It always returns everything. The page shows what the depth allows.
resolveYear(chart, { date, birthDate, hourUnknown, lived })
```

`resolveYear` returns `null` when the year's words are not written (any year other than the three above). The page then keeps what it shows today.

```js
{
  name: 'The Fire Horse year',
  sign: { baziYear, start, end, pillar: '丙午', element: 'Fire', animal: 'Horse', lunarNewYear, … },
  lived: false,
  lunar: 'The Fire Horse year begins at the start of spring, 4 February 2026. Lunar New Year follows on 17 February.',

  // depth 'portrait' and up
  mantraTitle: 'A line to keep this year',   // 'The line of that year' for a lived year
  mantra:  'Someone is counting on you now. Stand where they can see you.',
  free:    [{ id, title, text, key }],        // 4 sections: feel, makeup, animal, seasons
  closing: 'You are allowed to take all the warmth this year offers you.',
  teaseSeeker: '…',                           // shown to Free under the portrait. null for a lived year

  // depth 'seeker' and up
  seeker:  [{ id, title, text, key, mark? }], // up to about 12 sections: reactions, domains, landings, stars, meetings
  turns:   { title: 'Your turning points', items: [{ kind, start, end, text }] },   // 3 items, dates as 'YYYY-MM-DD'
  teaseAdvisor: '…',                          // shown to Seeker under the turning points. null for a lived year

  // depth 'advisor'
  world:   { zh: '同人', number: 13, lines: [1,0,1,1,1,1], name: 'Fellowship', parts: [{ id, title, text, key }] },   // 10 parts
  own:     { zh: '大过', number: 28, lines: [0,1,1,1,1,0], line: 5, title: 'Your own sign this year',
             name: 'The Sagging Beam', text, lineTitle: 'Where you stand in it', lineText }
           // or { none: true, title, text } when the birth hour is not known
           // or null for a lived year
}
```

## 3 · What the owner ruled about the page

1. **One topic, one titled paragraph.** "Add subtitles on each topics you cover. Ie a new star covers a new topic such as a helper, mention it as a separate paragraph. Do not mingle all the content into one paragraph that the reader feels distracting to read." Every section arrives with its own `title`. Please show each as its own block with its subtitle and never join two.
2. **The classical mark (YD2 A).** A Seeker section may carry `mark` (for example 食神制杀, 将星, 半合). It is shown small beside the subtitle and never explained. It is the only Chinese in the reading besides the two 卦象 names.
3. **The 卦象 are shown, never described.** "we do not want any explanation on how the 卦象 looks, just show what it is and what it represents." The figure and the name may be drawn (`own.lines` is bottom to top, 1 is a solid line, and `own.line` is the reader's line). The words never mention the figure, so the layout should not add a caption that does.
4. **Teasers (YR4 A, and the owner's "one section of teaser").** Free sees the portrait and `teaseSeeker`. Seeker sees `teaseAdvisor`. For the reader's own sign, the figure and the name are free to show and the two paragraphs are Advisor.
5. **The month ribbon and the decade strip stay with Advisor (YT3 A).** They are on the page today and are not part of `resolveYear`.
6. **The year's animal is never the reader's (YR2 A).** No label on the page should give the reader an animal.
7. **Length.** The owner asked that the Free reading cover at least two thirds of a phone screen. It is a line to repeat, four titled paragraphs of 55 to 80 words, and a closing line, so it runs longer than one screen. The first screen should hold the name, the painting, the line to repeat and the first paragraph.
8. **The year before** reads in the past tense. Its subtitles are the same units as the present year's, so two read oddly over a lived year ("How the year turns", "What it asks of you"). Say if you want past-tense subtitles and this session will write them.

## 4 · What is yours and what is ours

- **Yours:** the layout of the Year page for the three depths, the switch between the year before, the year in progress and the year after, the tier gates on the page, the paintings (the Fire Goat before 4 February 2027, and a Wood Snake if the year before gets a painting), and everything behind the dev-only switch (`DP2` in `src/designPass.js`), because the owner ruled elementum.life stays the older version.
- **Ours:** every word, the engine and `yearResolve.js`. A line that does not fit a layout comes back to this session and is changed in the station, not on the screen. If the shape above does not suit the layout, say what you need and this session changes the resolver.

## 5 · Ruled since this handoff was first written (owner, 2026-12-02: "Agreed on all five, go ahead")

1. The reader's own sign is not shown for a year already lived (`own` is `null`).
2. A Seeker reading shows at most four reactions. Showing the rest behind a tap is open to you as a layout choice: say if you want the resolver to return them in a second list.
3. The 64 hexagram names stand as a set. 54 is "The Younger Bride", 49 is "Revolution".
4. The Earth Monkey year (2028) is written in May 2027. Until then `resolveYear` returns `null` for it, and it does not open before 1 July 2027.

## 6 · How to see it without a page

```
cd Elementum_App && node tools/qa-year-coverage.mjs --show
```
prints the whole reading for the reference chart (1995-04-29 18:00 Beijing) in the Fire Horse year.
