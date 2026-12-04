from lib import *
CS=('derived.circle_seat','which stems stand in the circle: Fuel, Bond, Mirror') if 'derived.circle_seat' in OTHERS else ('STEM.archetype_name','the stems of the circle')
from need import EL,FN,PCT,ROLE,PROG
SIG=lambda c: f'journey screen daymaster (the name door .v5-iddoor on the catalogue), card reader page with {c}'
STAGE=lambda o: F('Page ground: stage painting','image',['image.dm_stage'],[o],singleton=True,note='dmStage(m.stem) behind every page of this reading (JourneyStage.jsx:987).')
TAI='icon.inline-yy'
P('reading.daymaster.head',SIG('div.dmp-head'),[
  RP('reading.daymaster.head'),
  STAGE(7),
  F('Day Master plate','image',['image.stem_medallion'],[6],singleton=True),
  F('Day Master name','text.vocab',['STEM.archetype_name'],[9],singleton=True),
  F('Taichi mark: the yin or yang side','icon',[TAI],[10],singleton=True),
  F('Element line','text.reading',['STEM.ladder',('derived.dm_name','when the stem has no element line: the stem, its polarity and element in capitals')],[11],note='The row element_line (MergedViews.jsx:123).'),
  F('Recognition line','text.reading',['STEM.ladder'],[12],note='The row recognition.'),
  F('Manifesto','text.reading',['STEM.manifesto'],[13]),
  F('Foot line: what a Day Master is','text.reading',['tpl_ladder · naming_footnote'],[14],note='One line for every reader.'),
])
P('reading.daymaster.sign',SIG('div.dmp-signcard'),[
  RP('reading.daymaster.sign'),
  STAGE(9),
  F('Sign painting','image',['image.dm_painting'],[6],singleton=True,note='The first of the three paintings (dmArt(stem, 1)).'),
  F('Core energy: ink dot','image',['image.dot_sign'],[7],singleton=True),
  F('Core energy: element mark on the dot','icon',['icon.el'],[8],singleton=True),
  F('Core energy kicker','text.vocab',[EL],[10],note='The element name, then the fixed words "· your core energy".'),
  F('Headline: what the core element is','text.reading',['tpl_ladder · element_heading'],[12]),
  F('The sign: overview','text.reading',['STEM.dm_overview'],[13]),
  F('Taichi mark inside the overview','icon',[TAI],[14],note='WithTaichi sets the mark before each word Yin or Yang in the text.'),
],labels_extra=['· your core energy'])
P('reading.daymaster.claims',SIG('ul.dmp-claims (the card Your nature)'),[
  RP('reading.daymaster.claims'),
  STAGE(9),
  F('Nature painting','image',['image.dm_painting'],[7],singleton=True,note='The second of the three paintings.'),
  F('Inscription','text.reading',['STEM.inscription'],[8]),
  F('Your nature','text.reading',['STEM.yourNature_desc'],[10],note='STEM_CARD_DATA[stem].yourNature.desc, the baseline of the stem (JourneyStage.jsx:995). The line by condition (STEM_BAND.yourNature_desc) is not read here.'),
  F('As line and contrast line','text.reading',['STEM.ladder'],[12],note='Two paragraphs of one class: the row as_line above the list and the row contrast under it.'),
  F('You might notice: three lines','text.reading',[('STEM.ladder','the first line, the row behaviour'),('STEM.dm_claims','the second and third lines, the two claims')],[13,14],note='×3 list rows.'),
])
P('reading.daymaster.five',SIG('div.dmp-five'),[
  RP('reading.daymaster.five'),
  STAGE(8),
  F('Lead line: the five elements as one model','text.reading',['tpl_ladder · model_heading'],[7],note='One line for every reader.'),
  F('Energy row: ink dot','image',['image.dot_sign'],[17],singleton=True,note='×5 rows, heaviest first, the energy to grow last.'),
  F('Energy row: element mark on the dot','icon',['icon.el'],[18],singleton=True,note='×5 rows.'),
  F('Energy row: element and its function','text.vocab',[EL,FN],[12],note='×5 rows. "{Element}, your {Function}" written in JSX (MergedViews.jsx:158).'),
  F('Energy row: share of the chart','derived',[PCT],[14],note='×5 rows.'),
  F('Energy row: scroll strip painting','image',['image.scroll_strip'],[11],note='×5 rows.'),
  F('Energy row: nature line','text.reading',[('tpl_ladder · nature_pair','an energy that is not the core, by the core element and this element'),('STEM.ladder','the core\'s own row, self_nature')],[15,16],note='×5 rows.'),
  F('Energy row: the function in plain words','text.vocab',['tpl_ladder · function_plain'],[21],note='×5 rows.'),
  F('Energy row: In you','text.reading',['tpl_ladder · in_you',('STEM.ladder','where the stem has its own row (overrides in_you.<function>.<amount>)')],[20,22],note='×5 rows. By the function and the amount of the energy.'),
  F('Energy row: You might notice','text.reading',['tpl_ladder · notice',('STEM.ladder','where the stem has its own row (overrides notice.<function>.<band>)')],[19],note='×5 rows. By the function and the band of the amount, low, mid or high (LADDER_NOTICE_BAND). The first letter is set in capitals in code.'),
  F('Energy row: role pill','text.vocab',[ROLE,('icon.ar','the arrow up or down'),('icon.ic-condition','the Keep pill of a Balanced chart draws ic-balanced')],[9,10,24,25,28,29],singleton=True,note='×5 rows. Release it, Grow it or Keep (pillOf, MergedViews.jsx:227).'),
  F('Energy row: try line','text.reading',[('tpl_ladder · try','by the function and the role'),('tpl_ladder · try_bridged','when the amount and the role pull apart'),('tpl_ladder · bridge','the bridging line before a bridged step')],[26,27],note='×5 rows. ladderTry (content/ladder.js:323).'),
],labels_extra=['{Element}, your {Function}'])
P('reading.daymaster.run',SIG('the card How you run (div.dmp-doors with one link)'),[
  RP('reading.daymaster.run'),
  STAGE(9),
  F('Headline: how you run','text.reading',['tpl_ladder · condition'],[7],note='The form heading.'),
  F('Body','text.reading',['tpl_ladder · condition'],[8],note='The form body.'),
  F('Try line','text.reading',['tpl_ladder · condition'],[10],note='The form try, after the fixed words "Try this:".'),
],labels_extra=['Try this:'])
P('reading.daymaster.edge',SIG('div.dmp-inked with img.dmp-ink.edge'),[
  RP('reading.daymaster.edge'),
  STAGE(10),
  F('How your edge is built','text.reading',['STEM.dm_mechanism'],[7],note='DM_READING[stem].edge (JourneyStage.jsx:995).'),
  F('Taichi mark inside the line','icon',[TAI],[8]),
  F('Edge painting','image',['image.dm_painting'],[9],singleton=True,note='The third of the three paintings.'),
])
P('reading.daymaster.type',SIG('div.dmp-typecard'),[
  RP('reading.daymaster.type'),
  STAGE(10),
  F('Type card: stage painting','image',['image.dm_stage'],[15],singleton=True),
  F('Type label','text.template',['tpl_type · name',('STEM.archetype_name','fills {Archetype}'),(FN,'fills {Fn}')],[6],singleton=True,note='After the fixed words "Your type ·".'),
  F('Mode line','text.vocab',['tpl_ladder · mode_plain'],[7]),
  F('Need line','text.template',['tpl_ladder · need_pattern',(FN,'fills {Mode}'),(EL,'fills {El}'),('tpl_ladder · need_phrase','fills {phrase}'),('STEM.ladder','fills {phrase} where the stem has its own row')],[8],note='Not drawn on a Balanced chart.'),
  F('Type line (a Balanced chart)','text.template',['tpl_type · pattern',(FN,'fills {Fn}'),('tpl_type · mode','fills {mode}'),('tpl_type · needs','fills {needs}, the form balanced')],[9],note='Drawn in place of the need line, the step and the circle when the chart has no need (MergedViews.jsx:191).'),
  F('Start here: the step','text.reading',[('tpl_ladder · try','the step to grow the function of the needed energy'),('tpl_ladder · try_bridged','when the needed energy is already abundant or dominant'),('tpl_ladder · bridge','the bridging line before a bridged step')],[11],note='Not drawn on a Balanced chart.'),
  F('Circle: plates of the Day Masters who carry the needed energy','image',['image.stem_medallion',CS],[16],note='Two plates. Not drawn on a Balanced chart.'),
  F('Circle line','text.template',['tpl_type · circle',('STEM.archetype_name','fills {Fuel} in the plural'),(EL,'fills {El}'),('tpl_ladder · circle_close','the closing question')],[14],note='The form head. Not drawn on a Balanced chart.'),
  F('Door: who completes your chart','text.template',['tpl_type · circle'],[18],note='The form cta. One line for every reader.'),
],labels_extra=['Your type ·'])
