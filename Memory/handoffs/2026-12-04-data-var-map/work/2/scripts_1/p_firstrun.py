from lib import *
N('derived.reader_input','derived','What the reader typed or picked (birth year, month, day, hour, city, delivery time)','NONE',0,
  {'kind':'code','path':'store/chartContext.jsx','key':'birthData'},
  'components/onboarding/OnboardingSteps.jsx: each step holds its pick in useState and writes it with updateBirthData (Step1_Year line 37, Step2_Month 82, Step3_Day 126, Step4_Hour 173, Step5_Location 445, Step7A_NotifyTime 1149). Nothing is written for it.',
  notes='A free value, never written. The picker shows the whole range and the reader picks one.')
N('derived.place_search','derived','City matches from the place search (name, region and country)','NONE',0,
  {'kind':'code','path':'services/geocoding.js','key':'searchCities'},
  'components/onboarding/OnboardingSteps.jsx:498 calls searchCities(q, {count: 5}) and line 678 joins admin1 and country with a middle dot.',
  notes='From an outside place search. Never written.')
INP='derived.reader_input'
P('firstrun.loading','route loading (the screen state of App.jsx, FLOW line 260). __goto(\'loading\')',[
  F('Five element signs, turning','icon',['icon.el'],[2],note='All five are drawn for every reader and each takes the front in turn (LoadingScreen.jsx ELS, line 42). Not picked by the chart.'),
])
P('firstrun.welcome','route welcome (App.jsx line 528). The block div.welcome-tagline holds the plates',[
  F('Day Master plate, one of ten in turn','image',['image.stem_medallion'],[2],note='All ten plates cross-fade for every reader (WelcomeScreen.jsx WelcomePlates, line 20). Not picked by the chart.'),
  F('Day Master name under the plate','text.vocab',['STEM.archetype_name'],[3],note='The ten names are typed again in WelcomeScreen.jsx WELCOME_PLATES (line 19), a code copy of the station names. All ten show in turn for every reader.'),
],labels_extra=['Continue as {email}','Your elemental energy, read from the moment you were born. (switch off)'])
def step(pid,route,fields,**k):
    P(pid,f'route {route} (App.jsx FLOW line 249 to 260). __goto(\'{route}\')',fields,**k)
step('firstrun.step1','step1',[F('Year wheel: the year picked','derived',[INP],[7],note='The reader\'s own input, 1 of about 100 years.')])
step('firstrun.step2','step2',[F('Month wheel: the month picked','derived',[INP],[8,9],note='The reader\'s own input, 1 of 12 month names (OnboardingSteps.jsx:84). The census split the wheel in two rows by what the walk picked.')])
step('firstrun.step3','step3',[F('Day wheel: the day picked','derived',[INP],[8],note='The reader\'s own input, 1 to 31.')])
step('firstrun.step4','step4',[F('Hour wheel: the hour picked','derived',[INP],[8],note='The reader\'s own input, 00:00 to 23:00 (OnboardingSteps.jsx:181).')])
step('firstrun.step4a','step4a',[
  F('Hour window tile: element sign','icon',['icon.inline-el'],[7],note='Six fixed tiles, each with the sign of its element: late night water, early morning and morning wood, midday fire, afternoon metal, evening earth (OnboardingSteps.jsx:281 to 288, ElementSign at line 321). The same for every reader. Not picked by the chart.'),
])
step('firstrun.step5','step5',[
  F('City box: what the reader typed','derived',[INP],[7]),
  F('City matches: name, region and country','derived',['derived.place_search'],[11,12],note='Up to five rows from the place search.'),
],labels_extra=['Clock time drifts from the sun by up to sixteen minutes. We’ll use your city’s true longitude to place your chart precisely.'])
step('firstrun.step6','step6',[],marks_names={2:'Taichi mark, whole (fixed)'})
step('firstrun.step6a','step6a',[])
step('firstrun.step7','step7',[])
step('firstrun.step7a','step7a',[
  F('Delivery time: the time picked','derived',[INP],[4,8],note='The reader\'s own input: the hour and minute wheels and the time written out above them.'),
])
