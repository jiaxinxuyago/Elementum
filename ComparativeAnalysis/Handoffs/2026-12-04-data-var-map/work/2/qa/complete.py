#!/usr/bin/env python3
"""QA check 4: completeness. Raw census in the trace, base and proposed variables in the map, 1b registry and unit families placed."""
import json,collections,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
L=lambda p: json.load(open(H+'/'+p,encoding='utf-8'))
VJ=L('datamap/variables.json'); V={v['id']:v for v in VJ['variables']}; K={k['id']:k for k in VJ['keys']}
O={o['id']:o for o in L('datamap/obsolete.json')['obsolete']}
P={p['id']:p for p in L('datamap/pages.json')['pages']}
D=L('merge/decisions.json'); RM=L('remap.json')
alias={}
for v in V.values():
    for a in v.get('aliases',[]): alias[a]=v['id']
folds={f['drop']:f['keep'] for f in D['folds']}
splits={s['parent']:[c['id'] for c in s['children']] for s in D['splits']}
remapv={r['old']:r for r in RM.get('variables',[])}
def place(i):
    if i in V: return 'var'
    if i in K: return 'key'
    if i in O: return 'obsolete'
    if i in alias: return 'alias->'+alias[i]
    if i in folds: return 'fold->'+folds[i]
    if i in splits: return 'split'
    if i in remapv: return 'remap'
    return None
# 1 raw census
RAW=L('../1a/fields_raw.json')['fields']; T=L('trace.json')['trace']
rk=collections.Counter((r['page'],r['ord']) for r in RAW); tk=collections.Counter((t['page'],t['ord']) for t in T)
print('raw',len(RAW),'distinct',len(rk),'trace',len(T),'distinct',len(tk),'missing',len(set(rk)-set(tk)),'extra',len(set(tk)-set(rk)),'dups',sum(1 for c in tk.values() if c>1), 'raw dup keys', sum(1 for c in rk.values() if c>1))
# trace rows pointing at real things
bad=0
for t in T:
    at=t.get('at') or t['page']
    if t['to']=='field':
        pg=P.get(at) or P.get({f['id']:f['into'] for f in L('datamap/pages.json').get('folded_pages',[])}.get(at,''))
        if not pg or not any(f['field']==t['field'] for f in pg['fields']): bad+=1; print('  trace to no field',t)
print('trace rows to no field',bad)
# 2 base variables
B=L('base/variables.json')
gone=[v['id'] for v in B['variables'] if not place(v['id'])]
print('base variables',len(B['variables']),'with no place',gone)
gone=[k['id'] for k in B['keys'] if not place(k['id'])]
print('base keys',len(B['keys']),'with no place',gone)
BO=L('base/obsolete.json')['obsolete']
gone=[o['id'] for o in BO if o['id'] not in O and not place(o['id'])]
print('base obsolete',len(BO),'with no place',gone)
BA={a['id'] for a in L('base/axes.json')['axes']}; A={a['id'] for a in L('datamap/axes.json')['axes']}; AL=L('datamap/axes.json').get('aliases',{})
print('base axes gone',[a for a in BA if a not in A and a not in AL])
# 3 proposed
for n in '1234':
    vn=L(f'vars_needed_{n}.json')['variables']
    gone=[v['id'] for v in vn if not place(v['id'])]
    print('vars_needed',n,len(vn),'with no place',gone)
    for a in L(f'vars_needed_{n}.json').get('axes_needed',[]): print('  axis needed',a.get('id'), a.get('id') in A)
# 4 1b registry, keys, templated unit families
E=L('../1b/variables_existing.json')
gone=[r['id'] for r in E['registry'] if not place(r['id'])]
print('1b registry',len(E['registry']),'no place',gone)
gone=[r['id'] for r in E['keys'] if not place(r['id'])]
print('1b keys',len(E['keys']),'no place',gone)
tp=E['templated']; print('templated files',len(tp), 'keys of one', list(tp[0].keys()))
