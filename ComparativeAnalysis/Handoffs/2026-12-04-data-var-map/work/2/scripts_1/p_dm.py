from lib import *
from need import EL,FN,PCT,ROLE,PROG,HZ
SIG=lambda n,w: f'journey screen run (the seal in the wheel, __journeyGo(\'run\')), card reader id run, page section.dmr-p{n}: {w}'
TR='tpl_relation_row · pattern'
BACK=lambda: F('Back row: Day Master name','text.vocab',['STEM.archetype_name'],[3],note='"YOUR READING · {NAME}" in capitals (JourneyStage.jsx:1008).')
P('reading.dm.who',SIG(1,'what the Day Master is'),[
  RP('reading.dm.who'),
  BACK(),
  F('Day Master painting','image',['image.dm_painting'],[6],singleton=True,note='The first of the three paintings (RunSequence.jsx:127).'),
  F('Day Master name','text.vocab',['STEM.archetype_name'],[8],singleton=True),
  F('Stem character, polarity and element','derived',['derived.dm_name'],[9,10],singleton=True,note='"乙 Yin Wood" built in JSX (RunSequence.jsx:131).'),
  F('Three keywords','text.vocab',['STEM.stem_keywords'],[11],note='×3 chips. STEM_CARD_DATA[stem].identity.keywords.'),
  F('Overview','text.reading',['STEM.dm_overview'],[12]),
  F('Inscription','text.reading',['STEM.inscription'],[13]),
])
P('reading.dm.core',SIG(2,'its core energy and its character'),[
  RP('reading.dm.core'),
  BACK(),
  F('Eyebrow: Day Master name','text.vocab',['STEM.archetype_name'],[18],note='The name, then the fixed words "· its core energy".'),
  F('Core energy: scroll strip painting','image',['image.scroll_strip'],[7],note='stripArt(stem, core element): the Day Master with its own element.'),
  F('Core energy: ink dot','image',['image.dot_sign'],[6],singleton=True),
  F('Core energy: element mark on the dot','icon',['icon.el'],[9],singleton=True),
  F('Core energy: element name and character','text.vocab',[EL,(HZ,'the character beside the name')],[8,10],singleton=True),
  F('Core energy: share of the chart','derived',[PCT],[11],singleton=True,note='"{n}% of you".'),
  F('Core energy: share brush mark','metric',['metric.element_share.percent'],[12],singleton=True,note='A brush stroke as long as the share, out of 100 (BrushLevel max 100).'),
  F('Core energy: headline','text.reading',[('ELEMENT_PAIR.head','a yang Day Master'),('ELEMENT_PAIR.head_yin','a yin Day Master'),(EL,'fills {El}'),('STEM.archetype_name','fills {the archetype}')],[14,15],note='The cell of the core element with itself (journeyData.js:968 to 972). A cell with no headline would fall back to a code line. All 25 are written.'),
  F('Core energy: nature and story','text.reading',[('STEM.ladder','the first sentence, the row self_nature'),('ELEMENT_PAIR.story','the second sentence, a yang Day Master'),('ELEMENT_PAIR.story_yin','the second sentence, a yin Day Master')],[16],note='Two units joined by a space (RunSequence.jsx:147).'),
  F('Its character','text.reading',[('STEM.yourNature_desc','when the baseline differs from the line by condition, which page 4 shows'),('STEM.dm_claims','else a list: the two claims'),('STEM.ladder','else a list: the rows recognition and behaviour')],[19],note='RunSequence.jsx:152 to 156.'),
],labels_extra=['· its core energy'],marks_names={13:'Brush level track'})
P('reading.dm.run',SIG(3,'how you are running'),[
  RP('reading.dm.run'),
  BACK(),
  F('Condition pill: name','text.vocab',['CONDITION.term'],[6],singleton=True),
  F('Condition pill: mark','icon',['icon.ic-condition'],[8],singleton=True),
  F('Gauge: Day Master seal over the dial','image',['image.stem_seal'],[10],singleton=True),
  F('Gauge: run dial','metric',['metric.dm_strength.score','metric.condition.band'],[12],singleton=True,note='The needle at the strength score, 0 to 7.'),
  F('Gauge: takes in and spends, two brush marks','metric',['metric.intake_spend.percent'],[9,15],singleton=True,note='×2. The stroke of the side that is too heavy for the condition is drawn in the release tone.'),
  F('Gauge: takes in and spends, the two percents','derived',[PCT],[11],singleton=True,note='×2. The sum of the shares of the elements on each side.'),
  F('Gauge: function marks of each side','icon',['icon.fn'],[16],note='×5 in all, FnMark inline (RunSequence.jsx:165).'),
  F('Gauge: function names of each side','text.vocab',[FN],[17,18],note='"Body and Mind", "Expression, Action and Order", joined in code in the order of the chart\'s elements. The census matched one order to CONDITION.reading by chance.'),
  F('Run headline','text.template',['CONDITION.run_headline',(EL,'fills {Core}')],[19]),
  F('You will recognise it: scenes','text.reading',['CONDITION.reading'],[21],note='The part scenes: three or four rows, each a place and a line.'),
  F('Codex: how the condition works','text.reading',['CONDITION.reading'],[26],note='The part mech, three paragraphs. Behind the link How is this worked out.'),
  F('Codex: which element is Body and which is Mind','text.template',['code.RunSequence.body_mind_line',(EL,'fills both slots')],[25]),
  F('Codex: score line','text.template',['tpl_codex_tests · score',('metric.dm_strength.score','fills {score}'),('tpl_codex_tests · reason','fills {reason}, by which of season and root hold'),('CONDITION.term','fills {Condition}'),('CONDITION.run_short','fills {run}, in small letters'),(EL,'fills {Core} inside the reason')],[27]),
  F('Codex: test row, passed or not and its points','derived',['derived.dm_strength_tests'],[34,35,36,37,38,39],note='×3 rows: Season +4, Root +2, Allies +1, or +0 with a cross.'),
  F('Codex: test row, the line','text.template',[('tpl_codex_tests · season','the Season row'),('tpl_codex_tests · root','the Root row'),('tpl_codex_tests · allies','the Allies row'),(EL,'fills {MonthEl} and {Core}')],[40,41,42,43,44,45],note='×3 rows. The Allies line also takes two counts, {N} and {Of}.'),
],labels_extra=['Season','Root','Allies','✓','✗'],marks_names={14:'Brush level track'})
P('reading.dm.condition',SIG(4,'what the condition means'),[
  RP('reading.dm.condition'),
  BACK(),
  F('Page ground: stage painting','image',['image.dm_stage'],[10],singleton=True),
  F('Headline: what the condition means','text.vocab',['CONDITION.term'],[6],singleton=True,note='"What {Condition} means" written in JSX (RunSequence.jsx:204).'),
  F('Your nature under this condition','text.reading',['STEM_BAND.yourNature_desc',('STEM.yourNature_desc','when the stem has no line for the condition')],[7],note='runNature (JourneyStage.jsx:620, resolveDayMasterReading by the band).'),
  F('Gifts and costs','text.reading',['CONDITION.reading'],[11],note='The parts gifts and costs, three lines each.'),
  F('What helps: the verb','text.vocab',['CONDITION.reading'],[12],note='The part verb (Refill, Channel, Keep) after the fixed words "What helps ·".'),
  F('What helps: the line','text.reading',['CONDITION.reading'],[13],note='The part helps.'),
],labels_extra=['What {Condition} means','What helps ·'])
P('reading.dm.energies',SIG('5 and dmr-p6','what to grow and what to release (two pages of one shape)'),[
  RP('reading.dm.energies'),
  BACK(),
  F('Heading: the functions to grow or to release','text.vocab',[('CONDITION.reading','the parts grow and release'),(FN,'when the condition has no reading: the function names of the rows')],[11],note='Not drawn on a Balanced chart.'),
  F('Heading: function marks','icon',['icon.fn'],[12],note='FnText sets the mark of each function before its name.'),
  F('Heading of a Balanced chart','text.template',['tpl_rx_ribbon · clauses'],[13],note='The form balanced: "Keep all five as they are."'),
  F('Start line','text.template',['tpl_rx_ribbon · clauses',(EL,'fills {El}'),(FN,'fills {Function}')],[14],note='The form start, on the grow page.'),
  F('Release and grow line','text.template',['tpl_rx_ribbon · pattern',(EL,'fills {ease} and {seek}, lists of element names')],[15],note='g.rx (journeyData.js:991 to 993). An energy the chart does not hold is left out of the release list.'),
  F('Energy row: ink dot','image',['image.dot_sign'],[18,20],singleton=True,note='×2 to 3 rows a page.'),
  F('Energy row: element mark on the dot','icon',['icon.el'],[21,23],singleton=True),
  F('Energy row: headline','text.template',[TR,(EL,'fills the element'),(FN,'fills the function')],[16,19],note='"{Element} is your {Function}" written in JSX (RunSequence.jsx:69).'),
  F('Energy row: function mark in the headline','icon',['icon.fn'],[17]),
  F('Energy row: face chip','text.vocab',[('STEM.gifts','the phrase of a gift, through an energy to grow or keep'),('STEM.shadows','the phrase of a shadow, through an energy to release')],[25,26,27,28],note='The face of the stem\'s pool at the door of the energy\'s function (journeyData.js:1053 to 1061). The census split the slot in four by matcher.'),
  F('Energy row: share of the chart','derived',[PCT],[29],note='"{n}% of you".'),
  F('Energy row: why line','text.reading',[('tpl_now_line · core','the core\'s row, by condition'),('tpl_now_line · fn_clause','another row: by condition and function'),('tpl_now_line · volume_clause','joined with ", and": by amount')],[30,31],note='row.now (journeyData.js:974). Shown when the page holds one or two rows.'),
  F('Energy row: face text','text.reading',[('STEM.gifts','the text of the gift'),('STEM.shadows','the text of the shadow'),('ELEMENT_PAIR.cta_verdict','when the pool has no face at that door')],[32,33],note='RunSequence.jsx:75. The code also looks for a stem cell energy_faces, which is empty today.'),
  F('Next card: claim of the Domains reading','text.template',['code.DomainsViews.claim',('code.positions.DOMAIN_TAXONOMY','fills the one or two parts of life')],[39],note='v5Next.domains (JourneyStage.jsx:596). Drawn at the end of the last page.'),
],fix_force=[8,35],labels_extra=['Your five energies · what you hold least','YOUR READING ·'])
