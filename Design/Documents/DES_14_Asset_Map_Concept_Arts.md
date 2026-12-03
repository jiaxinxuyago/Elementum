# ASSET MAP · Concept Arts → screen slots

> **Phase 5 (2026-07-29):** the art sources this map names live in the external vault **`D:\Elementum\Art_Library\`** (`Concept Arts/`, `Components/`, `Moodboards/`, `Backgrounds-Source/`, `ThumbnailCards/`, `Archive/`) — reference-never-runtime; the repo keeps only the 24 canonical plates + what `public/` mirrors. Folder names below resolve against the vault.

**Companion to** `PROMPT_claude_design_wireframes.md`. The wireframe brief decides *structure* (where a hero / tile / band sits). **This map decides which painterly asset skins that slot** once the structure is chosen, and which slots are still un-sourced.

**Three reference systems govern the look** (attach alongside this map):
- **Aesthetic language** → `Design/Library/Library_Primitives.html` (mood-foundation absorbed; original in `Art_Library/Archive/`) + `Art_Library/Moodboards/atmospheric-depth/` (3-/5-layer depth) + `brush-samples/` (stroke vocabulary).
- **Card / hero archetypes** (where art is allowed to sit, crop ratios, ink-wash treatment) → `Design/Library/Library_Components.html` (S4 Inkstone) + `Library_Backgrounds.html` (S4-S5 ink-wash law; legends v6/v7 retired 2026-07-29).
- **Marks / primitives** (the SVG element seals, not raster) → `Design/Library/Library_Iconography.html` (S1, Set E3 restored) + `Design/Source/icons.svg`.

> **Pipeline note.** The app only reaches assets that have been **mirrored into `Elementum_App/public/`**. Today that is a *thin* slice (see §5). The Concept Arts source folder is large (external vault, see header); this map names the *source* asset so curation/mirroring is a lookup, not a hunt.

---

## 0 · The slot taxonomy (six kinds)

Every painted/drawn asset in the app fills exactly one of these. Wireframes label boxes with these names.

| Slot | What it is | Source family | Crop | Current code hook |
|---|---|---|---|---|
| **PAGE-BG** | Full-screen subtle scenery, low opacity (0.08–0.16) behind a whole dashboard tab | atmospheric-depth · Landscapes · Mountains · Patterns | 390×844, bleed | `SCREEN_BG` (`styles/backgrounds.js`) → `PageBg` |
| **SCENE-HERO** | The picture band at the top of a reading-detail / Energy Map hero | Five Elements per-element studies (Burn/Blade/Water/Wood/Field) | ~390×260 band, top-crop | `elementArt(element)` → `SceneHero` |
| **TILE** | Catalogue thumbnail (Reading tab mosaic, Guidance cards) | per-element studies (small crop) + Patterns as fallback | square/4:3 | `VisualTile artSrc` |
| **STEM-THUMB** | The one *finished*, per-stem signature portrait (e.g. 庚 = The Blade) | Stem Thumbnail/ (1 of 10 done) | square | `/Stem Thumbnail/…` (Day Master hero) |
| **MARK** | The element seal / icon — **SVG, not raster** | `Library_Iconography.html` S1, `Source/icons.svg` | inline | `<Icon>` / element-mark `<use>` |
| **TEXTURE** | Paper grain, mist band, enso — neutral, element-agnostic | brush-samples · Patterns · scenes/pattern-enso | tiling/bleed | `scenes/` + reading rice-paper bg |

Rule of thumb from the ink-wash law (`Design/Library/Library_Backgrounds.html` S5): **one raster focal point per screen.** A SCENE-HERO *or* a strong PAGE-BG, not both at full strength. Everything else is MARK (SVG) + TEXTURE (≤0.12 opacity).

---

## 1 · The element → stem motif map (the spine)

The Concept Arts folders already encode the **yin/yang split inside each element** — the classical stem imagery. Use the Yang asset for the Yang stem, Yin for the Yin stem. This is the single most reusable mapping in the product (drives SCENE-HERO, TILE, STEM-THUMB).

| Element | Pigment | Yang stem | Yang imagery (source folder) | Yin stem | Yin imagery (source folder) |
|---|---|---|---|---|---|
| **Wood** `#7a9e6e` | 甲 jiǎ — tall timber, the tree | `Five Elements/Wood/Wood (1–10)` (trunks, forest) | 乙 yǐ — grass, vine, bloom | `Five Elements/Wood/Wood_Green (1–10)` + `Plants/Plants (1–10)` |
| **Fire** `#c4745a` | 丙 bǐng — sun, open blaze | `Five Elements/Fire/Burn (1–10)` + `Flare (1–10)` | 丁 dīng — candle, lamp, ember | `Five Elements/Fire/Fire_Pattern (1–10)` (softer, contained) |
| **Earth** `#b89a6a` | 戊 wù — mountain, boulder | `Five Elements/Earth/Mountains (1–10)` + `Mountains/ (1–20)` | 己 jǐ — field, tilled soil, garden | `Five Elements/Earth/Field (1–10)` |
| **Metal** `#8ba3b8` | 庚 gēng — axe, blade, sword | `Five Elements/Metal/Blade (1–10)` + `Metal (1–10)` | 辛 xīn — jewel, ornament, fine metal | `Five Elements/Metal/Jewels (1–10)` |
| **Water** `#5a7fa8` | 壬 rén — ocean, river, flood | `Five Elements/Water/Water_rivers (1–8)` + `Water (1–10)` | 癸 guǐ — dew, rain, mist | `Five Elements/Water/Water_dropsandsplash (1–9)` + `water_drops (1–3)` |

