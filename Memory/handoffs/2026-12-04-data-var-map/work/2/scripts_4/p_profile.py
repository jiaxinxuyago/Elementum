# The profile, the birth chart, the hour finder, the sign-in sheet and the recovery sheet.
from lib import P,F,N
from p_vars import EL,FN,DOM,PROG,INPUT,code,NIS
PS='components/dashboard/tabs/ProfileScreen.jsx'; CR='components/dashboard/ChartResonanceScreen.jsx'; AM='components/dashboard/AuthModal.jsx'

N('code.ProfileScreen.energy_current','text.vocab','Energy current of the Day Master (Inward / Yin, Forward / Yang)','POLARITY',2,
  code(PS,'line 64: energyCurrent'),
  'ProfileScreen.jsx:64: `chart.dayMaster.polarity === "yin" ? "Inward / Yin" : "Forward / Yang"`, drawn at :121 in the Birth Data card.',
  flags=['NOT_IN_STATION'],flag_note=NIS,notes='Two labels, by the polarity of the Day Master stem.')
N('derived.true_solar_time','derived','True solar time of the birth (the clock hour moved by the longitude)','NONE',0,
  code(PS,'line 67 to 74: tstStr'),
  'ProfileScreen.jsx:67 to 74 works it from birthData.hour and chart.meta.longitude and shows it only when the place is more than half a degree from 120°E and the hour is known.',
  notes='A free clock time. Never written.')
N('derived.account_email','derived','The email of the account, or the one just typed into the sign-in sheet','NONE',0,
  {'kind':'code','path':'store/authContext.jsx','key':'user.email'},
  'ProfileScreen.jsx:247 `Signed in as {user.email}`. AuthModal.jsx:97 `We sent a link to {email}` and :101 `If {email} has an account`. UpgradeModal.jsx:365 (the resume card) `Signed in as {user.email} ✓`.',
  notes='A free value. Never written.')
N('code.ChartResonanceScreen.HOURS','text.vocab','The twelve branch hours of the hour finder (sign, animal, clock window)','BRANCH',12,
  code(CR,'HOURS'),
  'ChartResonanceScreen.jsx:21 to 34 HOURS holds twelve rows: branch, animal, window, and the tags the answers score. The result page prints top.br (:146), `The {top.animal} Hour` (:148) and top.win (:150). The runner chips print h.br and h.animal (:161).',
  forms=3,form_axis='PART',flags=['NOT_IN_STATION'],flag_note={**NIS,'NEW_AXIS':'No folder in the station and no name in REA_01. This variable is keyed by it alone, so the class needs a home (the base lists it as a part only: disputes_4.md).'},
  notes='Three parts a branch hour: the character, the animal name, the clock window. 36 units. The animal names repeat code.yearSign.YEAR_ANIMAL, here as the names of the twelve double-hours.')
N('code.ChartResonanceScreen.ROUNDS','text.vocab','The three questions of the hour finder and their four answers each','TEMPLATED',1,
  code(CR,'ROUNDS'),
  'ChartResonanceScreen.jsx:37 to 56 ROUNDS: three questions, four options each. Drawn at :120 (the question) and :127 (the options). The same for every reader: the page changes with the step, not with the chart.',
  forms=15,flags=['NOT_IN_STATION'],flag_note=NIS,
  notes='15 units: 3 questions and 12 answers. Each answer carries tags that score the twelve hours. The census matched the answer Warmth to a function measure name. It is an answer option (QA2 note 1).')
N('code.ChartResonanceScreen.confNote','text.reading','How sure the hour finder is (three lines)','TEMPLATED',1,
  code(CR,'line 136 to 140: confNote'),
  'ChartResonanceScreen.jsx:136 to 140 holds three lines keyed high, moderate, approximate. resolve() (:58) sets the key from the margin between the two best scores.',
  forms=3,flags=['NOT_IN_STATION','SPECIAL_FAMILY'],
  flag_note={**NIS,'SPECIAL_FAMILY':'Keyed by a computed outcome of the answers (how far the best hour leads), not by a class of the chart.'},
  notes='Three forms of one line. The outcome is a fact of the answers, not of the chart, so it is not an archetype class. See disputes_4.md, judgement calls.')
