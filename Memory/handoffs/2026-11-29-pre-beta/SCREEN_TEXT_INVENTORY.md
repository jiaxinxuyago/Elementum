# Screen text inventory: reader-facing strings that are not station-backed

Date: 2026-11-29. Scope: `Elementum_App` (read-only pass, no app code changed).

## How this list was built

Every string literal, template literal and JSX text run in `src/**` and `workers/**` was parsed out with the project's own Babel parser, and those with five or more English words were kept (7,197 in all). Each one was then compared with every string in the station (`Reading/Database/templates/by_axis/json/`). A string counts as station-backed here when its module and export are mapped by `tools/export-reading-templates.mjs`. Everything else in the listed folders is in this inventory.

Three things to keep in mind when reading the counts.

- Strings under five words are not listed. Several small tables therefore appear with only one or two rows (for example `YEAR_TITLE`, `TODAY_PHRASE`, `FN_WORD`, `GATE_LIFE`), and the variant column gives the true size of the table.
- A template with slots counts as one string. Sentence fragments that the code joins at run time are listed one fragment per row.
- "Same text is in the station" means the wording was found word for word in a station file, but the code holds its own copy and the export check does not compare the two.

Reachability uses `src/liveFlags.js` (every flag is true except `ALMANAC_PUSH`), `MERGE_V1 = true`, `IS_DEV_TOOLS = false` in production, and the route table in `src/App.jsx`. "LIVE (fallback draft)" marks a draft sentence a resolver shows only when the station unit for that key is missing.

## Totals

| Class | Reachable in production | Dev-only or unreachable |
|---|---|---|
| READING | 258 | 211 |
| EXPLAINER | 45 | 0 |
| UI | 185 | 65 |

Of the 258 reachable READING strings, 46 are fallback drafts and 20 are code copies of wording the station already holds. The unreachable READING count does not include the 540 legacy strings in `src/content/archetypeSource.js` that are described in section 6.

## 1. Summary by file

Counts are strings of five words or more. "Live" columns are reachable in production. "Off" columns are dev-only or unreachable.

| File | READING live | EXPLAINER live | UI live | READING off | EXPLAINER off | UI off | Reachable |
|---|---|---|---|---|---|---|---|
| `src/components/dashboard/AIConsultantScreen.jsx` | 0 | 0 | 13 | 7 | 0 | 0 | Partly |
| `src/components/dashboard/AuthModal.jsx` | 0 | 0 | 9 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/ChartResonanceScreen.jsx` | 0 | 1 | 14 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/CodexScreen.jsx` | 1 | 24 | 1 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/CompatFriendFlow.jsx` | 0 | 0 | 1 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/CompatFriendSteps.jsx` | 0 | 1 | 5 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/DayPage.jsx` | 0 | 0 | 1 | 1 | 0 | 1 | Partly |
| `src/components/dashboard/ElementalDrawScreen.jsx` | 20 | 0 | 3 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/EnergyManualScreen.jsx` | 0 | 0 | 0 | 4 | 0 | 6 | No |
| `src/components/dashboard/MonthPage.jsx` | 0 | 0 | 0 | 1 | 0 | 1 | No |
| `src/components/dashboard/PasswordRecoveryModal.jsx` | 0 | 0 | 1 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/SelfReportScreen.jsx` | 0 | 0 | 16 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/UpgradeModal.jsx` | 0 | 0 | 12 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/YearPage.jsx` | 0 | 0 | 0 | 4 | 0 | 0 | No |
| `src/components/dashboard/almanac/AlmanacViews.jsx` | 2 | 1 | 13 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/almanac/almanacResolve.js` | 18 | 0 | 0 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/tabs/CompatScreen.jsx` | 0 | 1 | 5 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/tabs/GuidanceScreen.jsx` | 0 | 0 | 2 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/tabs/ProfileScreen.jsx` | 0 | 0 | 7 | 0 | 0 | 0 | Yes |
| `src/components/dashboard/tabs/TodayScreen.jsx` | 0 | 0 | 0 | 1 | 0 | 1 | No |
| `src/components/journey/ChaptersViews.jsx` | 0 | 2 | 4 | 0 | 0 | 0 | Yes |
| `src/components/journey/DepthViews.jsx` | 2 | 3 | 14 | 0 | 0 | 1 | Partly |
| `src/components/journey/DomainsViews.jsx` | 8 | 1 | 6 | 0 | 0 | 0 | Yes |
| `src/components/journey/EnergyJourney.jsx` | 1 | 0 | 3 | 0 | 0 | 0 | Yes |
| `src/components/journey/JourneyStage.jsx` | 3 | 4 | 22 | 8 | 0 | 10 | Partly |
| `src/components/journey/LadderViews.jsx` | 0 | 0 | 1 | 0 | 0 | 0 | Yes |
| `src/components/journey/MergedViews.jsx` | 1 | 0 | 4 | 1 | 0 | 4 | Partly |
| `src/components/journey/V5Reader.jsx` | 0 | 0 | 3 | 0 | 0 | 0 | Yes |
| `src/components/journey/V5Views.jsx` | 2 | 0 | 2 | 0 | 0 | 0 | Yes |
| `src/components/journey/journeyData.js` | 16 | 3 | 2 | 0 | 0 | 0 | Yes |
| `src/components/reading/ReadingDayMasterCard.jsx` | 0 | 0 | 0 | 1 | 0 | 7 | No |
| `src/components/reading/ReadingPillarChartCard.jsx` | 0 | 2 | 6 | 0 | 0 | 0 | Yes |
| `src/components/reading/ReadingPillarChartScreen.jsx` | 1 | 0 | 0 | 0 | 0 | 0 | Yes |
| `src/components/reading/chaptersResolve.js` | 16 | 0 | 0 | 0 | 0 | 0 | Yes |
| `src/components/reading/depthResolve.js` | 70 | 0 | 0 | 4 | 0 | 0 | Partly |
| `src/components/reading/domainsResolve.js` | 8 | 0 | 2 | 0 | 0 | 0 | Yes |
| `src/components/reading/readingResolve.js` | 0 | 0 | 0 | 34 | 0 | 1 | No |
| `src/components/onboarding/OnboardingSteps.jsx` | 0 | 2 | 9 | 0 | 0 | 0 | Yes |
| `src/components/onboarding/WelcomeScreen.jsx` | 0 | 0 | 1 | 0 | 0 | 0 | Yes |
| `src/components/ErrorBoundary.jsx` | 0 | 0 | 2 | 0 | 0 | 0 | Yes |
| `src/components/LoadingScreen.jsx` | 0 | 0 | 1 | 0 | 0 | 0 | Yes |
| `src/components/dev/DevBar.jsx` | 0 | 0 | 0 | 0 | 0 | 9 | No, dev-only |
| `src/components/dev/devVariables.js` | 0 | 0 | 0 | 0 | 0 | 24 | No, dev-only |
| `src/content/dailyGuidance.js` | 0 | 0 | 0 | 42 | 0 | 0 | No |
| `src/content/reading/facesContent.js` | 0 | 0 | 0 | 70 | 0 | 0 | No |
| `src/content/reading/readingContent.js` | 0 | 0 | 0 | 28 | 0 | 0 | No |
| `src/content/reading/surfaceContent.js` | 0 | 0 | 0 | 5 | 0 | 0 | No |
| `src/content/selfReportContent.js` | 58 | 0 | 0 | 0 | 0 | 0 | Yes |
| `src/engine/compatibility.js` | 20 | 0 | 0 | 0 | 0 | 0 | Yes |
| `workers/push/index.js` | 11 | 0 | 0 | 0 | 0 | 0 | Yes |
| `src/content/archetypeSource.js` (legacy fields, see section 6) | 0 | 0 | 0 | 540 | 0 | 0 | No |

## 2. READING strings, reachable in production (258)

These are the lines to move into the station. Text is cut at 200 characters.

### `src/components/dashboard/CodexScreen.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| CodexScreen.jsx:103 | Your chart has ${n} active ${n === 1 ? 'pattern' : 'patterns'} between its branches. | single templated line (pattern count) | Live |

### `src/components/dashboard/ElementalDrawScreen.jsx` (20)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| ElementalDrawScreen.jsx:29 | What are you ready to begin that you have only been imagining? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:29 | Wood days favour the first move. The thing you keep picturing is asking to be started, not perfected. Begin it small and visible today — momentum is the only proof Wood respects. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:30 | Where is your reach exceeding your roots? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:30 | Growth without grounding spreads thin. Name the one commitment you have outgrown, and let it close so the rest can deepen. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:33 | What would you do today if you were not waiting for permission? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:33 | Fire reveals before it warms. The thing you would do unpermitted is usually the truest thing — bring a little of it into the light today. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:34 | Where does your light expose what others would rather leave hidden? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:34 | Your clarity is not cruelty, but it lands hot. Today, aim the flame at a problem, not a person. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:37 | What foundation are you building whose top you cannot yet see? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:37 | Earth rewards the unglamorous middle. Trust the layer you are laying now even though no one is applauding it — that is where durable things are made. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:38 | Where are you holding steady when you might be holding on too long? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:38 | Stability becomes stuckness quietly. Ask whether the thing you are protecting still serves you, or only feels safe. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:41 | What decision have you already made but not admitted yet? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:41 | Metal cuts cleanly once you stop arguing with what you already know. You know. Say it today, at least to yourself — the relief is in the naming. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:42 | Where is your precision a gift, and where is it a wall? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:42 | The same edge that makes your work exact can keep people out. Notice where the standard is protecting quality, and where it is protecting you from being reached. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:45 | What are you feeling that you have not let yourself name? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:45 | Water knows before the mind admits it. The feeling you are stepping around is information — let it surface without needing to solve it today. | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:46 | Where would yielding carry you further than pushing? | 5 elements x 2 cards x (question + answer) = 20 | Live |
| ElementalDrawScreen.jsx:46 | Water wins by flowing around, not through. Find the one place today where softening is the stronger move. | 5 elements x 2 cards x (question + answer) = 20 | Live |

### `src/components/dashboard/almanac/AlmanacViews.jsx` (2)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| AlmanacViews.jsx:199 | A Void day: what starts today arrives late or light. | single line | Live |
| AlmanacViews.jsx:252 | This month holds a trace. | single line | Live |

### `src/components/dashboard/almanac/almanacResolve.js` (18)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| almanacResolve.js:36 | more {g}, and it does not let up | 3 ground relations (matches / drains / resists), fragments | Live |
| almanacResolve.js:36 | {g}, which the {e} feeds in turn | 3 ground relations (matches / drains / resists), fragments | Live |
| almanacResolve.js:36 | {g}, which pushes back against the {e} | 3 ground relations (matches / drains / resists), fragments Same text is in the station. | Live |
| almanacResolve.js:65 | Your chart is short of it, and this brings it. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:65 | Your chart holds it already, and more of it helps. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:65 | Your chart already holds too much of it. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:65 | It is your own element, and you already run over. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:65 | It is your own element, and it refills you. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:65 | It is your own element. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:65 | It neither lifts nor weighs on you. | 7 chart states (need, grow, heavy, core over/under/even, even) | Live, fallback draft |
| almanacResolve.js:75 | Use your ${e.fn} as it comes. | 2 cases; same text is in the station | Live, fallback draft |
| almanacResolve.js:75 | Use your ${e.fn} at your usual pace. | 2 cases; same text is in the station | Live, fallback draft |
| almanacResolve.js:86 | ${who} ${r.energy.gel} ${VERB[L.kind]} the ${seat.el} in your ${GATES[L.gate]}, which stands for ${GATE\_LIFE[L.gate]}. | single template (who, energy, verb, gate, gate meaning) | Live |
| almanacResolve.js:90 | The month presses on the same gate, and today it comes to a head. | 5 landing cases (echo, return, turned, void, clear) | Live, fallback draft |
| almanacResolve.js:94 | Today repeats the day you were born on. | 5 landing cases (echo, return, turned, void, clear) | Live, fallback draft |
| almanacResolve.js:94 | Today is your own day turned over, its stem striking yours and its branch clashing your Day Gate. | 5 landing cases (echo, return, turned, void, clear) | Live, fallback draft |
| almanacResolve.js:95 | The day falls in your Void, and what starts today arrives late or light. | 5 landing cases (echo, return, turned, void, clear) | Live, fallback draft |
| almanacResolve.js:97 | Nothing touches your gates, and the time is yours to spend. | 5 landing cases (echo, return, turned, void, clear) | Live, fallback draft |