**Element-agnostic / composite:** `Five Elements/Five Elements (1–7)` — all five together, for neutral overview heroes (Energy Map blueprint, Reveal). Already wired as `ELEMENT_ART_COMPOSITE`.

> The resolver is already stem-aware at HEAD: `backgrounds.js:167` is `elementArt(element, stem)` and resolves `STEM_VARIANT[stem]`, so a yin DM no longer falls back to its element's yang study. **What is still missing is the ART:** the yin-stem source paintings are not mirrored into `public/`, so the table above (丙→Burn, 丁→Fire_Pattern, etc.) cannot yet be honoured end-to-end. The source assets already exist in the vault; only the mirroring is missing.

---

## 2 · Per-screen slot assignments

> **Superseded on the dev build (UI-A, owner ruling A, 2026-12-03).** §7 holds the paintings as the Beta 1 design uses them, behind the dev-only switch. This section stays as the record of the July wireframe pass.

Read top-to-bottom as "when the wireframe for this screen is chosen, fill its slots from here." Cross-references to the wireframe brief's screen numbers.

### Today (brief §1) — `/dashboard/`
- **PAGE-BG:** `atmospheric-depth/atmospheric-5-layer.png` (layered ridges, top-anchored) + warm-gold radial wash. *Already wired* (`SCREEN_BG.today`, `MIST_5`).
- **Decade indicator:** MARK only — element seal of the *decade* element, gold rim. No raster.
- **Catalyst card:** small SCENE-HERO crop of the catalyst element (per §1).
- **MONTH calendar dots / YEAR timeline bars:** pure token color (pigment), no art.

### Reading catalogue (brief §2) — `/dashboard/reading`
- **PAGE-BG:** `backgrounds/bg-reading-04-rice-paper.png` (real painted rice-paper, 0.10). *Already wired.*
- **Day-master identity hero:** STEM-THUMB if the stem's portrait exists (only 庚 today → `Stem Thumbnail/Geng_TheBlade.png`), else SCENE-HERO from §1 by DM element.
- **6 reading TILES:** each = MARK (element seal) on a pigment-tinted gradient, **hybrid** with a small per-element art crop (§1). Theme→art:
  - Elemental Nature → DM-element study · Dominant Energies → composite `Five Elements (n)` · Forces in Motion → `Fire/Flare` or contrast pair · Life Chapters → `Landscapes/` (journey) · Daily Reading → `atmospheric-3-layer` · Pillar Patterns → `Patterns/`.

