# Pictures and icons as variants (CB5)

Date 2026-12-03. Read-only audit. Companion to `COVERAGE.md`. [M7] is `assets.py`: it walked every image under `Elementum_App/public/` (341 files, 91.8 MB) and every icon source in `src`, and tested each path the code can build against the disk.

## 1. The answer on one screen

**The question.** Where the station holds a unit for every variant, does a picture or an icon exist for every variant too?

**The answer is no for pictures and yes for icons.** 17 picture families are variant grids a page can ask for. They need 239 files. 181 exist, 75.7%. 58 are missing in 3 families. For the icons: every measure, domain, function and element the new pages print has its icon. [M7]

| Finding | Count | Mark |
|---|---|---|
| Picture families a page can ask for | 18 of the 27 on disk: 17 variant grids and the library pool | [M7] |
| Files the 17 variant grids need | 239. 181 exist | [M7] |
| Missing files a page asks for | 58: 45 pair paintings, 3 year signs, and 10 persona seals on an older screen | [M7] |
| Files shipped in `public/` that no page reads | 44 files, 33.6 MB: 10 brush samples, 20 background references, 1 stem thumbnail, 5 fan paintings, 5 function paintings, 3 guide paintings | [M7] search of `src` |
| Distinct icon names | 75 in 5 sources | [M7] |
| Icon names defined in more than one place | 32: 14 in three places, 18 in two | [M7] |
| Places where `DES_14` and the disk disagree | 5 against the committed file. 1 against the edit a sibling session has in progress | section 6 |
| Painting credits recorded in the repository | none | section 8 |

**The rule that decides.** A picture varies by an axis only where a reader can see the difference and the owner has approved a test of that set (owner ruling 2026-11-05, "test, then batch"). Words vary by 50 cells or more at $0.09 to $0.75 a unit (COVERAGE.md, section 9). A painting costs credits and an owner's look each.

**The recommendation.** Paint the 3 year signs (the slot is approved, the gap shows now). Retire the pair painting slot in favour of the scroll strip, which is painted for all 50 cells, so every Day Master's page looks alike. Hide the persona seal slot. Draw no new picture set for the measures. That is 3 paintings and 0 new tests. The owner rules ASR-1 to ASR-4 (section 9).

## 2. The rules

| Rule | Statement | Ruling it rests on |
|---|---|---|
| S1 | One test of a new set is painted and shown before the rest is painted | owner 2026-11-05 (`Ink_Painting_System.md` section 4), `BETA_1_KICKOFF.md` line 194 |
| S2 | A slot with no painting shows its fallback or nothing. Never a broken image | `useArtSrc` in `inkArt.jsx`. The marker `ArtTodo` prints on the dev build only |
| S3 | A set already approved is reused before a new set is painted | AH1, owner 2026-12-03 ("pick a collection ... based on the approved ones we already have") |
| S4 | Icons are drawn in code. A new icon costs a review, no credits | IC1, IC2, owner 2026-12-03 |
| S5 | A picture is painted per variant only where the variant count is 10 or under, or the owner rules otherwise | no ruling exists. This is my proposed rule, put to the owner as ASR-1 |

## 3. Every picture family

Needed is every path the helper can build. Exist is the files on disk. [M7]

