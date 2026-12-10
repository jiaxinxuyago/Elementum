#!/usr/bin/env python3
"""Writes signals_fix.json: one working signal a page, in a form a script can apply. preds.js reads this same file in the page, so what is tested is what is written.
Keys of `test`, all of which must hold: hash (the route), screen (window.__journeyScreen), reader (a regex on data-leaf of the card reader on screen),
visible (a CSS selector with a match on screen), absent (selectors with no match on screen), text {sel, re}, no_text [{sel, re}], guide (a regex on the part guide of the reader),
no_guide (no part guide on screen), tab and no_tab (a regex on the chosen tab of a domain page, read from the DOM whether it is on screen or not).
"On screen" leaves out an inactive journey screen (.jscreen:not(.active)) and a card the reader has turned off ([data-lf-off])."""
import json,os
H=os.path.dirname(os.path.abspath(__file__))
P=[p['id'] for p in json.load(open(H+'/../datamap/pages.json'))['pages']]
S={}
def put(i,**t): S[i]=t
OV=['.rvl-overlay','.mg-fr']
for s in ['loading','step1','step2','step3','step4','step4a','step5','step6','step6a','step7','step7a','welcome']: put('firstrun.'+s,hash=s)
put('revelation.naming',visible='.rvl-overlay',absent=['.mg-fr'])
for k in ['who','model','cond','energy','rx']: put('revelation.story.'+k,visible='.mg-fr.t-'+k)
put('reading.catalogue',screen='catalogue',visible='.jscreen.active[data-screen="catalogue"] .v5-hub',absent=OV+['.mg-sheetwrap.wm-on','.scov','.wordpop.open','[role="dialog"][aria-label="Upgrade"]'])
put('reading.share',visible='div.scov'); put('reading.sheet',visible='div.mg-sheetwrap.wm-on'); put('reading.wordsheet',visible='div.wordpop.open')
put('reading.energy',screen='element',visible='.ej-tile-energy',absent=OV)
for k,sel in [('head','.dmp-head'),('sign','.dmp-signcard'),('five','.dmp-five'),('type','.dmp-typecard'),('edge','.dmp-inked:not(.dmp-signcard)'),('claims','ul.dmp-claims'),('run','.dmp-sec:not(.dmp-typecard) > .dmp-doors')]: put('reading.daymaster.'+k,screen='daymaster',visible=sel,absent=OV)
for k,sel in [('who','section.dmr-p1'),('core','section.dmr-p2'),('run','section.dmr-p3'),('condition','section.dmr-p4'),('energies','section.dmr-p5, section.dmr-p6')]: put('reading.dm.'+k,screen='run',reader='^run$',visible=sel,absent=OV)
for k,sel in [('open','section.fnp-page > .fnp-open'),('keywords','section.fnp-kwpage'),('measures','section.fnp-measures'),('remedy','section.fnp-measures + section.fnp-remedy'),('where','section.fnp-remedy + section.fnp-remedy')]: put('reading.energy.fn.'+k,reader='^fn-(wood|fire|earth|metal|water)$',visible=sel)
for k,sel in [('nature','section.enp-page:not(.enp-hold):not(.enp-why)'),('hold','section.enp-hold'),('why','section.enp-why')]: put('reading.energy.own.'+k,reader='^en-(wood|fire|earth|metal|water)$',visible=sel)
put('guidance.hub',visible='div.gh',absent=['[role="dialog"][aria-label="Upgrade"]'])
put('guidance.domains',screen='domains',visible='div.dp-scrolls',absent=OV)
put('guidance.mentor',hash='app-consultant')
EY='.dpp-page .fit-top .paper-ey'
put('guidance.blueprint.open',reader='^blueprint$',visible='.dpp-page.dpp-bpopen')
for k,re in [('structure','Your structure'),('runs','runs on'),('season','season asks'),('seen','·\\s*Seen'),('unseen','Unseen'),('pairings','Pairings')]: put('guidance.blueprint.'+k,reader='^blueprint$',absent=['.dpp-page.dpp-bpopen'],text={'sel':EY,'re':re})
C='.dpp-page '
put('guidance.chapters.open',reader='^chapters$',visible='.dpp-page.lc-open')
put('guidance.chapters.close',reader='^chapters$',visible='.dpp-page.lc-pg.fit-closing')
put('guidance.chapters.gap',reader='^chapters$',visible='.dpp-chapters .dpp-page .dp-gaprow',absent=['.dpp-page.fit-closing'])
G=['.dpp-chapters .dpp-page .dp-gaprow']
put('guidance.chapters.chapter',reader='^chapters$',visible=C+'.lc-ehead',absent=G)
put('guidance.chapters.board',reader='^chapters$',visible=C+'.lc-board',absent=G+[C+'.lc-ehead'])
put('guidance.chapters.decade',reader='^chapters$',visible=C+'.lc-dec',absent=G+[C+'.lc-ehead',C+'.lc-board'])
put('guidance.chapters.years',reader='^chapters$',visible=C+'.lc-years',absent=G+[C+'.lc-ehead',C+'.lc-board',C+'.lc-dec'])
put('guidance.chapters.sections',reader='^chapters$',visible='.dpp-page .lc-sec, .dpp-page .lc-line',absent=G+['.dpp-page.lc-open','.dpp-page.fit-closing',C+'.lc-ehead',C+'.lc-board',C+'.lc-dec',C+'.lc-years'])
D='^domain-(Career|Wealth|Love|Family|Health|Mind|Social|Growth)$'; DO='.dpp-page.dpp-open'; DL='.dpp-page .dpp-lock'
put('guidance.domain.open',reader=D,visible=DO)
put('guidance.domain.locked',reader=D,visible=DL,absent=[DO])
put('guidance.domain.decade',reader=D,absent=[DO,DL],tab='decade')
put('guidance.domain.year',reader=D,absent=[DO,DL],tab='year')
put('guidance.domain.how',reader=D,absent=[DO,DL],no_tab='decade|year',text={'sel':EY,'re':'^How you are'})
put('guidance.domain.seats',reader=D,absent=[DO,DL],no_tab='decade|year',no_text=[{'sel':EY,'re':'^How you are'}])
put('guidance.stars.open',reader='^stars$',visible='.dpp-stars .dpp-page.dpp-open')
put('guidance.stars.close',reader='^stars$',visible='.dpp-page.dpp-starpage.fit-closing')
put('guidance.stars.years',reader='^stars$',visible='.dpp-page.dpp-starpage.years:not(.fit-closing)')
put('guidance.stars.guests',reader='^stars$',visible='.dpp-page.dpp-starpage.help:not(.fit-closing), .dpp-page.dpp-starpage.test:not(.fit-closing), .dpp-page.dpp-starpage.come:not(.fit-closing)')
put('codex.hub',hash='app-codex'); put('codex.entry',hash='app-codex',visible='[data-codex] .mo-in')
put('almanac.hub',visible='main.al.ahb'); put('almanac.day',visible='main.al.adb.adb-cat:not(.amb)'); put('almanac.month',visible='main.al.adb.amb.adb-cat')
A='section.alp '; DS='^almanac-day-sits-'; DC='^almanac-day-cond-'; MS='^almanac-month-sits-'; ML='^almanac-month-lands-'
put('almanac.day.sits.open',reader=DS,visible=A+'.adb-flow')
put('almanac.day.sits.lands',reader=DS,visible=A+'.al-top2, '+A+'p.al-also')
put('almanac.day.sits.week',reader=DS,visible=A+'.al-signs, '+A+'.alp-sec > .al-list')
put('almanac.day.sits.behind',reader=DS,visible=A+'.al-card.al-behind',absent=[A+'.al-signs',A+'.alp-sec > .al-list'])
for k,w in [('energy','w1'),('land','w2'),('five','w3')]:
    put('almanac.day.sits.work.'+k,reader=DS,visible=A+'.alp-work.'+w); put('almanac.month.sits.work.'+k,reader=MS,visible=A+'.alp-work.'+w)
