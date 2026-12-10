# The Energy Blueprint: BlueprintPaper (DepthViews.jsx:469), model resolveBlueprint (depthResolve.js:225), figures BlueprintFigures.jsx.
from lib import page, F, V, R
ADV = ['free', 'seeker']
SIG = lambda extra: dict({'route': 'app-guidance', 'route_note': 'the Guidance hub opens it. The same journey screen also opens under app-reading by __journeyGo, where the back row reads YOUR READING', 'journey_screen': 'blueprint', 'reader': 'blueprint', 'page_unit': 'div.dpp-blueprint > .dpp-page'}, **extra)
CHART = 'derived.birth_chart'; FIG = 'metric.blueprint_figures.marks'; DOT = 'image.dot_sign'; EL = 'icon.el'
PERSONA = V('GOD.persona_name', when='fills the slot for a persona')

def gates(mode, mark, dots, glyphs, extra_note=''):
    what = {'structure': 'the month branch marked as the strongest seat, your own stem marked "you", and "shows here" on the stems the hidden stem shows on',
            'plain': 'the stems lit and the branches dimmed', 'inside': 'the branches lit and the stems dimmed'}[mode]
    return [
        F('Gates figure: which cells are lit and marked', [FIG], 'metric', mark, locked_for=ADV, note='GatesFigure mode "%s" (BlueprintFigures.jsx:75): %s. Read from the chart, never written.' % (mode, what)),
        F('Gates figure: stem and branch signs', [CHART], 'derived', glyphs, locked_for=ADV, singleton=True, note='The reader\'s own four pillars: three or four stems over three or four branches (buildPillars, JourneyStage.jsx:584). An unknown hour draws "?".' + extra_note),
        F('Gates figure: element ink dots', [DOT, EL], 'image', dots, locked_for=ADV, singleton=True, note='One ink dot and one element mark behind each sign, chosen by the element of that stem or branch (Dot, BlueprintFigures.jsx:31). ×7 or ×8 cells.'),
    ]

page('guidance.blueprint.open', signal=SIG({'selector': 'div.dpp-page.dpp-bpopen'}), fields=[
    F('Opening painting', [V('image.dm_painting')], 'image', [4], singleton=True, note='The first of the Day Master\'s three paintings: dmArt(dmStem, 1), JourneyStage.jsx:1649, drawn by PaperArt (DepthViews.jsx:47).'),
    F('Structure name', ['code.chartDepth.STRUCTURE_NAME'], 'text.vocab', [9, 10], singleton=True,
      note='The headline "A {name} structure" and the Chinese name under it: B.title and B.zh from STRUCTURE_NAME (chartDepth.js:35), depthResolve.js:325 to 327. Free and Seeker read the name. The reading under it is Advisor.'),
    F('Structure reading', ['tpl_depth · STRUCTURE · reading'], 'text.reading', [11], locked_for=ADV, note='B.structure.reading, the unit "STRUCTURE {id} · reading" (depthResolve.js:232). DepthViews.jsx:481 draws it for Advisor only.'),
], fixed=[7, 8] + R(12, 17))

page('guidance.blueprint.structure', signal=SIG({'eyebrow': '1 · Your structure'}), fields=gates('structure', [7], [10, 11, 12, 17, 18, 22, 23, 27, 28], [13, 14, 15, 24, 25]) + [
    F('Hidden stems of the strongest seat', [CHART, DOT, EL], 'derived', [31, 32, 33], locked_for=ADV, singleton=True, note='The one to three stems hidden in the month branch, each with its ink dot. The one that names the structure stays lit (BlueprintFigures.jsx:109 to 113).'),
    F('Why this structure', ['tpl_depth · TEMPLATED · structure_rule', PERSONA, V('code.archetypeSchema.ELEMENTS', when='fills the slot {element}')], 'text.template', [35], locked_for=ADV,
      note='s.rule: the unit "structure_rule.{how}" filled with {element}, {count}, {god} and {holder} (depthResolve.js:328). how is one of nine rules that can name a structure.'),
    F('Structure state', ['code.depthResolve.statusLabel', 'tpl_depth · STRUCTURE · status', V('GOD.persona_name', when='fills the slots {breakers} and {gods} where a note has them')], 'text.reading', [36], locked_for=ADV,
      note='One paragraph: the status word in bold, then the state note keyed by structure, status, breaker and the path that formed it (depthResolve.js:239 to 254, DepthViews.jsx:504).'),
    F('What protects it', ['code.depthResolve.rescue_label', 'tpl_depth · TEMPLATED · rescue', V('code.depthResolve.WHEN', when='fills the slot {when}'), PERSONA], 'text.template', [], frm='advisor', locked_for=ADV, sel='div.dpp-blueprint div.fit-b > div.dpp-item',
      note='Drawn only for a strained or broken structure that something protects (s.rescue, depthResolve.js:260 to 263, DepthViews.jsx:505). No walked chart had one. The engine run drew all 12 units (work/2/base/counts.md, section 4). The label names each decade that brings the protection.'),
], fixed=[6, 8, 9, 16, 19, 20, 21, 26, 29, 30, 34], extra_fixed={'labels': ['Year', 'Month', 'Day', 'Hour']})

