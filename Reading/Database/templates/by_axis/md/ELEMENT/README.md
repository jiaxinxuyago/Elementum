# AXIS · ELEMENT × 5: The five elements

> GENERATED from the data variable map (`Reading/Database/datamap/`). Do not hand-edit. Change the four JSON files of the map, then run `node tools/build-template-twins.mjs` in `Elementum_App`.

Written and missing are the map's own count. See `Reading/Database/datamap/README.md` for the day it was taken and how to recount.

**Existing axis.** This folder is the station home of the class. 3 of its 14 variables sit in the files of this folder. The tables below say where the others live. The station files are the place to edit. This card is the map of what the folder holds.

|   |   |
|---|---|
| Axis | `ELEMENT`, shown as ELEMENT |
| Name | The five elements |
| Kind | primitive |
| Count | 5 |
| Members | `wood`, `fire`, `earth`, `metal`, `water` |
| Basis | 五行: wood, fire, earth, metal, water. Every stem and branch belongs to one of them, so five is the whole class. |
| Proof of the count | src/contract/archetypeSchema.js · ELEMENTS:52. the map order is the generating cycle: wood, fire, earth, metal, water (ruling D). engine/almanac/index.js ELEMENTS holds the same. engine/dominanceWheel.js EL_ORDER is the wheel’s drawing order, a layout fact |
| Station folder | `by_axis/json/ELEMENT/` |
| Folder of its templates | `by_axis/json/ELEMENT/` |
| Status | live |
| Flags | none |
| Part of | `ELEMENT_GOD`, `ELEMENT_PAIR`, `ELEMENT_PAIR`, `ELEMENT_PAIR_OTHER`, `ELEMENT_PAIR_OTHER`, `ELEMENT_GOD_DIRECTION`, `STEM_ELEMENT`, `ELEMENT_POLARITY`, `ELEMENT_PAIR_UNORDERED`, `ELEMENT_PAIR_UNORDERED`, `COMPAT_ART`, `COMPAT_ART`, `SELF_REPORT_CHAPTER_ELEMENT`, `SELF_REPORT_DOMAIN_ELEMENT` |

## Variables homed here (14)