put('almanac.day.cond.open',reader=DC,visible=A+'.adb-bars'); put('almanac.day.cond.measures',reader=DC,visible=A+'.adb-m')
put('almanac.day.cond.behind',reader=DC,visible=A+'.al-behind:not(.al-card)',absent=[A+'.adb-m'])
put('almanac.day.cond.why.1',reader=DC,visible=A+'.adb-why .paper-ey'); put('almanac.day.cond.why.2',reader=DC,visible=A+'.adb-why',absent=[A+'.adb-why .paper-ey'])
put('almanac.month.sits.open',reader=MS,visible=A+'img.amb-art')
put('almanac.month.sits.behind',reader=MS,visible=A+'.al-card.al-behind, '+A+'.alp-sec > .al-list',absent=[A+'img.amb-art'])
put('almanac.month.lands.open',reader=ML,visible=A+'.amb-bars'); put('almanac.month.lands.domains',reader=ML,visible=A+'.amb-part')
put('almanac.year',visible='main.al.yc',absent=['main.al.yc .lf'])
YE='^almanac-year-(before|now|after)-energy$'; YZ='^almanac-year-(before|now|after)-zodiac$'; YM='^almanac-year-(before|now|after)-measures$'
put('almanac.year.energy.open',reader=YE,visible='.alp-sec > .yc-openrow')
for k,re in [('portrait','portrait'),('reactions','reaction'),('close','close'),('signs','sign')]: put('almanac.year.energy.'+k,reader=YE,guide=re)
put('almanac.year.zodiac.open',reader=YZ,visible='.alp-sec .yc-art',no_guide=True)
put('almanac.year.zodiac.animal',reader=YZ,guide='animal'); put('almanac.year.zodiac.stars',reader=YZ,guide='star'); put('almanac.year.zodiac.meetings',reader=YZ,guide='meeting')
put('almanac.year.zodiac.turns',reader=YZ,guide='^(the )?turning'); put('almanac.year.zodiac.months',reader=YZ,guide='month')
put('almanac.year.measures.open',reader=YM,visible='.alp-sec .yc-sixbox',no_guide=True); put('almanac.year.measures.domain',reader=YM,visible='.alp-guide')
for ph in ['name','date','hour','hourwindow','gender','current']: put('compat.add.'+ph,visible=f'div.cfb[data-phase="{ph}"]',absent=['.cfb-ask[role="dialog"]'])
put('compat.add.leave',visible='.cfb-ask[role="dialog"]'); put('compat.door',visible='main.cmp.cmp-door'); put('compat.reveal',visible='main.cmp.cmp-cat')
put('compat.fit.open',reader='^compat-fit$',visible='section.cmp-leaf:not(.cmp-leaf-read)'); put('compat.fit.reading',reader='^compat-fit$',visible='section.cmp-leaf.cmp-leaf-read')
put('compat.meas.open',reader='^compat-meas$',visible='section.cmp-leaf .cmp-bars'); put('compat.meas.measure',reader='^compat-meas$',visible='section.cmp-leaf .cmp-measures')
put('compat.meas.behind',reader='^compat-meas$',visible='section.cmp-leaf .cmp-behind',absent=['section.cmp-leaf .cmp-measures'])
put('profile',hash='app-profile',absent=['[role="dialog"]']); put('profile.auth',visible='div[role="dialog"][aria-label="Sign in"]'); put('profile.recovery',visible='div[role="dialog"][aria-label="Set a new password"]')
put('profile.chart',hash='app-pillars')
R={'sel':'.el-frame','re':'Your hour resonates with'}; Q={'sel':'.el-frame','re':'[123] of 3'}
put('profile.hour.result',hash='chart-resonance',text=R); put('profile.hour.question',hash='chart-resonance',text=Q,no_text=[R]); put('profile.hour.intro',hash='chart-resonance',no_text=[R,Q])
put('upgrade.sheet',visible='div[role="dialog"][aria-label="Upgrade"]')
put('upgrade.ceremony',text={'sel':'body','re':'Your reading has been unsealed\\.'}); put('upgrade.welcome',text={'sel':'body','re':'Welcome back, '})
put('app.error',text={'sel':'body','re':'A small adjustment'}); put('app.tabbar',visible='nav.tabbar')
miss=[p for p in P if p not in S]; extra=[s for s in S if s not in P]
json.dump({'note':__doc__,'signals':[{'id':p,'test':S[p]} for p in P if p in S]},open(H+'/signals_fix.json','w'),ensure_ascii=False,indent=1)
print('pages',len(P),'signals',len(S),'missing',miss,'extra',extra)
