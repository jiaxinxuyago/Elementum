#!/usr/bin/env python3
"""QA check 8: the rules validate.py skips or tests weakly, run strictly. Prints a count and five examples a rule."""
import json,collections,re,os
H=os.path.dirname(os.path.abspath(__file__))+'/..'
L=lambda p: json.load(open(H+'/'+p,encoding='utf-8'))
AJ=L('datamap/axes.json'); A={a['id']:a for a in AJ['axes']}; VJ=L('datamap/variables.json'); V={v['id']:v for v in VJ['variables']}
PJ=L('datamap/pages.json'); P=PJ['pages']; O=L('datamap/obsolete.json')['obsolete']; T=L('trace.json')['trace']; CEN=L('../1a/pages.json')
R=collections.defaultdict(list)
# 1 units arithmetic, strict
for v in V.values():
    if v['type']=='derived': continue
    prod=v['count']*v['forms']*v['alternates']
    if v['units']!=prod: R['1 units is not count x forms x alternates (validate.py lets any note excuse it)'].append(f"{v['id']}: {v['units']} vs {v['count']}x{v['forms']}x{v['alternates']}={prod} {'ABOVE' if v['units']>prod else ''}")
# 2 compound product
for a in A.values():
    if a['of'] and a['kind'] in ('compound','computed','pair','calendar') and len(a['of'])>1:
        prod=1
        for p in a['of']: prod*=A[p]['count']
        cut=0; m=re.match(r'\s*(\d+) cut',str(a.get('unreachable') or ''))
        if m: cut=int(m.group(1))
        if prod-cut!=a['count']: R['2 compound count is not the product of its parts less the cells cut'].append(f"{a['id']}: {a['count']} vs product {prod} of {a['of']} less {cut} ({str(a.get('unreachable'))[:60]})")
# 3 field type vs variable type
fam=lambda t: 'text' if t.startswith('text') else t
for p in P:
    for f in p['fields']:
        ts={fam(V[e['var']]['type']) for e in f['vars'] if e['var'] in V}
        if fam(f['type']) not in ts: R['3 field type is the type of none of its variables'].append(f"{p['id']} · {f['field']}: {f['type']} vs {sorted(ts)}")
        t0=V[f['vars'][0]['var']]['type'] if f['vars'] and f['vars'][0]['var'] in V else None
        if not f.get('sel'): R['6 field with no selector'].append(f"{p['id']} · {f['field']}")
# 4 tiers
lo=['free','seeker','advisor']
for p in P:
    for f in p['fields']:
        if p['tiers'] and f['from'] not in p['tiers']: R['4a field from a tier the page does not have'].append(f"{p['id']} {p['tiers']} · {f['field']}: from {f['from']}")
        for t in f['locked_for']:
            if lo.index(t)>=lo.index(f['from']): R['4b locked for a tier that is at or above from'].append(f"{p['id']} · {f['field']}: from {f['from']} locked {f['locked_for']}")
            elif p['tiers'] and t not in p['tiers']: R['4c locked for a tier the page does not list (count of fields)'].append(p['id'])
    if p['tiers'] and p['fields'] and min(lo.index(f['from']) for f in p['fields'])>lo.index(p['tiers'][0]): R['4d no field at the lowest tier of the page'].append(f"{p['id']} {p['tiers']}")
if R.get('4c locked for a tier the page does not list (count of fields)'):
    c=collections.Counter(R['4c locked for a tier the page does not list (count of fields)']); R['4c locked for a tier the page does not list (count of fields)']=[f"{len(c)} pages, {sum(c.values())} fields: "+', '.join(f'{k} {v}' for k,v in list(c.items())[:6])]
# 5 trace fixed rows point at a non-empty fixed list
PG={p['id']:p for p in P}; fold={f['id']:f['into'] for f in PJ.get('folded_pages',[])}
for t in T:
    if t['to']=='fixed':
        pg=PG.get(t.get('at') or fold.get(t['page'],t['page']))
        if pg and not (pg.get('fixed') or {}).get(t['list']): R['5 trace row to an empty fixed list'].append(f"{t['page']} #{t['ord']} {t['list']}")
# 7 flags
for v in V.values():
    if v['source']['kind']=='code' and v['type'].startswith('text') and 'NOT_IN_STATION' not in v['flags']: R['7a code text with no NOT_IN_STATION'].append(v['id'])
    if v['source']['kind']=='station' and 'NOT_IN_STATION' in v['flags']: R['7b station source with NOT_IN_STATION'].append(v['id'])
    ax=A[v['axis']]
    if ax['kind'] in ('computed','calendar','pair') and 'SPECIAL_FAMILY' not in v['flags'] and v['axis'] not in ('NONE',): R['7c variable on a computed, calendar or pair axis with no SPECIAL_FAMILY'].append(f"{v['id']} on {v['axis']} ({ax['kind']})")
    if v.get('per') and 'SPECIAL_FAMILY' not in v['flags']: R['7d written again each year sign and no SPECIAL_FAMILY'].append(v['id'])
for a in A.values():
    if a['kind'] in ('computed','calendar','pair') and 'SPECIAL_FAMILY' not in a['flags'] and a['status']!='obsolete': R['7e computed, calendar or pair axis with no SPECIAL_FAMILY'].append(f"{a['id']} ({a['kind']})")
    if a['kind'] in ('primitive','compound') and 'SPECIAL_FAMILY' in a['flags']: R['7f primitive or compound axis with SPECIAL_FAMILY (check the reason)'].append(f"{a['id']}: {a['flag_note'].get('SPECIAL_FAMILY','')[:70]}")
for o in O:
    if o['status']=='written_no_page' and 'NO_DOOR' not in o['flags']: R['8 written_no_page with no NO_DOOR'].append(o['id'])
# 9 page order = census order
co=[c['id'] for c in CEN['pages'] if c['id'] in PG]; mo=[p['id'] for p in P if p['id'] in set(co)]
if co!=mo: R['9 pages are not in the order of the census'].append(f"first difference at {next(i for i,(x,y) in enumerate(zip(co,mo)) if x!=y)}: census {co[next(i for i,(x,y) in enumerate(zip(co,mo)) if x!=y)]} map {mo[next(i for i,(x,y) in enumerate(zip(co,mo)) if x!=y)]}")
# 10 identical signals
g=collections.defaultdict(list)
for p in P:
    s=p['signal']; g[(s['route'],s['screen'],s['reader'],s['selector'],s['text'])].append(p['id'])
for k,ids in g.items():
    if len(ids)>1: R['10 pages whose signal keys are identical'].append(f"{len(ids)}: {', '.join(ids)[:230]}")
# 11 per arithmetic
for v in V.values():
    if v.get('per') and v['units']!=v['count']*v['forms']*v['alternates']: R['11 per variable units not count x forms x alternates'].append(v['id'])
# 12 live variable whose only page is guidance.mentor or none
for v in V.values():
    if v['status'] in ('live','partial') and not v['pages'] and not v.get('surface'): R['12 live with no page and no surface'].append(v['id'])
# 13 members
for a in A.values():
    if 'members' not in a and 'members_rule' not in a: R['13 axis with no members and no rule'].append(a['id'])
# 14 planned variables bound to a field: field says planned
for k,v in R.items():
    print(f"{k}: {len(v)}"); [print('    '+x) for x in v[:6 if not k.startswith('1 ') else 60]]
