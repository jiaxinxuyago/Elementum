from lib import *
NIS={'NOT_IN_STATION':'The words live in a code table and the station has no file for them (ruling 12).'}
N('code.journeyData.EL_NAME','text.vocab','Element name (Wood, Fire, Earth, Metal, Water)','ELEMENT',5,
  {'kind':'code','path':'components/journey/journeyData.js','key':'EL_NAME'},
  'journeyData.js:28 EL_NAME = { metal: \'Metal\', earth: \'Earth\', wood: \'Wood\', water: \'Water\', fire: \'Fire\' }. buildJourneyModel line 398 sets name: EL_NAME[e.el] on every energy row, and every reading page prints r.name.',
  flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='One id for the name of an element wherever a page prints it. Other code tables hold the same five words (the Almanac engine list ELEMENTS, the contract list). Also printed in capitals (EL_NAME upper-cased, journeyData.js:647).')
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
  'journeyData.js:538 stem: ec.stem and :542 stemLit built from the stem, STEM_YIN and the core element name. LadderViews.jsx:90 prints {m.archetype} · {m.stem}.',
  notes='Worked from the chart, never written. Ten values, one a stem.')
N('derived.dm_strength_tests','derived','The three strength tests of the chart: passed or not, and the points of each','NONE',0,
  {'kind':'engine','path':'engine/calculator.js','key':'computeDMStrength · strengthTests'},
  'journeyData.js:1001 to 1016 reads chart.dayMaster.strengthTests (season, root, allies: ok, and the count of allies) and prints +4, +2, +1 or +0 for each.',
  notes='Engine facts behind the score. The written line of each test is tpl_codex_tests.')
