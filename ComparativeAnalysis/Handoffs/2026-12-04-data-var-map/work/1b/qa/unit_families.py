#!/usr/bin/env python3
# checker: recount the unit families of the five unit files from the station keys, and the distinct values at each key position
import json,collections,re,sys
J='/home/user/elementum/Reading/Database/templates/by_axis/json/TEMPLATED/'
B=json.load(open('../variables_existing.json'))
bt={t['id']:{x['name']:x for x in t['templates']} for t in B['templated']}
out={}
for f in ['tpl_almanac','tpl_chapters','tpl_depth','tpl_stars','tpl_year']:
    u=json.load(open(J+f+'.json'))['candidates']['units']; fam=collections.OrderedDict()
    for k in u:
        if ' · ' in k:
            head,rest=k.split(' · ',1); hk=head.split(' ')[0]; hid=' '.join(head.split(' ')[1:]); segs=rest.split('.')
            name=f'{hk} · {segs[0]}'; pos=[hid]+segs[1:]
        else:
            segs=k.split('.'); 
            # tpl_year: families named by leading words until an id-like segment
            name=None; pos=segs
        fam.setdefault(name,[]).append(pos)
    out[f]=fam
    if f!='tpl_year':
        mine={n:len(v) for n,v in fam.items()}; theirs={n:x.get('units') for n,x in bt[f].items()}
        d={n:(mine.get(n),theirs.get(n)) for n in set(mine)|set(theirs) if mine.get(n)!=theirs.get(n)}
        print(f,'families mine',len(mine),'builder',len(theirs),'units mine',sum(mine.values()),'builder',sum(v or 0 for v in theirs.values()),'diffs',d)
    else:
        theirs={n:x.get('units') for n,x in bt[f].items()}
        print(f,'unit keys',len(u),'builder families',len(theirs),'sum',sum(v or 0 for v in theirs.values()))
def dims(f,name):
    v=out[f][name]; L=max(len(p) for p in v); 
    return [len({p[i] for p in v if len(p)>i}) for i in range(L)], len(v)
for f,n in [('tpl_almanac','ENERGY · day'),('tpl_almanac','GOD · favours'),('tpl_chapters','ENERGY · decade'),('tpl_chapters','ENERGY · chapter'),('tpl_depth','SEASON · reading'),('tpl_depth','TEMPLATED · bond'),('tpl_depth','GOD · year_domain'),('tpl_stars','STAR · line'),('tpl_stars','STAR · arriving'),('tpl_depth','STRUCTURE · status')]:
    d,c=dims(f,n); b=bt[f].get(n,{}); print(f,n,'| units',c,'| distinct values by key position',d,'| builder keyed_by',b.get('keyed_by'),'| builder read',b.get('read_by_new_design'))
# tpl_year hex
u=json.load(open(J+'tpl_year.json'))['candidates']['units']
hx=[k for k in u if k.startswith('hex.')]; hn=[k for k in u if k.startswith('hexname.')]
print('tpl_year hex keys',len(hx),'distinct hexagrams',len({k.split('.')[1] for k in hx}),'key lengths',collections.Counter(len(k.split('.')) for k in hx),'third segs',collections.Counter(k.split('.')[2] if len(k.split('.'))>2 else '-' for k in hx).most_common(9),'| hexname',len(hn))
yrs=collections.Counter(m for k in u for m in re.findall(r'[甲乙丙丁戊己庚辛壬癸][子丑寅卯辰巳午未申酉戌亥]',k)); print('year signs in tpl_year keys',dict(yrs))
print('react keys',len([k for k in u if '.react.' in k or k.startswith('react.')]),'distinct reaction ids',len({(k.split('react.')[1].split('.')[0]) for k in u if 'react.' in k}))