| Family | Path | Variant axes | Needed | Exist | Missing | Pixel size (files) | Weight a file, total | Helper | What a reader sees where a file is absent | Missing files |
|---|---|---|---|---|---|---|---|---|---|---|
| Day Master paintings D1 to D3 | `/concept-arts/stems/dm/{py}-d{1,2,3}.png` | 10 Day Masters x 3 pages | 30 | 30 | 0 | 1280x720 (10), 880x1100 (10), 1000x1000 (10) | 273 KB, 8.0 MB | `dmArt(stem, n)` | dev marker ArtTodo, else nothing | none |
| Day Master stage | `/concept-arts/stems/dm/{py}-stage.png` | 10 Day Masters | 10 | 10 | 0 | 880x1100 (10) | 244 KB, 2.4 MB | `dmStage(stem)` | nothing | none |
| Stem seal | `/concept-arts/stems/{py}.png` | 10 Day Masters | 10 | 10 | 0 | 440x440 (10) | 175 KB, 1.7 MB | `stemSealSrc(stem)` | nothing | none |
| Stem medallion | `/concept-arts/stems/proc/{py}-{el}.png` | 10 Day Masters (each with its own element) | 10 | 10 | 0 | 420x420 (10) | 233 KB, 2.3 MB | `paintSrc, plateOf(stem)` | nothing | none |
| Scroll strip | `/concept-arts/pairs/strip_{py}_{el}.png` | 10 Day Masters x 5 energies | 50 | 50 | 0 | 432x768 (50) | 158 KB, 7.7 MB | `stripArt(stem, el)` | the energy hero, plus ArtTodo on dev | none |
| Pair painting 3:2 | `/concept-arts/pairs/pair_{py}_{el}.png` | 10 Day Masters x 5 energies | 50 | 5 | 45 | 1100x733 (5) | 274 KB, 1.3 MB | `PAIR_ART(stemPy, el)` | the scroll strip of that Day Master and energy, plus ArtTodo on dev | pair_jia_wood.png, pair_jia_fire.png, pair_jia_earth.png, pair_jia_metal.png, pair_jia_water.png and 40 more |
| Fan painting | `/concept-arts/pairs/fan_{py}_{el}.png` | 10 Day Masters x 5 energies (only 庚 painted, a test) | 50 | 5 | 45 | 480x480 (5) | 255 KB, 1.2 MB | `none found in src` | n/a | fan_jia_wood.png, fan_jia_fire.png, fan_jia_earth.png, fan_jia_metal.png, fan_jia_water.png and 40 more |
| Energy hero | `/concept-arts/energy/hero_{el}_{yang|yin}.png` | 5 elements x 2 polarities | 10 | 10 | 0 | 1100x733 (10) | 259 KB, 2.5 MB | `energyHero(el, stem), periodArt(month|day)` | library tile | none |
| Function painting | `/concept-arts/sections/fn_{fn}.png` | 5 functions | 5 | 5 | 0 | 720x720 (5) | 186 KB, 0.9 MB | `FN_ART(fnKey)`, defined and never called | no page reads these files | none |
| Persona painting | `/concept-arts/personas/{god}.png` | 10 gods | 10 | 0 | 10 |  | 0 KB, 0.0 MB | `PERSONA_ART(god)` | ArtTodo on dev, a hole in the layout otherwise | 比肩.png, 劫财.png, 食神.png, 伤官.png, 偏财.png and 5 more |
| Domain painting | `/concept-arts/sections/dom_{domain}.png` | 8 parts of life | 8 | 8 | 0 | 720x720 (8) | 212 KB, 1.7 MB | `sectionArt('dom', name)` | nothing | none |
| Star family painting | `/concept-arts/sections/star_{family}.png` | 7 star families + the empty state | 8 | 8 | 0 | 720x720 (8) | 219 KB, 1.7 MB | `sectionArt('star', STAR_FAMILY[id])` | nothing | none |
| Life chapter painting | `/concept-arts/sections/chapter_{gate}.png` | 4 chapters | 4 | 4 | 0 | 1100x733 (4) | 253 KB, 1.0 MB | `sectionArt('chapter', gate)` | nothing | none |
| Compatibility painting | `/concept-arts/sections/compat_{a}_{b}.png` | 1 same + 5 feeding pairs + 5 checking pairs | 11 | 11 | 0 | 1100x733 (11) | 268 KB, 2.9 MB | `compatArt(a, b)` | nothing | none |
| Year element painting | `/concept-arts/sections/year_{el}.png` | 5 elements | 5 | 5 | 0 | 1100x733 (5) | 257 KB, 1.3 MB | `periodArt('year', el), sectionArt('year', el)` | nothing | none |
| Year sign painting | `/concept-arts/sections/yearsign_{el}_{animal}.png` | one per year the app can show: 2025 lived, 2026, 2027, 2028 | 4 | 1 | 3 | 1100x733 (1) | 256 KB, 0.2 MB | `sectionArt('yearsign', el_animal)` | the year element painting | yearsign_wood_snake.png, yearsign_fire_goat.png, yearsign_earth_monkey.png |
| Onboarding step painting | `/concept-arts/sections/step_{step}.png` | 6 steps | 6 | 6 | 0 | 880x1100 (6) | 277 KB, 1.6 MB | `OnboardingShell step art` | nothing | none |
| Guidance and tool paintings | `/concept-arts/sections/{guide|tool}_{name}.png` | 5 guides + 3 tools | 8 | 8 | 0 | 1100x733 (5), 720x720 (3) | 231 KB, 1.8 MB | `dpArt, sectionArt` | nothing | none |
| Dot signs | `/concept-arts/dots/dotf-{el}.png` | 5 elements | 5 | 5 | 0 | 148x148 (3), 146x146 (1), 153x153 (1) | 32 KB, 0.2 MB | `DOT(el), InkDot` | nothing | none |
| Library tiles | `/concept-arts/library/{t_el_n_w|p|s, g_hero_n}.png` | pool, not a variant grid | 74 | 74 | 0 | 1200x675 (10), 720x960 (25), 1100x733 (34), 760x760 (5) | 194 KB, 14.0 MB | `LIBRARY_DIR, SECTION_ART, elementArt` | n/a | none |
| Hero and ink headers | `/art/*` | fixed set | 13 | 13 | 0 | 9 sizes | 102 KB, 1.3 MB | `by file name` | n/a | none |
| Screen backgrounds | `/backgrounds/*` | fixed set | 24 | 24 | 0 | 390x844 (24) | 181 KB, 4.2 MB | `by file name` | n/a | none |
| Atmospheric depth maps | `/concept-arts/atmospheric/*` | fixed set | 2 | 2 | 0 | 595x310 (1), 725x310 (1) | 375 KB, 0.7 MB | `by file name` | n/a | none |
| App icons | `/icons/*` | fixed set | 4 | 4 | 0 | 180x180 (1), 192x192 (1), 512x512 (2) | 86 KB, 0.3 MB | `by file name` | n/a | none |
| Stem thumbnail | `/Stem Thumbnail/*` | fixed set | 1 | 1 | 0 | 1254x1254 (1) | 2533 KB, 2.5 MB | `by file name` | n/a | none |
| Brush samples | `/brush-samples/*` | fixed set | 10 | 10 | 0 | 1254x1254 (10) | 2527 KB, 24.7 MB | `by file name` | n/a | none |
| Background references | `/ChatGPT_Backgrounds_v1/references/*` | fixed set | 20 | 20 | 0 | 10 sizes | 186 KB, 3.6 MB | `by file name` | n/a | none |

