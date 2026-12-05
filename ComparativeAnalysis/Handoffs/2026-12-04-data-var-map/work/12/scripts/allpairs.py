# python3 allpairs.py <live dir> : for every screen, the pixel hash of each capture. A, A2 = origin/main b59139d build, A3, A4 = main 4a9d39d build;
# B, B2 = wtM build on b59139d, B3 = wtM build on 4a9d39d (byte identical to B). A screen passes when some A capture equals some B capture.
import glob, os, hashlib, sys
from PIL import Image
root = sys.argv[1]; caps = ['A', 'A2', 'A3', 'A4', 'B', 'B2', 'B3']; rows = {}; 
for d in sorted(os.listdir(root)):
    if not os.path.isdir(f'{root}/{d}'): continue
    for c in caps:
        for p in glob.glob(f'{root}/{d}/*_{c}.png'):
            n = os.path.basename(p)[:-len(f'_{c}.png')]
            if n.endswith('_A') or n.endswith('_B'): continue
            rows.setdefault(f'{d}/{n}', {})[c] = hashlib.sha256(Image.open(p).convert('RGB').tobytes()).hexdigest()[:12]
ok = noisy = bad = 0
for k, h in sorted(rows.items()):
    a = {h.get('A'), h.get('A2'), h.get('A3'), h.get('A4')} - {None}; b = {h.get('B'), h.get('B2'), h.get('B3')} - {None}
    match = bool(a & b); n = len(a) > 1 or len(b) > 1
    ok += match; bad += not match; noisy += n
    if n or not match: print(f'{k:40} A {h.get("A")} A2 {h.get("A2")} A3 {h.get("A3")} A4 {h.get("A4")} B {h.get("B")} B2 {h.get("B2")} B3 {h.get("B3")}  {"same pixels in both builds" if match else "NO MATCH"}{" · noisy (one build captured two ways)" if n else ""}')
print(f'{len(rows)} screens, 7 captures each: {ok} have a capture of origin/main pixel identical to a capture of wtM, {bad} have none. {noisy} screens were captured two ways by the same build (noise).')
