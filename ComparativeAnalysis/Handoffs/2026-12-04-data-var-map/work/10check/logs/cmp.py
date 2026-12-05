import sys, glob, os, json, hashlib
from PIL import Image, ImageChops
d, sa, sb = sys.argv[1:4]
n=bad=0; out=[]
for a in sorted(glob.glob(f'{d}/*_{sa}.png')):
    name=os.path.basename(a)[:-len(f'_{sa}.png')]; b=f'{d}/{name}_{sb}.png'
    if not os.path.exists(b): out.append(f'{name} MISSING'); bad+=1; continue
    A=Image.open(a).convert('RGB'); B=Image.open(b).convert('RGB'); n+=1
    if A.size!=B.size: out.append(f'{name} SIZE {A.size} {B.size}'); bad+=1; continue
    box=ImageChops.difference(A,B).getbbox()
    if box: out.append(f'{name} DIFFERENT box {box}'); bad+=1
for a in sorted(glob.glob(f'{d}/*_{sa}.context.txt'))+sorted(glob.glob(f'{d}/*_{sa}.body.json')):
    b=a.replace(f'_{sa}.',f'_{sb}.'); ta=open(a,'rb').read(); tb=open(b,'rb').read() if os.path.exists(b) else b''
    out.append(f'{os.path.basename(a)} {"identical" if ta==tb else "DIFFERENT"} {len(ta)} {len(tb)} sha {hashlib.sha256(ta).hexdigest()[:16]}')
    if ta!=tb: bad+=1
TA=json.load(open(f'{d}/texts_{sa}.json')); TB=json.load(open(f'{d}/texts_{sb}.json'))
td=[k for k in TA if TA.get(k)!=TB.get(k)]
print('\n'.join(out)); print(f'{n} screens, {bad} differences; texts differing: {len(td)} of {len(TA)}', td[:40])
