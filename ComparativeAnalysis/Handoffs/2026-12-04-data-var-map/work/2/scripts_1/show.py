import json,sys
W='/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/'
fl=json.load(open(W+'1a/fields_raw.json'))['fields']
pid=sys.argv[1]
rows=sorted([x for x in fl if x['page']==pid],key=lambda x:x['ord'])
def short(s,n=70):
    s=str(s).replace('\n',' ')
    return s if len(s)<=n else s[:n]+'…'
CH=('lf-nav','lf-hint','backrow','span.bico','plateimg','lf-prog','lf-meta')
for x in rows:
    if len(sys.argv)>2 and x['cls'] in ('LABEL','FIXED') and any(c in x.get('sel','') for c in CH): continue
    sel=x.get('sel','')
    tail=' > '.join(sel.split(' > ')[-2:])
    sm=x.get('samples') or []
    t=x.get('tiers',{})
    tt=''.join(k[0] for k in ('free','seeker','advisor') if t.get(k))
    extra=[]
    for k in ('station','station_candidates','part_of','driven_by','measure','unproven','from_code','vocab'):
        if x.get(k) is not None: extra.append(f"{k}={short(json.dumps(x[k],ensure_ascii=False),90)}")
    print(f"{x['ord']:>3} {x['kind']:<5} {x['cls']:<10} [{tt}] {short(x['field'],40)} || {short(tail,60)} || n={x.get('nvals')} {' | '.join(short(s,60) for s in sm[:2])} || {x.get('code','')} {' '.join(extra)}")
