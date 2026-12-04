#!/usr/bin/env python3
"""Re-check of Phase 2 (QA2): each item of QA.md, rulings 54 to 61 and the five director's notes, tested on the files. Reads only."""
import json,os,re,collections,random
H=os.path.dirname(os.path.abspath(__file__))+'/..'; OLD='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/old-map/'
L=lambda p: json.load(open(p,encoding='utf-8'))
AJ=L(H+'/datamap/axes.json'); A={a['id']:a for a in AJ['axes']}; VJ=L(H+'/datamap/variables.json'); V={v['id']:v for v in VJ['variables']}
PJ=L(H+'/datamap/pages.json'); P={p['id']:p for p in PJ['pages']}; O={o['id']:o for o in L(H+'/datamap/obsolete.json')['obsolete']}
def F(pid,name): return next((f for f in P[pid]['fields'] if f['field']==name),None)
def say(k,ok,msg=''): print(('DONE   ' if ok else 'NOT    ')+k+(' | '+msg if msg else ''))
# B1
a=F('guidance.mentor','Conversation: your messages'); b=F('guidance.mentor',"Conversation: the Mentor's answers")
say('B1',a and a['from']=='free' and b and b['from']=='advisor' and b['locked_for']==['free','seeker'],f"{a and a['from']} / {b and (b['from'],b['locked_for'])}")
# B2
rows=[('guidance.chapters.sections','Lock line of the years','seeker'),('guidance.chapters.years','This decade favours: lean into and over','advisor'),('guidance.chapters.years','This decade favours: part-of-life mark','advisor'),('almanac.year.zodiac.meetings','Back row: year name','seeker'),('almanac.year.zodiac.meetings','Page count and minutes','seeker')]
say('B2',all(F(p,f) and F(p,f)['from']==t for p,f,t in rows),str([(F(p,f) or {}).get('from') for p,f,t in rows]))
# S1 signals
SF={s['id']:s['test'] for s in L(H+'/qa/signals_fix.json')['signals']}
bad=[p for p in P if P[p]['signal'].get('test')!=SF.get(p)]
say('S1 signal.test equals the tested file on every page',not bad and len(SF)==len(P),f"{len(P)-len(bad)} of {len(P)} equal. differ: {bad[:8]}")
gj=[p for p in P if re.match(r'guidance\.(blueprint|chapters|domain|domains|stars)',p)]
say('S1 route null on the Guidance journey pages',all(P[p]['signal']['route'] is None for p in gj),f"{len(gj)} pages, with a route: {[p for p in gj if P[p]['signal']['route']][:6]}")
yr=[p for p in P if p.startswith('almanac.year.')]
say('S1 reader on the year reader pages',all(re.match(r'almanac-year-\{which\}-(energy|zodiac|measures)$',P[p]['signal']['reader'] or '') and P[p]['signal']['reader'].endswith(p.split('.')[2]) for p in yr),f"{len(yr)} pages. almanac.year reader: {P['almanac.year']['signal']['reader']}. sample: {P['almanac.year.zodiac.turns']['signal']['reader']}")
# S2
d=V['tpl_chapters · ENERGY · decade']; l=V['tpl_chapters · TEMPLATED · land']
say('S2',(d['forms'],d['alternates'],d['units'],d['form_axis'])==(9,2,130,'TENSE') and (l['forms'],l['alternates'],l['units'],l['form_axis'])==(3,2,60,'TENSE'),f"decade {d['forms']},{d['alternates']},{d['units']},{d['form_axis']} land {l['forms']},{l['alternates']},{l['units']},{l['form_axis']}")
# S3 / ruling 55
five=['ELEMENT_GOD_DIRECTION','ELEMENT_PAIR_CARRY_STATE','GOD_DOMAIN_PERIOD_SIDE','GOD_POSITION_DOMAIN','TG_PAIRING_DOMAIN']
say('S3 / ruling 55',all('NEW_AXIS' in A[x]['flags'] and A[x].get('new_axis_tier') in ('to_home','to_write') and A[x]['station_folder'] for x in five),str([(x,A[x].get('new_axis_tier'),A[x]['station_folder']) for x in five]))
# S4 / ruling 56
ps=A['PERIOD_SIDE']; FOUND=open(H+'/FOUND_ON_THE_WAY.md',encoding='utf-8').read()
say('S4 / ruling 56 basis',('heavy when' in ps['basis'] and 'helping otherwise' in ps['basis']) and 'any other is heavy' not in ps['basis']+ps['count_source'],ps['basis'][:150]+' || '+ps['count_source'][:170])
say('S4 found row (Balanced own element)',bool(re.search(r'Balanced.*(heavy|helping)|domainsResolve\.js:?\s*77',FOUND)),'')
# S5
e=V['code.journeyData.EL_HZ']['source']
say('S5 source.also',any('EnergyJourney' in x for x in e.get('also',[])) and any('RunSequence' in x for x in e.get('also',[])),str(e.get('also')))
say('S5 found row','HAN' in FOUND,'')
# S6 / ruling 54
lo=['free','seeker','advisor']; n=0; ex=[]
for p in P.values():
    for f in p['fields']:
        for t in f['locked_for']:
            if t not in p['tiers']: n+=1; ex.append(p['id'])