### Reading detail template (brief §3) — `read-*`
- **SCENE-HERO band:** `elementArt(DM element)` per §1 (upgrade to per-stem). *Wired; `readingDetailBg→null` so the hero carries the only raster.*
- **Section cards:** TEXTURE only — `brush-samples/05-mist-band.png` or `09-wash-gradient.png` as a faint card-top accent, ≤0.10. No second focal image.
- **Per-page variant art:** Forces → `Fire/Flare` (↑Catalyst) vs `Water/water_drops` (↓Resistance) pairing · Life Chapters → `Landscapes/` horizontal strip · Patterns → `Patterns/` badges.

### Energy Map (brief §4) — `app-energymap`
- **Hero:** SCENE-HERO by DM element (§1), or `ELEMENT_ART_COMPOSITE` for the blended blueprint.
- **PAGE-BG:** one of the finished `bg-energymap-0{1–4}` painted backgrounds (top-band / center-glow / split-horizon). *Already painted + mirrored.*
- **Energy blueprint bar:** pure pigment segments, no art.

### Guidance hub + sub-screens (brief §5–6) — `/dashboard/guidance`
- **PAGE-BG:** `atmospheric-depth/atmospheric-3-layer.png` (quiet mist) + faint violet premium corner. *Already wired* (`SCREEN_BG.guidance`, `MIST_3`).
- **5 feature TILES:** MARK + tier badge; art optional and restrained (premium = quieter). Elemental Draw card may use `Metal/Jewels` (the "draw a card" motif).
- **Elemental Draw deck:** STEM-THUMB / per-element study card faces (§1) — this is the one sub-screen that *wants* full art per card.

### Friends / Compatibility (brief §7) — `/dashboard/friends`
- **PAGE-BG:** `atmospheric-5-layer.png` centered (horizon = meeting line). *Already wired* (`SCREEN_BG.compat`).
- **Intro dual-seal:** two MARKs (your element seal × their element seal), bronze.
- **Result element grid:** you×them = two SCENE-HERO crops (§1) flanking the archetype; relationship archetype gets `scenes/landscape-river-pavilion.png` as a "meeting place" backdrop.

### Profile (brief §8) — `/dashboard/profile`
- **PAGE-BG:** `atmospheric-3-layer.png` sunk to bottom, faintest (0.08). *Already wired* (`SCREEN_BG.profile`). Intentionally minimal — no SCENE-HERO.

### Raw Chart + Resonance (brief §9) — `chart-reveal` / `chart-resonance`
- **Raw chart:** no raster; pillars are pigment-colored type on cardstock. TEXTURE `pattern-enso` watermark optional.
- **Resonance reveal:** the discovered 时辰 → element/animal SCENE-HERO crop by the recovered branch's element (§1).

---

## 3 · Neutral / system pools (element-agnostic)

| Asset | Source | Slot | Use |
|---|---|---|---|
| `atmospheric-3-layer.png` / `atmospheric-5-layer.png` | Moodboards/atmospheric-depth | PAGE-BG | dashboard tab scenery (3 = quiet, 5 = active) |
| `brush-samples/01–10` | Moodboards/brush-samples | TEXTURE | card accents, dividers, stroke vocabulary for SVG authoring (bold-stroke, ink-pool, dry-brush, splash-dots, mist-band, layered-ridges, asymmetric-branch, calligraphic-line, wash-gradient, negative-space) |
| `Patterns/Patterns (1–10)` | Concept Arts/Patterns | PAGE-BG / TEXTURE | abstract ink fields, low-opacity fills, pattern badges |
| `Landscapes/Landscapes (1–10)` | Concept Arts/Landscapes | PAGE-BG / journey-hero | Life Chapters, Reveal, any "journey/horizon" surface |
| `scenes/landscape-river-pavilion.png`, `scenes/pattern-enso.png` | **NOT mirrored** — no `concept-arts/scenes/` dir in `Elementum_App/public/` and no `src` file references it (audit 2026-09-21) | SCENE / TEXTURE | meeting-place backdrop · enso watermark |
| `_Curated/ChatGPT_Backgrounds_v1/references/ref-01–20.jpg` | Concept Arts/_Curated | **reference only** | the curated style targets (mountain/landscape/per-element/plant/pattern) — feed these to ChatGPT/DALL-E as style anchors, **not** shipped assets |

---

## 4 · Marks & icons (SVG — never raster)