page('guidance.blueprint.runs', signal=SIG({'eyebrow': '2 · What your chart runs on and lacks'}), fields=[
    F('Share figure: five ink dots sized by share', ['metric.element_share.percent', DOT, EL, FIG], 'metric', [7, 8, 9], locked_for=ADV, singleton=True,
      note='ShareFigure (BlueprintFigures.jsx:119): the five element dots, each sized by its percent of the chart. The one or two leading elements are lit (B.fig.top).'),
    F('Share figure: percent of each element', ['derived.percent_of_chart', 'metric.element_share.percent'], 'derived', [10], locked_for=ADV, singleton=True, note='×5. The same shares the dominance wheel shows (bpShares, JourneyStage.jsx:585).'),
    F('Share figure: element names', ['code.archetypeSchema.ELEMENTS'], 'text.vocab', [11], locked_for=ADV, note='All five names, always in the order wood, fire, earth, metal, water (BlueprintFigures.jsx:22 and 23).'),
    F('Strongest energies line', ['tpl_depth · TEMPLATED · strongest', V('code.archetypeSchema.ELEMENTS', when='fills the slots {a} and {b}'), V('code.depthResolve.shareWords', when='fills the slot {share}'), V('code.depthResolve.FAMILY_NOUN', when='fills the slots {a_noun} and {b_noun}')], 'text.template', [13], locked_for=ADV,
      note='The lead "Strongest." is a label. The line is the unit strongest.one or strongest.two (depthResolve.js:267 to 269), filled with the element names, a share in words (nearly half to three quarters) and what each element is to the reader (FAMILY_NOUN, depthResolve.js:60).'),
    F('Missing god: label', ['code.depthResolve.missing_label', PERSONA], 'text.template', [14, 15], locked_for=ADV, note='One label for each god the chart holds no seat of (depthResolve.js:276 to 277). ×0 to several.'),
    F('Missing god: line', ['tpl_depth · GOD · missing'], 'text.reading', [16], locked_for=ADV, note='The unit "GOD {god} · missing" (depthResolve.js:280), under its label.'),
], fixed=[6, 12], extra_fixed={'labels': ['Strongest.']})

page('guidance.blueprint.season', signal=SIG({'eyebrow': '2 · What your season asks'}), fields=[
    F('Season figure: what the birth month asks for', [FIG], 'metric', [7], locked_for=ADV, note='SeasonFigure (BlueprintFigures.jsx:137): the birth month and one seal for each stem its season asks for (1 to 5), dimmed when the chart does not hold it. From B.fig.asks.'),
    F('Season figure: birth month branch', [CHART], 'derived', [9], locked_for=ADV, singleton=True, note='The branch of the month pillar.'),
    F('Season figure: birth month ink dot', [DOT, EL], 'image', [8, 10], locked_for=ADV, singleton=True, note='The ink dot and mark of the month branch\'s element.'),
    F('Season figure: seals of the stems asked for', [V('image.stem_seal')], 'image', [12], locked_for=ADV, note='StemSeal for each stem the season asks for (BlueprintFigures.jsx:147). Any of the ten stem seals, not only the Day Master\'s. ×1 to 5.'),
    F('Season figure: rank and state under each seal', ['code.depthResolve.need_label'], 'text.vocab', [15, 16, 17], locked_for=ADV,
      note='Two short words under each seal: the rank (first need, second need, third need, need, support) and where the stem shows (on show, inside, hidden deep, not in your chart, not in your known gates). BlueprintFigures.jsx:136 to 149.'),
    F('Season cell name', ['derived.season_cell'], 'derived', [14], locked_for=ADV, singleton=True, note='"{lunar month}{Day Master stem} · 穷通宝鉴", for example 八月乙 (DepthViews.jsx:496). The second half is a label.'),
    F('Season reading', ['tpl_depth · SEASON · reading'], 'text.reading', [20], locked_for=ADV, note='The unit "SEASON {stem}.{month branch} · reading" (depthResolve.js:282). All 120 cells are written and reached.'),
    F('Season and structure bridge line', ['tpl_depth · TEMPLATED · bridge', V('code.archetypeSchema.ELEMENTS', when='fills the slot {element}')], 'text.template', [21], locked_for=ADV,
      note='Drawn only when the season warns against the god the structure is built on (depthResolve.js:285 to 286). One unit, bridge.season_structure, with the slot {element}.'),
    F('Season need: label', ['code.depthResolve.need_label', PERSONA, V(CHART, when='the stem the season asks for')], 'text.template', [13], locked_for=ADV, note='One label for each stem the season asks for that the chart holds (depthResolve.js:290). ×0 to 5.'),
    F('Season need: line', ['tpl_depth · GOD · season_need'], 'text.reading', [19], locked_for=ADV, note='The unit "GOD {god} · season_need.{shown|rooted|hidden}" (depthResolve.js:291).'),
    F('Seek and Ease: ink dots', [V('metric.role.pole'), DOT, EL], 'metric', [22, 24], locked_for=ADV, singleton=True,
      note='SeekEase (BlueprintFigures.jsx:157): the energies the chart grows under "Seek" and the ones it releases under "Ease", as ink dots. From m.seek and m.skip (JourneyStage.jsx:1649).'),
], fixed=[6, 11, 18, 23, 25, 26, 27], extra_fixed={'labels': ['· 穷通宝鉴']},
   notes='When the chart has no season cell this page does not exist and the Seek and Ease marks close the page before it.')