cx=[F(p,'Entry explanation') for p in ('codex.hub','codex.entry')]
say('S6 / ruling 54 locked_for inside the page tiers',n==0,f"{n} fields name a tier the page does not list {sorted(set(ex))[:5]}")
say('S6 Codex note',all(c and ('three' in (c.get('note') or '').lower() or 'Seeker' in (c.get('note') or '')) for c in cx),str([(c['from'],c['locked_for'],(c.get('note') or '')[-150:]) for c in cx if c][:1]))
# S7
f1=F('almanac.year.energy.signs','World’s sign: part heading'); f2=F('almanac.year.energy.signs','World’s sign: part paragraph')
w=' '.join((e.get('when') or '') for f in (f1,f2) for e in f['vars'])
say('S7','Seeker and Advisor' not in w and 'Advisor' in w,w[:200])
# S8 / ruling 59
out=[]
fam=lambda t:'text' if t.startswith('text') else t
for p in P.values():
    for f in p['fields']:
        if fam(f['type']) not in {fam(V[e['var']]['type']) for e in f['vars']}: out.append(p['id']+' · '+f['field'])
q=[(pid,[x for x in (P[pid].get('fixed') or {}).get('labels',[]) if '{name}' in x][:2]) for pid in ('compat.add.current','compat.add.date','compat.add.gender','compat.add.hour')]
say('S8 no field whose type is the type of none of its variables',not out,str(out[:4]))
say('S8 / ruling 59 question lines in fixed.labels with {name}',all(x[1] for x in q),str(q)[:330])
# N1 / ruling 57
tw={i:(V[i].get('to_write'),V[i]['count']) for i in ['tpl_codex_tests · root','tpl_codex_tests · allies','tpl_depth · TEMPLATED · rescue','tpl_almanac · STAR · day','code.AlmanacViews.CODEX_NOTE','tpl_year · lived.animal']}
say('N1 / ruling 57 to_write',tw['tpl_codex_tests · root'][0]==2 and tw['tpl_codex_tests · allies'][0]==2 and tw['tpl_depth · TEMPLATED · rescue'][0]==4 and tw['tpl_almanac · STAR · day'][0]==5 and tw['code.AlmanacViews.CODEX_NOTE'][0]==4,str(tw))
# N2 / ruling 58
he=[i for i,o in O.items() if o['status']=='held_empty']
say('N2 / ruling 58 held_empty',set(he)=={'ELEMENT_GOD.k2_card','POSITION.life_chapter','STEM.who','STEM.energy_faces','tpl_pattern_conclusion · pattern','tpl_pattern_conclusion · clauses','tpl_presence_frames · pattern','tpl_presence_frames · clauses'} and all((O[i].get('units') or 0)==0 for i in he),str(len(he)))
say('N3 lived.animal line',bool(V['tpl_year · lived.animal'].get('to_write') or 'unreach' in (V['tpl_year · lived.animal'].get('notes') or '')),str((V['tpl_year · lived.animal'].get('to_write'),(V['tpl_year · lived.animal'].get('to_write_note') or '')[:120])))
say('N9 bars note names the four parts',all(x in (V['FUNCTION_METRICS.bars'].get('notes','')+V['FUNCTION_METRICS.bars'].get('units_reason','')) for x in ('15','10')) and 'persona' in (V['FUNCTION_METRICS.bars'].get('notes','')+V['FUNCTION_METRICS.bars'].get('units_reason','')).lower(),(V['FUNCTION_METRICS.bars'].get('units_reason') or V['FUNCTION_METRICS.bars'].get('notes'))[:200])
FL=open(H+'/FLAGS.md',encoding='utf-8').read()
m=re.search(r'[^\n]*MEASURES\.day_line[^\n]*alternat[^\n]*|[^\n]*alternat[^\n]*day[^\n]*',FL[FL.find('## 6.'):])
say('N11 line in FLAGS section 6',bool(m),(m.group(0)[:200] if m else ''))
say('N12 / ruling 60 alias rows',('BAND' not in A and 'PAIRING_RULE' not in A and AJ['aliases'].get('BAND',{}).get('axis')=='CONDITION' and AJ['aliases'].get('PAIRING_RULE',{}).get('axis')=='TG_PAIRING'),'')
say('twin key on tpl_hour_chip',bool(V['tpl_hour_chip · pattern']['source'].get('twin')),str(V['tpl_hour_chip · pattern']['source'].get('twin')))
# ruling 61
tb=P['app.tabbar']
say('ruling 61 app.tabbar overlay',tb.get('overlay') is True and tb['kind']=='utility',str((tb.get('overlay'),tb['kind'])))
say('app.error tiers',P['app.error']['tiers']==['free','seeker','advisor'],str(P['app.error']['tiers']))
# director's notes
bad1=[]; nb=0
for p in P.values():
    for f in p['fields']:
        un=set()
        for e in f['vars']:
            nb+=1; v=V[e['var']]; want=set(v['flags'])-{'AXIS_CHANGED'}
            if set(e.get('flags',['?']))!=want: bad1.append((p['id'],f['field'],e['var'],e.get('flags'),sorted(want)))
            if 'type' not in e or fam(e['type'])!=fam(v['type']): bad1.append((p['id'],f['field'],e['var'],'type',e.get('type'),v['type']))
            un|=set(e.get('flags',[]))
        if set(f['flags'])!=un: bad1.append((p['id'],f['field'],'union',f['flags'],sorted(un)))
        if f['vars'] and f['type']!=f['vars'][0].get('type'): bad1.append((p['id'],f['field'],'field type is not the type of its first binding',f['type'],f['vars'][0].get('type')))