Notes.
- The fan paintings (5 files for 庚) are named by no file in `src`. They are a finished test with no slot.
- `public/brush-samples`, `public/ChatGPT_Backgrounds_v1` and `public/Stem Thumbnail` are named by no file in `src`. They ship with the build.
- The 5 function paintings have no reader: `FN_ART` is defined in `EnergyJourney.jsx` and never called. `guide_codex`, `guide_consultant` and `guide_selfreport` have no reader either. With these, 44 files and 33.6 MB ship unread.
- A comment in `inkArt.jsx` says only two compatibility paintings are painted for Beta 1. The disk holds all 11. The comment is out of date.

## 4. Every picture slot on the new pages

| Page | Slot | Variant today | Painted | What a reader sees where it is absent | Gap |
|---|---|---|---|---|---|
| Energy tile, energy page 1, function pages | scroll strip | Day Master by energy | 50 of 50 | n/a | 0 |
| Function page, a lone last keyword | the same strip again | reuse by design | n/a | n/a | 0 |
| Energy page 1, the picture | pair painting | Day Master by energy | 5 of 50, 庚 only | the scroll strip of that Day Master and energy. A 庚 reader sees a wide painting, the other nine a tall strip. The dev build prints the marker | 45 |
| Seats list of an energy, persona seal | persona painting | god | 0 of 10 | nothing. The dev build prints the marker in the hole. The slot sits on a screen the in-progress `DES_14` calls the older design. Not measured: whether a Beta 1 page still opens it | 10 |
| Energy page name band | energy hero | element by polarity | 10 of 10 | a library tile | 0 |
| Function tile and pages | the scroll strip | Day Master by energy | 50 of 50 | n/a. The 5 function paintings exist and no slot reads them | 0 |
| Day Master pages 1 to 6 | D1, D2, D3, stage | Day Master | 40 of 40 | the dev marker | 0 |
| Almanac hub, month tile | energy hero, yang | element | 5 of 5 | reuse by ruling AH1 | 0 |
| Almanac hub, day tile | energy hero, yin | element | 5 of 5 | reuse by ruling AH1 | 0 |
| Almanac hub and Year page | year sign painting | one a year | 1 of 4: fire_horse | the year's element painting | 3 |
| Year page, the year before and the year after | year sign painting | one a year | wood_snake and fire_goat absent now | the element painting | counted above |
| Life Chapters | chapter painting | chapter | 4 of 4 | nothing | 0 |
| Life Chapters, a decade tile | no slot in code | none | 0 files, 0 paths | no picture | 0 by today's design |
| Domains | domain painting | part of life | 8 of 8 | nothing | 0 |
| Stars | star family painting | 7 families and the empty state, for 19 stars | 8 of 8 | nothing | 0 |
| Compatibility | pair painting | same, 5 feeding pairs, 5 checking pairs | 11 of 11 | nothing | 0 |
| Onboarding | step painting | step | 6 of 6 | nothing | 0 |
| Measures: function, day, pair, domain | icon only | measure | see section 5 | n/a | 0 |

