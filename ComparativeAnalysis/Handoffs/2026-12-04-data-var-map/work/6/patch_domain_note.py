# The final check, finding 1: a content session wrote tpl_domains · domain_note on the evening of 2026-12-04,
# after the map was counted. The code reads it first for the closing note of a part of life.
# Adds the variable and binds the three "Closing note" fields to it. Run once, from the repo root.
import json,copy
vp='Reading/Database/datamap/variables.json'; pp='Reading/Database/datamap/pages.json'
rawv=open(vp,encoding='utf-8').read(); V=json.loads(rawv); rawp=open(pp,encoding='utf-8').read(); P=json.loads(rawp)
vs=V['variables']; ids=[v['id'] for v in vs]; NEW='tpl_domains · domain_note'
order=[p['id'] for p in P['pages']]
if NEW not in ids:
    w=copy.deepcopy(next(v for v in vs if v['id']=='tpl_domains · domain_waiting'))
    for k in ('to_write','to_write_note'): w.pop(k,None)
    w.update({'id':NEW,'name':'Closing note of a part of life','shown_as':'DOMAIN × 8','units':10,
      'units_reason':'Units 10, not 8: one line for each of the 8 parts of life for what lies ahead, and two more for Love by the age of the reader (before 35, from 35).',
      'written':10,'source':{'kind':'station','path':'TEMPLATED/tpl_domains.json','key':'candidates.domain_note'},
      'pages':[x for x in order if x in ('guidance.domain.how','guidance.domain.seats','guidance.domain.locked')],
      'notes':'Units 10, not 8: one line for each of the 8 parts of life for what lies ahead, and two more for Love by the age of the reader. Written on 2026-12-04, after the map was counted (the final check, finding 1). The code reads these lines first and falls back to the sentences of code.domainsResolve.notes (components/reading/domainsResolve.js:182 to 189).',
      'reader':['components/reading/domainsResolve.js'],'station_units':10})
    i=max(k for k,v in enumerate(vs) if v['id'].startswith('tpl_domains · '))
    vs.insert(i+1,w)
n=0
for p in P['pages']:
    for f in p['fields']:
        if f['field']=='Closing note' and any(b['var']=='code.domainsResolve.notes' for b in f['vars']) and not any(b['var']==NEW for b in f['vars']):
            f['vars'].insert(0,{'var':NEW,'type':'text.reading','axis':'DOMAIN','count':8,'flags':['NEW_AXIS'],'when':'the station line of the part of life, where one is written'})
            for b in f['vars'][1:]:
                if b['var']=='code.domainsResolve.notes': b['when']='the notes still built in code (the birth hour not known, and the fallbacks)'
            if 'type' in f: f['type']='text.reading'
            f['note']=(f.get('note','')+' The station line is read first (tpl_domains · domain_note, since 2026-12-04).').strip(); n+=1
open(vp,'w',encoding='utf-8').write(json.dumps(V,ensure_ascii=False,indent=2)+('\n' if rawv.endswith('\n') else ''))
open(pp,'w',encoding='utf-8').write(json.dumps(P,ensure_ascii=False,indent=2)+('\n' if rawp.endswith('\n') else ''))
print('variable added, fields bound:',n)
