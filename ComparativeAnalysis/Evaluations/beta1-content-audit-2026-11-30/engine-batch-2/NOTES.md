# Beta 1 content audit · engine batch 2: DOM-7 and three plain bugs (2026-12-04)

The owner ruled DOM-7 with option A on 2026-12-01 ("Fix all five, each with a test chart, on the dev site first").
Items 6 to 8 are plain bugs, live at once. No reading text was written or changed.

**Status: 5 done (1, 2, 3 on the dev site; 6 and 8 live), 1 partly done (4, dev site), 2 stopped (5, 7).**

## The DOM-7 switch

- `Elementum_App/src/liveFlags.js`: `DOM7_LIVE = false`.
- `Elementum_App/src/components/reading/domainsResolve.js`: `DOM7 = DOM7_LIVE || IS_DEV_TOOLS || globalThis.process?.env?.ELM_DOM7 === '1'`.
  The dev build (IS_DEV_TOOLS) shows the fixes; elementum.life does not.
- Node tools have no build flag: `ELM_DOM7=1` turns it on there. Any resolver call can pass `{ dom7: true | false }`,
  which overrides both (`resolveBlueprint`, `resolveDomainView`; the engine's `structureOf` / `stateV2` take `dom7` too).
- Release: set `DOM7_LIVE = true` on the owner's word. After that, the `dom7: false` branches can be deleted.
- Golden tests: every DOM-7 case in `tools/qa-depth-golden.mjs` reads both states (`dom7: false` = elementum.life,
  `dom7: true` = the dev site). The pre-existing cases pass no option, so in node they run in the off state and none
  moved. The whole golden file also passes with `ELM_DOM7=1`. `qa-reading-coverage.mjs --n 1200` was run in both states.

## The items

| # | Item | Status | Commit | Test chart, before → after | Files |
|---|---|---|---|---|---|
| 1 | Two seats in one gate (D-001, RD-005) | done, dev only | `72e42b28` | D074 (1993-11-04 21h f, Wealth): joined Month block read the Steward's beat ("counted on regular money") under the Rival's How you are → **the Rival's beat**. D235, D158 likewise (`01-*`) | `depthResolve.js` (resolveDomainView), `domainsResolve.js`, `liveFlags.js` |
| 2 | R2 extended (B-001, B-010 to B-012, RB-002) | done, dev only | `8d4fb831` | B075 (1989-09-11 12h f, 正官 formed.cured.seal): 伤官配印, 杀印相生, 官印相生 → **none**. B074 食神制杀, B095 财官相生, B017 枭神夺食 → none. Sweep: 142 of 1,500 pages change, no pairing appears that did not print before (`02-sweep.after.txt`) | `engine/depth/pairings.js` (stateHoldsPairing), `depthResolve.js` |
| 3 | Season bridge by stem (B-002, RB-007) | done, dev only | `94f92666` | B095 re-score (2000-12-08 23h m, 辛 in 子 asks 壬): "Your chart is built on Water, and your birth season asks you not to take on more of it" → **no bridge**. B104 first audit likewise. D074's chart keeps its bridge | `depthResolve.js` |
| 4 | Idle self structure's remedy (B-005, B-023) | partly done, dev only | `064f0d20` | B138 (1988-05-03 9h m, 建禄 idle): "General decade 2059 to 2068 … in a later decade" → **"Artisan decade 2019 to 2028 · Virtuoso decade 2029 to 2038", rescue.output, "in this decade and the next"**. B016 (heavywealth): Rival and Twin decades join the Sage and Alchemist. B157 (月刃) unchanged: stopped, question below | `engine/depth/chartDepth.js`, `depthResolve.js` |
| 5 | 建禄, 月劫, 月刃 and 伤官见官 (B-006) | stopped | (evidence in `932ed894`) | B015, B145: no change. `05-dom7-self-officer-question.txt` shows both charts and a sweep | none |
| 6 | "no decade of yours brings it" (RB-003) | done, live | `932ed894` | B095 re-score: "no General · no decade of yours brings it" → **"no General · it arrives with your decade 2089 to 2098"**. 1979-12-22 9h f: rescue.output.none → **rescue.output, "in a later decade", label "Artisan decade 2064 to 2073"** | `depthResolve.js` |
| 7 | bond.none_hard without the hour (RB-006) | stopped | (evidence in `c21f1ace`) | B016, B022, B048 still read "the four chapters of your chart" | none |
| 8 | Child landings by the age today (R4-001, R2-002, R3-002) | done, live | `c21f1ace` | 2012-04-12 (aged 14): 2028 to 2031 read punish.hour, clash.day, clash.month, clash.hour (adult) → **none, clash.day.early, clash.month.early, none** | `chaptersResolve.js` |

`tools/qa-depth-golden.mjs` gained one case per item (1, 2, 3, 4, 6) and the P-3 case moved for item 8 (read before it
was changed: only the four adult landings at 16 to 19, as intended).

## What each choice was

- **1.** The label still names the first seat first and carries its meta ("in plain view"); only the beat and its key follow
  the lead seat. The label slips (D-004) were not in scope.
- **2.** Held when the state names the pairing: an officer structure formed through the seal holds 杀印相生 and 官印相生,
  and 伤官配印 too when its source is 官逢伤而透印; a seal structure formed through the officer holds 杀印相生 and 官印相生;
  a Virtuoso structure formed through the seal holds 伤官配印. Held when the state overrules it: 食神制杀 under
  `shishen_ge formed.cured`; 财官相生 under a strained `mixed`, `general` or `heavy`; 枭神夺食 unless the Alchemist is on
  a stem or holds the month branch, and never on a state formed through output. Not done (not in the ruled report):
  RB-009's new state `status.strained.alchemist`, RB-010's 月刃 clause for 食神制杀, and three more state-and-pairing
  repeats of the same kind seen in the sweep but named by no finding (七杀格 formed through output with 食神制杀, a wealth
  structure formed through the officer with 财官相生, an output structure formed through wealth with 食伤生财).
- **3.** The report's first option (hold the bridge). Its second, a template naming the kind of Water or Wood, is new text.
- **4.** Idle 建禄 or 月劫: the family of the nearest decade not yet lived (officer, wealth or output) names the rescue,
  with that family's decades in the label; with none to come it reads the officer as before. heavywealth: the peer decades
  join the label; the text stays `rescue.seal` ("Support protects it …"), as the report asked.
- **6.** The MISSING label now searches every decade the engine computes (nine), so the existing dated form reads where
  the decade starts after 75; "no decade of yours brings it" stays only where none of the nine brings it. The rescue
  reads the decades past 75 only when none inside the window brings it (its existing `rescue.<family>` form with
  {when} = "a later decade" reads true; the `.none` units' "no decade of yours brings it" now shows only when none of the
  nine does). Domains and Life Chapters were checked: Domains makes no "no decade" claim from the window, and Life
  Chapters' "No decade of yours brings …" already searches every decade.
- **8.** Only the landing changed. The romance guests under a year still follow the age in that year (the P-3 golden
  keeps "2029 · the Blossom Charmer" for the reader of 14); the brief named only the landings.

## Stopped: the exact classical questions

**Item 4, 月刃.** The report's rule gives every idle self structure its nearest officer, wealth or output decade, citing
子平真诠 论建禄月劫 (禄劫 with no 财官 uses 食伤). For 月刃, 论阳刃 reads 官杀 as the blade's cure (刃宜伏制，官煞皆宜), the
report's own B-014 says of B157 that "what is missing is the check", and the engine's 月刃 rule forms the structure through
wealth only with output beside it (阳刃用财，食伤生财). On B157 (壬戌 丙午 戊子 丙辰, 壬 already on show) the report's rule
would name "money … reaches you in this decade". **Question: does an idle 月刃 take a wealth or output decade as its
remedy, or only an officer decade (as today)?**

**Item 5.** The report states the rule two ways, and they give different answers on its own test chart:
(a) section 6: "apply the breaker test the officer structures use, with a strained note"; the engine's 正官格 test is
"伤官 seated, cured by a seal anywhere in the chart" (官逢伤而透印以解之), with no wealth cure, and broken when 伤官 shows.
(b) B-006: "伤官 on a stem beside the officer strains it unless a seal or wealth sits between".
B015 (己未 乙亥 壬辰 庚子: 己 正官 year stem, 乙 伤官 month stem, 庚 偏印 hour stem) stays formed under (a) and is strained
under (b). B145 (甲申 丁卯 甲午 乙亥) uses the General 庚 inside 申: the officer structures' test treats 丁 伤官 as a control
of a General (伤官驾杀, 食神制杀), not a breaker, while B-006 counts it as the breaker. **Questions: (1) on 建禄, 月劫 and
月刃 using a 正官, does a seal anywhere cure 伤官见官, or only a seal or wealth that sits between them? (2) does wealth
cure it? (3) when 月刃 uses a 七杀, is 伤官 or 食神 on a stem a breaker, or the 煞's control? (4) strained or broken?**
In a sweep of 3,000 charts only 2 self structures on the officer path have 伤官 on show with no seal and no wealth, the one
case where both readings agree (`05-dom7-self-officer-question.txt`).

## Reading text a skipped part needs (nothing written)

| From | Station key | What is needed |
|---|---|---|
| 4 (B-005) | `TEMPLATED tpl_depth · rescue.officer.lived`, `rescue.wealth.lived`, `rescue.output.lived` | A clause for what the reader does now, as the `.none` form has ("and you supply that pressure yourself now that those years are behind you") |
| 5 (B-006) | `STRUCTURE jianlu_ge · status.strained.virtuoso`, `yuejie_ge · …`, `yueren_ge · …` | The strained note for a self structure whose officer is struck by the Virtuoso. None exists in the station or in `domains/batch-new-keys.json` (39 keys, none of these) |
| 7 (RB-006) | `TEMPLATED tpl_depth · bond.none_hard.nohour` (new) | A no-hour form. RB-006's draft: "You move from one chapter of your life to the next without a sharp break, because the three chapters your chart can read sit easily beside each other." The form that held without the hour ("because nothing your chart shows pulls hard against the rest") is in `__ore` (retired 2026-12-03, B-022). The resolver then needs one line: read the key when the hour is unknown |
| 3 (B-002) | `TEMPLATED tpl_depth · bridge.season_structure` second template | Optional; the bridge is held instead |

## Gates

Before every commit, from `Elementum_App`: `npm run check` exit 0; `node tools/qa-reading-coverage.mjs --n 1200` PASS (0
failing lines), and the same with `ELM_DOM7=1` PASS; `npm run build` exit 0. All six runs passed. `node tools/voice-audit.mjs`
after the last commit: clean (71 registry rows enforced). `tools/qa-depth-golden.mjs` with `ELM_DOM7=1`: PASS.
`tools/qa-almanac-golden.mjs`: all match in both states.

## Not verified

- Nothing was opened in a browser, neither dev.elementum.life nor elementum.life. Every before and after is a resolver
  call in node (the scripts here). The dev build reads `IS_DEV_TOOLS`, so the dev site should show the DOM-7 fixes after
  its deploy; that was not checked.
- `_gender.mjs` recovers each audit page's gender (the Blueprint titles omit it) by matching labels; the charts above use it.
