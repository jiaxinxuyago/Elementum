from lib import *
NIS={'NOT_IN_STATION':'The words live in a code table and the station has no file for them (ruling 12).'}
EL='code.archetypeSchema.ELEMENTS'   # coined by builder 2, reused here
if EL not in OTHERS:
    N(EL,'text.vocab','Name of an element (Wood, Fire, Earth, Metal, Water)','ELEMENT',5,{'kind':'code','path':'contract/archetypeSchema.js','key':'ELEMENTS'},
      'journeyData.js:28 EL_NAME holds the five names and buildJourneyModel line 398 sets name: EL_NAME[e.el] on every energy row.',flags=['NOT_IN_STATION'],flag_note=NIS)
N('code.k2.K2_FUNCTIONS','text.vocab','Function name (Body, Mind, Expression, Action, Order)','FAMILY',5,
  {'kind':'code','path':'content/k2.js','key':'K2_FUNCTIONS[].label'},
  'content/k2.js:33 K2_FUNCTIONS holds the five keys with their labels. journeyData.js:787 fnLabelFor reads the label by the pair cell\'s function.primary and falls back to FAMILY_FN (journeyData.js:38), which holds the same five words.',
  flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='One id for the name of a function wherever a page prints it. The same five words also sit in journeyData.js FAMILY_FN and as the keys of content/metrics.js FUNCTION_METRICS.')
N('derived.percent_of_chart','derived','An element\'s share of the chart, written as a percent','NONE',0,
  {'kind':'engine','path':'engine/buildEnergyChart.js','key':'buildEnergyChart · energies[].presence'},
  'journeyData.js:399 copies e.presence to every energy row. The pages print it as {presence}% (LadderViews.jsx:100 and :129, MergedViews.jsx, EnergyJourney.jsx).',
  notes='The number in words or figures. The mark of the same number is metric.element_share.percent.')
N('derived.dm_name','derived','The Day Master\'s stem, as its character or as polarity and element (庚, Yang Metal)','STEM',10,
  {'kind':'code','path':'components/journey/journeyData.js','key':'buildJourneyModel · stem, stemLit'},
  'journeyData.js:535 stem: ec.stem and :543 stemLit built from the stem, STEM_YIN and the core element name. LadderViews.jsx:90 prints {m.archetype} · {m.stem}.',
  notes='Worked from the chart, never written. Ten values, one a stem.')
N('derived.dm_strength_tests','derived','The three strength tests of the chart: passed or not, and the points of each','NONE',0,
  {'kind':'engine','path':'engine/calculator.js','key':'computeDMStrength · strengthTests'},
  'journeyData.js:996 to 1012 reads chart.dayMaster.strengthTests (season, root, allies: ok, and the count of allies) and prints +4, +2, +1 or +0 for each.',
  notes='Engine facts behind the score. The written line of each test is tpl_codex_tests.')

FN='code.k2.K2_FUNCTIONS'; PCT='derived.percent_of_chart'; ROLE='code.MergedViews.pillOf'; PROG='derived.reader_progress'
if PROG not in OTHERS:
    N(PROG,'derived','Reader progress: page k of n and the minutes of reading','NONE',0,{'kind':'code','path':'components/journey/V5Reader.jsx','key':'LeafReader'},'V5Reader.jsx prints the page count and the minutes left from the length of the text.')
N(ROLE,'text.vocab','Role word of an energy (Grow, Release, Keep)','POLE',3,
  {'kind':'code','path':'components/journey/MergedViews.jsx','key':'pillOf'},
  'MergedViews.jsx:227 pillOf gives Release (pole friction), Grow (pole catalyst) or Keep (a Balanced chart), with "it" added on a button. WheelMotion.jsx:69 VERB holds the same three words for the wheel, and JourneyStage.jsx:515 to 518 writes them on the result pill.',
  flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='One id for the role word wherever a page prints it. The mark beside it is icon.ar and the outcome is metric.role.pole.')
HZ='code.journeyData.EL_HZ'
N(HZ,'text.vocab','Element character (木, 火, 土, 金, 水)','ELEMENT',5,
  {'kind':'code','path':'components/journey/journeyData.js','key':'EL_HZ'},
  'journeyData.js:29 EL_HZ holds the five characters. RunSequence.jsx:52 HAN holds the same five and prints one beside the core energy\'s name (line 144).',
  flags=['NOT_IN_STATION'],flag_note=NIS,notes='One id for the character of an element wherever a page prints it.')
N('metric.intake_spend.percent','metric','What adds to you and what spends you: two percents of the chart','TEMPLATED',1,
  {'kind':'code','path':'components/journey/RunSequence.jsx','key':'RunSequence · takes, spends'},
  'RunSequence.jsx:101 to 104: adds = the energies whose function is Body or Mind, takes = the sum of their shares, spends = the sum of the other three. Line 165 and 166 draw each as a brush stroke out of 100 (BrushLevel level={takes} max={100}).',
  forms=2,form_axis=None,units=2,written=0,outcomes={'range':'two whole percents that sum to 100','count':None},
  flags=['AXIS_CHANGED'],flag_note={'AXIS_CHANGED':'A chart-level measure with no archetype axis, filed under TEMPLATED as the base files the condition and the strength score.'},
  notes='A measure family the inventory missed. Worked from the five element shares and the function of each element. Two marks, takes in and spends.')