The year sign gap shows today. A paying reader sees the year before (2025, Wood Snake) and, since 2026-07-01, the year after (2027, Fire Goat). Both fall back to the element painting while 2026 shows its Fire Horse. From 2027-07-01 the same holds for 2028, Earth Monkey.

## 5. Icons

| Source | Icons | Names |
|---|---|---|
| journey sprite (journey/journeyDefs.js) | 41 | ar-down ar-up dom-career dom-family dom-growth dom-health dom-love dom-mind dom-rel dom-social dom-wealth el-earth el-fire el-metal el-water el-wood fn-action fn-body fn-expression fn-mind fn-order ic-balanced ic-channel ic-charged ic-codex ic-fuel ic-link ic-receptive ic-save ico-arrow-r ico-chev-l ico-chev-r ico-close ico-lock ico-share ico-spark tab-compat tab-guidance tab-profile tab-reading tab-today |
| reading sprite (reading/ReadingSprite.jsx) | 34 | ar-down ar-up cm-chemistry cm-comfort cm-gives cm-growth cm-lasting cm-leads cm-trust dm-closeness dm-drive dm-mind dm-mood dm-stamina dom-career dom-health dom-rel dom-wealth el-earth el-fire el-metal el-water el-wood ico-arrow-r ico-chev-l ico-chev-r ico-lock tab-compat tab-guidance tab-profile tab-reading tab-today yy-yang yy-yin |
| public/icons.svg | 34 | dm-bing dm-ding dm-geng dm-gui dm-ji dm-jia dm-ren dm-wu dm-xin dm-yi el-earth el-fire el-metal el-water el-wood ico-arrow-r ico-back ico-chev-l ico-chev-r ico-dismiss ico-edit ico-empty ico-lock ico-sunrise read-chapters read-dominant read-elemental read-forces read-pillars tab-compat tab-guidance tab-profile tab-reading tab-today |
| day measure icons (almanac/dayMeasureIcons.js) | 5 | dm-drive dm-mood dm-stamina dm-closeness dm-mind |
| compat measure icons (tabs/compatMeasureIcons.jsx) | 7 | cm-chemistry cm-comfort cm-trust cm-growth cm-lasting cm-gives cm-leads |

**Does each printed thing have its icon?**