N('code.ChartResonanceScreen.result_templates','text.template','Result page patterns of the hour finder (the runner chip, the add button)','TEMPLATED',1,
  code(CR,'line 161 and 165'),
  'ChartResonanceScreen.jsx:161 `also resonant · {branch} {animal}` (two chips) and :165 `Add this hour to my chart {(~)} →`, where (~) shows unless the outcome is high.',
  forms=2,flags=['NOT_IN_STATION'],flag_note=NIS,notes='Slots: the branch character and animal of a runner hour. The mark (~) by the outcome.')

SING='The reader’s own data, shown once.'
P('profile','route app-profile. The frame holds the header `Your Profile`.',[
 F('Birth data: date, time and true solar time','derived',[INPUT,('derived.true_solar_time','the True solar cell, when the place is known and off the standard meridian')],7,singleton=True,
   note=SING+' GridCell values, ProfileScreen.jsx:117 to 121. The time reads Unknown with no birth hour.'),
 F('Birth data: location','derived',[INPUT],8,singleton=True,note=SING+' The city the reader picked. It reads Beijing when none was picked (line 53).'),
 F('Birth data: energy current','text.vocab',['code.ProfileScreen.energy_current'],6,singleton=True,note=SING),
 F('Daily reading: delivery time','derived',[INPUT],14,note='`Off`, or `Delivered at {time}` once push is on for this device (ProfileScreen.jsx:170). The walk saw Off only.'),
 F('Signed in line: the account email','derived',['derived.account_email'],21,note='From code, not walked: `Signed in as {user.email}` (line 247), for a signed-in reader.'),
],fix=[4,9,11,17],labels=['Delivered at {time}','Signed in as {email}','Your chart uses an approximate hour.','Add your exact time →','Send me a preview →','Sending…','Sent — check your notifications ✓','Couldn’t send — try again →','Notifications are blocked for this site. Allow them in your browser settings, then try again.','This browser can’t receive notifications. On iPhone: add Elementum to your Home Screen first, then enable here.','Couldn’t enable notifications just now. Please try again.','Seeker · $9.99/mo'],
 note='The plan pill changes with the tier only (TIER_LABELS and TIER_PRICES, infra/pricing.js:10): a label. The three notices show by what the reader entered (no hour, an hour window, no confirmed place): labels. The Dev reset button shows on the dev build only.')

P('profile.chart','route app-pillars. `div.reading-fill` holds `div.bazi-chart`.',[
 F('Four pillars: stem and branch characters','derived',['derived.birth_chart'],[9,10],singleton=True,note='×4 pillars, two characters each (buildPillars, components/reading/pillars.js:23). The Hour pillar shows ？ when the hour is not known.'),
 F('Four pillars: element mark of each character','icon',['icon.el'],[11,12],singleton=True,note='×8. The element of the stem or branch (STEM_ELEM, BRANCH_ELEM).'),
 F('Four pillars: hidden stems','derived',['derived.birth_chart'],[17,18],singleton=True,note='One to three a branch (HIDDEN_STEMS). A fact of the branch, the same for every chart that holds it.'),
 F('Four pillars: element mark of each hidden stem','icon',['icon.el'],[19,20],singleton=True),
 F('Seat row: seat in Chinese','text.vocab',['POSITION.slot_zh'],25,singleton=True,note='×7 rows at most (five with no birth hour). Read from the code list SLOTS (content/positions.js:37), which repeats the station key.'),
 F('Seat row: seat name','text.vocab',['POSITION.term',('GOD.persona_name','the persona name the code joins in'),('code.positions.GATES','the gate name the code joins in')],24,singleton=True,note='One of 70 for each seat (resolvePositions, positionsResolve.js:32). The page does not read the station key: positionTerm (content/positions.js:47) builds `{persona} at or inside the {Gate}` and the station holds the same 70 names as its twin. See disputes_4.md.'),
 F('Seat row: seat name in Chinese','text.vocab',['POSITION.term_zh'],26,singleton=True,note='Built in code as `{god}在{seat}` (positionZh, content/positions.js:49). The station holds the same 70 as its twin.'),
 F('Seat row: parts of life the seat rules','text.vocab',['POSITION.domains'],[27,28],singleton=True,note='Two or three chips a seat, from POSITION_READINGS[id].domains (ruling 15: content). The census read them as plain domain names.'),
 F('Energy map: five shares','metric',['metric.element_share.percent','derived.percent_of_chart'],31,singleton=True,note='One bar in five parts and five percents (ReadingPillarChartCard.jsx:102 to 111), from ec.energies[].presence.'),
 F('Energy map: element mark of each share','icon',['icon.el'],32,singleton=True),
 F('Hour chip','text.template',['tpl_hour_chip · pattern'],29,note='Shown only with no birth hour. Written in JSX (ruling 21).'),
],fix=[21],labels=['The Hour pillar completes once your birth time is set.','Each seat of your chart is held by an energy, and each pairing has a name. Read each one in full on its energy’s page.'],
 drop_labels=['Each of the eight characters pairs with its element. The day stem is your Day Master. The Hour pillar completes once your birth time is set.','Each seat of your chart is held by an energy, and each pairing has a name. Read each one i'],
 note='The seven seats: GOD_POSITION 70. The page is the index of the seats. Their full readings are not opened from here.')

