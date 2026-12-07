import sys,os
from PIL import Image, ImageChops
A,B=sys.argv[1:3]
for f in sorted(os.listdir(A)):
    if not f.endswith('.png') or not os.path.exists(os.path.join(B,f)): continue
    a=Image.open(os.path.join(A,f)).convert('RGB'); b=Image.open(os.path.join(B,f)).convert('RGB')
    if a.size!=b.size: print(f,'SIZE',a.size,b.size); continue
    d=ImageChops.difference(a,b); bb=d.getbbox()
    if not bb: continue
    px=sum(1 for p in d.getdata() if p!=(0,0,0)); mx=max(max(p) for p in d.getdata())
    print(f,'px',px,'max',mx,'bbox',bb)
