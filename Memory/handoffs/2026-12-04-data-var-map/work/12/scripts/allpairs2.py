# python3 allpairs2.py <live dir> <A captures, comma> <B captures, comma> : for every screen, the pixel hash of each capture.
# A screen passes when some capture of build A is pixel identical to some capture of build B. Noisy: one build drew it two ways.
import glob, os, hashlib, sys
from PIL import Image
root = sys.argv[1]; CA = sys.argv[2].split(','); CB = sys.argv[3].split(','); caps = CA + CB; rows = {}
for d in sorted(os.listdir(root)):
    if not os.path.isdir(f'{root}/{d}'): continue
    for c in caps:
        for p in glob.glob(f'{root}/{d}/*_{c}.png'):
            n = os.path.basename(p)[:-len(f'_{c}.png')]
            if any(n.endswith('_' + x) for x in caps): continue
            rows.setdefault(f'{d}/{n}', {})[c] = hashlib.sha256(Image.open(p).convert('RGB').tobytes()).hexdigest()[:12]
ok = noisy = bad = 0
for k, h in sorted(rows.items()):
    a = {h.get(c) for c in CA} - {None}; b = {h.get(c) for c in CB} - {None}
    match = bool(a & b); n = len(a) > 1 or len(b) > 1; ok += match; bad += not match; noisy += n
    if n or not match: print(f'{k:40} ' + ' '.join(f'{c} {h.get(c)}' for c in caps) + f'  {"same pixels in both builds" if match else "NO MATCH"}{" · noisy (one build drew it two ways)" if n else ""}')
print(f'{len(rows)} screens, {len(caps)} captures each: {ok} have a capture of build A pixel identical to a capture of build B, {bad} have none. {noisy} screens were drawn two ways by one build (noise).')
