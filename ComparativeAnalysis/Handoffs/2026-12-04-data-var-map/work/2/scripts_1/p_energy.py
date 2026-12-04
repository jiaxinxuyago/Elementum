from lib import *
from need import EL,FN,PCT,ROLE,PROG,HZ,REL,RELCAP,AGE,DOMN
TR='tpl_relation_row · pattern'
HEAD=[('ELEMENT_PAIR.head','a yang Day Master'),('ELEMENT_PAIR.head_yin','a yin Day Master'),(EL,'fills {El}'),('STEM.archetype_name','fills {the archetype}')]
NAT=[('tpl_ladder · nature_pair','an energy that is not the core, by the core element and this element'),('STEM.ladder','the core\'s own row, self_nature')]
WORDS=[('ELEMENT_GOD.fn_reading','the ledger words of the lead god\'s cell at the energy\'s pole. Two gods under 60% each blend their ledgers'),('ELEMENT_GOD.adj_chips','when the cell has no ledger'),('GOD.adj_catalyst','when the cell has no chips, an energy to grow or keep'),('GOD.adj_friction','when the cell has no chips, an energy to release')]
TRY=[('tpl_ladder · try','by the function and the role'),('tpl_ladder · try_bridged','when the amount and the role pull apart'),('tpl_ladder · bridge','the bridging line before a bridged step')]
PILL=[ROLE,('icon.ar','the arrow up or down'),('icon.ic-condition','the Keep pill of a Balanced chart draws ic-balanced')]
def back(o,what): return F('Back row: element name','text.vocab',[EL],[o],note=f'"{what}" in capitals (JourneyStage.jsx).')
def rel(p,marks,seals,dots,icons,caps):
    return [
      F(f'{p}: relation mark','metric',[REL],marks,singleton=True,note='RelationMark (EnergyJourney.jsx:183): the seal and the energy\'s dot set apart for feeds, overlapped for shapes, or the seal alone with 主 for the core\'s own element.'),
      F(f'{p}: Day Master seal in the mark','image',['image.stem_seal'],seals,singleton=True),
      F(f'{p}: the energy\'s ink dot in the mark','image',['image.dot_sign'],dots,singleton=True),
      F(f'{p}: element mark on that dot','icon',['icon.el'],icons,singleton=True),
      F(f'{p}: caption of the mark','text.template',[RELCAP,(EL,'fills the element')],caps,note='生 or 克, then the caption written in JSX (EnergyJourney.jsx:193 and :209). The census gave three of its rows a station source by pattern, which the code does not read (work/1a/QA2.md note 1).'),
    ]
def bars(p,labels,levels,beads,ends):
    return [
      F(f'{p}: measure name','text.vocab',['FUNCTION_METRICS.bars'],labels,note='×3 rows, the three measures of the function. The label of a bar.'),
      F(f'{p}: level mark','metric',['metric.function_measure.level'],levels,note='×2 trait rows. A brush stroke, level 1 to 5, in the release tone when the energy is to release.'),
      F(f'{p}: thread and bead','metric',['metric.function_measure.level'],beads,note='The style row. A bead at step 1 to 5 between two ends.'),
      F(f'{p}: the two ends of the thread','text.vocab',['FUNCTION_METRICS.bars'],ends,note='bars[].ends (work/1a/QA2.md note 2).'),
    ]