### `src/components/journey/DepthViews.jsx` (2)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| DepthViews.jsx:183 | No decade in your reading window rules your {v.domain}. | single line (domain slot) | Live |
| DepthViews.jsx:189 | No year left in this decade touches your {v.domain} directly. | single line (domain slot) | Live |

### `src/components/journey/DomainsViews.jsx` (8)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| DomainsViews.jsx:71 | ${list(tops.slice(0, 2))} carry the most weight in your life. | 3 cases (two top domains / one / even) + 2 tail fragments | Live |
| DomainsViews.jsx:71 | ${tops[0]} carries the most weight in your life. | 3 cases (two top domains / one / even) + 2 tail fragments | Live |
| DomainsViews.jsx:71 | Your life is spread evenly across its domains. | 3 cases (two top domains / one / even) + 2 tail fragments | Live |
| DomainsViews.jsx:74 | hang on one seat apiece | 3 cases (two top domains / one / even) + 2 tail fragments | Live |
| DomainsViews.jsx:75 | ${list(empty)} ${empty.length > 1 ? 'have' : 'has'} no ruler you can see yet. | 3 cases (two top domains / one / even) + 2 tail fragments | Live |
| DomainsViews.jsx:107 | {elName} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. | single line; same text is in the station (tpl\_section\_teasers.dom\_unseated) | Live |
| DomainsViews.jsx:111 | {seats === 1 ? 'One' : NUM[seats] \|\| seat} of your seats {seats === 1 ? 'holds' : 'hold'} {elName}. {seats === 1 ? 'It rules' : 'They rule'} {mine.length === 1 ? 'one part' : '$(NUM} of your life. | single template (seat count x part count) | Live |
| DomainsViews.jsx:151 | None of your known seats rules ${page.domain}, so your decades read it instead. | single line (domain slot) | Live |

### `src/components/journey/EnergyJourney.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| EnergyJourney.jsx:139 | ${EL\_NAME[el]} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. | single line; same text is in the station (tpl\_section\_teasers.dom\_unseated) | Live |

### `src/components/journey/JourneyStage.jsx` (3)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| JourneyStage.jsx:593 | ${v5Top[0].domain} and ${v5Top[1].domain} carry the most weight in your life | 2 cases (two top domains / one) | Live |
| JourneyStage.jsx:593 | ${v5Top[0]?.domain} carries the most weight in your life | 2 cases (two top domains / one) | Live |
| JourneyStage.jsx:1476 | This energy holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. | single line (near copy of the station line dom\_unseated) | Live |

### `src/components/journey/MergedViews.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| MergedViews.jsx:412 | For you, Body is {…} and Mind is {…}. | single template (two level slots) | Live |

### `src/components/journey/V5Views.jsx` (2)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| V5Views.jsx:136 | ${top[0].domain} and ${top[1].domain} carry the most weight in your life | 2 cases (duplicate of JourneyStage:593) | Live |
| V5Views.jsx:136 | ${top[0]?.domain} carries the most weight in your life | 2 cases (duplicate of JourneyStage:593) | Live |

### `src/components/journey/journeyData.js` (16)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| journeyData.js:718 | This is your core itself, and it runs overfueled: more ${r.name} than your chart can spend. The surplus is the friction. Channel it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:720 | This is your core itself, and it runs underfueled: your ${r.name} spends more than it takes in. Refilling it is the first work of your chart. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:721 | This is your core itself, and it holds its measure. Keep the balance rather than forcing it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:724 | Your ${coreName} core runs balanced, so nothing here needs forcing. ${r.name} plays its part in the cycle, and you can let it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:730 | Your ${coreName} core is overfueled, and ${r.name} pours more in. More fuel on a full fire is friction. Ease off ${r.name}. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:731 | Your ${coreName} core is underfueled, and ${r.name} pours fuel in. A hungry core wants exactly this, so ${r.name} is a catalyst. Seek it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:733 | Your ${coreName} core is overfueled, and ${r.name} draws that surplus out. A full core wants spending, so ${r.name} is a catalyst. Seek it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:734 | Your ${coreName} core is underfueled, and ${r.name} keeps drawing it out. Spending what is already scarce is friction. Ease off ${r.name}. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:736 | Your ${coreName} core is overfueled, and ${r.name} presses against it. Force with nowhere to go wants exactly that shaping, so ${r.name} is a catalyst. Seek it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:737 | Your ${coreName} core is underfueled, and ${r.name} presses on it anyway. Pressure on a low flame is friction. Ease off ${r.name}. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:739 | Your ${coreName} core is overfueled, and shaping ${r.name} spends the extra force. A full core wants work to do, so ${r.name} is a catalyst. Seek it. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:740 | Your ${coreName} core is underfueled, and shaping ${r.name} costs force it barely has. That spending is friction for now. Ease off ${r.name}. | 12 cases: core x3 conditions, balanced x1, 4 relations (feed, drain, press, spend) x 2 conditions | Live |
| journeyData.js:904 | ${coreName} runs Overfueled. ${NUM\_WORD[nEase] \|\| nEase} energies feed a core already full. ${NUM\_WORD[nSeek] \|\| nSeek} are where the surplus should go. | 3 conditions; the station holds the pattern (TEMPLATED/tpl\_carry\_lead) but the check compares the tool's own literal, not this code Same text is in the station. | Live |
| journeyData.js:906 | ${coreName} runs Underfueled. ${NUM\_WORD[nSeek] \|\| nSeek} energies are what the core is asking for. ${NUM\_WORD[nEase] \|\| nEase} already carry weight. | 3 conditions; the station holds the pattern (TEMPLATED/tpl\_carry\_lead) but the check compares the tool's own literal, not this code Same text is in the station. | Live |
| journeyData.js:907 | ${coreName} runs Balanced. Your five energies hold each other, and none of them needs to grow or be released. | 3 conditions; the station holds the pattern (TEMPLATED/tpl\_carry\_lead) but the check compares the tool's own literal, not this code Same text is in the station. | Live |
| journeyData.js:985 | You were born in {a} {MonthEl} month, your own element. | single fallback literal behind CODEX\_TESTS.season.pass\_same | Live |

### `src/components/reading/ReadingPillarChartScreen.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| ReadingPillarChartScreen.jsx:17 | One quiet alliance runs through your branches — forces that look opposed conspiring toward the same end. | single fixed line shown to every reader under "Patterns" whatever the chart holds | Live |

### `src/components/reading/chaptersResolve.js` (16)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| chaptersResolve.js:29 | your voice and what you make | 5 functions (FN\_WORD; only 1 entry has 5+ words) | Live |
| chaptersResolve.js:71 | Your ${name} ${t === 'lived' ? 'carried' : 'carries'} {el}, the energy of ${e.fn}, and your chart ${e.dir === 'grow' ? (t === 'lived' ? 'wel} ${e.dir === 'grow' ? 'it' : 'more of it th}. | template, tense x direction; same text is in the station | Live |
| chaptersResolve.js:71 | more of it than it needs | fragments: tense x direction | Live |
| chaptersResolve.js:72 | Under it ran {g}, and you felt the two together. | fragments: tense x direction | Live |
| chaptersResolve.js:72 | Under it runs {g}, and you feel the two together. | fragments: tense x direction | Live |
| chaptersResolve.js:73 | In ${d}, this chapter favours what ${e.fn} brings, and you ${e.dir === 'grow' ? 'take it up' : 'spend}. | fragments: tense x direction | Live |
| chaptersResolve.js:74 | and they worked for you | fragments: tense x direction | Live |
| chaptersResolve.js:74 | and they weighed on you | fragments: tense x direction | Live |
| chaptersResolve.js:74 | and it works for you | fragments: tense x direction | Live |
| chaptersResolve.js:74 | and it weighs on you | fragments: tense x direction | Live |
| chaptersResolve.js:143 | This chapter works for you when its ${e.fn} is put to use, and you feel the difference. | single template | Live, fallback draft |
| chaptersResolve.js:145 | ${first} is in the decade you are in now | 3 cases (now / coming / none) | Live |
| chaptersResolve.js:145 | ${first} arrives with your decade from ${brings.startYear} | 3 cases (now / coming / none) | Live |
| chaptersResolve.js:145 | No decade of yours brings ${first} | 3 cases (now / coming / none) Same text is in the station. | Live |
| chaptersResolve.js:165 | {el} brings ${e.fn} for a whole year, and you feel it ${e.dir === 'grow' ? 'lift you' : 'weigh o}. | 2 templates (year line, year landing) | Live, fallback draft |
| chaptersResolve.js:166 | This year reaches your ${GATE\_NAME[b.g]}, and you feel it there. | 2 templates (year line, year landing) | Live, fallback draft |

### `src/components/reading/depthResolve.js` (70)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| depthResolve.js:45 | Help from people with standing. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:45 | Words and study come easily. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:45 | Trouble passes you more lightly than most. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:46 | Effort turns trouble into gain. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:46 | A livelihood you make yourself. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:46 | Comfort and a gentle manner. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:47 | Attraction and romance run high. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:48 | A solitary mind drawn to art and depth. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:48 | Movement, travel and change of place. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:48 | Charm that draws people in. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:49 | A quick nerve for seizing a chance. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:49 | A mind that thinks further than it shows. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:50 | A need for time alone inside closeness. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:50 | Long stretches of your own company. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:50 | Effort here lands late or light. | 15 stars (one gloss each) | Live, fallback draft |
| depthResolve.js:54 | the family you came from | 4 gates (GATE\_LIFE; only 1 entry has 5+ words); same text is in the station | Live |
| depthResolve.js:130 | This guest sits on your Empty Seat, and you meet it late and light. | 2 lines | Live, fallback draft |
| depthResolve.js:157 | , and a helper is on the way | 2 lines | Live, fallback draft |
| depthResolve.js:186 | the Magistrate and the General mixing | breaker fragments, v1 table x2 | Live |
| depthResolve.js:186 | pressure nothing holds in check | breaker fragments, v1 table x2 | Live |
| depthResolve.js:189 | Outside pressure protects it, a boss or a rule or a deadline | 4 rescue families x (head + tail); heads are in the station Same text is in the station. | Live |
| depthResolve.js:189 | and you meet that pressure in your decades {when} | 4 rescue families x (head + tail); heads are in the station | Live |
| depthResolve.js:190 | What you make protects it, work you finish and show | 4 rescue families x (head + tail); heads are in the station Same text is in the station. | Live |
| depthResolve.js:190 | and you find the time to make it in your decades {when} | 4 rescue families x (head + tail); heads are in the station | Live |
| depthResolve.js:191 | Support protects it, a teacher or a backer or a home base | 4 rescue families x (head + tail); heads are in the station Same text is in the station. | Live |
| depthResolve.js:191 | and you find that support in your decades {when} | 4 rescue families x (head + tail); heads are in the station | Live |
| depthResolve.js:192 | Money protects it, a steady income or a shared venture | 4 rescue families x (head + tail); heads are in the station Same text is in the station. | Live |
| depthResolve.js:192 | and you meet it in your decades {when} | 4 rescue families x (head + tail); heads are in the station | Live |
| depthResolve.js:195 | this decade and the next | 4 decade-window fragments | Live |
| depthResolve.js:195 | this decade and a later one | 4 decade-window fragments | Live |
| depthResolve.js:195 | your next decade and later ones | 4 decade-window fragments | Live |
| depthResolve.js:195 | this decade and the ones after it | 4 decade-window fragments | Live |
| depthResolve.js:197 | the Magistrate and the General mixing | 6 breaker fragments (v2 rules) | Live |
| depthResolve.js:197 | pressure nothing holds in check | 6 breaker fragments (v2 rules) | Live |
| depthResolve.js:197 | a weight heavier than your own strength | 6 breaker fragments (v2 rules) | Live |
| depthResolve.js:197 | more money than your strength can hold | 6 breaker fragments (v2 rules) | Live |
| depthResolve.js:197 | more of one force than you can use | 6 breaker fragments (v2 rules) | Live |
| depthResolve.js:197 | more output than your strength can feed | 6 breaker fragments (v2 rules) | Live |
| depthResolve.js:198 | and no decade of yours brings it | 2 no-rescue fragments | Live |
| depthResolve.js:198 | and the decades that brought it are behind you | 2 no-rescue fragments | Live |
| depthResolve.js:207 | Your chart is built around the ${P}, and its ${GLOSS[sGod]} organises the rest of your reading. | single template (structure reading) | Live, fallback draft |
| depthResolve.js:209 | Your strongest seat holds your own element at full strength, and you answer first to what you make of yourself. | 5 cases by how the structure is named (lu, ren, none, main, hidden); 2 are in the station | Live |
| depthResolve.js:210 | Your strongest seat holds your own element at its sharpest, and you answer first to your own will. | 5 cases by how the structure is named (lu, ren, none, main, hidden); 2 are in the station | Live |
| depthResolve.js:211 | Nothing hidden in your strongest seat shows on your stems. The ${P} who holds it is the organising force of your life, and you answer to it first. | 5 cases by how the structure is named (lu, ren, none, main, hidden); 2 are in the station Same text is in the station. | Live |
| depthResolve.js:212 | The ${P} who holds your strongest seat also shows on ${NUM\_LOWER[w.shown] \|\| w.shown} of your stems, and you answer to it before anything else in your chart. | 5 cases by how the structure is named (lu, ren, none, main, hidden); 2 are in the station | Live |
| depthResolve.js:213 | The ${w.element} hidden in your strongest seat shows on ${NUM\_LOWER[w.shown] \|\| w.shown} of your stems. That makes the ${P} the organising force of your life, and you answer to it more than to the ${h… | 5 cases by how the structure is named (lu, ren, none, main, hidden); 2 are in the station Same text is in the station. | Live |
| depthResolve.js:223 | Something in your chart pulls against it, and something else in your chart answers it, and you can lean on it. | 4 status cases (v2) | Live |
| depthResolve.js:223 | Nothing in your chart pulls against it, and you can lean on it without a second thought. | 4 status cases (v2) | Live |
| depthResolve.js:224 | It ${s.status === 'broken' ? 'is broken by' :} ${BREAKER\_V2[bId] \|\| bId}, and you feel it most in the years that feed it. | 4 status cases (v2) | Live |
| depthResolve.js:224 | holds, and feels the pull of | 4 status cases (v2) | Live |
| depthResolve.js:241 | ${e1[0]} alone carries ${shareWords(e1[1])} of your chart, and you live mostly through ${noun(e1[0])}. | 2 cases (one / two leading energies); same text is in the station | Live |
| depthResolve.js:242 | ${e1[0]} and ${e2[0]} carry ${shareWords(e1[1] + e2[1])} of your chart, and you live mostly through ${noun(e1[0])} and ${noun(e2[0])}. | 2 cases (one / two leading energies); same text is in the station | Live |
| depthResolve.js:249 | not in your three known pillars · your Hour Gate could hold it | 6 tag cases for a missing character | Live |
| depthResolve.js:249 | your season asks for it too | 6 tag cases for a missing character | Live |
| depthResolve.js:250 | it comes with your decade now, ${nowOrNext.startYear} to ${nowOrNext.endYear} | 6 tag cases for a missing character | Live |
| depthResolve.js:250 | it arrives with your decade ${nowOrNext.startYear} to ${nowOrNext.endYear} | 6 tag cases for a missing character | Live |
| depthResolve.js:250 | your ${persona(g.god)} decade ${decs[decs.length - 1].startYear} to ${decs[decs.length - 1].endYear} is lived | 6 tag cases for a missing character | Live |
| depthResolve.js:250 | no decade of yours brings it | 6 tag cases for a missing character Same text is in the station. | Live |
| depthResolve.js:252 | No ${persona(g.god)} sits in your chart, and its ${GLOSS[g.god]} reaches you only from outside. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:254 | You were born in ${SEASON\_PHRASE[season.month]}, and your season asks for ${season.asks.filter((a) => a.rank === 'pr}${season.asks.filter((a) => a.rank === 'pr}. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:255 | inside a branch, not on show | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:259 | The ${persona(a.god)} your season asks for ${ shown: 'shows plainly', rooted: 'sits } in your chart. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:266 | You come across with the ${persona(god)}'s ${GLOSS[god]}. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:267 | Inside, you carry the ${persona(god)}'s ${GLOSS[god]}. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:268 | Only the people you live with meet the second list. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:277 | ${tp.en} runs through your chart, and you feel it in more than one part of your life. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:286 | Your ${GATES[gs[gs.length - 1]]} ${BOND\_LABEL[k].toLowerCase()} your ${GATES[gs[0]]}, and ${GATE\_LIFE[gs[gs.length - 1]]} and ${GATE\_LIFE[gs[0]]} move together. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:289 | No clashes, punishments or harms sit between your gates, and you argue with yourself less than most people do. | single templates (missing, season, needs, plain, inside, seen close, pattern, bonds, no bonds) | Live, fallback draft |
| depthResolve.js:329 | No seat rules ${d} in your chart, and your decades set its course. | single line (domain slot) | Live |
| depthResolve.js:336 | ${an(persona(y.god)).replace(/^a/, 'A')} ${persona(y.god)} year touches your ${d.toLowerCase()}, and its ${GLOSS[y.god]} runs through it. | single template (year line) | Live, fallback draft |

### `src/components/reading/domainsResolve.js` (8)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| domainsResolve.js:166 | The ${bare(persona(l.god))} rules this decade and your ${GATES[match.gateKey]} both. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:172 | Your later gates hold no ${d} seat, so your decades set its course from here. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:173 | Love has no decade of its own. It is read from your Day Gate alone. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:173 | Love has no decade of its own. The pattern your Day Gate set is the one your love life keeps. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:174 | Your four gates have all opened, so ${OWN[d]} moves with your decades from here. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:174 | Your later gates hold no ${d} seat, so your decades set its course from here. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:175 | Your Hour Gate is closed, and your Late Chapter opens once you add your birth hour. | 8 bridge lines between gates and decades (per case) | Live |
| domainsResolve.js:175 | Your Hour Gate can hold a ${d} seat, and your Late Chapter opens once you add your birth hour. | 8 bridge lines between gates and decades (per case) | Live |

### `src/content/selfReportContent.js` (58)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| selfReportContent.js:26 | A transition asks Wood to do the one thing it resists: pause mid-growth. Your direction is not lost — it is being re-rooted, and the reaching can wait a season without dying. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:27 | Fire crosses transitions the way a torch crosses open ground — impatient with the dark between rooms. Let the old light go out fully; what you carry next will burn cleaner for it. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:28 | Transitions unsettle Earth more than it admits — the ground itself is what's moving. You do not need the new shape settled today; you need one steady practice that survives the crossing. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:29 | Metal wants the clean cut — old chapter severed, new one begun. But a transition is not a cut, it is a re-forging: let the edge soften in the fire before you draw it again. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:30 | Water was made for this — you move through openings others call walls. The risk is drifting through the crossing without choosing; name the shore you're actually swimming toward. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:33 | Building is Wood's home season — growth with a trellis to climb. Your danger is planting more than you can water; choose the two shoots that matter and let the rest go wild or die. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:34 | Fire builds the way it does everything — visibly, and in bursts. The structure you're raising needs joists, not just light; pair every brilliant sprint with one dull, load-bearing habit. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:35 | A building chapter rewards exactly what Earth does unseen: the daily layer, the kept promise, the ground prepared before rain. Trust the compounding — it is already working. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:36 | Metal builds by refusal — every no is a wall in the right place. Keep the standard, but check the doorway: a structure with no way in becomes a monument, not a home. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:37 | Water builds the way rivers build valleys — by returning. Momentum, not force, is your material; keep the current moving through the same channel and the shape will carve itself. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:40 | You are in leaf, and Wood in leaf forgets winter exists. Enjoy the reach — and bank some of this growth where the next season can find it: a skill deepened, a root fed. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:41 | Thriving Fire is a beacon — people navigate by you now, which is its own quiet responsibility. Burn generously, but keep one hearth that is only yours, or the crowd will own the flame. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:42 | A thriving season for Earth feels less like fireworks and more like a full granary — abundance you built on purpose. Share from it; stores that never open turn to weight. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:43 | Thriving sharpens Metal's oldest temptation: to protect the win by gripping it. The polish came from use, not storage — keep the edge working on something that matters. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:44 | When Water thrives it widens — more channels, more reach, more pull. Watch your depth: breadth is your gift and your leak. Choose where to run deep while the current is strong. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:47 | A hard season bends Wood before it breaks it — and bending is a skill, not a defeat. Grow around this obstacle the way roots grow around stone: slower, and stronger at the turn. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:48 | Fire in a hard season fears one thing above all: going out. You will not. Bank the flame — smaller, hotter, closer to what you love — and refuse the urge to burn just to prove you still can. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:49 | Earth carries hard seasons so quietly that no one thinks to help — including you. The mountain does not have to hold everything; set down one load this month and see what still stands. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:50 | A challenging stretch tests Metal's edge against its brittleness. The standard that got you here may be the weight pressing on you now — keep the blade, question the armor. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:51 | Hard ground teaches Water its oldest lesson: persistence beats force. You do not have to break this — you have to outlast it, drop by drop, staying soft where it wants you bitter. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:54 | Exploration for Wood is growth without a trellis — thrilling, and directionless if it runs too long. Wander widely, but mark the shoots worth returning to; not every reach must become a branch. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:55 | An exploring season is Fire at its most alive — every door a possible stage, every stranger kindling. Follow the warmth. The only rule: notice which fires want you back. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:56 | Exploring runs against Earth's grain — unfamiliar ground, no stores laid in. That discomfort is the point. You are not losing your foundation; you are surveying where the next one goes. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:57 | Metal explores like a jeweler at a strange market — discerning, unhurried, hard to impress. Good. But buy something. An exploration that ends with empty hands taught the eye nothing. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:58 | This is your native weather — open water, no banks. Range as far as the current runs. Just keep one line back to the people who hold your shape when you're everywhere at once. | 5 chapters x 5 elements = 25 | Live |
| selfReportContent.js:65 | Your work wants a growth edge — visible progress, or the role starts to feel like a pot too small. Engineer the next reach before restlessness engineers it for you. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:66 | You work best seen — recognition isn't vanity for Fire, it's oxygen. Put your work where warmth can reach it, and guard against dimming yourself to fit a cold room. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:67 | Your career compounds: mastery, trust, the reputation of the one who holds. The long game is yours to win — just don't let loyalty to what is keep you from what's next. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:68 | You are the standard-keeper — the one whose work needs no excuse. The craft will carry you; the risk is dying on hills that were never yours to defend. Choose the cuts that count. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:69 | You route around what blocks others — the lateral move, the unseen connection. Your career is a current, not a ladder; stop measuring it against people who climb. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:72 | You love by growing together — shared direction matters more to you than shared comfort. Say the direction out loud; the people beside you cannot follow a map you keep private. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:73 | You warm every room you enter, and the question that shadows you is whether you're loved lit or loved whole. Let someone see the banked coals too — that's where the real heat lives. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:74 | You love by holding — provision, loyalty, the door that's always open. Remember that being held is also allowed; the mountain can lean, occasionally, and still be the mountain. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:75 | You love precisely — few people, fully chosen, held to the same clean standard as everything else. Tell them the standard is love; from outside it can read as distance. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:76 | You meet people where they are — few natures listen deeper. The current flows out easily; let someone upstream once in a while. Being known is your growth edge. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:79 | Money, for you, is fuel for growth — you'd rather plant it than store it. Plant, then — but keep one bed fallow. Every gardener needs seed corn the ambitious season can't touch. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:80 | Money moves through you the way heat moves through air — generously, visibly, fast. Build one structure the flame can't reach: automatic, boring, and yours before you see it. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:81 | Security built in steady layers — this is your home domain, and the fear of losing it is the shadow side. Audit the fear yearly: is the granary full enough yet to live a little? | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:82 | You refine wealth the way you refine everything — deliberately, with contempt for waste. The discipline is real power; just confirm the saving serves a life, not the ledger. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:83 | Your money flows like your attention — toward the interesting, around the tedious. Give the current banks: one channel for the flowing, one pool that nothing drains. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:86 | Wood's tension gathers where growth is blocked — the jaw, the shoulders, the 3 a.m. planning. The body is telling you which reach is over-extended; believe it before it shouts. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:87 | Your energy runs in flares — brilliant burns, sudden ash. The body keeps honest books on every borrowed hour. Learn your true burn rate and feed the flame before it asks. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:88 | You hold — and holding settles in the body as weight it never agreed to carry. What steadiness turns to tension wants movement, not more endurance. Walk the load off, literally. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:89 | The standard you hold others to, your body pays for too — precision has a pulse rate. Rest is not a lowering of the bar; it is the whetstone. Blades sharpened on nothing go dull. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:90 | Your reserves run deeper than most — and deeper means the warning comes late. Fatigue in Water looks like fog, not fire. When the clarity blurs, that IS the signal. Stop refilling everyone else first. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:93 | Purpose, for Wood, is a direction, not a destination — you are the reaching itself. Stop waiting to arrive; name the light you're growing toward and let that be enough to be faithful to. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:94 | Your purpose is heat transfer — you exist to make things visible, warm, alive. The scale matters less than the truth of it: one genuinely lit room counts more than a stadium half-warmed. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:95 | You are load-bearing — purpose for Earth is being the ground others build on. Honor it, and notice when carrying becomes hiding: the mountain serves best when it also has a view. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:96 | Your purpose runs through discernment — cutting what is true from what is noise, and keeping what deserves keeping. The world needs the edge; wield it as service, not sentence. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:97 | You connect what was separate — that is the purpose, even when it looks like wandering. Trust the watershed logic: every channel you've run is one map, and it is going somewhere. | 5 domains x 5 elements = 25 | Live |
| selfReportContent.js:103 | Your catalyst is Wood: when this season stalls, plant something — start the thing, sign up, break ground. Growth is the medicine your chart reaches for. | 5 elements | Live |
| selfReportContent.js:104 | Your catalyst is Fire: when this season stalls, add heat — show the work, say the thing, light the room. Visibility is the medicine your chart reaches for. | 5 elements | Live |
| selfReportContent.js:105 | Your catalyst is Earth: when this season stalls, add ground — a routine kept, a promise made structural. Steadiness is the medicine your chart reaches for. | 5 elements | Live |
| selfReportContent.js:106 | Your catalyst is Metal: when this season stalls, refine — cut one thing, finish one thing, raise one standard. Precision is the medicine your chart reaches for. | 5 elements | Live |
| selfReportContent.js:107 | Your catalyst is Water: when this season stalls, soften and connect — ask, listen, go around. Flow is the medicine your chart reaches for. | 5 elements | Live |
| selfReportContent.js:138 | The chart behind this report runs ${strength}, and ${catalyst} is the element that most repays your deliberate attention. | fixed template lines in composeSelfReport | Live |
| selfReportContent.js:139 | ${catalyst} is the element that most repays your deliberate attention. | fixed template lines in composeSelfReport | Live |
| selfReportContent.js:174 | You put this in your own words, which matters — the chart describes the nature, but you described the terrain. Read the sections above with this in hand: they are speaking to it. | fixed template lines in composeSelfReport | Live |

### `src/engine/compatibility.js` (20)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| compatibility.js:22 | Two blades in one room. You recognise each other instantly — the same precision, the same refusal to pretend. The risk is that neither yields first; the gift is a bond where nothing needs to be explai… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:24 | Two reaching things, often toward the same light. You grow each other forward and rarely run out of next steps. Watch for competing for the same ground rather than rooting in your own. | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:26 | Two flames make a brilliant, exhausting light. When aligned you illuminate everything; when not, you consume the oxygen between you. Build in rest — fire that never banks burns out. | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:28 | Two steady grounds. This is the most durable of pairings — slow to ignite, almost impossible to topple. The shadow is inertia: comfort can quietly become a refusal to move. | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:30 | Two depths that mingle without seam. You understand each other beneath words, often before words. The caution: two currents with no banks can lose direction together. | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:32 | Fire meets Metal — the most productive tension in the five-element system. One sharpens, the other reveals; together you make each other more exact than either is alone. It runs hot, and the heat is t… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:34 | Metal shapes Wood. One brings direction and the cut; the other brings growth and reach. At its best this is editor-and-author; at its worst, the cutting feels like control. The balance is consent — Wo… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:36 | Metal feeds Water — a generative, easy current. You give each other clarity and flow without forcing it. One of the most naturally supportive pairings: the precision of Metal becomes the source the Wa… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:38 | Earth bears Metal — a quietly nourishing bond. One provides ground and resource; the other provides definition and worth. Steady, reliable, and unflashy in the best way; you make each other feel subst… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:40 | Wood feeds Fire — vitality on tap. The growth-energy of one becomes the light and warmth of the other. This is an enlivening pairing; the only watch-out is burning through the fuel faster than it regr… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:42 | Wood parts Earth. One wants to grow and disrupt; the other wants to hold and stabilise. Real tension lives here — and real complementarity, if each respects what the other protects. Not effortless, bu… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:44 | Water grows Wood — a nurturing, future-facing bond. One supplies depth and feeling; the other turns it into growth and direction. You bring out each other’s capacity to become. | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:46 | Fire makes Earth — warmth that builds something lasting. The passion of one settles into the foundation of the other. A grounding, generous pairing: it turns heat into home. | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:48 | Water meets Fire — the classic clash. Left raw, one extinguishes the other; held with skill, the meeting produces steam — pure transformation. This pairing asks the most and, when it works, changes bo… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:50 | Earth dams Water. One contains and directs; the other flows and erodes. Boundaries are the whole story here — with clear ones, the bank gives the river its shape; without them, the water just wears th… | 15 element pairs (5 same + 10 mixed), one reading each | Live |
| compatibility.js:78 | ${user.element} meets ${other.element} — kindred energies that recognise each other. | 5 relations (same, you-generate, they-generate, you-control, they-control), free-tier teaser | Live |
| compatibility.js:79 | Your ${user.element} feeds their ${other.element} — you naturally give them momentum. | 5 relations (same, you-generate, they-generate, you-control, they-control), free-tier teaser | Live |
| compatibility.js:80 | Their ${other.element} feeds your ${user.element} — they replenish what you spend. | 5 relations (same, you-generate, they-generate, you-control, they-control), free-tier teaser | Live |
| compatibility.js:81 | Your ${user.element} shapes their ${other.element} — productive tension, if handled with care. | 5 relations (same, you-generate, they-generate, you-control, they-control), free-tier teaser | Live |
| compatibility.js:82 | Their ${other.element} shapes your ${user.element} — they press on you in ways that can sharpen or strain. | 5 relations (same, you-generate, they-generate, you-control, they-control), free-tier teaser | Live |

### `workers/push/index.js` (11)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| index.js:45 | Wood runs today — growth wants a direction. One deliberate step counts double. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:46 | Yin Wood runs today — progress bends around obstacles instead of breaking on them. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:47 | Fire runs today — visibility is cheap and attention is warm. Show the thing. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:48 | Yin Fire runs today — a small sustained warmth outlasts a blaze. Tend one thing. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:49 | Earth runs today — steadiness reads as strength. Hold your position. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:50 | Yin Earth runs today — quiet tending compounds. Feed what is already planted. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:51 | Metal runs today — the current favors clean cuts and honest edges. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:52 | Yin Metal runs today — refinement over force. Polish beats effort. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:53 | Water runs today — momentum comes from flowing around, not pushing through. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:54 | Yin Water runs today — soft persistence wears through stone. Stay with it. | 10 day stems, one push line each (not personal to the chart) | Live |
| index.js:67 | ${m.line} See what it stirs in your chart. | single suffix line | Live |

## 3. READING strings, dev-only or unreachable (211)

None of these renders on elementum.life today. They are listed so they can be moved or deleted on purpose. The Status column gives the reason.

### `src/components/dashboard/AIConsultantScreen.jsx` (7)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| AIConsultantScreen.jsx:57 | Reading your chart, ${arch} doesn't usually struggle with the answer — it struggles with permission. Your ${el} nature has likely already decided here. What would change if you trusted it a day sooner… | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |
| AIConsultantScreen.jsx:58 | Your catalyst is ${cat}. When you feel stuck, it's often because you're starving that element — not because the situation is unsolvable. Where could you bring more ${cat.toLowerCase()} into this, this… | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |
| AIConsultantScreen.jsx:59 | As ${arch}, the cost you tend to underprice is the relational one — being right lands, but it can land cold. The chart isn't asking you to soften the read, only to deliver it through a warmer door. | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |
| AIConsultantScreen.jsx:60 | Here's what your chart suggests: this isn't a decision problem, it's a timing one. The ${el} in you wants the clean cut now; the better move may be to let the situation finish arriving first. What are… | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |
| AIConsultantScreen.jsx:69 | You told me you're in a ${chapter \|\| 'transitional'} chapter${doms ? ', with $doms most alive right } — so I'm reading this through that lens, not in the abstract. For ${arch}, a ${chapter \|\| 'transit… | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |
| AIConsultantScreen.jsx:69 | , with ${doms} most alive right now | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |
| AIConsultantScreen.jsx:75 | Holding what you wrote — "${snip.slice(0, 90)}${snip.length > 90 ? '…' : ''}" — against the chart: your ${el} nature wants to resolve this cleanly, but the situation you describe may need one more sea… | 4 rotating canned replies + 2 context templates (chapter, free-text echo) | UNREACHABLE: buildReplies is kept as few-shot source only, nothing calls it |

### `src/components/dashboard/DayPage.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| DayPage.jsx:124 | — and the day carries it directly. | single fragment | UNREACHABLE: legacy Day page, replaced by the Almanac (ALMANAC\_LIVE) |

### `src/components/dashboard/EnergyManualScreen.jsx` (4)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| EnergyManualScreen.jsx:130 | As ${archetype}, your ${element} nature shapes ${active.label.toLowerCase()} before any circumstance does — you meet this domain the way you meet everything: ${data.subtitle ? data.subtitle.split('·')… | single templated lines (natal line, current decade/year line + 2 fragments) | UNREACHABLE: Energy Manual has no door (Guidance card hidden and route redirected by DEPTH\_LIVE); only a typed #/app-manual hash renders it |
| EnergyManualScreen.jsx:132 | Right now you are in the ${decade.element} Decade (age ${decade.startAge}–${decade.endAge}), and ${fy.year} runs on ${fy.stemElement}. Together they tilt ${active.label.toLowerCase()} toward ${fy.stem… | single templated lines (natal line, current decade/year line + 2 fragments) | UNREACHABLE: Energy Manual has no door (Guidance card hidden and route redirected by DEPTH\_LIVE); only a typed #/app-manual hash renders it |
| EnergyManualScreen.jsx:132 | a quiet negotiation between two pulls | single templated lines (natal line, current decade/year line + 2 fragments) | UNREACHABLE: Energy Manual has no door (Guidance card hidden and route redirected by DEPTH\_LIVE); only a typed #/app-manual hash renders it |
| EnergyManualScreen.jsx:133 | Your current decade and year shape how ${active.label.toLowerCase()} unfolds now. | single templated lines (natal line, current decade/year line + 2 fragments) | UNREACHABLE: Energy Manual has no door (Guidance card hidden and route redirected by DEPTH\_LIVE); only a typed #/app-manual hash renders it |

### `src/components/dashboard/MonthPage.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| MonthPage.jsx:52 | Closing things off too early | per element x5 (MONTH\_AVOID; only 1 entry has 5+ words) | UNREACHABLE: legacy Month page, replaced by the Almanac (ALMANAC\_LIVE) |

### `src/components/dashboard/YearPage.jsx` (4)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| YearPage.jsx:31 | A year to be seen | per element x5 (YEAR\_TITLE; only 1 entry has 5+ words) | UNREACHABLE: legacy Year page, replaced by the Almanac (ALMANAC\_LIVE) |
| YearPage.jsx:93 | Visibility favours you — let work be seen. Guard against burning bright too early. | 3 cases (with you / against you / neutral) | UNREACHABLE: legacy Year page, replaced by the Almanac (ALMANAC\_LIVE) |
| YearPage.jsx:95 | The current runs against you — a year to refine, protect reserves, let pressure sharpen rather than scatter you. | 3 cases (with you / against you / neutral) | UNREACHABLE: legacy Year page, replaced by the Almanac (ALMANAC\_LIVE) |
| YearPage.jsx:96 | Neither strongly with nor against you — a year that rewards steadiness. Build quietly; foundations laid now hold. | 3 cases (with you / against you / neutral) | UNREACHABLE: legacy Year page, replaced by the Almanac (ALMANAC\_LIVE) |

### `src/components/dashboard/tabs/TodayScreen.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| TodayScreen.jsx:48 | A day to cut clean | per element x5 (TODAY\_PHRASE; only 1 entry has 5+ words) | UNREACHABLE: legacy Today page, replaced by the Almanac (ALMANAC\_LIVE) |

### `src/components/journey/JourneyStage.jsx` (8)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| JourneyStage.jsx:497 | ${face.defline}. ${elScreen?.elName} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. | 2 cases; same text is in the station | UNREACHABLE: the domain sheet opens only from branches that are off when DEPTH\_LIVE / EJ\_LIVE are true |
| JourneyStage.jsx:497 | ${elScreen?.elName} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. | 2 cases; same text is in the station | UNREACHABLE: the domain sheet opens only from branches that are off when DEPTH\_LIVE / EJ\_LIVE are true |
| JourneyStage.jsx:826 | Nothing to force — {m.foldVerdict} The map below is yours to wander. | single line (Balanced) | UNREACHABLE: inside the !MERGE\_V1 block (JourneyStage 782-893) |
| JourneyStage.jsx:830 | These spend your surplus well. | 2 lists x 2 conditions | UNREACHABLE: inside the !MERGE\_V1 block (JourneyStage 782-893) |
| JourneyStage.jsx:830 | These refill what runs low. | 2 lists x 2 conditions | UNREACHABLE: inside the !MERGE\_V1 block (JourneyStage 782-893) |
| JourneyStage.jsx:838 | These feed a core already full. | 2 lists x 2 conditions | UNREACHABLE: inside the !MERGE\_V1 block (JourneyStage 782-893) |
| JourneyStage.jsx:838 | These spend what little comes in. | 2 lists x 2 conditions | UNREACHABLE: inside the !MERGE\_V1 block (JourneyStage 782-893) |
| JourneyStage.jsx:1101 | {elScreen.elName} holds no seat in your pillars. It reaches you through the hidden stems, felt more than placed. | single line; same text is in the station | UNREACHABLE: else branch of the DEPTH\_LIVE domains card |

### `src/components/journey/MergedViews.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| MergedViews.jsx:308 | Keep the mix: nothing needs to grow or be released. | single line (Balanced) | UNREACHABLE: MergedBeats renders only when V5\_LIVE is false |

### `src/components/reading/ReadingDayMasterCard.jsx` (1)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| ReadingDayMasterCard.jsx:121 | For you, Body is {…} and Mind is {…}. | single template | UNREACHABLE: ReadingDayMasterCard is only mounted by ReadingDayMasterScreen, and MERGE\_V1 redirects app-daymaster to Your reading |

### `src/components/reading/depthResolve.js` (4)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| depthResolve.js:217 | Nothing in your chart pulls against it, and you can lean on it without a second thought. | 4 status cases | UNREACHABLE: v1 status text, replaced by the v2 text when BLUEPRINT\_RULES\_LIVE is true |
| depthResolve.js:218 | The ${breakers.join(' and the ')} ${pl(breakers.length, 'stands', 'stand')} close to your ${P}${positions.filter((p) => p.god === sGod).}, and you keep losing a share of what you earn to equals. | 4 status cases Same text is in the station. | UNREACHABLE: v1 status text, replaced by the v2 text when BLUEPRINT\_RULES\_LIVE is true |
| depthResolve.js:219 | It is broken by ${BREAKER[s.breaker] \|\| s.breaker}, and you carry the strain of it until something in your decades repairs it. | 4 status cases | UNREACHABLE: v1 status text, replaced by the v2 text when BLUEPRINT\_RULES\_LIVE is true |
| depthResolve.js:220 | It holds, and ${BREAKER[s.breaker] \|\| s.breaker} keeps pulling at it, and you feel that pull most in the years that feed it. | 4 status cases | UNREACHABLE: v1 status text, replaced by the v2 text when BLUEPRINT\_RULES\_LIVE is true |

### `src/components/reading/readingResolve.js` (34)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| readingResolve.js:30 | the inner standard you measure by before any other. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:31 | Where this conviction turns to a closed door · how it shapes your work and bonds · the season it stands alone. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:34 | the edge that sharpens against equals. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:35 | Where this drive turns to loss through rivalry · how it shapes your work and bonds · the season it competes. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:38 | ease that makes things, expression that flows before it's forced. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:39 | Where this ease turns to drift · how it shapes your work and bonds · the season it pours. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:42 | brilliance that will not be told how. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:43 | Where this brilliance turns to friction · how it shapes your work and bonds · the season it cuts. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:46 | the world read as opportunity, the far thing already within reach. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:47 | Where this reach turns to overreach · how it shapes your work and bonds · the season it widens. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:50 | value built one honest increment at a time. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:51 | Where this care turns to holding too tight · how it shapes your work and bonds · the season it gathers. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:54 | pressure that doesn't grant permission. You don't carry it; you meet it. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:55 | Where this pressure turns to harshness · how it shapes your work and bonds · the season it tests. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:58 | authority that earns its weight by being fair. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:59 | Where this order turns to rigidity · how it shapes your work and bonds · the season it judges. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:62 | nourishment that transmutes. It's the ground your edge is forged on. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:63 | Where this nourishment turns to over-protection · how it shapes your work and bonds · the season it peaks. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:66 | the quiet support that steadies you before you ask. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:67 | Where this support turns to dependence · how it shapes your work and bonds · the season it deepens. | 10 gods x (tail + teaser) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:75 | The standard you hold yourself to | 10 gods (FACE\_ABSTRACT; 4 entries have 5+ words); same text is in the station | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:77 | Giving that feels like being | 10 gods (FACE\_ABSTRACT; 4 entries have 5+ words); same text is in the station | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:78 | Brilliance made of what it meets | 10 gods (FACE\_ABSTRACT; 4 entries have 5+ words); same text is in the station | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:79 | Opportunity sensed at a distance | 10 gods (FACE\_ABSTRACT; 4 entries have 5+ words); same text is in the station | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:90 | your own register — the standard you measure others by | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:91 | your own register — the edge you sharpen against equals | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:92 | what flows out of you — expression that feels like being | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:93 | what flows out of you — brilliance that will not be told how | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:94 | your wealth & desire — the world read as opportunity | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:95 | your wealth & desire — value built and kept | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:96 | the pressure that shapes you — the trial you answer to | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:97 | the order that steadies you, the standard you keep | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:98 | your support & nourishment — the ground your edge is forged on | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |
| readingResolve.js:99 | your support & nourishment — the root that holds you | 10 gods (DOMAIN\_BY\_GOD) | UNREACHABLE: resolveEnergyReading / energyDomain / FACE\_ABSTRACT have no caller |

### `src/content/dailyGuidance.js` (42)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| dailyGuidance.js:44 | A day that mirrors you | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:47 | Today carries ${today} energy, the same current that runs through your ${dm} nature. The day doesn't press you and doesn't feed you. It matches you. Days like this are quietly free: whatever you start… | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:52 | Act on your own initiative — the day backs your instinct | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:53 | Spend time with peers who genuinely match your level | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:54 | Reaffirm a standard you hold, without apology | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:57 | Competing for recognition you do not actually need | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:59 | Going it alone when help is genuinely on offer | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:66 | Today runs on ${today}, the channel your ${dm} nature empties through. Days like this favor finishing over judging. The standard you usually hold over other people's work wants to go into your own han… | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:70 | Make the thing — ship work that has been waiting | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:71 | Say the sentence you have been rehearsing | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:72 | Let craft lead; precision follows it today | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:75 | Over-polishing past the point of diminishing return | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:76 | Withholding output until it is "perfect" | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:77 | Spending the energy on critique instead of creation | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:84 | Today's ${today} energy is the one your ${dm} nature directs, the material your chart likes to work. Days like this reward the move more than the plan. The read is already done, so make the ask, close… | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:88 | Make the ask — the timing favors a direct approach | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:89 | Close something that has been left open | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:90 | Convert a decision into a concrete step | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:93 | Spreading effort across too many targets | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:94 | Acquiring for its own sake rather than purpose | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:95 | Letting opportunity sit while you re-evaluate | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:102 | Today's ${today} energy is the one that disciplines your chart, and it's live. The pressure isn't personal, it's structural. It selects for what holds. Work on the thing that's being measured, and lea… | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:106 | Meet the standard head-on — structure rewards it today | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:107 | Bring discipline to the thing you have been avoiding | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:108 | Let the pressure refine the work, not rush it | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:111 | Pushing your conclusion through a system that has not made room for it | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:112 | Reading genuine pressure as a personal attack | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:113 | Committing under stress to something reversible later | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:117 | A day that supports you | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:120 | Today's ${today} energy is the one that feeds your ${dm} nature, the current your chart draws strength from. Days like this restore more than they demand. Learn, consolidate, let a decision settle bef… | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:124 | Learn something that deepens what you already do | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:125 | Consolidate — close loops rather than open new ones | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:126 | Accept support that is genuinely offered | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:129 | Over-preparing as a way of delaying the move | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:130 | Leaning on comfort past the point it serves you | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:131 | Forcing a decision the day would rather let settle | 5 day relations (self, output, wealth, officer, resource) x (label, narrative, 3 do, 3 avoid) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:142 | Rising — plan and set intention | 5 elements x 3 hour notes (6 entries have 5+ words) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:142 | Peak growth — start the new thing | 5 elements x 3 hour notes (6 entries have 5+ words) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:142 | Wind down — let ideas root | 5 elements x 3 hour notes (6 entries have 5+ words) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:144 | Steady work — build and hold | 5 elements x 3 hour notes (6 entries have 5+ words) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:146 | Peak flow — reflect and connect | 5 elements x 3 hour notes (6 entries have 5+ words) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |
| dailyGuidance.js:146 | Deep rest — let it move | 5 elements x 3 hour notes (6 entries have 5+ words) | UNREACHABLE: only the legacy Today and Day pages render it; it is also sent to the AI consultant as context |

### `src/content/reading/facesContent.js` (70)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| facesContent.js:22 | the spur of a worthy opponent. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:23 | the roots that hold you. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:25 | making that flows without strain. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:26 | talent that bends the rules. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:28 | wealth that arrives in waves. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:29 | the pressure that forges you. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:30 | the structure you answer to. | 10 gods (7 entries have 5+ words) | UNREACHABLE: FACE\_CARD.ruleB has no reader |
| facesContent.js:75 | the one who stands on their own ground and answers to their own measure | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:77 | You keep your own counsel. Before you weigh what anyone else thinks, there’s a standard already set inside you — and that’s the one you actually answer to. It makes you steady when a room wobbles, and… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:78 | Independence like this is a quiet kind of strength: you don’t need permission to begin, and you rarely need rescue to finish. The cost is that the same wall that keeps you upright can keep others out. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:80 | You’d rather be right with yourself than agreeable with everyone. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:81 | Lean on it where conviction is the job — the call only you can make, the line only you will hold. Loosen it where a hand offered is worth more than a point proven. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:84 | the one who comes alive against a worthy equal | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:86 | You rise to a contest. Put an equal in front of you and something sharpens — you find a gear you didn’t know you had. Comparison isn’t vanity for you; it’s fuel, the way you learn how far you can actu… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:87 | That drive wins ground others leave on the table. But rivalry spends what it earns: the same heat that pushes you forward can burn through the very thing — energy, money, goodwill — you meant to keep. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:89 | You measure yourself against the best in the room, and it makes you better and poorer at once. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:90 | Point it at a real opponent — a standard, a record, a version of yourself worth beating — and let it drive. Pull it back when the contest is costing more than the win is worth. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:93 | the one who learns deeply and is held by roots that run quiet and long | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:95 | You take things in and keep them. Knowledge, care, the steadying presence of people who wish you well — none of it is wasted on you; it settles into ground you can stand on later. You’re the one who r… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:96 | This is the root beneath your composure. It makes you patient and hard to rattle — though roots that only ever take in can grow reluctant to move, waiting to feel ready before they begin. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:98 | You are steadier than you know, and you know more than you let on. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:99 | Trust the slow accrual — the study, the mentor, the long relationship — where depth is the point. Notice where “not ready yet” has quietly become a place to hide. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:102 | the one who turns the strange and the unwanted into understanding | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:104 | You feed on the oblique. Insight arrives for you sideways — from the odd source, the dropped remark, the thing everyone else stepped over — and you have a knack for turning raw, unpromising material i… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:105 | This is the ground your edge is forged on. It makes you original and quietly self-sufficient — though the same inward turn can tip into over-thinking, or into feeding yourself so privately that nothin… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:107 | You make meaning from what others discard — and sometimes forget to share it. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:108 | Give it strange problems and let it wander; that’s where it earns its keep. Then set a deadline, because insight this good is wasted if it never leaves your head. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:111 | the one for whom making is play before it is ever work | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:113 | Things flow out of you without much strain. Ideas, warmth, the small pleasures of doing a thing well — they come easily, and you give them away gladly. For you, creation starts as play; the work is ju… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:114 | This ease is genuinely rare, and people feel it — you make rooms lighter and tables fuller. Its shadow is drift: when everything comes easily, it’s tempting to let the current carry you past the thing… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:116 | You’d make it anyway, whether or not anyone was watching. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:117 | Follow the ease into real craft — pick one thing worth finishing and let the pleasure do the pulling. Guard against comfort so complete that you never test the edge of what you could do. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:120 | the one who dazzles precisely by refusing the given form | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:122 | You shine when you break the mold. Talent, for you, isn’t quiet competence — it’s the flourish, the unexpected move, the answer no one asked for that turns out to be right. You’d rather be brilliant t… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:123 | That spark wins rooms and moves work forward in leaps. It also unsettles the people whose job is to keep order — the same brilliance that impresses can read as defiance, and the friction is real. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:125 | You will not be told how, and that is both the gift and the bill. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:126 | Aim the fireworks at problems that reward invention, where “because I said so” has failed everyone else. Spend a little of it on tact, so the work lands before the ego does. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:129 | the one who builds value slowly and refuses to let it slip | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:131 | You hold what you gather. Worth, for you, is tended over time — accrued in steady increments, compounded, rarely gambled. Where others chase the windfall, you trust the slow ledger: the thing that gro… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:132 | This is the quiet engine behind your security. It makes you dependable with what matters and slow to part with it — sometimes slower than the moment deserves. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:134 | “Enough” is a number you can actually name — and you’re nearly always building toward it. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:135 | Put your hand on the long arc: the account that compounds, the craft that deepens, the bond that keeps. Notice the one place you’re holding so tightly it’s stopped growing. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:138 | the one that reaches for what isn’t here yet | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:140 | You read value as movement. Opportunity registers at a distance — the deal forming, the door about to open — and you’re pulled toward it more than toward what’s already in hand. Windfall energizes you… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:141 | Money and chance feel alive in your hands, and you’re generous with both when the mood is good. The catch is the reach itself: always leaning toward the next thing can mean the last good thing slips a… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:143 | You’d rather chase the next good thing than count the last one. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:144 | Aim the reach: pick the horizons worth crossing and let the rest pass. Pair it with the Steward’s patience so what you catch doesn’t slip straight back out. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:147 | the one who is forged by trials they would never have chosen | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:149 | Pressure doesn’t ask your permission. It arrives — the deadline, the rival, the situation with no soft option — and something in you meets it head-on rather than flinching. You don’t go looking for th… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:150 | This is what forges you. The trials you’d never have picked are exactly the ones that made you sharp, decisive, hard to intimidate. The danger is that a nature built for pressure can start manufacturi… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:152 | You’re sharpened by the trials you would never have chosen. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) Same text is in the station. | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:153 | Point it at the hard, worthy thing — the challenge that genuinely needs someone who won’t blink. Ease off where force has become a habit, and a steadier touch would carry the room. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:156 | the one whose authority earns its weight by being fair | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:158 | You hold the line without needing to raise your voice. There’s a sense of proportion in you — of what’s owed, what’s due, what a thing should rightly be — and people trust you with responsibility beca… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:159 | This is a discipline to grow into, and mostly you have. The measured authority that steadies a group can, taken too far, harden into rigidity — rules kept because they’re rules, order valued over the … | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:161 | You keep the standard because someone has to, and you’d rather it were done well. | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:162 | Take the seat where fairness is the whole job — the call that has to be even-handed, the structure others rely on. Loosen the grip where the rule has outlived the reason, and judgment matters more tha… | 10 gods x (ledeTail, 2 r paragraphs, pull, x) | UNREACHABLE: not on any screen; sent to the AI consultant as context (consultantPayload.js) |
| facesContent.js:173 | The Steward shapes how you handle money, love, work and your own body. Open any one for its reading. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:175 | Your home domain — security built in steady layers, and the fear of ever losing it. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:176 | You love by providing and keeping. Loyalty runs deep; letting go runs hard. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:177 | You compound mastery. The long game rewards you where the quick pivot would not. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:178 | How holding-on settles in the body — where steadiness turns to tension. Seeker. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:180 | Seeker — the full Steward reading | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:181 | Every domain in depth · where holding turns to hoarding · the season it tightens. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:184 | The Horizon shows up most where timing and appetite decide the outcome. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:186 | Upside over safety — you back the bet others hesitate on, and feel the swings. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:187 | You thrive on the new venture, the open lane — and stall when the work goes flat. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:188 | Drawn to the spark of the new — where novelty helps, and where it costs. Seeker. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:190 | Seeker — the full Horizon reading | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |
| facesContent.js:191 | Every domain in depth · where reaching turns to restlessness · the season it spikes. | 2 personas only (Steward, one other) x domain teasers | UNREACHABLE: PERSONA\_DOMAINS has no importer |

### `src/content/reading/readingContent.js` (28)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| readingContent.js:96 | nourishment that transmutes. It's the ground your edge is forged on. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:97 | You steady people without meaning to. When plans wobble, yours is the version everyone quietly adopts. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:98 | Build on it deliberately: routines, places, people that ground you sharpen you. Lean here when Fire-seasons burn. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:99 | Seeker — the full Alchemist reading | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:99 | Where this nourishment turns to over-protection · how it shapes your work and bonds · the season it peaks. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:104 | pressure that doesn't grant permission. You don't carry it; you meet it. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:105 | Urgency is never your idea — it arrives from outside, and it costs you more than it costs others. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:106 | You can't store Fire, but you can visit it: deadlines chosen on purpose, heat in small doses, one bold hour — not a bold life. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:107 | The season-by-season practice for a chart that runs cold — when to borrow heat, when to let it pass. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:112 | judgment that cuts clean. It is the edge the rest of you is organized around. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:113 | You name the thing others circle. People trust your read because you do not soften it to be liked. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:114 | Spend it where a clear line helps and hold it where warmth matters more — precision lands best when chosen, not constant. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:115 | Seeker — the full Arbiter reading | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:115 | Where clarity turns to coldness · how it shapes your work and bonds · the season it sharpens. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:120 | growth that reaches. It is how you turn pressure into a direction. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:121 | You build toward something even at rest. Given a constraint, you find the one way through and grow along it. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:122 | Point it at a long arc, not a quick win — your strength compounds when it is planted, not when it is spent. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:123 | Seeker — the full Cultivator reading | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:123 | Where ambition turns to overreach · how it shapes your work and bonds · the season it flowers. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:128 | depth that moves unseen. It is the patience underneath your decisiveness. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:129 | You read the current before the wave. You reach what you want around obstacles, not through them. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:130 | Trust the slow route when the fast one is loud — your advantage is seeing two moves ahead, not moving first. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:131 | Seeker — the full Strategist reading | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:131 | Where depth turns to withholding · how it shapes your work and bonds · the season it runs deep. | 5 elements x (tail, r, x, gate), written for a Yang Metal chart | UNREACHABLE: ENERGY\_CONTENT has no importer |
| readingContent.js:139 | You carry one quality so consistently that others organize around it. | single generic set (3 claims + edge) | UNREACHABLE: DM\_READING\_FALLBACK has no importer |
| readingContent.js:140 | People come to you for the thing you do without trying. | single generic set (3 claims + edge) | UNREACHABLE: DM\_READING\_FALLBACK has no importer |
| readingContent.js:141 | Your strength was shaped by what it had to push against. | single generic set (3 claims + edge) | UNREACHABLE: DM\_READING\_FALLBACK has no importer |
| readingContent.js:143 | An edge forged against resistance, strength that grew in friction, not in ease. | single generic set (3 claims + edge) | UNREACHABLE: DM\_READING\_FALLBACK has no importer |

### `src/content/reading/surfaceContent.js` (5)

| Line | Text | Variant structure | Status |
|---|---|---|---|
| surfaceContent.js:21 | Metal rules clarity and judgment — your dominant force, the edge that cuts to what is true. | 5 elements, written for a Yang Metal chart | UNREACHABLE: RIBBON\_INTRO has no importer |
| surfaceContent.js:22 | Earth rules stability and care — your strongest ally, the ground that steadies and feeds you. | 5 elements, written for a Yang Metal chart | UNREACHABLE: RIBBON\_INTRO has no importer |
| surfaceContent.js:23 | Water rules depth and adaptability — the wisdom that flows around what it cannot move. | 5 elements, written for a Yang Metal chart | UNREACHABLE: RIBBON\_INTRO has no importer |
| surfaceContent.js:24 | Wood rules growth and vision — the upward push toward what your strength is for. | 5 elements, written for a Yang Metal chart | UNREACHABLE: RIBBON\_INTRO has no importer |
| surfaceContent.js:25 | Fire rules drive and urgency — scarce in you, a heat you visit rather than hold. | 5 elements, written for a Yang Metal chart | UNREACHABLE: RIBBON\_INTRO has no importer |

## 4. EXPLAINER strings (45 reachable, 0 not)

Text is cut at 120 characters. All are reachable unless the file heading in section 1 says otherwise.

### `src/components/dashboard/ChartResonanceScreen.jsx` (1)

| Line | Text |
|---|---|
| ChartResonanceScreen.jsx:101 | Traditional readers recover an unknown birth hour by resonance — matching a person to the temperament of each 时辰 (two-ho… |

### `src/components/dashboard/CodexScreen.jsx` (24)

| Line | Text |
|---|---|
| CodexScreen.jsx:32 | BaZi (八字, “eight characters”) reads the four pillars of your birth — year, month, day, and hour — each a pairing of a He… |
| CodexScreen.jsx:34 | Two characters per pillar, four pillars: eight characters in total. Together they map the elemental weather present at t… |
| CodexScreen.jsx:35 | The system is not prediction — it is a portrait of tendencies. It describes the forces you move with and against, so you… |
| CodexScreen.jsx:44 | Your Day Master is the Heavenly Stem of your day pillar — the single character that stands for you, and the lens through… |
| CodexScreen.jsx:46 | Every other element in the chart is interpreted by its relationship to the Day Master: what supports it, what drains it,… |
| CodexScreen.jsx:47 | A Day Master can be strong or weak depending on how much the surrounding chart feeds or spends it. Neither is “better” —… |
| CodexScreen.jsx:57 | Wood, Fire, Earth, Metal, and Water — the five forces that generate and control one another in an endless cycle. |
| CodexScreen.jsx:59 | Generating: Wood feeds Fire, Fire makes Earth, Earth bears Metal, Metal carries Water, Water grows Wood. Controlling: Wo… |
| CodexScreen.jsx:60 | A balanced chart holds all five; most lean toward one or two. The shape of that lean is much of what makes you you. |
| CodexScreen.jsx:71 | Your council (十神) is the ten relational roles every other stem can play toward your Day Master — companion, output, weal… |
| CodexScreen.jsx:73 | They translate raw elements into life meaning: the same Metal that is “Metal” in the abstract becomes Wealth, Authority,… |
| CodexScreen.jsx:74 | Your dominant council figures describe how your energy actually deploys — whether you lead with output, accumulate wealt… |
| CodexScreen.jsx:84 | Your Life Chapters (大运) are ten-year periods, each a stem-and-branch that overlays your chart and shifts which energies … |
| CodexScreen.jsx:86 | The birth chart is fixed; the chapters move. A chapter can amplify a strength, supply a missing element, or press on a w… |
| CodexScreen.jsx:87 | Reading your chapters is how the chart becomes a timeline rather than a static portrait. |
| CodexScreen.jsx:96 | Earthly Branches relate to one another — combining (合), clashing (冲), penalising (刑), or harming (害) — creating internal… |
| CodexScreen.jsx:98 | Combinations bind energies together; clashes set them in motion; penalties build friction through repetition; harms erod… |
| CodexScreen.jsx:99 | These patterns explain why two people with similar elements can feel so different inside — the relationships between the… |
| CodexScreen.jsx:108 | The Void (空亡) marks branches that fall “empty” relative to your day pillar — positions where energy is present but ungro… |
| CodexScreen.jsx:110 | A void branch doesn’t disappear; it reads as latent, half-real, often felt as a domain that never quite lands the way th… |
| CodexScreen.jsx:111 | Classical readers use it to explain the gap between what a chart promises and what a life delivers in one specific area. |
| CodexScreen.jsx:117 | Every stem and branch carries a polarity — Yang (active, outward) or Yin (receptive, inward). Your Day Master’s polarity… |
| CodexScreen.jsx:119 | Yang Metal (庚) is the blade; Yin Metal (辛) is the jewel — same element, opposite temperament. The polarity is the differ… |
| CodexScreen.jsx:120 | Polarity also governs how the council splits into direct and indirect forms, doubling five relationships into ten. |

### `src/components/dashboard/CompatFriendSteps.jsx` (1)

| Line | Text |
|---|---|
| CompatFriendSteps.jsx:171 | Each window covers one traditional two-hour 时辰,{…}the unit Chinese astrology has always used. |

### `src/components/dashboard/almanac/AlmanacViews.jsx` (1)

| Line | Text |
|---|---|
| AlmanacViews.jsx:87 | Your five energies, with what {what} adds hatched on top. The arrows: the ones you grow and the ones you release. |

### `src/components/dashboard/tabs/CompatScreen.jsx` (1)

| Line | Text |
|---|---|
| CompatScreen.jsx:55 | In the old rite of hé hūn, two birth charts are laid side by side to see where their energies nourish, where they clash,… |

### `src/components/journey/ChaptersViews.jsx` (2)

| Line | Text |
|---|---|
| ChaptersViews.jsx:77 | Your chart has four gates, and each one is a stretch of your life. Each carries an energy, and so does every ten-year de… |
| ChaptersViews.jsx:80 | Each decade is an energy. Green ones lift your chart, rust ones weigh on it. |

### `src/components/journey/DepthViews.jsx` (3)

| Line | Text |
|---|---|
| DepthViews.jsx:129 | One of ten characters sits in each seat of your chart, and each character rules certain parts of your life. Where severa… |
| DepthViews.jsx:225 | The stars are an older, lighter layer of your reading. Each one is a guest that colours one part of your life at certain… |
| DepthViews.jsx:251 | The decoding of your chart: why the rest of your reading comes out the way it does. |

### `src/components/journey/DomainsViews.jsx` (1)

| Line | Text |
|---|---|
| DomainsViews.jsx:85 | Your chart has four gates, and each gate is a stretch of your life. Every gate holds two seats, one in plain view and on… |

### `src/components/journey/JourneyStage.jsx` (4)

| Line | Text |
|---|---|
| JourneyStage.jsx:169 | Your chart has seven seats, a stem and a branch at each of four gates (the day stem is you). One of ten characters sits … |
| JourneyStage.jsx:170 | Each of your four gates is a stretch of your life: the Year Gate to fifteen, the Month Gate from sixteen to thirty-four,… |
| JourneyStage.jsx:171 | Every ten years a new character runs underneath your life, set by your birth month. Some decades help your chart and som… |
| JourneyStage.jsx:172 | The symbolic stars are an older, lighter layer of the reading. Each one colours the gate it sits in, and some arrive wit… |

### `src/components/journey/journeyData.js` (3)

| Line | Text |
|---|---|
| journeyData.js:258 | The energy you were cast with — your day master, the fixed center every other energy is read against. It doesn’t change;… |
| journeyData.js:261 | The energy your chart runs short on. Feed it and the whole system moves easier — these are the energies to grow. |
| journeyData.js:262 | The energy already carrying weight. Add more and it jams the works — these are the energies to release. |

### `src/components/reading/ReadingPillarChartCard.jsx` (2)

| Line | Text |
|---|---|
| ReadingPillarChartCard.jsx:78 | Each of the eight characters pairs with its element. The day stem is your Day Master.{hourUnknown && ' The Hour pillar c… |
| ReadingPillarChartCard.jsx:85 | Each seat of your chart is held by an energy, and each pairing has a name. Read each one in full on its energy’s page. |

### `src/components/onboarding/OnboardingSteps.jsx` (2)

| Line | Text |
|---|---|
| OnboardingSteps.jsx:377 | Each window covers one traditional two-hour 时辰, {…} the unit Chinese astrology has always used. |
| OnboardingSteps.jsx:751 | Clock time drifts from the sun by up to sixteen minutes. We’ll use your city’s true longitude to place your chart precis… |

## 5. UI strings

Counts per file, then the UI strings that break a voice rule (em dash, semicolon, or the words fate, destiny, lucky, fortune, verdict).

| File | UI live | UI off |
|---|---|---|
| `src/components/dashboard/AIConsultantScreen.jsx` | 13 | 0 |
| `src/components/dashboard/AuthModal.jsx` | 9 | 0 |
| `src/components/dashboard/ChartResonanceScreen.jsx` | 14 | 0 |
| `src/components/dashboard/CodexScreen.jsx` | 1 | 0 |
| `src/components/dashboard/CompatFriendFlow.jsx` | 1 | 0 |
| `src/components/dashboard/CompatFriendSteps.jsx` | 5 | 0 |
| `src/components/dashboard/DayPage.jsx` | 1 | 1 |
| `src/components/dashboard/ElementalDrawScreen.jsx` | 3 | 0 |
| `src/components/dashboard/EnergyManualScreen.jsx` | 0 | 6 |
| `src/components/dashboard/MonthPage.jsx` | 0 | 1 |
| `src/components/dashboard/PasswordRecoveryModal.jsx` | 1 | 0 |
| `src/components/dashboard/SelfReportScreen.jsx` | 16 | 0 |
| `src/components/dashboard/UpgradeModal.jsx` | 12 | 0 |
| `src/components/dashboard/almanac/AlmanacViews.jsx` | 13 | 0 |
| `src/components/dashboard/tabs/CompatScreen.jsx` | 5 | 0 |
| `src/components/dashboard/tabs/GuidanceScreen.jsx` | 2 | 0 |
| `src/components/dashboard/tabs/ProfileScreen.jsx` | 7 | 0 |
| `src/components/dashboard/tabs/TodayScreen.jsx` | 0 | 1 |
| `src/components/journey/ChaptersViews.jsx` | 4 | 0 |
| `src/components/journey/DepthViews.jsx` | 14 | 1 |
| `src/components/journey/DomainsViews.jsx` | 6 | 0 |
| `src/components/journey/EnergyJourney.jsx` | 3 | 0 |
| `src/components/journey/JourneyStage.jsx` | 22 | 10 |
| `src/components/journey/LadderViews.jsx` | 1 | 0 |
| `src/components/journey/MergedViews.jsx` | 4 | 4 |
| `src/components/journey/V5Reader.jsx` | 3 | 0 |
| `src/components/journey/V5Views.jsx` | 2 | 0 |
| `src/components/journey/journeyData.js` | 2 | 0 |
| `src/components/reading/ReadingDayMasterCard.jsx` | 0 | 7 |
| `src/components/reading/ReadingPillarChartCard.jsx` | 6 | 0 |
| `src/components/reading/domainsResolve.js` | 2 | 0 |
| `src/components/reading/readingResolve.js` | 0 | 1 |
| `src/components/onboarding/OnboardingSteps.jsx` | 9 | 0 |
| `src/components/onboarding/WelcomeScreen.jsx` | 1 | 0 |
| `src/components/ErrorBoundary.jsx` | 2 | 0 |
| `src/components/LoadingScreen.jsx` | 1 | 0 |
| `src/components/dev/DevBar.jsx` | 0 | 9 |
| `src/components/dev/devVariables.js` | 0 | 24 |

### UI strings that break a voice rule (49)

DevBar strings are left out. Aria labels are included because screen readers speak them.

| Line | Rule broken | Text | Reachable |
|---|---|---|---|
| ErrorBoundary.jsx:46 | em dash | We couldn't place your birth data precisely — a small adjustment will help. | Yes |
| dashboard/AIConsultantScreen.jsx:94 | em dash | I've read your chart, your Manual, and your Self-Report — I know where you actually are right now, not just what the chart says. Tell me what's on your mind. | Yes |
| dashboard/AIConsultantScreen.jsx:95 | em dash | I've read your chart and your Manual. I know what the chart says — tell me what's actually on your mind. (Add a Self-Report in Guidance and I'll tune to your li… | Yes |
| dashboard/AIConsultantScreen.jsx:169 | em dash | The consultant reads from your account — sign in on the Profile tab first, then come back with your question. | Yes |
| dashboard/AIConsultantScreen.jsx:188 | em dash | The consultant is momentarily unavailable — try again shortly. | Yes |
| dashboard/AIConsultantScreen.jsx:221 | em dash | The consultant is momentarily unavailable — try again in a moment. | Yes |
| dashboard/AIConsultantScreen.jsx:249 | em dash | Context loaded — tap to view | Yes |
| dashboard/AIConsultantScreen.jsx:268 | em dash | The consultant reads your chart. When you send a message, your chart and life context are sent to our AI provider (Anthropic) to compose the reply — they are no… | Yes |
| dashboard/AIConsultantScreen.jsx:274 | em dash | I understand — begin the conversation | Yes |
| dashboard/AuthModal.jsx:72 | semicolon | Sent again. It can take a minute; check spam too. | Yes |
| dashboard/AuthModal.jsx:102 | em dash | Your Founding Pass is tied to this account — so it’s yours forever, restorable on any device. Birth data stays on this device. | Yes |
| dashboard/AuthModal.jsx:103 | em dash | Your birth data stays on this device — an account just keeps your unlocks and lets you restore them on any device. | Yes |
| dashboard/ChartResonanceScreen.jsx:39 | em dash | Before the world wakes — in stillness | Yes |
| dashboard/ChartResonanceScreen.jsx:40 | em dash | As the day begins — fresh and climbing | Yes |
| dashboard/ChartResonanceScreen.jsx:41 | em dash | At the height of day — full and bright | Yes |
| dashboard/ChartResonanceScreen.jsx:42 | em dash | As things wind down — in the quiet after | Yes |
| dashboard/ChartResonanceScreen.jsx:137 | em dash | A clear resonance — your hour reads with confidence. | Yes |
| dashboard/CompatFriendSteps.jsx:261 | em dash | Either choice is structural only — we use it{…}to read 大运, not to name them. | Yes |
| dashboard/DayPage.jsx:75 | em dash | Within The ${decade.element} Decade — open Life Chapter | No |
| dashboard/EnergyManualScreen.jsx:87 | em dash | Your Manual is a living reading across the domains that matter most. Choose where to focus — it updates on its own as your cycles turn. | No |
| dashboard/EnergyManualScreen.jsx:156 | em dash | Natal — your base nature here | No |
| dashboard/EnergyManualScreen.jsx:157 | em dash | Dominant energy — how it shows up | No |
| dashboard/MonthPage.jsx:124 | em dash | No standout dates this month — read by week instead. | No |
| dashboard/SelfReportScreen.jsx:115 | em dash | Complete your purchase in the page that just opened — this screen unlocks automatically. | Yes |
| dashboard/SelfReportScreen.jsx:133 | em dash | Tell your report where you actually are — it is drawn from your chart and your answers, and redrawn every time you update them. | Yes |
| dashboard/SelfReportScreen.jsx:296 | em dash | A one-time calibration that tunes your readings — and your consultant — to how your energy actually shows up in your life. | Yes |
| dashboard/SelfReportScreen.jsx:310 | em dash | Anything you want your readings to know — in your own words | Yes |
| dashboard/UpgradeModal.jsx:84 | em dash | Your Energy Manual — 5-domain living document | Yes |
| dashboard/UpgradeModal.jsx:97 | em dash | Seeker for life — every full reading, forever | Yes |
| dashboard/UpgradeModal.jsx:100 | em dash | Founding member — locked in before public launch | Yes |
| dashboard/UpgradeModal.jsx:326 | em dash | Complete your purchase in the page that just opened —{…}this screen unlocks automatically. | Yes |
| dashboard/UpgradeModal.jsx:592 | em dash | Energy Manual — your 5-domain living document | Yes |
| dashboard/UpgradeModal.jsx:594 | em dash | Life Chapters — your decade-by-decade arc | Yes |
| dashboard/tabs/GuidanceScreen.jsx:57 | em dash | Five ways to walk with your chart — from a daily question to a reading of your whole life. | Yes |
| dashboard/tabs/ProfileScreen.jsx:141 | em dash | Location not confirmed — using standard solar time. | Yes |
| dashboard/tabs/ProfileScreen.jsx:222 | em dash | Notifications are blocked for this site — allow them in your browser settings, then try again. | Yes |
| dashboard/tabs/ProfileScreen.jsx:224 | em dash | Couldn’t enable notifications just now — please try again. | Yes |
| journey/JourneyStage.jsx:258 | em dash | Image saved — post it anywhere | Yes |
| journey/JourneyStage.jsx:640 | em dash | Dominance wheel — tap any energy to open its sheet | Yes |
| journey/JourneyStage.jsx:647 | em dash, semicolon | ${r.name}, ${r.presence} percent — ${r.isCore ? 'your core' : r.role}; its relation with your core | Yes |
| journey/JourneyStage.jsx:752 | em dash | Continue to your energies — swipe up or tap | Yes |
| journey/JourneyStage.jsx:871 | em dash | Dominance wheel — tap any energy to open its reading | No |
| journey/JourneyStage.jsx:872 | em dash | The Day Master seal — open your identity card | No |
| journey/JourneyStage.jsx:877 | em dash, semicolon | ${r.name}, ${r.presence} percent — ${r.isCore ? 'your core' : r.role}; its relation with your core | No |
| journey/JourneyStage.jsx:1591 | em dash | ${dot.r.name} — its reading and its relation with your core | No |
| onboarding/OnboardingSteps.jsx:574 | em dash | Start typing a city — e.g. London | Yes |
| onboarding/OnboardingSteps.jsx:752 | em dash | If we don’t recognise the city, we’ll use the traditional Beijing solar time — you can update your location in Profile later. | Yes |
| onboarding/OnboardingSteps.jsx:903 | em dash | Either choice is structural only — we use it {…} to read 大运, not to name you. | Yes |
| reading/ReadingPillarChartCard.jsx:113 | em dash | Cast without your hour — close, not exact. Discover it → | Yes |

For reference, the same rules are also broken by 90 reachable READING strings and 20 reachable EXPLAINER strings. By file:

| File | READING | EXPLAINER |
|---|---|---|
| `src/components/dashboard/ChartResonanceScreen.jsx` | 0 | 1 |
| `src/components/dashboard/CodexScreen.jsx` | 0 | 16 |
| `src/components/dashboard/ElementalDrawScreen.jsx` | 5 | 0 |
| `src/components/journey/journeyData.js` | 0 | 3 |
| `src/components/reading/ReadingPillarChartScreen.jsx` | 1 | 0 |
| `src/content/selfReportContent.js` | 56 | 0 |
| `src/engine/compatibility.js` | 18 | 0 |
| `workers/push/index.js` | 10 | 0 |

## 6. Legacy fields in `src/content/archetypeSource.js` (540 strings, not on any live screen)

The export tool imports this module, but it only compares the identity fields and `yourNature.desc`. The fields below are harvested into the station as `__ore` (mining material) and the check skips `__ore`, so nothing keeps them in sync. No live screen renders them. `EnergyManualScreen.jsx` reads `subtitle` (unreachable, see section 3), and `consultantPayload.js` sends `identity.elementIntro` to the AI consultant as context. They are grouped here by field instead of listed line by line. All are READING text, one set per Day Master stem or per ten-god.

| Field | Strings | Lines | Found in station ore |
|---|---|---|---|
| `STEM_CARD_DATA.identity.elementIntro` | 20 | 56-1075 | 20 of 20 |
| `STEM_CARD_DATA.subtitle` | 10 | 69-1087 | 10 of 10 |
| `STEM_CARD_DATA.blocks.label` | 45 | 80-1137 | 45 of 45 |
| `STEM_CARD_DATA.blocks.text` | 190 | 85-1148 | 179 of 190 |
| `STEM_CARD_DATA.manual.concentrated` | 10 | 134-1152 | 10 of 10 |
| `STEM_CARD_DATA.manual.open` | 10 | 135-1153 | 10 of 10 |
| `STEM_CARD_DATA.manual.catalyst` | 10 | 136-1154 | 10 of 10 |
| `STEM_CARD_DATA.manual.resistance` | 10 | 137-1155 | 10 of 10 |
| `TG_CARD_DATA.rulingRealm.phrase` | 10 | 1205-1699 | 10 of 10 |
| `TG_CARD_DATA.rulingRealm.desc` | 10 | 1206-1700 | 10 of 10 |
| `TG_CARD_DATA.outputs.desc` | 30 | 1210-1706 | 30 of 30 |
| `TG_CARD_DATA.frictions.desc` | 30 | 1215-1711 | 30 of 30 |
| `TG_CARD_DATA.gifts` | 30 | 1220-1716 | 30 of 30 |
| `TG_CARD_DATA.shadows` | 30 | 1225-1721 | 30 of 30 |
| `TG_CARD_DATA.hiddenDynamic` | 10 | 1229-1723 | 10 of 10 |
| `TG_CARD_DATA.domainSignatures.career` | 20 | 1233-1728 | 20 of 20 |
| `TG_CARD_DATA.domainSignatures.relationships` | 19 | 1238-1733 | 19 of 19 |
| `TG_CARD_DATA.domainSignatures.wealth` | 19 | 1243-1738 | 19 of 19 |
| `TG_CARD_DATA.domainSignatures.health` | 20 | 1248-1743 | 20 of 20 |
| `TG_CARD_DATA.sub` | 6 | 1311-1697 | 0 of 6 |
| `TG_CARD_DATA.frictions.phrase` | 1 | 1487-1487 | 1 of 1 |

Seventeen of these strings are not in the station at all: eleven `blocks.text` variants (Yang Metal, Yin Metal and Yin Earth band and pattern variants) and six `TG_CARD_DATA.sub` lines.

## 7. Content modules under `src/content/` that the export tool does not map

| Module | What it holds | What reads it | Station link |
|---|---|---|---|
| `selfReportContent.js` | The Self-Report text: 25 chapter lines, 25 domain lines, 5 catalyst closes, 3 fixed lines | `SelfReportScreen.jsx` (live), `consultantPayload.js` | None. Hand-written in code. |
| `dailyGuidance.js` | The old daily reading: 5 day relations with narrative, do and avoid lists, and best hours | Legacy Today and Day pages (unreachable), `consultantPayload.js`, `tools/voice-audit.mjs` | None. Hand-written in code. |
| `depth.js` | 447 Blueprint and depth units | `depthResolve.js`, `almanacResolve.js` | Generated from the station by `tools/build-depth-content.mjs`. Every string was found in the station. Not covered by the export check. |
| `depthChaptersEnergy.js` | 467 Life Chapter units | `chaptersResolve.js`, `almanacResolve.js` | Generated by `tools/build-chapters-content.mjs`. Every string found in the station. Not covered by the export check. |
| `depthStars.js` | 283 star units | `depthResolve.js` | Generated by `tools/build-stars-content.mjs`. Every string found in the station. Not covered by the export check. |
| `domains.js` | 812 domain readings | `JourneyStage.jsx` (passed to `domainsResolve.js`) | Generated by `tools/build-domains-content.mjs`. Every string found in the station. Not covered by the export check. |
| `resolveVariant.js` | No copy. Picks the band variant. | `readingResolve.js`, the content barrel | Not applicable |
| `archetypeCoverage.js` | No reader copy. Schema coverage helper. | DevBar | Not applicable |
| `index.js`, `reading/index.js` | Barrels only | Screens | Not applicable |

The four generated modules are station-sourced, so their strings are not listed in sections 2 and 3. They are named here because the export check would not notice if one of them drifted from the station. Each build tool has its own check mode that should be confirmed.

Modules the tool maps only in part, with the unmapped exports:

| Module | Mapped | Not mapped | Reader of the unmapped part |
|---|---|---|---|
| `reading/facesContent.js` | `FACE_CARD.kw`, `FACE_CARD.teaser`, `FAMILY_BRIEF`, `FAMILY_CLAUSE`, `FAMILY_ELEMENT` | `FACE_CARD.ruleT`, `FACE_CARD.ruleB`, `PERSONA_READING`, `PERSONA_DOMAINS` | `PERSONA_READING` goes to the AI consultant only. The others have no reader. |
| `reading/readingContent.js` | `DM_READING.claims`, `DM_READING.edge` | `ENERGY_CONTENT`, `DM_READING_FALLBACK` | None |
| `reading/surfaceContent.js` | `ENERGY_TILE.hook`, `ENERGY_TILE.pol` | `RIBBON_INTRO`, `ROLE_CFG`, `EL_DEEP` | None |
| `archetypeSource.js` | Identity fields, `yourNature.desc` | Everything in section 6 | See section 6 |
| `components/journey/journeyData.js` | `DEFLINE`, `COND_TAIL`, `FOLD_VERDICT`, `CONDITION_READING`, `APPR_LINE`, `KEYWORD`, pole and adjective tables, `RELATION_NOUN`, `SHADOW_NOUN`, `FAMILY_LINE` | `W_CORE`, `W_CAT`, `W_FRIC`, the `diag` sentences in `buildElementScreen`, the lead lines in `buildDiagnosisModel`, titles | The energy page and the glossary (live) |

Push copy: `workers/push/almanacCopy.js` is generated from `src/content/almanac.js` by `tools/build-push-copy.mjs`, and all 39 strings were found in the station. It is sent only when `ALMANAC_PUSH` is on, which it is not. The ten daily lines in `workers/push/index.js` (`STEM_META`) are hand-written and are the push copy in use today. They are listed in section 2.

## 8. Not determined

- Whether these engine strings ever reach a reader. No screen was found that prints them, and they read like rule notes for QA. They are not counted above.

| Line | Text |
|---|---|
| engine/calculator.js:589 | Creative output is the primary engine of wealth and success |
| engine/calculator.js:591 | Harmony and adaptability across contexts |
| engine/depth/chartDepth.js:60 | the month branch is your own prosperity seat (建禄) |
| engine/depth/chartDepth.js:61 | the month branch is your own blade seat (月刃) |
| engine/depth/chartDepth.js:62 | the month branch's main stem is your Rival (月劫) |
| engine/depth/chartDepth.js:73 | the ${how} stem hidden in the month branch (${pick.s}) shows on a stem |
| engine/depth/chartDepth.js:74 | no other hidden stem of the month branch shows, so its main stem (${pick.s}, your own element) decides |
| engine/depth/chartDepth.js:75 | only your own element shows from the month branch and cannot name it, so its main stem (${pick.s}) decides |
| engine/depth/chartDepth.js:76 | no hidden stem of the month branch shows, so its main stem (${pick.s}) decides |
| engine/depth/chartDepth.js:103 | nothing to use the strength on |
| engine/depth/pairings.js:15 | No seal and no wealth shows on a stem. |
| engine/depth/pairings.js:20 | The Day Master is not strong. |
| engine/depth/pairings.js:25 | The Day Master is not weak, no wealth sits in the chart, and no General. |
| engine/depth/pairings.js:30 | No seal sits in the chart, it is not 金水伤官 (or 水木伤官 with wealth), and the structure is not the General’s. |
| engine/depth/pairings.js:35 | The Day Master is not strong. |
| engine/depth/pairings.js:40 | The Day Master is not weak, and no officer or output sits in the chart to check or turn the peers. |
| engine/depth/pairings.js:45 | The Day Master is not weak. |
| engine/depth/pairings.js:50 | The Day Master is not weak. |
| engine/depth/pairings.js:55 | The Day Master is not strong. |
| engine/depth/stars.js:55 | yin stems: one school gives 乙辰 丁未 己未 辛戌 癸丑, another 乙寅 丁巳 己巳 辛申 癸亥, the mainstream gives none |

- `workers/llm/index.js` holds the consultant's system prompt (`VOICE_CHARTER`, line 21) and six short API error strings. The prompt is never shown, but it sets the voice of every AI reply and it is not in the station. The error strings may surface in the chat. They are not counted above.
- Live AI consultant replies are generated, so they cannot be inventoried. Only the fixed strings around the chat are listed.
- `JourneyStage.jsx` is 1,852 lines with many nested flag branches. Blocks that sit directly behind a false flag were marked unreachable. A string marked live there may still sit in a state that current navigation never opens (the `elsec` detail screen was not traced end to end).
- Fallback drafts: whether a draft can still appear depends on whether every station key the resolver asks for is written. `liveFlags.js` says every Almanac key is written. The depth, stars and chapters keys were not checked key by key.
- The balanced-chart path of the first reading (`FirstReading` in `MergedViews.jsx`) was treated as live because `merged.type` can be empty. This was not confirmed with a balanced chart.
- Strings under five words were not classified. A raw search found none of the words fate, destiny, lucky, fortune or verdict in reader-facing text of any length. The word "verdict" appears only as a code identifier.