| Printed thing | Count | Has an icon | Where |
|---|---|---|---|
| Elements | 5 | 5 of 5 | journey sprite, reading sprite, `public/icons.svg` |
| Functions | 5 | 5 of 5 | journey sprite |
| Parts of life | 8 | 8 of 8, and a ninth, `dom-rel` | journey sprite. The reading sprite holds 4 |
| Day measures | 5 | 5 of 5 | reading sprite, `dayMeasureIcons.js` |
| Pair measures | 7 | 7 of 7 | reading sprite, `compatMeasureIcons.jsx` |
| Function measures | 15 | 0 of 15 | none. The bars carry their labels |
| Domain measures | 3 | 0 of 3 | none |
| Conditions and remedies | 5 | 5 of 5 | journey sprite |
| Day Masters | 10 | 10 of 10 | `public/icons.svg` |
| Star families | 7 | 0 of 7 | paintings carry them |
| Personas | 10 | 0 of 10 | no icon and no painting |
| Tier marks | 2 tiers | 1 lock | text seals 解 and 典 on the doors |

**Defined in more than one place.** 32 of 75 names. Each copy is drawn again by hand, so a change to one does not reach the other.
- In three places (14): el-earth, el-fire, el-metal, el-water, el-wood, ico-arrow-r, ico-chev-l, ico-chev-r, ico-lock, tab-compat, tab-guidance, tab-profile, tab-reading, tab-today.
- In two places (18): ar-down, ar-up, cm-chemistry, cm-comfort, cm-gives, cm-growth, cm-lasting, cm-leads, cm-trust, dm-closeness, dm-drive, dm-mind, dm-mood, dm-stamina, dom-career, dom-health, dom-rel, dom-wealth.
- One prefix means two things. `dm-` names the 10 Day Masters in `public/icons.svg` and the 5 day measures in the reading sprite.

## 6. `DES_14` against the disk

Compared with the committed `DES_14` (HEAD). A sibling session is editing the file now. Its uncommitted section 7 already records points 1 to 4. Point 5 stays open.

| # | The committed `DES_14_Asset_Map_Concept_Arts.md` says | The disk holds |
|---|---|---|
| 1 | nothing about `concept-arts/sections/` | 56 files, the folder the new pages read most |
| 2 | `stems/dm`: 30 paintings | 40: the 10 stage paintings are not in the document |
| 3 | `pairs/`: strips and pairs, no counts | 50 strips, 5 pairs, 5 fans. The fan set is not in the document |
| 4 | nothing about `concept-arts/personas/` | no folder. The code asks for 10 files there |
| 5 | nothing about `public/art/` | 13 files, read by 10 files in `src` |

They agree on: 74 library tiles, 2 atmospheric maps, 10 stems, 10 medallions, 5 dots, 10 energy heroes, 24 backgrounds, 1 stem thumbnail of 10.

## 7. Pictures that follow the database

Where the words vary, how far should the picture follow? The count each choice needs.

| Field | Words vary by | Picture today | One for all | By element | By Day Master | By Day Master and element | By year sign | By pair |
|---|---|---|---|---|---|---|---|---|
| Energy relation | 25 element pairs, yin and yang | pair painting 5 of 50. The strip covers 50 | 1 | 5 | 10 | 50 (45 to paint) | n/a | 25 by element pair (20 to paint) |
| Energy tile strip | 25 pairs | 50 of 50 by Day Master and element | done | done | done | done | n/a | n/a |
| Function pages | 25 pairs, 50 cells by god | the strip. 5 function paintings exist unread | done | 5 exist, unread | n/a | 50 by the strip, done | n/a | n/a |
| Keywords | 300 keywords | the strip again | done | n/a | n/a | 300 | n/a | n/a |
| Measure lines | 135 lines | icons, 12 of 30 measures | n/a | n/a | n/a | n/a | n/a | n/a |
| Day Master pages | 10 Day Masters by 3 bands | 40 by Day Master | done | done | done | n/a | n/a | n/a |
| Almanac day and month | function by state | 10 by element and polarity | done | done | n/a | n/a | n/a | n/a |
| Year | 111 units a year sign | 5 by element, 1 by year sign | done | done | n/a | n/a | 1 a year (3 to paint now) | n/a |
| Pair reading | 15 element pairs | 11 by relation | done | done | n/a | n/a | n/a | 15 (4 to paint), or 55 by Day Master pair (44 to paint) |
| Persona seal | 10 gods, 50 cells | 0 of 10 | n/a | n/a | n/a | 50 | n/a | n/a |
| Life chapter decade | 5 functions by pole by time | none | 0 | 5 | n/a | n/a | n/a | n/a |
| Stars | 19 stars | 8 by family | done | n/a | n/a | n/a | n/a | 19 by star (11 to paint) |