The "_Icon", "_Icons", "_icons", "Jewel_Icons", "Blade_Icon" PNG sets inside each element folder are **icon-design references**, not ship assets. The shipping element seals are the **SVG marks** in `Design/Source/icons.svg` (rendered census: `Design/Library/Library_Iconography.html` S1). When a wireframe box says "icon/mark," it resolves to SVG `<use href>`, tinted by pigment — *not* to a PNG from Concept Arts. Keep these PNG icon sets as design-reference for refining the SVG marks only.

---

## 5 · Mirroring status & gaps (the work this map exposes)

**Currently mirrored into `Elementum_App/public/` (all the app can reach today):**
- `concept-arts/library/` — **74 assets; the pool the code actually reads** (`src/styles/backgrounds.js:86` → `LIBRARY_DIR = '/concept-arts/library'`): `t_{el}_{n}_w.png` catalogue tiles, `t_{el}_{n}_p.png` portraits, `g_hero_{n}.png` generic heroes. ✓
- `concept-arts/atmospheric/` — both depth maps. ✓
- `concept-arts/stems/` — all 10 raw stem paintings, plus `concept-arts/stems/proc/` — the 10 processed stem medallions (`{stem}-{element}.png`), read by `JourneyStage.jsx` (`paintSrc`, the `stems/proc` medallion). ✓
- `concept-arts/dots/` — the 5 per-element dot-ink marks (`dotf-{el}.png`). ✓
- `concept-arts/stems/dm/` — the 30 Day Master page paintings (`{py}-d{1,2,3}.png`, D1 the sign · D2 your nature · D3 your edge), painted 2026-10-27 at F2 xieyi. The folder also holds the ten stage paintings (`{py}-stage.png`), forty files in all. Masters in `Design/Assets/DayMaster/` (README there). Read by `InkArt` in `MergedViews.jsx`. ✓
- `concept-arts/pairs/` — per stem × energy: `strip_{py}_{el}` (Day Master card 4 scroll strips), `pair_{py}_{el}` (energy page relation box, 3:2). `concept-arts/energy/hero_{el}_{yang|yin}` — the energy page name band and sheet (new, falls back to the library art). All slots, prompts and status: `Design/Library/Design_Pass_2026-10/Ink_Painting_System.md`; code paths in `inkArt.jsx`; app copies rebuilt by `tools/build-ink-art.mjs`.
- `concept-arts/sections/` (56 paintings: the birth steps, the functions, the domains, the Life Chapters, the star families, the compatibility pairs, the Guidance tools, the year by element and one year animal). This family was missing from this list. Its full account is in §7. ✓
- `Stem Thumbnail/` — **`Geng_TheBlade.png` only** (1 of 10 stems). ✗ 9 missing.
- `backgrounds/` — 24 PNGs, but **only ~5 are finished painted art** (reveal · onboarding · energymap · reading rice-paper); **8 are "PLACEHOLDER" spec cards** that bleed text and are replaced by CSS gradients in `SCREEN_BG`.

**Open gaps (in priority order):**
1. **Per-stem thumbnails — 9 of 10 missing.** Only 庚 exists. Blocks the Day Master hero / Elemental Draw deck from being per-stem. → ChatGPT/DALL-E batch, one per stem, using §1 imagery + `ref-*` style anchors.
2. **Yin-stem SCENE-HERO art unmirrored.** (The resolver is no longer the blocker: at HEAD `backgrounds.js:167` is `elementArt(element, stem)` and already resolves `STEM_VARIANT[stem]` — the remaining gap is the assets.) To honour §1 (丁→candle, 辛→jewel, 癸→dew, 乙→grass, 己→field), mirror the yin folders and key the resolver on stem. Source assets already exist — no generation needed, just curation + a resolver tweak.
3. **8 placeholder dashboard backgrounds.** Today/Guidance/Friends/Profile/reading-detail are CSS-gradient stand-ins. Real painted PNGs drop in at the same filename — *or* the wireframe pass may decide these screens want `atmospheric-*` scenery instead (already wired), making the placeholders moot.
4. **TILE art crops.** The catalogue mosaic currently leans on gradient+mark; per-theme art crops (§2 Reading catalogue) need curating from the per-element studies.

---

## 6 · How to use this with the wireframe pass

