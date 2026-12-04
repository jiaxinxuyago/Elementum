# Ruling 24: the older year layout is a safety net. Five card shapes go to the obsolete list, one row each. almanac.year.old too.
from lib import OB,BYPAGE
AV='src/components/dashboard/almanac/AlmanacViews.jsx'
WHY=('AlmanacYearB2.jsx:101 draws this older layout (Fallback, AlmanacYearB1) when the picked year has no reading or the model fails. '
     'With the clock of today every year the switch offers has a reading, so no reader meets it. From 4 February 2027 the year before '
     '(the Fire Horse year in its lived form) and the year after (the Earth Monkey year) have none, and a Seeker or Advisor who picks one lands here. '
     'AlmanacYearB1 keeps its own switch state, so it opens on this year in the older layout. Picking the empty year again inside it falls through to AlmanacYearOld (line 530).')
def row(pid,shape,draws,vars_drawn,lines):
    OB({'id':pid,'what':'page','type':None,'axis':None,'count':None,'units':None,'words':None,
        'lives_in':AV+' · AlmanacYearB1, '+lines,'status':'old_design_only','retired':None,
        'why':WHY,'replaced_by':'almanac.year and its three readings (AlmanacYearB2.jsx)','flags':[],
        'card_shape':shape,'draws':draws,'draws_variables':vars_drawn,'raw_fields':len(BYPAGE.get(pid,{})),
        'for_the_owner':'A defect of the year switch to rule on (ruling 24). The need is on the year variables: one year sign and one lived form a year (JIAZI).'},[pid])
T=lambda *k: ['tpl_year · '+x for x in k]
row('almanac.year.fallback.page','the top of the page and the cards with no class of their own',
    'The back row, the year switch, the hero (the painting of the year, its ink dot, dates, name, three keywords and the lunar line), then the plain cards: where the year lands in eight parts of life, and for Advisor the months strip and the decade box.',
    ['derived.year_name','derived.date','image.year_sign','image.year_element','image.dot_sign','icon.el','metric.period_keywords.words']+T('lunar')+['metric.parts_of_life.level','icon.dom','code.positions.DOMAIN_TAXONOMY','code.AlmanacViews.CUE','icon.sign','metric.decade_strip.position','code.almanacResolve.ahead'],'lines 535 to 543, 550 and 564 to 567 (TopAreas at 336, Ribbon at 217)')
row('almanac.year.fallback.yr-sec','div.al-card.yr-sec, one card a section',
    'One card for each section of the year reading, about 25 of them: the line to keep with the lift meter and how the year feels, then what you are made of, the animal, the seasons, each reaction, part of life, landing, star and meeting, the turning points, the ten parts of the world sign and the reader’s own sign with its line.',
    T('title.mantra','mantra','title.feel','feel','title.makeup','makeup','title.animal','animal','title.seasons','seasons','title.react','react','title.domain','domain','title.land','land','title.star','star','title.meet','meet','title.turn','turn','title.world','world','worldname','title.hex','hexname','hex','title.hexline')+['metric.lift.step','code.almanacResolve.LIFT_WORD','metric.year_sign.figure','code.heluo.GRID','code.yearReactions.REACTION_ID','code.almanac.BOND_KIND','code.stars.STARS'],'lines 532, 545 to 549, 551 and 555 to 563')
row('almanac.year.fallback.yr-close','div.al-card.yr-close','The closing line of the year on a card of its own.',T('closing'),'line 552')
row('almanac.year.fallback.lock','div.al-card.al-lock.yr-tease','A lock card: the heading The year’s two signs, the teaser for Advisor and one button. Seeker only. Free would see the teaser for Seeker in the same shape.',T('tease'),'lines 553, 554 and 558')
row('almanac.year.fallback.behind','div.al-card.al-behind','The last card: Behind this reading, with the door to the Codex entry on decades and years. Labels only.',[],'lines 568 to 569')
OB({'id':'almanac.year.old','what':'page','type':None,'axis':None,'count':None,'units':None,'words':None,
    'lives_in':AV+' · AlmanacYearOld, lines 578 to 602','status':'old_design_only','retired':None,
    'why':'The year page before the year reading was written: the Almanac hero and, for Advisor, the energy card, the landing card, eight parts of life, the months and the decade. Free and Seeker see one lock line. With the design switch on it shows only as the last fallback: AlmanacYearB1 (line 530) hands over to it when the picked year has no reading. The census met it for a date before 3 February 2026.',
    'replaced_by':'almanac.year and its three readings (AlmanacYearB2.jsx)','flags':[],
    'card_shape':'the whole page','draws':'The hero with the period headline of the year, then for Advisor the energy card, the landing card, eight domain bars, the months strip and the decade box. A lock line for the other tiers.',
    'draws_variables':['tpl_almanac · TEMPLATED · head','tpl_chapters · ENERGY · year','tpl_chapters · TEMPLATED · land','tpl_depth · GOD · year_domain','metric.parts_of_life.level','metric.decade_strip.position'],
    'raw_fields':13,'for_the_owner':'Reached only through two fallbacks in a row. Listed for reference.'},[])