P('profile.hour.intro','route chart-resonance, phase intro: the eyebrow reads `Chart Resonance`.',[],labels=['Traditional readers recover an unknown birth hour by resonance — matching a person to the temperament of each 时辰 (two-hour period). A few honest answers narrow twelve possibilities to one. Take about two minutes.'],drop_labels=['Traditional readers recover an unknown birth hour by resonance — matching a person to the '],note='No data field. Every string is an interface label.')
P('profile.hour.question','route chart-resonance, phase rounds: the frame holds `{k} of 3`.',[
 F('Question','text.vocab',['code.ChartResonanceScreen.ROUNDS'],4,note='One of three, by the step.'),
 F('Answer options','text.vocab',['code.ChartResonanceScreen.ROUNDS'],[5,6],note='×4 buttons, by the step.'),
],fix=[3],marks={3:'{k} of 3'})
HR='The found hour is one of the twelve branch hours: resolve(), ChartResonanceScreen.jsx:58.'
P('profile.hour.result','route chart-resonance, phase result: the eyebrow reads `Your hour resonates with`.',[
 F('Found hour: branch character','text.vocab',['code.ChartResonanceScreen.HOURS'],4,note=HR),
 F('Found hour: name','text.vocab',['code.ChartResonanceScreen.HOURS'],5,note='`The {Animal} Hour`.'),
 F('Found hour: clock window','text.vocab',['code.ChartResonanceScreen.HOURS'],6),
 F('Confidence line','text.reading',['code.ChartResonanceScreen.confNote'],7,note='One of three lines.'),
 F('Runner chips','text.template',['code.ChartResonanceScreen.result_templates','code.ChartResonanceScreen.HOURS'],8,note='×2: the second and third best hours.'),
 F('Add this hour button','text.template',['code.ChartResonanceScreen.result_templates'],9,note='The mark (~) shows unless the outcome is high.'),
],labels=['The {Animal} Hour','also resonant · {branch} {Animal}','Add this hour to my chart →'],
 drop_labels=['巳','The Snake Hour','9–11am','A strong resonance, with a close second. Your hour stem will carry a ~ until confirmed.','also resonant · 丑 Ox','also resonant · 卯 Rabbit','Add this hour to my chart (~) →'],
 note='Ruling 25: the eight fields the census read as labels are data. The result ranges over BRANCH 12.')

P('profile.auth','the sign-in sheet: `div[role=dialog][aria-label="Sign in"]` over any page (AuthModal).',[
 F('Email in the confirm and reset lines','derived',['derived.account_email'],[21,23],note='From code, not walked: the address the reader just typed, inside two fixed sentences (AuthModal.jsx:97 and :101).'),
],fix=[1,2,3,6,9],labels=['Sign in','We sent a link to {email}. Open it to confirm your account. Opening it on this device signs you in.','If {email} has an account, a reset link is on its way. Open it on this device to set a new password.'],
 drop_labels=['We sent a link to ${email.trim() ||','If ${email.trim() ||'],
 note='A sheet of interface labels in six views: create account, sign in, confirm your email, forgot your password, check your email, and the two purchase forms. Nothing varies by the chart.')
P('profile.recovery','the recovery sheet: `div[role=dialog][aria-label="Set a new password"]` (PasswordRecoveryModal), opened by a reset link.',[],
 note='Not walked: read from the component. No data field. Every string is an interface label.')
