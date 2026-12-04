import json,re,collections,sys
sys.path.insert(0,'.')
import stfind
stfind.build()
def fam(f,p):
    ax,fn=f.split('/'); p=p.replace('candidates.','',1)
    if ax=='TEMPLATED':
        return fn.replace('.json','')
    return ax+'.'+re.split(r'[.\[]',p)[0]
EX=collections.defaultdict(set)
for f,p,s in stfind.IDX:
    if not p.startswith('candidates') or '__ore' in p: continue
    EX[re.sub(r'\s+',' ',s).strip()].add(fam(f,p))
ff=json.load(open('../fields_raw.json'))['fields']
res=collections.Counter(); rows=collections.defaultdict(list)
for x in ff:
    if x['kind']!='text' or x['cls']!='STATION' or x['page'].startswith('legacy'): continue
    top=x['station'][0][0]; topf=top.split('.')[0] if top.startswith('tpl_') else top
    topf=re.sub(r':.*','',topf)
    if top.startswith('code:'): res['code-only family']+=1; rows['code'].append(x); continue
    outs=[]
    for s in x['samples']:
        F=EX.get(re.sub(r'\s+',' ',s).strip(),set())
        if not F: outs.append('partial')
        elif topf in F and len(F)==1: outs.append('right')
        elif topf in F: outs.append('ambiguous')
        else: outs.append('wrongtop')
    o='wrongtop' if 'wrongtop' in outs else 'ambiguous' if 'ambiguous' in outs else 'right' if 'right' in outs else 'partial'
    res[o]+=1; rows[o].append(x)
print(res)
for o in ('wrongtop','ambiguous'):
    print('=====',o,len(rows[o]))
    for x in rows[o][:200]:
        s=x['samples'][0]; F=sorted(EX.get(re.sub(r'\s+',' ',s).strip(),set()))
        print('  ',x['page'],'|',x['sel'].split(' > ')[-1][:28],'| nv',x['nvals'],'|',json.dumps(x['samples'][:2],ensure_ascii=False)[:70],'| census',[a[0] for a in x['station']][:3],'| exact in',F[:5])
json.dump({k:[(x['page'],x['sel'],x['samples'][:2],x['station']) for x in v] for k,v in rows.items()},open('stcheck.json','w'),ensure_ascii=False)