1. Run `PROMPT_claude_design_wireframes.md` **first** — pick the structure per screen (structure only, grayscale).
2. For the chosen structure, read off its slots here (§2) and pull the named source asset (§1, §3).
3. Curate + mirror that asset into `public/` (the gap list in §5 is the shopping list).
4. Rebuild in React with real tokens + `SceneHero`/`VisualTile`/`PageBg`, keeping **one raster focal point per screen** (§0).
5. Anything still un-sourced after §5 → ChatGPT/DALL-E dispatch, anchored on `_Curated/…/ref-*.jpg` + the §1 motif.

---

## 7 · The paintings as used under the Beta 1 design (dev only, 2026-12-03)

This section is the account of what the app reads today behind the dev-only design switch (`DP2` in `Elementum_App/src/designPass.js`). None of these placements is on elementum.life until the owner releases the pass. Where this section and §2 disagree, this section is the newer one. §2 is kept as the record of the July wireframe pass.

All paths are under `Elementum_App/public/concept-arts/`. All component paths are under `Elementum_App/src/components/`. The path helpers are in `journey/inkArt.jsx` (`dmArt`, `dmStage`, `stripArt`, `energyHero`, `sectionArt`, `compatArt`). The painting system, its slots and its prompts are in `Design/Library/Design_Pass_2026-10/Ink_Painting_System.md`.

**The placement rule on a reading page (UI-A, owner ruling A, 2026-12-03).** A painting opens the page as a band or runs down one side, and it fades into the paper at straight edges. It is never cut round and never sits in a card. The classes are `.paper-art` and `.paper-strip` in `shared/paperPage.css`. On a hub a painting is a tile's thumbnail or its band.

### 7a · The families

| Family | Files | Count | Where it shows on dev |
|---|---|---|---|
| **Scroll strips**, one for each Day Master and energy | `pairs/strip_{stem}_{el}.png` | 50, all ten Day Masters | The energy tile of an energy page. The function's reading, large on its first page and melted under a lone last keyword (`journey/FunctionReading.jsx`). Page 2 of the Day Master reading (`journey/RunSequence.jsx`). The Almanac day (`dashboard/almanac/AlmanacDayB1.jsx`). The energy tile and the energy reading of the Almanac year (`dashboard/almanac/AlmanacYearB2.jsx`). The revelation's energy cards (`journey/LadderViews.jsx`). |
| **Pair paintings**, the energy meeting the Day Master | `pairs/pair_{stem}_{el}.png` | 5, for 庚 only | The first page of an energy's own reading, as the band that opens the page (`PAIR_ART` in `journey/EnergyJourney.jsx`). Nine Day Masters have none and the page falls back to the strip. |
| **Fan paintings** | `pairs/fan_geng_{el}.png` | 5, for 庚 only | No code reads them today. |
| **Energy heroes**, each element at full size and in one small thing | `energy/hero_{el}_yang.png`, `energy/hero_{el}_yin.png` | 10 | The energy's sheet (`journey/JourneyStage.jsx`). The month tile of the Almanac hub and the month page (the yang five). The day tile of the Almanac hub (the yin five). See §7b. |
| **Day Master pages** | `stems/dm/{stem}-d1.png`, `-d2.png`, `-d3.png`, `-stage.png` | 40 | The Day Master reading: D1 opens page 1 and the stage painting lies as a ground later in the sequence (`journey/RunSequence.jsx`). The revelation (`journey/LadderViews.jsx`). The Blueprint's head and its scene on the Guidance scroll (D1). |
| **Stem seals and plates** | `stems/{stem}.png`, `stems/proc/{stem}-{element}.png` | 10 and 10 | The seal at the centre of the wheel, the Day Master card, the share card, the welcome screen. Unchanged by this pass. |
| **Ink dot signs** | `dots/dotf-{el}.png` | 5 | The five element signs wherever a sign is drawn as an ink dot. Unchanged by this pass. |
| **Year by element**, the element's season with a whole country in view | `sections/year_{el}.png` | 5 | The year tile of the Almanac hub, the zodiac tile of the year catalogue and the head of the zodiac reading, whenever the year has no painted animal. |
| **Year animal** | `sections/yearsign_{el}_{animal}.png` | 1, the Fire Horse | Takes the place of the year's element painting wherever that would show (YS1 A). |
| **Birth steps** | `sections/step_{year, month, day, hour, place, morning}.png` | 6 | The head of each birth step (`onboarding/OnboardingShell.jsx`). The gender step carries the taichi sign and no painting (OB4 A). |
| **Domains** | `sections/dom_{domain}.png` | 8 | The Domains scene on the Guidance scroll, the eight tiles of the Domains hub, and the band that opens a domain's reading (`journey/DepthViews.jsx`). |
| **Life Chapters** | `sections/chapter_{early, rising, home, late}.png` | 4 | The Life Chapters scene on the Guidance scroll and the chapter pages (`journey/ChaptersViews.jsx`). |
| **Star families** | `sections/star_{family}.png` | 8 | The Stars scene on the Guidance scroll and the page of each guest (`journey/DepthViews.jsx`). |
| **Compatibility pairs** | `sections/compat_{a}_{b}.png`, `sections/compat_same.png` | 11 | The reveal and the reading of a pair (`compatArt` in `journey/inkArt.jsx`, read by `dashboard/tabs/CompatB1.jsx`). Five checking pairs, five feeding pairs, one same-element pair. |
| **Guidance tools** | `sections/tool_{consultant, codex, selfreport}.png` | 3 | The two cards under the Guidance scroll (your Mentor, the Codex) and the head of each tool's own screen. |
| **Practice pages** | `sections/guide_{draw, manual}.png` | 2 in use of 5 | The Daily Draw and the Energy Manual screens. `guide_codex`, `guide_consultant` and `guide_selfreport` have no reader today. The tool paintings took their place. |
| **Functions** | `sections/fn_{body, mind, expression, action, order}.png` | 5 | No code reads them today. `FN_ART` in `journey/EnergyJourney.jsx` still names the path. The function tile and the function's reading use the strip. |
| **The older library tiles** | `library/t_{el}_{n}_{w, p, s}.png`, `library/g_hero_{n}.png` | 74 | Still the fallback art of the older design (`styles/backgrounds.js`). They left the Almanac hub on dev (AH1). |

