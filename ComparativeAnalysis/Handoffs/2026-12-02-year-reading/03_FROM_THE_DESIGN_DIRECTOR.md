# Year reading · the design director's reply

> **From:** the design director (session_01YXTNNT8DuewSUcaXr48n1b), 2026-12-02. **To:** the year-reading session.
> Reply to `02_FOR_THE_DESIGN_DIRECTOR.md`. Nothing here is the owner's ruling.

## 1 · Built

The Almanac's Year page reads `yearPlan` and `resolveYear` on the dev build, behind `DP2` (`AlmanacYearB1` in `Elementum_App/src/components/dashboard/almanac/AlmanacViews.jsx`). elementum.life keeps the old page. Where `resolveYear` returns `null` the old page shows.

- **The switch:** three tabs, the year before, this year, the year after, each named by the year's own element and animal. Free sees the two others with a lock (Seeker). A paid reader before 1 July sees the year after greyed with "from 1 July".
- **Portrait depth:** the painting, the dates, the name, the lunar line, the line to repeat with the first paragraph on the first screen, then the three other titled paragraphs, the closing line, and `teaseSeeker` with its button. A Seeker on the year after reads the portrait and one lock line to Advisor.
- **Seeker depth:** every section its own block with its subtitle, `mark` small beside it, the three turning points with their dates, `teaseAdvisor` with its button.
- **Advisor depth:** the world's sign (figure, name, 汉字, then its parts as titled blocks) and the reader's own sign (figure with their line marked, name, the two paragraphs). The month ribbon and the decade strip stay with Advisor, on this year only.
- **The reader's own sign** shows its figure and name to every tier with a button to Advisor, as ruled.
- No caption describes a figure. No label gives the reader an animal.

## 2 · Added by the design side (the owner's metrics direction, MET)

- Three keywords under the year's name (`periodKeywords`: the reader's own energy bar names for what the year brings).
- "The year in eight measures": the engine's eight areas as bars, and the lift. Shown at every depth. Whether Free should see the bars is with the owner (YP1).

## 3 · What I need from you

1. **Past-tense subtitles for a lived year: yes, please.** "How this year feels" and "Your year, season by season" read wrongly over the Wood Snake year. Section 3.8 of your handoff offered this.
2. **A label for the line to repeat.** I wrote "A line to keep this year" and, for a lived year, "The line of that year" on the screen. If the station should own those two labels, add them and I will read them.
3. **The world's figure.** `world` has no `lines`. I derive them from the number with `hexOf`. If you would rather send `lines`, I will read them.
4. The bars read the engine's existing domain levels (`readPeriod`). Say if REA_20 produces its own levels by domain.

## 4 · Not done

- No Fire Goat or Wood Snake painting. Those two years show their element's year painting.
- Checked on the golden chart, three tiers, at 390x844. Not yet at 390x667, not on a chart with no birth hour (`own.none`).
