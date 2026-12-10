import json
A=json.load(open('ev/dev_main.json')); B=json.load(open('ev/dev_f18.json'))
pages=0; diff=0; diffs=[]; fit=[]; conds={}; stems=set()
for a,b in zip(A,B):
    assert a['chart']==b['chart'] and a['tier']==b['tier']
    conds.setdefault(b['cat']['cond'],set()).add(b['chart']); stems.add(b['cat']['name'])
    for w in ('name','seal'):
        for x,y in zip(a[w] or [],b[w] or []):
            pages+=1
            if x['text']!=y['text'] or x['tc']!=y['tc'] or x['cls']!=y['cls']: diff+=1; diffs.append((b['chart'],b['tier'],w,y['cls']))
            fit.append((b['chart'],b['tier'],w,y['cls'].split(' ')[0],y['h'],y['over'],y['docOver'],y['bottom'],y['footTop'], x['h'],x['over']))
        if len(a[w] or [])!=len(b[w] or []): diff+=1; diffs.append((b['chart'],w,'page count'))
print('pages compared',pages,'text differ',diff,diffs[:10])
print('conditions',{k:len(v) for k,v in conds.items()},'archetypes',sorted(stems))
over=[f for f in fit if f[5]>0 or f[6]>0 or f[7]>f[8]]
print('pages over the screen (f18):',len(over),over[:10])
mx={}
for f in fit:
    k=f[3]; mx[k]=max(mx.get(k,(0,)),(f[4],f[0],f[1]))
print('tallest page by class (f18 h, chart):',mx)
dh=[(f[0],f[1],f[3],f[9],f[4]) for f in fit if f[4]!=f[9]]
print('pages whose height changed main->f18:',len(dh)); 
for d in dh[:30]: print('  ',d)
