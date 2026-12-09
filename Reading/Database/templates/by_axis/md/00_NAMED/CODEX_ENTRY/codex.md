# codex  ·  CODEX_ENTRY archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/CODEX_ENTRY/codex.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S6. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | CODEX_ENTRY |
| **key** | codex |
| **construct** | The eight entries of the Codex: the entry itself (title, sign, definition and two paragraphs), the line In your chart, and the topic line of the Codex door behind an Almanac reading. The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · moved from code (B26 S6), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S6) |

## Reading words (editable)

| Key | Words |
|---|---|
| `entries["What is BaZi?"].title` | What is BaZi? |
| `entries["What is BaZi?"].hanzi` | 四 柱 |
| `entries["What is BaZi?"].def` | BaZi (八字, “eight characters”) reads the four pillars of your birth — year, month, day, and hour — each a pairing of a Heavenly Stem and an Earthly Branch. |
| `entries["What is BaZi?"].body[0]` | Two characters per pillar, four pillars: eight characters in total. Together they map the elemental weather present at the moment you were born. |
| `entries["What is BaZi?"].body[1]` | The system is not prediction — it is a portrait of tendencies. It describes the forces you move with and against, so you can work with your nature rather than around it. |
| `entries["Day Master"].title` | Day Master |
| `entries["Day Master"].hanzi` | 日 主 |
| `entries["Day Master"].def` | Your Day Master is the Heavenly Stem of your day pillar — the single character that stands for you, and the lens through which the rest of the chart is read. |
| `entries["Day Master"].body[0]` | Every other element in the chart is interpreted by its relationship to the Day Master: what supports it, what drains it, what it controls, what controls it. |
| `entries["Day Master"].body[1]` | A Day Master can be strong or weak depending on how much the surrounding chart feeds or spends it. Neither is “better” — each asks for a different way of moving through the world. |
| `entries["The Five Elements"].title` | The Five Elements |
| `entries["The Five Elements"].hanzi` | 五 行 |
| `entries["The Five Elements"].def` | Wood, Fire, Earth, Metal, and Water — the five forces that generate and control one another in an endless cycle. |
| `entries["The Five Elements"].body[0]` | Generating: Wood feeds Fire, Fire makes Earth, Earth bears Metal, Metal carries Water, Water grows Wood. Controlling: Wood parts Earth, Earth dams Water, Water quenches Fire, Fire melts Metal, Metal cuts Wood. |
| `entries["The Five Elements"].body[1]` | A balanced chart holds all five; most lean toward one or two. The shape of that lean is much of what makes you you. |
| `entries["The Council"].title` | The Council |
| `entries["The Council"].hanzi` | 十 神 |
| `entries["The Council"].def` | Your council (十神) is the ten relational roles every other stem can play toward your Day Master — companion, output, wealth, authority, resource, each in a yin and yang register. |
| `entries["The Council"].body[0]` | They translate raw elements into life meaning: the same Metal that is “Metal” in the abstract becomes Wealth, Authority, or Resource depending on what your Day Master is. |
| `entries["The Council"].body[1]` | Your dominant council figures describe how your energy actually deploys — whether you lead with output, accumulate wealth, answer to authority, or draw on resource. |
| `entries["Life Chapters"].title` | Life Chapters |
| `entries["Life Chapters"].hanzi` | 大 运 |
| `entries["Life Chapters"].def` | Your Life Chapters (大运) are ten-year periods, each a stem-and-branch that overlays your chart and shifts which energies are emphasised. |
| `entries["Life Chapters"].body[0]` | The birth chart is fixed; the chapters move. A chapter can amplify a strength, supply a missing element, or press on a weakness. |
| `entries["Life Chapters"].body[1]` | Reading your chapters is how the chart becomes a timeline rather than a static portrait. |
| `entries["Clashes & Combinations"].title` | Clashes & Combinations |
| `entries["Clashes & Combinations"].hanzi` | 冲 合 |
| `entries["Clashes & Combinations"].def` | Earthly Branches relate to one another — combining (合), clashing (冲), penalising (刑), or harming (害) — creating internal weather within the chart. |
| `entries["Clashes & Combinations"].body[0]` | Combinations bind energies together; clashes set them in motion; penalties build friction through repetition; harms erode quietly. |
| `entries["Clashes & Combinations"].body[1]` | These patterns explain why two people with similar elements can feel so different inside — the relationships between the pieces matter as much as the pieces. |
| `entries["Void & Empty Branch"].title` | Void & Empty Branch |
| `entries["Void & Empty Branch"].hanzi` | 空 亡 |
| `entries["Void & Empty Branch"].def` | The Void (空亡) marks branches that fall “empty” relative to your day pillar — positions where energy is present but ungrounded. |
| `entries["Void & Empty Branch"].body[0]` | A void branch doesn’t disappear; it reads as latent, half-real, often felt as a domain that never quite lands the way the chart suggests it should. |
| `entries["Void & Empty Branch"].body[1]` | Classical readers use it to explain the gap between what a chart promises and what a life delivers in one specific area. |
| `entries["Yin / Yang Polarity"].title` | Yin / Yang Polarity |
| `entries["Yin / Yang Polarity"].hanzi` | 阴 阳 |
| `entries["Yin / Yang Polarity"].def` | Every stem and branch carries a polarity — Yang (active, outward) or Yin (receptive, inward). Your Day Master’s polarity colours how its element expresses. |
| `entries["Yin / Yang Polarity"].body[0]` | Yang Metal (庚) is the blade; Yin Metal (辛) is the jewel — same element, opposite temperament. The polarity is the difference between force and finesse. |
| `entries["Yin / Yang Polarity"].body[1]` | Polarity also governs how the council splits into direct and indirect forms, doubling five relationships into ten. |
| `ref["What is BaZi?"]` | Your four pillars: {year_stem}{year_branch} · {month_stem}{month_branch} · {day_stem}{day_branch} · {hour_stem}{hour_branch}. |
| `ref["Day Master"].band` | Yours is {stem} — {polarity} {element}, {band}. |
| `ref["Day Master"].no_band` | Yours is {stem} — {polarity} {element}. |
| `ref["The Five Elements"].dominant` | Your distribution: {counts} — {dominant} dominant. |
| `ref["The Five Elements"].no_dominant` | Your distribution: {counts}. |
| `ref["The Council"]` | Active in your chart: {names}. |
| `ref["Life Chapters"]` | Your current chapter: {element} — age {start}–{end}. |
| `ref["Clashes & Combinations"].many` | Your chart has {number} active patterns between its branches. |
| `ref["Clashes & Combinations"].one` | Your chart has {number} active pattern between its branches. |
| `ref["Yin / Yang Polarity"]` | Your Day Master is {polarity} {element}. |
| `ref.polarity.yin` | Yin |
| `ref.polarity.yang` | Yang |
| `almanac_note["The Five Elements"]` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | The five elements |
| `almanac_note["Life Chapters"]` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | Decades and years |
| `almanac_note["Clashes & Combinations"]` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | Clashes and combinations |
| `almanac_note["Void & Empty Branch"]` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | Void days |
| `almanac_note["The Council"]` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | The ten gods |
| `almanac_note.door.label` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | The terms, in the Codex |
| `almanac_note.door.fallback` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/CompatB1.jsx, Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | How a chart is read |
