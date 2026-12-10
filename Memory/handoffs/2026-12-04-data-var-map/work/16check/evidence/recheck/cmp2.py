import sys,os,json
from PIL import Image, ImageChops
A,B=sys.argv[1:3]
ta=json.load(open(A+'/texts.json')); tb=json.load(open(B+'/texts.json'))
td=[k for k in ta if ta[k]!=tb.get(k)]
n=0; out=[]
for f in sorted(x for x in os.listdir(A) if x.endswith('.png')):
    a=Image.open(f'{A}/{f}').convert('RGB'); b=Image.open(f'{B}/{f}').convert('RGB'); n+=1
    bb=ImageChops.difference(a,b).getbbox()
    if bb:
        d=ImageChops.difference(a,b); px=sum(1 for p in d.get_flattened_data() if p!=(0,0,0)) if hasattr(d,'get_flattened_data') else sum(1 for p in d.getdata() if p!=(0,0,0)); mx=max(d.getextrema()[i][1] for i in range(3))
        out.append(f'{f}:px{px}/max{mx}')
print(f'{A} vs {B}: {n} shots, {len(out)} differ, texts differ {len(td)}', ' '.join(out))
