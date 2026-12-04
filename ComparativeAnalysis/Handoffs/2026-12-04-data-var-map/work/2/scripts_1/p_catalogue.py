from lib import *
CS=('derived.circle_seat','which stems stand in the circle: Fuel, Bond, Mirror') if 'derived.circle_seat' in OTHERS else ('STEM.archetype_name','the stems of the circle')
from need import EL,FN,PCT,ROLE,PROG
P('reading.catalogue','route app-reading, journey screen catalogue (div.jscreen[data-screen="catalogue"] with div.v5-hub). __goto(\'app-reading\'), __journeyGo(\'catalogue\')',[
  F('Identity: Day Master seal','image',['image.stem_seal'],[3],singleton=True,note='sealSrc, /concept-arts/stems/{py}.png (JourneyStage.jsx:450, V5Views.jsx:73).'),
  F('Identity: Day Master name','text.vocab',['STEM.archetype_name'],[6],singleton=True,note='The door to the Day Master reading behind the name (reading.daymaster.*).'),
  F('Type line','text.template',['tpl_type · pattern',(FN,'fills {Fn}, the function the chart holds most of'),('tpl_type · mode','fills {mode}, by that function'),('tpl_type · needs','fills {needs}, by the amount of the energy to grow, or same, or balanced'),(EL,'fills {El} inside the needs clause')],[8],singleton=True,note='g.type.line (journeyData.js:1032), drawn by TypeLine with its first sentence in bold.'),
  F('Dominance wheel','metric',['metric.element_share.percent'],[12],singleton=True,note='Five discs. In the Dominance view each disc is sized and seated by its share. In the Relations view the discs stand on two sides, to release and to grow (WheelMotion.jsx wheelLayout).'),
  F('Wheel: release and grow zones','metric',['metric.role.pole'],[13],singleton=True,note='Two brushed arcs behind the ring in the Relations view, each as long as its side (WheelMotion.jsx Zones). Not drawn on a Balanced chart. The census took its measure name from a label beside it.'),
  F('Wheel centre: Day Master seal','image',[('image.stem_medallion','every stem but 庚'),('image.stem_seal','庚, the one stem with a seal chip')],[14,15],singleton=True,note='centerSrc (JourneyStage.jsx:457 to 459). The door to the Day Master reading behind the seal (reading.dm.*).'),
  F('Wheel node: painted dot','image',['image.dot_sign'],[16],singleton=True,note='×5. The plate of each element is set in journey.css:71 (.node.n-{element}) as an embedded copy of the painted dot.'),
  F('Wheel node: element mark','icon',['icon.el'],[17],singleton=True,note='×5.'),
  F('Wheel node: share of the chart','derived',[PCT],[19],singleton=True,note='×5.'),
  F('Wheel node: role pip','icon',['icon.ar','metric.role.pole'],[20,23],singleton=True,note='×5. An arrow up to grow, an arrow down to release, a plain disc on the core, nothing on a kept energy (WheelMotion.jsx:181 to 186).'),
  F('Wheel node: role word','text.vocab',[ROLE],[18,25,26],singleton=True,note='×5, shown in the Relations view. WheelMotion.jsx:69 VERB.'),
  F('Wheel node: function name','text.vocab',[FN],[21,22],singleton=True,note='×5. fnNoun (JourneyStage.jsx:644). The census split off the word Mind.'),
  F('Wheel node: relation label','text.vocab',['tpl_cycle_line · relation_labels'],[24],singleton=True,note='×5, shown in the Relations view: more of you, feeds you, shapes you, you feed it, you shape it.'),
  F('Chart asks: energy ink dot','image',['image.dot_sign'],[34],singleton=True,note='×5 dots under Release and Grow, or under Keep on a Balanced chart (V5Views.jsx:94 to 101). An energy the chart does not hold is left out of Release.'),
  F('Chart asks: element mark on the dot','icon',['icon.el'],[35],singleton=True,note='×5.'),
  F('Chart asks: function name under the dot','text.vocab',[FN],[36,37],singleton=True,note='×5. The census split off the word Mind.'),
  F('Read count line','derived',[PROG],[39,40],note='"{done} of {n} read" and "{m} min left" or "All read" (V5Views.jsx:105). App state, not chart data.'),
  F('Circle tile: headline','text.template',['tpl_type · circle',('STEM.archetype_name','fills {Fuel} in the plural, or {Bond}'),(EL,'fills {El}')],[42],note='The form head, or the form balanced on a Balanced chart.'),
  F('Circle tile: plates','image',['image.stem_medallion',CS],[45],note='The two Fuel stems (none on a Balanced chart), the Bond stem and the reader\'s own stem as Mirror.'),
  F('Circle tile: names under the plates','text.vocab',['STEM.archetype_name',CS],[46,47],note='Fuel and Mirror in the plural with "The" cut, built in code (V5Views.jsx:144 to 146). The names of other stems come from STEM_CARD_DATA[stem].identity.archetypeName.'),
  F('Circle tile: foot question','text.template',['tpl_type · circle'],[48],note='The form cta. One line for every reader.'),
  F('Words note: condition chip','text.vocab',['CONDITION.term'],[57],singleton=True),
  F('Words note: condition mark','icon',['icon.ic-condition'],[60],singleton=True),
],fix_force=[43],labels_extra=['All read','Fuel'])
