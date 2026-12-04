from lib import *
CS=('derived.circle_seat','which stems stand in the circle: Fuel, Bond, Mirror') if 'derived.circle_seat' in OTHERS else ('STEM.archetype_name','the stems of the circle')
from need import EL,FN,PCT,ROLE,PROG,HZ,REL,RELCAP,AGE,DOMN
P('reading.share','the share sheet over the catalogue: div.scov with div.share-card (the share button .mg-wshare on the wheel tile, or Share your type at the end of the first reading)',[
  F('Card: stem line','derived',['derived.dm_name'],[5],singleton=True,note='m.stemLit, "乙 · YIN WOOD" (journeyData.js:543).'),
  F('Card: taichi mark','icon',['icon.inline-yy'],[6],singleton=True),
  F('Card: Day Master plate','image',['image.stem_medallion'],[7],singleton=True),
  F('Card: Day Master name','text.vocab',['STEM.archetype_name'],[8],singleton=True,note='"You are {name}." written in JSX (JourneyStage.jsx:1814).'),
  F('Card: condition pill, name','text.vocab',['CONDITION.term'],[9],singleton=True),
  F('Card: condition pill, mark','icon',['icon.ic-condition'],[10],singleton=True),
  F('Five energies: ink dot','image',['image.dot_sign'],[17],singleton=True,note='×5, in the order release then grow. Each dot is sized by its share (JourneyStage.jsx:1851).'),
  F('Five energies: element mark on the dot','icon',['icon.el'],[18],singleton=True,note='×5.'),
  F('Five energies: share of the chart','derived',[PCT],[19],singleton=True,note='×5.'),
  F('Five energies: element name','text.vocab',[EL],[16],singleton=True,note='×5.'),
  F('Five energies: function name','text.vocab',[FN],[20,21],singleton=True,note='×5. The census split off the word Mind.'),
  F('Circle: plates','image',['image.stem_medallion',CS],[25],note='The two Fuel stems (none on a Balanced chart), the Bond stem and the reader\'s own stem as Mirror (TypeCircle, MergedViews.jsx:207).'),
  F('Circle: names under the plates','text.vocab',['STEM.archetype_name',CS],[26,27],note='Fuel and Mirror in the plural with "The" cut, built in code.'),
],fix_force=[23],labels_extra=['You are','Fuel','Your five energies'],kind=None)
P('reading.wordsheet','the words sheet: div.wordpop.open with a dialog labelled "What this word means" (a chip of the words note .wn-chips, or a condition pill)',[
  F('Watermark sign','icon',[('icon.el','the word Core and the four words Seat, Gate, Decade, Star: the mark of the core element'),('icon.ic-condition','the condition word'),('icon.ar','the words Grow and Release')],[1],note='JourneyStage.jsx:1767.'),
  F('Chip: the condition word','text.vocab',['CONDITION.term'],[4],singleton=True,note='One of the eight words of the sheet. The other seven are fixed labels.'),
  F('Chip: condition mark','icon',['icon.ic-condition'],[8],singleton=True),
  F('Body: the fixed words','text.reading',['code.journeyData.words_sheet'],[13],note='Seven entries that are the same for every reader: Core, Grow, Release (journeyData.js:259 to 263) and Seat, Gate, Decade, Star (JourneyStage.jsx:146 DEPTH_WORDS).'),
  F('Body: the condition word','text.reading',['CONDITION.defline',('CONDITION.appr_tail','Overfueled and Underfueled: the tail of the remedy, after "So channel it:" or "So refill it:"'),('REMEDY.term','the remedy verb in small letters inside that clause'),('CONDITION.fold_verdict','Balanced: after "Nothing to force,"')],[14],note='condGlossaryBody (journeyData.js:267 to 274) joins the definition line and one clause.'),
],fix_force=[5,6,7],labels_extra=['So {remedy} it:','Nothing to force'])
P('app.error','the error boundary\'s fallback is on screen (ErrorBoundary.jsx, hasError). Not walked, read from code',[],
  labels_extra=['Adjust birth data →'])
P('app.tabbar','nav.tabbar under every tab page (ReadingTabBar.jsx:27)',[],fixed_extra={'icons':['tab-today','tab-guidance','tab-reading','tab-compat','tab-profile']})
