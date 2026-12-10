# recheck: is the one `station` source of each field supported by the station text itself
import json,re,collections,sys
sys.path.insert(0,'.')
import stfind
stfind.build()
norm=lambda s: re.sub(r'\s+',' ',s.replace('’',"'")).strip()
def fam(f,p):
    ax,fn=f.split('/'); p=p.replace('candidates.','',1)
    if ax=='TEMPLATED': return fn.replace('.json','')
    return ax+'.'+re.split(r'[.\[]',p)[0]
BY=collections.defaultdict(list)   # family -> strings
for f,p,s in stfind.IDX:
    if not p.startswith('candidates') or '__ore' in p: continue
    BY[fam(f,p)].append(norm(s))
ALL=collections.defaultdict(set)
for k,v in BY.items():
    for s in v: ALL[s].add(k)
def sents(s): return [x.strip() for x in re.split(r'(?<=[.!?])\s+',s) if len(x.strip())>12]
ff=json.load(open('../fields_raw.json'))['fields']
res=collections.Counter(); rows=collections.defaultdict(list)
for x in ff:
    if not x.get('station'): continue
    top=x['station'][0][0]; f=re.sub(r':.*','',top); f=f.split('.')[0] if f.startswith('tpl_') else f
    if top.startswith('code:'): res['code family']+=1; rows['code family'].append(x); continue
    S=BY.get(f,[]); Sset=set(S)
    out=[]
    for s in x['samples']:
        s=norm(s)
        if s in Sset: out.append('exact')
        elif any(s in t for t in S if len(s)>12) : out.append('inside')
        elif any(t in s for t in S if len(t)>12) or any(q in Sset or any(q in t for t in S) for q in sents(s)): out.append('part')
        else: out.append('none')
    o='exact' if all(v=='exact' for v in out) else 'none' if all(v=='none' for v in out) else 'someNone' if 'none' in out else 'partial'
    res[o]+=1; rows[o].append((x,out))
print(res)
for o in ('none','someNone'):
    print('=====',o,len(rows[o]))
    c=collections.Counter((x['station'][0][0]) for x,_ in rows[o]); print('  by family',c.most_common(30))
json.dump({o:[(x['page'],x['sel'],x['samples'][:3],x['station'],out) for x,out in rows[o]] for o in ('none','someNone','partial')},open('stcheck2.json','w'),ensure_ascii=False)