### Text (4)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`tpl_ladder · element_heading`](../../../by_variable/md/tpl_ladder.element_heading.md) | Element heading | text.vocab | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | station: `TEMPLATED/tpl_ladder.json`, key `element_heading` | revelation.story.who, reading.daymaster.sign, reading.dm.core |
| [`code.journeyData.EL_HZ`](../../../by_variable/md/han.md) | Element character (木, 火, 土, 金, 水) | text.vocab | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | this folder: `ELEMENT/*.json`, key `han`. Also in: components/journey/EnergyJourney.jsx:25 HAN. components/journey/RunSequence.jsx:73 HAN | reading.dm.core, reading.energy |
| [`code.archetypeSchema.ELEMENTS`](../../../by_variable/md/name.md) | Name of an element (Wood, Fire, Earth, Metal, Water) | text.vocab | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | this folder: `ELEMENT/*.json`, key `name`. Also in: components/reading/depthResolve.js:32 STEM_EL (the five names typed by stem. The Blueprint prints them: line 297 fills {element} of the bridge line with one, and line 291 sets them in a draft line.). components/reading/chaptersResolve.js:54 STEM_ELEM (the engine's name of an element is set as the word of a Life Chapters energy, here and at line 60. ChaptersViews.jsx prints it at lines 153 and 233.). components/journey/BlueprintFigures.jsx:23 NAME (the five names typed by element key. Printed under the share figure, lines 123 and 128.). components/journey/EnergyJourney.jsx:24 EL_NAME (the five names typed by element key. The energy page prints them, lines 100 to 164.) | revelation.naming, revelation.story.energy, revelation.story.model, revelation.story.rx, revelation.story.who, reading.catalogue and 57 more |
| [`code.dailyGuidance.ELEMENT_HOURS`](../../../by_variable/md/best_hours.md) | Best hours of a day by its element, sent to the Mentor | text.vocab | ELEMENT × 5 | 6 | 1 | 30 | 30 | 0 | live | this folder: `ELEMENT/*.json`, key `best_hours` | guidance.mentor |

### Metrics (5)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`metric.element_share.percent`](../../../by_variable/md/metric.element_share.percent.md) | Element shares (the five percents of the wheel) | metric | ELEMENT × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/buildEnergyChart.js`, `buildEnergyChart` | revelation.story.energy, revelation.story.model, reading.catalogue, reading.dm.core, reading.sheet, guidance.blueprint.runs and 4 more |
| [`metric.volume.band`](../../../by_variable/md/metric.volume.band.md) | Amount band of an energy | metric | ELEMENT × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/energyRoles.js`, `volumeOf` | reading.energy.own.hold |
| [`metric.role.pole`](../../../by_variable/md/metric.role.pole.md) | Role of an energy (grow, release, keep) | metric | ELEMENT × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/energyRoles.js`, `classifyEnergyRoles` | reading.catalogue, reading.sheet, guidance.blueprint.season, guidance.chapters.board, guidance.chapters.chapter, guidance.chapters.decade and 9 more |
| [`metric.relation.family`](../../../by_variable/md/metric.relation.family.md) | Relation mark: how an energy stands to the Day Master (own, feeds you, shapes you, you feed, you shape) | metric | ELEMENT × 5 | 1 | 1 | 5 | computed |   | live | code: `src/components/journey/journeyData.js`, buildElementScreen · edge (lines 603 to 607) | reading.energy, reading.energy.own.nature, reading.sheet |
| [`metric.period_mix.adds`](../../../by_variable/md/metric.period_mix.adds.md) | What a period adds to the five energies (a plus on each element its sign carries) | metric | ELEMENT × 5 | 1 | 1 | 5 | computed |   | live | engine: `src/engine/almanac/index.js`, `energyMix` | almanac.day.sits.work.five, almanac.month.sits.work.five |

### Icons (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`icon.el`](../../../by_variable/md/icon.el.md) | Element mark | icon | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | icons: `src/components/journey/journeyDefs.js`, el-earth, el-fire, el-metal, el-water, el-wood | firstrun.loading, revelation.naming, revelation.story.energy, revelation.story.model, revelation.story.who, reading.catalogue and 40 more |
| [`icon.inline-el`](../../../by_variable/md/icon.inline-el.md) | First run element sign (drawn inline) | icon | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | icons: drawn inside a component, inline:1c030e, inline:3795b0, inline:6aee29, inline:939fb3, inline:b06062 | firstrun.step4a |

### Pictures (2)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`image.year_element`](../../../by_variable/md/image.year_element.md) | Year element painting | image | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | picture files: `public/concept-arts/sections/year_{el}.png` | almanac.hub, almanac.year, almanac.year.unwritten, almanac.year.zodiac.open |
| [`image.dot_sign`](../../../by_variable/md/image.dot_sign.md) | Ink dot of an element | image | ELEMENT × 5 | 1 | 1 | 5 | 5 | 0 | live | picture files: `public/concept-arts/dots/dotf-{el}.png`. Also in: components/journey/journey.css:71 (the five plates embedded as data URIs for the wheel nodes) | revelation.naming, revelation.story.energy, revelation.story.model, revelation.story.who, reading.catalogue, reading.daymaster.five and 39 more |

### Derived facts (1)

| Variable | Name | Type | Axis and count | Forms | Alternates | Units | Written | Missing | Status | Lives today | Pages that draw it |
|---|---|---|---|---|---|---|---|---|---|---|---|
| [`derived.element_colour`](../../../by_variable/md/derived.element_colour.md) | The colour of an element, used as a wash or a tick colour | derived | ELEMENT × 5 | 1 | 1 | 0 | worked out |   | live | code: `src/components/dashboard/UpgradeModal.jsx`, FLOOD_COLOR, and pigments in styles/tokens | guidance.domains, upgrade.ceremony, upgrade.sheet, upgrade.welcome |

## New since the Beta 1 design (14)

No table of the old map (REA_03 as it stood before the Beta 1 design, kept in the archive copy) names these variables.

- [`tpl_ladder · element_heading`](../../../by_variable/md/tpl_ladder.element_heading.md) (text.vocab, live): Element heading
- [`metric.element_share.percent`](../../../by_variable/md/metric.element_share.percent.md) (metric, live): Element shares (the five percents of the wheel)
- [`metric.volume.band`](../../../by_variable/md/metric.volume.band.md) (metric, live): Amount band of an energy
- [`metric.role.pole`](../../../by_variable/md/metric.role.pole.md) (metric, live): Role of an energy (grow, release, keep)
- [`icon.el`](../../../by_variable/md/icon.el.md) (icon, live): Element mark
- [`icon.inline-el`](../../../by_variable/md/icon.inline-el.md) (icon, live): First run element sign (drawn inline)
- [`image.year_element`](../../../by_variable/md/image.year_element.md) (image, live): Year element painting
- [`image.dot_sign`](../../../by_variable/md/image.dot_sign.md) (image, live): Ink dot of an element
- [`code.journeyData.EL_HZ`](../../../by_variable/md/han.md) (text.vocab, live): Element character (木, 火, 土, 金, 水)
- [`metric.relation.family`](../../../by_variable/md/metric.relation.family.md) (metric, live): Relation mark: how an energy stands to the Day Master (own, feeds you, shapes you, you feed, you shape)
- [`code.archetypeSchema.ELEMENTS`](../../../by_variable/md/name.md) (text.vocab, live): Name of an element (Wood, Fire, Earth, Metal, Water)
- [`code.dailyGuidance.ELEMENT_HOURS`](../../../by_variable/md/best_hours.md) (text.vocab, live): Best hours of a day by its element, sent to the Mentor
- [`metric.period_mix.adds`](../../../by_variable/md/metric.period_mix.adds.md) (metric, live): What a period adds to the five energies (a plus on each element its sign carries)
- [`derived.element_colour`](../../../by_variable/md/derived.element_colour.md) (derived, live): The colour of an element, used as a wash or a tick colour

## Obsolete here (7)

Retired keys and fields of this class. Nothing is deleted: the content stays where the row says. The full list is `Reading/Database/datamap/obsolete.json`.

| Id | What | Status | Units | Lives in | Why | Replaced by |
|---|---|---|---|---|---|---|
| `ELEMENT.energy_tile_hook` | variable | written_no_page | 5 | ELEMENT/*.json · candidates.energy_tile_hook | Written, and no page of the new design draws it (ruling 11). settled from the code: no page reader: journeyData.js puts hook on the model row and only the dev bar prints it |   |
| `ELEMENT.energy_tile_tag` | variable | written_no_page | 5 | ELEMENT/*.json · candidates.energy_tile_tag | Written, and no page of the new design draws it (ruling 11). settled from the code: no page reader: journeyData.js puts tag on the model row and only the dev bar prints it |   |
| `tpl_self_report · catalyst_close` | variable | parked_by_ruling | 5 | TEMPLATED/tpl_self_report.json · candidates.catalyst_close | Parked by owner ruling GD14: the Self-Report has no door and its code stays. settled from the code: parked by ruling GD14: the route app-selfreport still opens and the Guidance hub has no door to it The new design no longer sends a Self-Report to the Mentor (ruling Q11 of 4 December, consultantPayload.js:139 and 162). |   |
| `code.readingContent.ENERGY_CONTENT` | variable | written_no_page | 30 | src/content/reading/readingContent.js | Written, and no page of the new design draws it (ruling 11). no importer: exported by content/reading/index.js and named by no other file |   |
| `code.surfaceContent.ENERGY_TILE` | variable | written_no_page | 5 | src/content/reading/surfaceContent.js | Written, and no page of the new design draws it (ruling 11). hook is station text. journeyData.js:407 puts pol on the model row as tag and only the dev bar prints it. art is a picture path The pol field holds the same words as the station field ELEMENT.energy_tile_tag (N4). |   |
| `code.surfaceContent.RIBBON_INTRO` | variable | written_no_page | 5 | src/content/reading/surfaceContent.js | Written, and no page of the new design draws it (ruling 11). no importer: exported by content/reading/index.js and named by no other file |   |
| `image.library_tile` | image | image_unused | 74 | /concept-arts/library/{t_el_n_w\|p\|s, g_hero_n}.png · styles/backgrounds.js LIBRARY_DIR | No page of the new design picks a library tile by the element. Four of the 74 files are drawn as fixed pictures (g_hero_3, g_hero_8, g_hero_10 and t_water_6_w, on the next reading buttons and the reading catalogue), and each page lists them under fixed.images. The other 70 files are drawn by the older screens only. |   |

## Placeholder templates in this folder (14)

One file for each variable whose axis has its folder here. A template holds a slot for every member, form and alternate, and no reading words: a slot points at the place its line lives today, or is empty and waits for a writer. The reading code does not read these files yet. How a template works is in `Reading/Database/README.md`.

| Template | Variable | Axis | Slots | Pointed at | Worked out | To write | Unreachable |
|---|---|---|---|---|---|---|---|
| [`tpl_ladder.element_heading.template.json`](tpl_ladder.element_heading.template.json) | [`tpl_ladder · element_heading`](../../../by_variable/md/tpl_ladder.element_heading.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`metric.element_share.percent.template.json`](metric.element_share.percent.template.json) | [`metric.element_share.percent`](../../../by_variable/md/metric.element_share.percent.md) | `ELEMENT` | 5 | 0 | 5 | 0 | 0 |
| [`metric.volume.band.template.json`](metric.volume.band.template.json) | [`metric.volume.band`](../../../by_variable/md/metric.volume.band.md) | `ELEMENT` | 5 | 0 | 5 | 0 | 0 |
| [`metric.role.pole.template.json`](metric.role.pole.template.json) | [`metric.role.pole`](../../../by_variable/md/metric.role.pole.md) | `ELEMENT` | 5 | 0 | 5 | 0 | 0 |
| [`icon.el.template.json`](icon.el.template.json) | [`icon.el`](../../../by_variable/md/icon.el.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`icon.inline-el.template.json`](icon.inline-el.template.json) | [`icon.inline-el`](../../../by_variable/md/icon.inline-el.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`image.year_element.template.json`](image.year_element.template.json) | [`image.year_element`](../../../by_variable/md/image.year_element.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`image.dot_sign.template.json`](image.dot_sign.template.json) | [`image.dot_sign`](../../../by_variable/md/image.dot_sign.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`code.journeyData.EL_HZ.template.json`](code.journeyData.EL_HZ.template.json) | [`code.journeyData.EL_HZ`](../../../by_variable/md/han.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`metric.relation.family.template.json`](metric.relation.family.template.json) | [`metric.relation.family`](../../../by_variable/md/metric.relation.family.md) | `ELEMENT` | 5 | 0 | 5 | 0 | 0 |
| [`code.archetypeSchema.ELEMENTS.template.json`](code.archetypeSchema.ELEMENTS.template.json) | [`code.archetypeSchema.ELEMENTS`](../../../by_variable/md/name.md) | `ELEMENT` | 5 | 5 | 0 | 0 | 0 |
| [`code.dailyGuidance.ELEMENT_HOURS.template.json`](code.dailyGuidance.ELEMENT_HOURS.template.json) | [`code.dailyGuidance.ELEMENT_HOURS`](../../../by_variable/md/best_hours.md) | `ELEMENT` | 30 | 30 | 0 | 0 | 0 |
| [`metric.period_mix.adds.template.json`](metric.period_mix.adds.template.json) | [`metric.period_mix.adds`](../../../by_variable/md/metric.period_mix.adds.md) | `ELEMENT` | 5 | 0 | 5 | 0 | 0 |
| [`derived.element_colour.template.json`](derived.element_colour.template.json) | [`derived.element_colour`](../../../by_variable/md/derived.element_colour.md) | `ELEMENT` | 5 | 0 | 5 | 0 | 0 |
