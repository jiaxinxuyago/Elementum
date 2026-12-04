import json,re,collections,sys
sys.path.insert(0,'.')
import stfind
stfind.build()
norm=lambda s: re.findall(r"[a-z0-9一-鿿]+", s.lower().replace('’',"'").replace("'",''))
# index of 5-grams of live station strings
G=collections.defaultdict(set)
for f,p,s in stfind.IDX:
    if '__ore' in p or p.startswith('$') or not p.startswith('candidates'): continue
    w=norm(s)
    for i in range(len(w)-4): G[' '.join(w[i:i+5])].add((f.split('/')[0], re.sub(r'\[\d+\]','[]',p)))
print('5grams',len(G))
ff=json.load(open('../fields_raw.json'))['fields']
rep=collections.defaultdict(list)
for x in ff:
    if x['kind']!='text' or x['cls'] not in ('CODE-BUILT','CODE-DRAWN','LABEL','DERIVED'): continue
    for s in x['samples']:
        w=norm(s); hit=None; n=0
        for i in range(len(w)-4):
            k=' '.join(w[i:i+5])
            if k in G: n+=1; hit=hit or sorted(G[k])[0]
        if hit and n>=1:
            rep[x['cls']].append((x['page'],x['sel'].split(' > ')[-1],s[:90],hit,n,len(w)))
            break
for c in rep:
    print('=====',c,len(rep[c]))
    for r in rep[c][:70]: print('  ',r)
json.dump(rep,open('misclass.json','w'),ensure_ascii=False)