### 7b · The Almanac's picture collection (AH1, owner 2026-12-03)

The owner's words: "the Almanac hub has the outdated illustration for Year Month and day for each different elements, pick a collection of illustration for each one and each elements in consistent aesthetic based on the approved ones we already have".

Fifteen paintings, all approved before this pass, none new, all in the same wide format. One family for each period, so the five elements read as one set and the three periods are told apart by how much of the world is in view. The map and each tile's crop are in `dashboard/almanac/periodArt.js` (`periodArt(period, element)`, `periodFocus(period, element)`).

| Period | Family | Wood | Fire | Earth | Metal | Water |
|---|---|---|---|---|---|---|
| **The year** | `sections/year_{el}`: the element's season | spring valley | summer sun | harvest fields | bare crags under a new moon | the river in snow |
| **The month** | `energy/hero_{el}_yang`: one great form | the pine ridge | the sun over the peaks | the mountain | the cliff | the sea |
| **The day** | `energy/hero_{el}_yin`: one small thing, close by | the vine | the lamp | the seedlings | the stone | the reeds |

A year with its own painted animal takes that painting on the hub, as on the Year page. The decade tile has no painting. It shows its ten beads.

### 7c · What is missing

1. **Pair paintings for nine Day Masters.** Only 庚 has its five. Forty-five are not painted. The energy's own reading falls back to the strip.
2. **Year animals.** One of the sixty is painted (the Fire Horse). By YS1 A the Fire Goat is painted before 4 February 2027 and each later year as it comes.
3. **A painting for the decade tile** of the Almanac hub, if the owner wants one. None is asked for.
4. **A folder the code names and the disk does not hold.** `PERSONA_ART` in `journey/EnergyJourney.jsx` points at `concept-arts/personas/`. The folder does not exist. The slot is drawn only on the older design and falls back.
5. **Paintings on disk with no reader:** the five `fan_geng` paintings, the five `fn_` paintings, and `guide_codex`, `guide_consultant`, `guide_selfreport`. They are kept, not deleted.
6. The gaps of §5 that this pass did not touch still stand: the per-stem thumbnails and the placeholder dashboard backgrounds.