## 8. The budget for pictures

Paintings are made with paid Figma AI credits under rule S1.

| Set | Paintings | Tests first | Slot approved already | Recommended |
|---|---|---|---|---|
| A. Year signs: fire_goat, wood_snake, earth_monkey | 3 | 0 | yes, by fire_horse | paint. fire_goat and wood_snake now, earth_monkey before 2027-07-01 |
| B. Persona seals | 10 | 1 | no | do not paint. Hide the slot (ASR-2) |
| C. Pair paintings for 9 Day Masters | 45 | 9, one a Day Master | for 庚 only | do not paint. The strip stands (ASR-1) |
| D. Decade tile by element | 5 | 1 | no | do not paint. No slot exists |
| E. Icons for 15 function measures and 3 domain measures | 18 icons | 0 | drawn in code | do not draw (ASR-4) |

**Recommended total: 3 paintings, 0 tests, 0 icons.** If the owner rules B on ASR-1, ASR-2 and ASR-4: 58 paintings, 10 tests first, 18 icons.

**Money.** Not recorded. I searched `DES_14`, `DES_15`, `Ink_Painting_System.md`, the pre-beta handoff folder and `Operations` for a record of credits spent. The only entries are the rule itself and the note "about 15 to 20 new paintings" in `BETA_1_KICKOFF.md`. To price a set the owner would tell us three numbers: the credits one `generate_image` call uses, the price of a credit on the plan, and how many repaints a kept painting took on the last set. The cost is then paintings times (1 plus repaints) times credits a call times the price of a credit.
Icons cost a review each and no credits.
Weight. A painting weighs 158 to 277 KB at the sizes in section 3. The 3 year signs add 0.8 MB. Removing the 44 unread files frees 33.6 MB.

## 9. Rulings for the owner

**ASR-1. The picture of an energy's relation to the Day Master.**
- A. The scroll strip stands for all 50 cells, with the relation mark drawn in code beside it. The pair painting slot retires. The 5 庚 paintings go to the archive. 0 paintings.
- B. Paint the other 45. 9 tests first, one a Day Master, then 36.
- C. One painting an element pair, shared by yin and yang. 25 cells, 20 to paint after 4 tests. The 5 庚 paintings serve Metal.

**ASR-2. The persona seal.**
- A. Hide the slot until a set exists. 0 paintings.
- B. Paint 10. 1 test first.

**ASR-3. The year's picture.**
- A. One painting a year sign. 3 to paint, no new test. One more every year.
- B. The element painting stands for every year. 0 to paint. The Fire Horse retires so that all years look alike.

**ASR-4. Icons for the function and domain measures.**
- A. None. The label and the bar carry them. 0 icons.
- B. Draw 18 in code. Review only.

## 10. The next step for assets

1. The owner rules ASR-1 to ASR-4.
2. Paint fire_goat and wood_snake from the template that made fire_horse. Run `tools/build-ink-art.mjs`. Done when `assets.py` prints "Year sign painting 4 3 1" and the dev build shows no marker on the Year page for 2025 and 2027.
3. Paint earth_monkey before 2027-07-01. Done when `assets.py` prints missing 0 for the year signs.
4. Under ASR-1 A and ASR-2 A: remove the two slots from the new energy page. Done when `assets.py` lists no missing file that a page asks for.
5. Once the sibling's edit of `DES_14` is committed, check its section 7 against section 3 here. One point stays open today: `public/art/`.
6. Merge the duplicate icon names into one sprite. Done when `assets.py` prints "icon names defined in more than one place 0". This is code work with no credits.
7. Take the 44 unread files out of `public/`, or give the 5 function paintings a slot. They stay in the art vault. This is a deletion, so it waits for the owner's word.
