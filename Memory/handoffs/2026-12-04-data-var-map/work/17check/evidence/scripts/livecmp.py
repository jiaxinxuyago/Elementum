import json,sys
from PIL import Image, ImageChops
def load(d): return json.load(open(f'ev/{d}/res.json'))
def cmp(a,b):
    A,B=load(a),load(b); keys=sorted(k for k in A if isinstance(A[k],dict) and 'md5' in A[k])
    miss=sorted(set(keys)^set(k for k in B if isinstance(B[k],dict) and 'md5' in B[k]))
    td=[k for k in keys if k in B and A[k]['txt']!=B[k]['txt']]
    pd=[]
    for k in keys:
        if k in B and A[k]['md5']!=B[k]['md5']:
            x=Image.open(f'ev/{a}/{k}.png').convert('RGB'); y=Image.open(f'ev/{b}/{k}.png').convert('RGB')
            d=ImageChops.difference(x,y); bb=d.getbbox(); mx=max(c[1] for c in d.getextrema()); n=sum(1 for p in d.getdata() if max(p)>16)
            pd.append((k,bb,mx,n))
    return len(keys),miss,td,pd
for a,b in (('live_main1','live_main2'),('live_main1','live_f18'),('live_main2','live_f18')):
    n,miss,td,pd=cmp(a,b)
    print(f'{a} vs {b}: screens {n}, missing {miss}, text differ {len(td)} {td[:5]}, pixel differ {len(pd)}')
    for p in pd: print('   ',p)
A=load('live_main1'); 
tiers={}
for k,v in A.items():
    if isinstance(v,dict) and 'txt' in v:
        c,t=k.split('-')[0],k.split('-')[1]; tiers.setdefault((c,k.split('-',2)[2].split('_')[0]),{}).setdefault(t,[]).append(v['txt'][1])
print('tier effect (catalogue/daymaster/seal text differs between free and advisor):',{k:(v['free']!=v['advisor']) for k,v in tiers.items()})
print('taichi on live f18 screens:',sorted(set(v['txt'][2] for k,v in load('live_f18').items() if isinstance(v,dict) and 'txt' in v)))