N('code.RunSequence.body_mind_line','text.template','Codex line: which element is your Body and which is your Mind','TEMPLATED',1,
  {'kind':'code','path':'components/journey/RunSequence.jsx','key':'RunSequence, line 184'},
  'RunSequence.jsx:184: <p>For you, Body is <b>{g.body}</b> and Mind is <b>{g.mind}</b>.</p>. g.body is the core element name and g.mind the name of the element that feeds it (journeyData.js:1067).',
  flags=['NOT_IN_STATION'],flag_note=NIS,notes='Slots: two element names.')
N('code.DomainsViews.claim','text.template','Claim line of the Domains reading (which parts of life carry the most weight)','TEMPLATED',1,
  {'kind':'code','path':'components/journey/DomainsViews.jsx','key':'claim, line 72'},
  'The sentence "{Domain} carries the most weight in your life" is written in code four times: DomainsViews.jsx:72, DepthViews.jsx:117, V5Views.jsx:164 and JourneyStage.jsx:596 (v5Next.domains, the title of the next card at the end of the Day Master reading). Two parts of life share it when they tie.',
  flags=['NOT_IN_STATION'],flag_note=NIS,notes='Slots: one or two names of parts of life (DOMAIN 8). Three sentence forms: one part, two parts, and spread evenly.')
REL='metric.relation.family'; RELCAP='code.EnergyJourney.RelationMark'; AGE='derived.age'; DOMN='code.positions.DOMAIN_TAXONOMY'
N(REL,'metric','Relation mark: how an energy stands to the Day Master (own, feeds you, shapes you, you feed, you shape)','ELEMENT',5,
  {'kind':'code','path':'components/journey/journeyData.js','key':'buildElementScreen · edge (lines 603 to 607)'},
  'journeyData.js:603 to 607 works the edge {a, b, verb} of an energy and the core from FEEDS and TAMES (verb core, feeds or tames). EnergyJourney.jsx:183 RelationMark draws it: the Day Master seal and the energy\'s ink dot, set apart with a bleed for feeds, overlapped with a cut for shapes, or the seal alone with 主 for the core\'s own element.',
  written=0,outcomes={'axis':'FAMILY','count':5},
  notes='A measure family the inventory missed. One mark an energy. Its outcome is the energy\'s relation to the Day Master, the same class as FAMILY seen from the Day Master (ruling 3).')
N(RELCAP,'text.template','Caption of the relation mark (You feed Fire, Water feeds you, You shape Earth, Metal shapes you)','FAMILY',5,
  {'kind':'code','path':'components/journey/EnergyJourney.jsx','key':'RelationMark · said (line 193), and the core form at lines 186 to 190'},
  'EnergyJourney.jsx:193: said = a === coreEl ? `You ${feeds ? \'feed\' : \'shape\'} ${EL_NAME[b]}` : `${EL_NAME[a]} ${feeds ? \'feeds\' : \'shapes\'} ${b === coreEl ? \'you\' : EL_NAME[b]}`. Line 209 prints it after 生 or 克. The core form prints 主 and "your own energy". No table is read: the verbs are written in JSX.',
  flags=['NOT_IN_STATION','AXIS_CHANGED'],flag_note={'NOT_IN_STATION':'The words are written in JSX and the station has no file for them (ruling 12).','AXIS_CHANGED':'FAMILY: one class of 5 under five key sets and two station folders (ruling 3). Here it is the energy\'s relation to the Day Master.'},
  notes='Five forms, one a relation. Slot: one element name. The census note that names tpl_cycle_line relation_labels as its source is not what the code reads (disputes_1.md).')
N('code.journeyData.mechTitle','text.template','Heading of the mechanism (Why Wood is your Mind, or The energy that is you)','TEMPLATED',1,
  {'kind':'code','path':'components/journey/journeyData.js','key':'buildElementScreen · mechTitle (line 657)'},
  'journeyData.js:657: mechTitle: r.isCore ? \'The energy that is you\' : `Why ${r.name} is your ${fnLabel}`.',
  forms=2,units=2,flags=['NOT_IN_STATION'],flag_note=NIS,notes='Two forms: the core, and any other energy. Slots: an element name and a function name.')
N('code.V5Views.AcrossChart','text.template','When an energy comes and returns: the note lines of the across-your-chart box','TEMPLATED',1,
  {'kind':'code','path':'components/journey/V5Views.jsx','key':'AcrossChart (lines 251 to 278)'},
  'V5Views.jsx:267: "Your ten years from age {n} carry {El}." or "Your decades from ages {list} carry {El}.". Line 274: "{Today, This month and This year} carry {El}. Open your Almanac.". The heading at line 259 is "{EL} ACROSS YOUR CHART".',
  forms=3,units=3,flags=['NOT_IN_STATION'],flag_note=NIS,notes='Three forms: one decade, several decades, the periods of today. Slots: start ages, an element name, the names of the periods (Today, This month, This year).')
if AGE not in OTHERS:
    N(AGE,'derived','An age of the reader worked from the birth date','NONE',0,{'kind':'code','path':'components/reading/chaptersResolve.js','key':'resolveEnergyChapters · strip[].startAge'},'V5Views.jsx:265 prints s.startAge under each decade dot.')
if DOMN not in OTHERS:
    N(DOMN,'text.vocab','Name of a part of life','DOMAIN',8,{'kind':'code','path':'content/positions.js','key':'DOMAIN_TAXONOMY'},'The edge cell lists three names of parts of life and EnergyJourney.jsx:290 prints each on a door.',flags=['NOT_IN_STATION'],flag_note=NIS)