say('director 1 flags and type on each binding (all %d bindings)'%nb,not bad1,f"{len(bad1)} off: {bad1[:4]}")
# variable flags = own + axis flags (carry)
bad=[v['id'] for v in V.values() if not set(A[v['axis']]['flags'])<=set(v['flags'])]
say('variable carries the flags of its axis',not bad,str(bad[:5]))
say('director 2 AXIS_CHANGED off the fields',not any('AXIS_CHANGED' in f['flags'] or any('AXIS_CHANGED' in e.get('flags',[]) for e in f['vars']) for p in P.values() for f in p['fields']),'')
say('director 3 NONE × 0 stays in the source','NONE' in A and A['NONE']['count']==0 and all(e['count']==0 for p in P.values() for f in p['fields'] for e in f['vars'] if e['axis']=='NONE'),str(A['NONE'].get('display_as') or A['NONE'].get('note') or '')[:120])
sd=V['tpl_almanac · STAR · day']
say('director 4 STAR day',sd.get('to_write')==5 and bool(sd.get('to_write_note')),(sd.get('to_write_note') or '')[:260])
say('director 5 run_line dormant and on the found list',V['CONDITION.run_line']['status']=='dormant' and 'run_line' in FOUND,'')
random.seed(7); allb=[(p['id'],f['field'],e) for p in P.values() for f in p['fields'] for e in f['vars']]
print('sample of 30 bindings: page · field · var | type | flags | flags of the variable less AXIS_CHANGED | flags of its axis')
for pid,fn,e in random.sample(allb,30):
    v=V[e['var']]; print('   ',pid,'·',fn[:34],'·',e['var'][:38],'|',e['type'],'(var',v['type']+')','|',e['flags'],'|',sorted(set(v['flags'])-{'AXIS_CHANGED'}),'|',A[v['axis']]['flags'], 'OK' if set(e['flags'])==set(v['flags'])-{'AXIS_CHANGED'} and set(A[v['axis']]['flags'])-{'AXIS_CHANGED'}<=set(e['flags']) else 'OFF')
