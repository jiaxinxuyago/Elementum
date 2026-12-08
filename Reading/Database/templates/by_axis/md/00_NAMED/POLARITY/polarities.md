# polarities  ·  POLARITY archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/00_NAMED/POLARITY/polarities.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../../README.md).
>
> The words as the app code held them on 2026-12-08, moved by B26 S8. The app still reads them from code until the screen batch of each variable (source.also of the variable in Reading/Database/datamap/variables.json names each code place). Until then they are read-only in the md twin.

| | |
|---|---|
| **axis** | POLARITY |
| **key** | polarities |
| **construct** | Yang and yin: the value of the field Energy current on the profile (energy_current). The station file of the class, beside its card (owner Q34, 7 December 2026). |
| **status** | LIVE · moved from code (B26 S8), still shown from code until its screen batch |
| **sources** | Reading/Database/datamap/variables.json · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/BACKLOG.md (Q31, Q33, Q34, Q35) · ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/21/PLAN.md (S8) |

## Reading words (editable)

| Key | Words |
|---|---|
| `energy_current.yang` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/ProfileScreen.jsx, Elementum_App/src/components/onboarding/OnboardingSteps.jsx, Elementum_App/src/components/dashboard/CompatFriendSteps.jsx, Elementum_App/src/components/dashboard/CompatFriendB1.jsx, editable once its screen reads the content file | Forward / Yang |
| `energy_current.yin` · read-only: still shown from Elementum_App/src/components/dashboard/tabs/ProfileScreen.jsx, Elementum_App/src/components/onboarding/OnboardingSteps.jsx, Elementum_App/src/components/dashboard/CompatFriendSteps.jsx, Elementum_App/src/components/dashboard/CompatFriendB1.jsx, editable once its screen reads the content file | Inward / Yin |
