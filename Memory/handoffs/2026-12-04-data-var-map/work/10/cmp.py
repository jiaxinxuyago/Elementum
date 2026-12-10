# python3 cmp.py <dirA> <sufA> <dirB> <sufB> : pixel for pixel compare of every screen, and the Mentor context byte for byte
import sys, glob, os, hashlib
from PIL import Image, ImageChops
dA, sA, dB, sB = sys.argv[1:5]
bad = 0; n = 0
for a in sorted(glob.glob(f'{dA}/*_{sA}.png')):
    name = os.path.basename(a)[:-len(f'_{sA}.png')]
    b = f'{dB}/{name}_{sB}.png'
    if not os.path.exists(b): print(f'{name:12} MISSING in B'); bad += 1; continue
    A = Image.open(a).convert('RGB'); B = Image.open(b).convert('RGB'); n += 1
    if A.size != B.size: print(f'{name:12} SIZE {A.size} {B.size}'); bad += 1; continue
    box = ImageChops.difference(A, B).getbbox()
    if box is None: print(f'{name:12} identical  {A.size[0]}x{A.size[1]}  sha256 {hashlib.sha256(A.tobytes()).hexdigest()[:16]}')
    else:
        d = ImageChops.difference(A, B).convert('L'); px = sum(1 for v in d.getdata() if v)
        print(f'{name:12} DIFFERENT  {px} pixels, box {box}'); bad += 1
for a in sorted(glob.glob(f'{dA}/*_{sA}.context.txt')):
    name = os.path.basename(a)[:-len(f'_{sA}.context.txt')]
    b = f'{dB}/{name}_{sB}.context.txt'
    ta = open(a, 'rb').read(); tb = open(b, 'rb').read() if os.path.exists(b) else None
    print(f'{name:12} context {"identical" if ta == tb else "DIFFERENT"}  {len(ta)} bytes  sha256 {hashlib.sha256(ta).hexdigest()[:16]}' + ('' if ta == tb else f' vs {len(tb or b"")} bytes'))
    if ta != tb: bad += 1
print(f'{n} screens compared, {bad} differences')
sys.exit(1 if bad else 0)
