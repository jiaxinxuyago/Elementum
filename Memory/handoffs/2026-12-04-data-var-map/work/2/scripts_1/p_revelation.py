from lib import *
CS=('derived.circle_seat','which stems stand in the circle: Fuel, Bond, Mirror') if 'derived.circle_seat' in OTHERS else ('STEM.archetype_name','the stems of the circle')
from need import EL,FN,PCT,ROLE,PROG
SIG='journey stage, the reveal is playing (div.rvl-overlay on screen). '
P('revelation.naming',SIG+'The block div.rvl-inner.ladder. __goto(\'reveal\')',[
  F('Stage painting behind the name','image',['image.dm_stage'],[4],singleton=True,note='dmStage(m.stem), JourneyStage.jsx:717.'),
  F('Day Master plate','image',['image.stem_medallion'],[2,3],singleton=True,note='One file drawn twice, as the plate and as its wash (JourneyStage.jsx:451, :729, :730).'),
  F('Day Master name','text.vocab',['STEM.archetype_name'],[5],singleton=True),
  F('Element line under the name','text.reading',['STEM.ladder'],[6],note='The row element_line of the stem\'s ladder (JourneyStage.jsx:733).'),
  F('Taichi mark: the yin or yang side','icon',['icon.inline-yy'],[7],singleton=True,note='Taichi.jsx: the light half for a yang stem, the dark half for a yin stem.'),
  F('Recognition line','text.reading',['STEM.ladder'],[8],note='The row recognition of the stem\'s ladder.'),
  F('Five energies: ink dot','image',['image.dot_sign'],[9],singleton=True,note='×5, one a element, in the reading order of the chart (rvlOrder, JourneyStage.jsx:453).'),
  F('Five energies: element mark on the dot','icon',['icon.el'],[10],singleton=True,note='×5. InkDot draws the mark el-{element} on the painted dot.'),
  F('Five energies: element name','text.vocab',[EL],[11],note='×5.'),
  F('Foot line: what a Day Master is','text.reading',['tpl_ladder · naming_footnote'],[12],note='One line for every reader.'),
],labels_extra=['YOU ARE (switch off)','YOUR FIVE ENERGIES (switch off)'])
ST=lambda k: SIG+f'The first reading card div.mg-fr.ladder.t-{k}. __journeyGo(\'story\', n)'
P('revelation.story.who',ST('who'),[
  F('Day Master painting behind the card','image',['image.dm_painting'],[1],singleton=True,note='The first of the three paintings of the stem (dmArt(stem, 1), LadderViews.jsx:66).'),
  F('Core energy: ink dot','image',['image.dot_sign'],[3],singleton=True),
  F('Core energy: element mark on the dot','icon',['icon.el'],[4],singleton=True),
  F('Core energy kicker','text.vocab',[EL],[5],note='The element name, then the fixed words "· your core energy" (LadderViews.jsx:77).'),
  F('Day Master name kicker','text.vocab',['STEM.archetype_name'],[6],singleton=True),
  F('Headline: what the core element is','text.reading',['tpl_ladder · element_heading'],[7]),
  F('As line','text.reading',['STEM.ladder'],[8],note='The row as_line, then the fixed words "You might notice:".'),
  F('You might notice: three lines','text.reading',[('STEM.ladder','the first line, the row behaviour'),('STEM.dm_claims','the second and third lines, the two claims')],[9,10],note='×3 list rows (LadderViews.jsx:81). The claims come in from DM_READING[stem].claims (JourneyStage.jsx:777).'),
  F('Contrast line','text.reading',['STEM.ladder'],[11],note='The row contrast.'),
  F('Inscription','text.reading',['STEM.inscription'],[12]),
],labels_extra=['· your core energy','You might notice:'])
P('revelation.story.model',ST('model'),[
  F('Day Master plate','image',['image.stem_medallion'],[2],singleton=True,note='plateOf(m.stem), MergedViews.jsx:55.'),
  F('Day Master name and stem sign','text.vocab',['STEM.archetype_name',('derived.dm_name','the stem character after the dot')],[4],singleton=True),
  F('Headline: the five elements as one model','text.reading',['tpl_ladder · model_heading'],[5],note='One line for every reader.'),
  F('Energy row: ink dot','image',['image.dot_sign'],[8],singleton=True,note='×5 rows, heaviest first, the energy to grow last.'),
  F('Energy row: element mark on the dot','icon',['icon.el'],[9],singleton=True,note='×5 rows.'),
  F('Energy row: element and its function','text.vocab',[EL,FN],[6],note='×5 rows. "{Element}, your {Function}" written in JSX (LadderViews.jsx:100).'),
  F('Energy row: share of the chart','derived',[PCT],[7],note='×5 rows.'),
  F('Energy row: the function in a line','text.reading',['tpl_ladder · function_short'],[10],note='×5 rows.'),
  F('Dominance bar','metric',['metric.element_share.percent'],[11],singleton=True,note='Five segments, each as wide as its element\'s share (LadderViews.jsx:58). The census took its measure name from a label beside it.'),
  F('Closing line','text.reading',['tpl_ladder · model_close'],[12],note='One line for every reader.'),
],labels_extra=['{Element}, your {Function}'])
P('revelation.story.energy',ST('energy'),[
  F('Scroll strip painting','image',['image.scroll_strip'],[1],note='One card an energy, five cards. stripArt(stem, element), LadderViews.jsx:55.'),
  F('Energy: ink dot','image',['image.dot_sign'],[3],singleton=True),
  F('Energy: element mark on the dot','icon',['icon.el'],[4],singleton=True),
  F('Energy kicker: element and its function','text.vocab',[EL,FN],[5],note='"{Element} · your {Function}" written in JSX (LadderViews.jsx:120).'),
  F('Function line','text.template',['tpl_relation_row · pattern',(EL,'fills the slot for the element'),(FN,'fills the slot for the function')],[6],note='"{Element} is your {Function}." written in JSX at LadderViews.jsx:125, the same sentence as JourneyStage.jsx:560 (ruling 21).'),
  F('Three words','text.vocab',[('ELEMENT_GOD.fn_reading','the three ledger words of the lead god\'s cell at the energy\'s pole. Two gods under 60% each blend their ledgers'),('ELEMENT_GOD.adj_chips','when the cell has no ledger'),('GOD.adj_catalyst','when the cell has no chips, an energy to grow or keep'),('GOD.adj_friction','when the cell has no chips, an energy to release')],[7],note='journeyData.js:483 to 505: r.fnRows words replace r.adj. All 100 cells are written, and each holds the same three words in adj_chips and in its ledger, so the fallbacks do not fire today.'),
  F('In you: share of the chart','derived',[PCT],[9],note='"{n}% of your chart" after the label In you.'),
  F('In you: dominance bar, this energy lit','metric',['metric.element_share.percent'],[10],singleton=True),
  F('Measure row: name','text.vocab',['FUNCTION_METRICS.bars'],[11],note='×3 rows, the three measures of the energy\'s function (MetricBars.jsx:19). The label of a bar.'),
  F('Measure row: level mark','metric',['metric.function_measure.level'],[12,13],note='×2 trait rows. A brush stroke, level 1 to 5 (BrushLevel).'),
  F('Measure row: thread and bead','metric',['metric.function_measure.level'],[15,17],note='The style row. A bead at step 1 to 5 between two ends (ThreadEnds).'),
  F('Measure row: the two ends of the thread','text.vocab',['FUNCTION_METRICS.bars'],[18,19,20],note='bars[].ends of the function (work/1a/QA2.md note 2). The census split the slot in three by matcher.'),
  F('Teaser line','text.teaser',['ELEMENT_PAIR.cta_verdict'],[21],note='es.verdict, the pair\'s cta_verdict (journeyData.js:664).'),
],labels_extra=['{Element} · your {Function}','of your chart'],marks_names={14:'Brush level track',16:'Thread track'})
P('revelation.story.cond',ST('cond'),[
  F('Run dial','metric',['metric.dm_strength.score','metric.condition.band'],[3],singleton=True,note='The needle stands at the strength score, 0 to 7, over three zones (Dial, MergedViews.jsx:31). With no score it stands at a fixed place for the condition.'),
  F('Headline: how you run','text.reading',['tpl_ladder · condition'],[4],note='The form heading.'),
  F('Body','text.reading',['tpl_ladder · condition'],[5],note='The form body.'),
  F('Try line','text.reading',['tpl_ladder · condition'],[6],note='The form try, after the fixed words "Try this:".'),
  F('Day Master painting behind the card','image',['image.dm_painting'],[7],singleton=True,note='The third of the three paintings (dmArt(stem, 3)).'),
],labels_extra=['Try this:'])
P('revelation.story.rx',ST('rx'),[
  F('Type name','text.template',['tpl_type · name',('STEM.archetype_name','fills {Archetype}'),(FN,'fills {Fn}, the function the chart holds most of')],[3],singleton=True,note='"{Archetype} · {Fn} mode" (journeyData.js:1031).'),
  F('Mode line','text.vocab',['tpl_ladder · mode_plain'],[4],note='By the function the chart holds most of.'),
  F('Need line','text.template',['tpl_ladder · need_pattern',(FN,'fills {Mode}'),(EL,'fills {El}, the energy to grow first'),('tpl_ladder · need_phrase','fills {phrase}, by the function of that energy'),('STEM.ladder','fills {phrase} where the stem has its own row (overrides need_phrase.<function>)')],[5],note='Not drawn on a Balanced chart (LadderViews.jsx:158).'),
  F('Start here: the step','text.reading',[('tpl_ladder · try','the step to grow the function of the needed energy'),('tpl_ladder · try_bridged','when the needed energy is already abundant or dominant'),('tpl_ladder · bridge','the bridging line that comes before a bridged step')],[6],note='ladderTry(need.fn, catalyst, volume), content/ladder.js:323. Not drawn on a Balanced chart.'),
  F('Circle: plates of the Day Masters who carry the needed energy','image',['image.stem_medallion',CS],[9],note='Two plates, the two stems of the needed element. One plate, the bond stem, on a Balanced chart.'),
  F('Circle line','text.template',['tpl_type · circle',('STEM.archetype_name','fills {Fuel} and {Bond}, in the plural for {Fuel}'),(EL,'fills {El}'),('tpl_ladder · circle_close','the closing question, when the chart has a need')],[10],note='The form head, or the form balanced on a Balanced chart (journeyData.js:1042).'),
  F('Stage painting behind the card','image',['image.dm_stage'],[13],singleton=True),
])
