# python3 textcmp.py <a.json> <b.json> : the texts of two runs, key by key
import json, sys
a, b = (json.load(open(p)) for p in sys.argv[1:3]); bad = 0
for k in sorted(set(a) | set(b)):
    if a.get(k) != b.get(k):
        bad += 1; x, y = a.get(k) or '', b.get(k) or ''
        i = next((j for j in range(min(len(x), len(y))) if x[j] != y[j]), min(len(x), len(y)))
        print(f'{k}: DIFFERENT at {i}\n  A: ...{x[max(0,i-60):i+120]!r}\n  B: ...{y[max(0,i-60):i+120]!r}')
print(f'{len(set(a)|set(b))} texts compared, {bad} different'); sys.exit(1 if bad else 0)