for pid, mode, lead in (('guidance.blueprint.seen', 'plain', 'In plain view.'), ('guidance.blueprint.unseen', 'inside', 'Inside.')):
    seen = mode == 'plain'
    fs = gates(mode, [7], [10, 11, 18, 15, 21], [12, 13, 19])
    fs += [
        F('Seen: persona label' if seen else 'Unseen: persona label', [V('GOD.persona_name')], 'text.vocab', [23, 24] if seen else [22, 23], locked_for=ADV,
          note=('"the {persona}", with ", twice" or ", three times" when the god shows on more than one stem (depthResolve.js:298).' if seen else '"the {persona}" for each god held inside a branch (depthResolve.js:299).') + ' One label a god.'),
        F('Seen: line' if seen else 'Unseen: line', ['tpl_depth · GOD · seen'], 'text.reading', [25] if seen else [24], locked_for=ADV,
          note='The unit "GOD {god} · seen.%s" (depthResolve.js:%s). One line a god.' % (mode, '298' if seen else '299')),
    ]
    if not seen:
        fs.append(F('Seen and unseen closing line', ['tpl_depth · TEMPLATED · seen'], 'text.reading', [26], locked_for=ADV, note='The unit seen.close, once, after the last inside line (depthResolve.js:300).'))
    page(pid, signal=SIG({'eyebrow': '3 · Seen' if seen else '3 · Unseen'}), fields=fs, fixed=[6, 8, 9, 14, 16, 17, 20] + ([22] if seen else [25]))

page('guidance.blueprint.pairings', signal=SIG({'eyebrow': '4 · Pairings and clashes'}), fields=[
    F('Ties figure: a line for each bond between gates', [FIG], 'metric', [7, 10], locked_for=ADV, note='GatesFigure mode "ties" (BlueprintFigures.jsx:75, Arcs at line 53): the branches only, with an unbroken line for a join and a broken line for a clash, a punishment or a harm. From pairs.bonds.'),
    F('Ties figure: sign of each tie', ['code.BlueprintFigures.TIE_ZH'], 'text.vocab', [8, 16], locked_for=ADV, note='The sign over each line: 合, 冲, 刑 or 害 (BlueprintFigures.jsx:27 and 67).'),
    F('Ties figure: branch signs', [CHART], 'derived', [13], locked_for=ADV, singleton=True, note='The three or four branches of the chart. An unknown hour draws "?".'),
    F('Ties figure: element ink dots', [DOT, EL], 'image', [11, 14], locked_for=ADV, singleton=True, note='One ink dot and mark behind each branch, by its element.'),
    F('Pairing: name', ['TG_PATTERN.name_en', 'TG_PATTERN.name_zh'], 'text.vocab', [18], locked_for=ADV, note='"{English name} · {Chinese name}" of each pairing of gods the chart holds (tp.en and tp.zh of TG_PATTERNS, depthResolve.js:309). ×0 to several.'),
    F('Pairing: line', ['tpl_depth · TG_PATTERN · blueprint_line'], 'text.reading', [21], locked_for=ADV, note='The unit "TG_PATTERN {key} · blueprint_line" (depthResolve.js:309). A pairing shows only when its classical condition holds (pairingHolds).'),
    F('Bond: label', ['code.depthResolve.bond_label', 'code.positions.GATES', V(CHART, when='the branch signs')], 'text.template', [17, 19], locked_for=ADV, note='One label a bond: the two gates, the verb and the classical spelling of the pair (depthResolve.js:318 to 319).'),
    F('Bond: line', ['tpl_depth · TEMPLATED · bond'], 'text.reading', [20], locked_for=ADV, note='The unit "bond.{kind}.{gates}", in its lived, coming or past form by the reader\'s age (depthResolve.js:313 to 321). One line a pair of gates, the strongest bond first.'),
    F('No hard bond line', ['tpl_depth · TEMPLATED · bond'], 'text.reading', [22], locked_for=ADV, note='The unit bond.none_hard, drawn when no clash, punishment or harm sits between the gates (depthResolve.js:324).'),
], fixed=[6, 9, 12, 15], extra_fixed={'labels': ['Day']})
