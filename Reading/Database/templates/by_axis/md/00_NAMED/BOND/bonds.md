# bonds  ·  BOND archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/BOND/bonds.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S7. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | BOND |
| **key** | bonds |
| **construct** | The six bonds between branches: the label of a bond between gates (label), and the classical sign of a tie on the gates figure (sign_zh). The station file of the class, beside its card (owner Q34, 7 December 2026). The engine and the resolver keep the keys of the six kinds (Q35). |
| **status** | LIVE · moved from code (B26 S7), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S7) |

## Reading words (editable)

| Key | Words |
|---|---|
| `label.bind.verb` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Binds with |
| `label.bind.line` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {later} {verb} {earlier} · {branches}合 |
| `label.clash.verb` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Clashes with |
| `label.clash.line` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {later} {verb} {earlier} · {branches}冲 |
| `label.punish.verb` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Punishes |
| `label.punish.line` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {later} {verb} {earlier} · {branches}刑 |
| `label.punish.trio` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {later}, {middle} and {earlier} punish each other · {branches}刑 |
| `label.harm.verb` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Harms |
| `label.harm.line` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {later} {verb} {earlier} · {branches}害 |
| `label.frame.verb` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Joins |
| `label.frame.line` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {later} {verb} {earlier} · {branches} |
| `label.selfpunish.verb` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Repeats |
| `label.selfpunish.line` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {earlier} and {later} share {branch} · 自刑 |
| `sign_zh.bind` · read-only: still shown from Elementum_App/src/components/journey/BlueprintFigures.jsx, editable once its screen reads the content file | 合 |
| `sign_zh.clash` · read-only: still shown from Elementum_App/src/components/journey/BlueprintFigures.jsx, editable once its screen reads the content file | 冲 |
| `sign_zh.punish` · read-only: still shown from Elementum_App/src/components/journey/BlueprintFigures.jsx, editable once its screen reads the content file | 刑 |
| `sign_zh.harm` · read-only: still shown from Elementum_App/src/components/journey/BlueprintFigures.jsx, editable once its screen reads the content file | 害 |
| `sign_zh.frame` · read-only: still shown from Elementum_App/src/components/journey/BlueprintFigures.jsx, editable once its screen reads the content file | 合 |
| `sign_zh.selfpunish` · read-only: still shown from Elementum_App/src/components/journey/BlueprintFigures.jsx, editable once its screen reads the content file | 刑 |