P('reading.energy','journey screen element (div.jscreen[data-screen="element"]) with the two tiles div.ej-tile-energy and div.ej-tile-fn. __journeyGo(\'element\', el)',[
  back(3,'YOUR ENERGIES · {ELEMENT}'),
  F('Pager: the energy before and the energy after','text.vocab',[EL],[4],note='EnergyPager (V5Views.jsx:223), in the reading order of the chart.'),
  F('Energy tile: scroll strip painting','image',['image.scroll_strip'],[6]),
  F('Energy tile: share of the chart','derived',[PCT],[7],singleton=True,note='"Your core · {n}% of you" or "Your energies · {n}% of you" (EnergyJourney.jsx:224).'),
  F('Energy tile: ink dot','image',['image.dot_sign'],[8],singleton=True),
  F('Energy tile: element mark on the dot','icon',['icon.el'],[11],singleton=True),
  F('Energy tile: element name and character','text.vocab',[EL,(HZ,'the character beside the name')],[9,10],singleton=True),
  F('Energy tile: headline','text.teaser',HEAD,[12,13],note='merged.rows[el].head (journeyData.js:968 to 972). Type as used here: a teaser on a tile.'),
  F('Energy tile: nature line','text.teaser',NAT,[14,15],note='energyNature (MergedViews.jsx:233).'),
  *rel('Energy tile',[17,20],[16,19,23],[18,24],[22,27],[28,29,30,31]),
  F('Function tile: function emblem','icon',['icon.fn'],[34],singleton=True),
  F('Function tile: function line','text.template',[TR,(EL,'fills the element'),(FN,'fills the function')],[35],singleton=True,note='"{Element} is your {Function}." written in JSX (EnergyJourney.jsx:252).'),
  F('Function tile: three words','text.vocab',WORDS,[36],note='×3. journeyData.js:483 to 505: the ledger words replace the chips. All 100 cells hold the same three words in both places.'),
  *bars('Function tile',[37,41],[38,40],[42,44],[45,46,47]),
  F('Function tile: role pill','text.vocab',PILL,[48,49,52,53,55,56],singleton=True,note='Grow it, Release it or Keep.'),
  F('Function tile: teaser line','text.teaser',[('ELEMENT_PAIR.function','an energy to release that the chart holds enough of: the opening beat of its advice, "Seek {Element}, the {Function} energy."'),('tpl_ladder · try','else the last sentence of the step, by function and role'),('tpl_ladder · try_bridged','else the last sentence of the bridged step')],[50,51],note='remedyTease (EnergyJourney.jsx:241).'),
  F('Function tile: function mark inside the teaser','icon',['icon.fn'],[54],note='FnText sets the mark before a function name in the line.'),
],labels_extra=['Your core ·','Your energies ·','% of you','YOUR ENERGIES ·'],marks_names={39:'Brush level track',43:'Thread track'})
P('reading.sheet','the energy sheet over the catalogue: div.mg-sheetwrap.wm-on (a wheel dot was tapped). __journeyGo(\'sheet\', el)',[
  F('Raised wheel: dominance wheel','metric',['metric.element_share.percent'],[1],singleton=True,note='The catalogue\'s wheel, lifted above the sheet with the tapped energy in focus (WheelFocus, WheelMotion.jsx).'),
  F('Raised wheel: release and grow zones','metric',['metric.role.pole'],[2],singleton=True),
  F('Raised wheel: Day Master seal at the centre','image',[('image.stem_medallion','every stem but 庚'),('image.stem_seal','庚')],[3,4],singleton=True),
  F('Raised wheel: painted dot of each node','image',['image.dot_sign'],[5],singleton=True,note='×5.'),
  F('Raised wheel: element mark of each node','icon',['icon.el'],[6],singleton=True,note='×5.'),
  F('Raised wheel: share of each node','derived',[PCT],[7],singleton=True,note='×5.'),
  F('Raised wheel: role pip of each node','icon',['icon.ar','metric.role.pole'],[8,9],singleton=True,note='×5.'),
  F('Raised wheel: function name of each node','text.vocab',[FN],[10,11],singleton=True,note='×5.'),
  F('Raised wheel: relation label of each node','text.vocab',['tpl_cycle_line · relation_labels'],[12],singleton=True,note='×5.'),
  F('Sheet head: element mark','icon',['icon.el'],[21],singleton=True),
  F('Sheet head: headline','text.teaser',HEAD,[16,17]),
  F('Sheet head: function line','text.template',[TR,(EL,'fills the element'),(FN,'fills the function')],[22,23],note='"{Element} is your {Function}" written in JSX (MergedViews.jsx:382), with "· yourself" added for the core.'),
  F('Sheet head: function mark in the line','icon',['icon.fn'],[24]),
  F('Sheet head: role pill','text.vocab',PILL,[13,14,15,18,19,20],singleton=True,note='Grow, Release or Keep.'),
  F('Sheet head: share of the chart','derived',[PCT],[25],singleton=True),
  F('Card: scroll strip painting','image',['image.scroll_strip'],[26,27]),
  *rel('Card',[30,34],[28,29,33],[31,32],[35,36],[39,40,41,42]),
  F('Card: function mark','icon',['icon.fn'],[43],singleton=True),
  F('Card: function name','text.vocab',[FN],[44,45],singleton=True,note='The census split off the word Mind.'),
  F('Button: read the function\'s energy','text.vocab',[FN],[47],note='"Read your {Function} energy" (MergedViews.jsx:416).'),
],fix_force=[46],labels_extra=['· yourself','Read your {Function} energy'])
OWN=lambda w: f'journey screen elsec with the part mech (__journeyGo(\'elsec\', el, \'mech\')), card reader id en-{{el}}, page {w}'
P('reading.energy.own.nature',OWN('section.enp-page with div.ej-natcard'),[
  RP('reading.energy.own.nature'),
  back(3,'{ELEMENT} · THE ENERGY'),
  F('Nature card: scroll strip painting','image',['image.scroll_strip'],[6]),
  F('Nature card: eyebrow','text.vocab',[EL],[7],note='"{ELEMENT} AND YOU".'),
  F('Nature card: headline','text.reading',HEAD,[8,9]),
  *rel('Nature card',[13,14],[10,11,12],[15,16],[19,20],[21,22,23,24]),
  F('Nature line','text.reading',NAT,[25,26],note='The first rung of EnergyRungs (MergedViews.jsx:240).'),
],labels_extra=['AND YOU','· THE ENERGY'])
P('reading.energy.own.hold',OWN('section.enp-hold'),[
  RP('reading.energy.own.hold'),
  back(3,'{ELEMENT} · THE ENERGY'),
  F('Share box: ink dot','image',['image.dot_sign'],[8],singleton=True),
  F('Share box: element mark on the dot','icon',['icon.el'],[10],singleton=True),
  F('Share box: share of the chart','derived',[PCT],[9],singleton=True,note='"{n}% of you".'),
  F('Share box: amount mark','metric',['metric.volume.band'],[7,11],singleton=True,note='A brush stroke at level 1 to 5 by the amount band, absent to dominant (FunctionReading.jsx:105 VOL, :117).'),
  F('In you','text.reading',['tpl_ladder · in_you',('STEM.ladder','where the stem has its own row (overrides in_you.<function>.<amount>)')],[14,15]),
  F('You might notice','text.reading',['tpl_ladder · notice',('STEM.ladder','where the stem has its own row (overrides notice.<function>.<band>)')],[13],note='The first letter is set in capitals in code.'),
],marks_names={12:'Brush level track'})
P('reading.energy.own.why',OWN('section.enp-why'),[
  RP('reading.energy.own.why'),
  back(3,'{ELEMENT} · THE ENERGY'),
  F('Mechanism: function emblem','icon',['icon.fn'],[7]),
  F('Mechanism: heading','text.template',['code.journeyData.mechTitle',(EL,'fills the element'),(FN,'fills the function')],[8]),
  F('Mechanism: classical line','text.reading',['ELEMENT_PAIR.mechanism',('ELEMENT_PAIR.mechanism_yin','a yin Day Master, where the pair holds its own line')],[9],note='The part classic, set in corner quotes (FunctionReading.jsx:131, work/1a/QA2.md note 2).'),
  F('Mechanism: how the energy acts on you','text.reading',['ELEMENT_PAIR.mechanism',('ELEMENT_PAIR.mechanism_yin','a yin Day Master, where the pair holds its own line')],[10,11],note='The part base (journeyData.js:612, :636). The turn lines of the mechanism are not drawn on this page.'),
  F('Across your chart: heading','text.vocab',[EL],[12],note='"{ELEMENT} ACROSS YOUR CHART" (V5Views.jsx:259).'),
  F('When it comes: ink dot of each decade','image',['image.dot_sign'],[14,15],note='One dot a decade of the reader\'s life, by the decade\'s element. The decades that carry this energy are drawn larger (V5Views.jsx:265).'),
  F('When it comes: element mark on each dot','icon',['icon.el'],[16,17]),
  F('When it comes: start age of each decade','derived',[AGE],[18,19]),
  F('When it comes and when it returns: note line','text.template',['code.V5Views.AcrossChart',(AGE,'fills the start ages'),(EL,'fills the element')],[21],note='Not drawn when no decade and no period of today carries the energy.'),
],labels_extra=['ACROSS YOUR CHART','· THE ENERGY'])
FNS=lambda w: f'journey screen elsec with the part fn (__journeyGo(\'elsec\', el, \'fn\')), card reader id fn-{{el}}, page {w}'
P('reading.energy.fn.open',FNS('section.fnp-page with div.fnp-fni (page 1)'),[
  RP('reading.energy.fn.open'),
  back(3,'{ELEMENT} · THE FUNCTION'),
  F('Function emblem','icon',['icon.fn'],[7],singleton=True),
  F('Title','text.template',[TR,(EL,'fills the element'),(FN,'fills the function')],[8],singleton=True,note='"{Element} is your {Function}." written in JSX (FunctionReading.jsx:37).'),
  F('Definition: lead sentence','text.reading',[('ELEMENT_PAIR.function','definition_catalyst, definition_friction or definition_balanced, by the role of the energy and the condition of the chart')],[9],note='The first sentence of s.fnReading.define (journeyData.js:681 to 687).'),
  F('Scroll strip painting','image',['image.scroll_strip'],[10]),
  F('Definition: the rest','text.reading',[('ELEMENT_PAIR.function','the second sentence of the pair\'s definition, and the whole text on a Balanced chart or when two gods share the energy'),('ELEMENT_GOD.fn_reading','the lead god\'s own tail, the part define at the energy\'s pole')],[11],note='journeyData.js:685 to 687: the pair\'s first two sentences, then the god cell\'s define.'),
  F('In you it shows as: keywords','text.vocab',WORDS[:1],[13],note='×3 or 4 chips, the ledger rows that hold a text (FunctionReading.jsx:55).'),
],labels_extra=['· THE FUNCTION'])
P('reading.energy.fn.keywords',FNS('section.fnp-kwpage (one or two pages)'),[
  RP('reading.energy.fn.keywords'),
  back(3,'{ELEMENT} · THE FUNCTION'),
  F('Eyebrow: function mark','icon',['icon.fn'],[6]),
  F('Keyword strip','text.vocab',WORDS[:1],[8],note='All the keywords, with the two of this page lit.'),
  F('Keyword: heading','text.vocab',WORDS[:1],[9],note='×2 a page.'),
  F('Keyword: reading','text.reading',['ELEMENT_GOD.fn_reading'],[10],note='×2 a page. The ledger row\'s text: one of its three angles, drive, cost_self, cost_others, by its place in the list (journeyData.js:472 to 486).'),
  F('Closing painting','image',['image.scroll_strip'],[11],note='Drawn when the last page holds one keyword.'),
],fix_force=[7],labels_extra=['How it shows in you','· {n} of {m}','· THE FUNCTION'])
P('reading.energy.fn.measures',FNS('section.fnp-measures'),[
  RP('reading.energy.fn.measures'),
  back(3,'{ELEMENT} · THE FUNCTION'),
  F('Heading: the function name','text.vocab',[FN],[7],note='"How your {Function} measures" (FunctionReading.jsx:80).'),
  F('Heading: function mark','icon',['icon.fn'],[8]),
  F('Measure: name','text.vocab',['FUNCTION_METRICS.bars'],[9],note='×3 rows. The label of a trait, or the two ends of the style thread joined by "or" (MetricBars.jsx:66).'),
  F('Measure: where you stand, in words','text.template',['code.MetricBars.stand_words'],[10,11],note='×3 rows. "{n} of 5" for a trait. "Leans {end}" or "Between the two" for the thread.'),
  F('Measure: ask line','text.reading',['FUNCTION_METRICS.bars'],[12,13],note='×3 rows. bars[].ask with its first letter in capitals (MetricBars.jsx:59 and :69, work/1a/QA2.md note 1).'),
  F('Measure: level mark','metric',['metric.function_measure.level'],[14],note='×2 trait rows.'),
  F('Measure: thread and bead','metric',['metric.function_measure.level'],[17],note='The style row.'),
  F('Measure: the two ends of the thread','text.vocab',['FUNCTION_METRICS.bars'],[18,19,20]),
  F('Measure: the line for your level (planned)','text.reading',['MEASURES.function_line'],[],sel='section.fnp-page.paper.fnp-measures > div.ej-mdeep > div.ej-mrow',note='Planned (CBR-1 A). No element draws it today: MetricBars.jsx:53 says the written line for each level is with the content side. The slot is each measure row of this page.'),
],labels_extra=['How your {Function} measures','· THE FUNCTION'],marks_names={15:'Brush level track',16:'Thread track'})
P('reading.energy.fn.remedy',FNS('section.fnp-remedy, the page The remedy, How to grow it or How to keep it'),[
  RP('reading.energy.fn.remedy'),
  back(3,'{ELEMENT} · THE FUNCTION'),
  F('Head: function mark','icon',['icon.fn'],[6]),
  F('Head: role pill','text.vocab',PILL,[7,8,9,11,12,13],singleton=True),
  F('State line','text.reading',[('ELEMENT_PAIR.carry','when the amount speaks: missing, wide, spared, thin, excess or unrooted. Its clause and its remedy joined'),('ELEMENT_PAIR.carry_yin','a yin Day Master, where the pair holds its own wording'),('ELEMENT_PAIR.mechanism','else the turn of the mechanism: friction_turn for an energy to release, catalyst_turn for one to grow'),('ELEMENT_PAIR.mechanism_yin','a yin Day Master, where the pair holds its own turn')],[14,15,16],note='s.mech.turn (journeyData.js:619 to 637). Not drawn on a Balanced chart.'),
  F('Remedy door: the energy to seek','text.reading',['ELEMENT_PAIR.function'],[18],note='The opening sentence of advise_friction, "Seek {Element}, the {Function} energy." (remedyOf, journeyData.js:799). Drawn for an energy to release that the chart holds enough of.'),
  F('Remedy door: ink dot of the energy to seek','image',['image.dot_sign'],[19]),
  F('Remedy door: element mark on the dot','icon',['icon.el'],[21]),
  F('Remedy door: function badge','icon',['icon.fn'],[22]),
  F('Advice','text.reading',['ELEMENT_PAIR.function'],[17],note='advise_friction after its opening sentence, or advise_catalyst whole. Held back when the energy to release is thin or absent, and when the energy to grow is absent (journeyData.js:713 to 714).'),
  F('To try','text.reading',TRY,[24,25],note='On this page only when the function has no edge, so the remedy is one page.'),
],fix_force=[10,27],labels_extra=['How to grow it','· THE FUNCTION'])
P('reading.energy.fn.where',FNS('section.fnp-remedy, the page Where it runs in your life'),[
  RP('reading.energy.fn.where'),
  back(3,'{ELEMENT} · THE FUNCTION'),
  F('Head: function mark','icon',['icon.fn'],[6]),
  F('Head: role pill','text.vocab',PILL,[7,8,10,11],singleton=True),
  F('Where it runs: lead line','text.reading',['ELEMENT_GOD.edge',('ELEMENT_GOD.edge_latent','planned: an energy to grow that the chart holds thin or absent. Today a thin energy shows the written lead and an absent one shows nothing')],[12],note='The part lead of the lead god\'s cell (edgeOf, journeyData.js:811). Drawn for an energy to grow or keep.'),
  F('Where it runs: three doors, the part of life','text.vocab',['ELEMENT_GOD.edge'],[13,14],note='×3. The names listed in the cell\'s part domains. The census split off the word Mind.'),
  F('Where it runs: three doors, the mark','icon',['icon.dom'],[15],note='×3.'),
  F('To try','text.reading',TRY,[18,19]),
],labels_extra=['· THE FUNCTION'])
