# usage: python3 check_bands.py bands_final.json   (mirrors tools/voice-audit.mjs for STEM_BAND.yourNature_desc)
import json,re,sys,collections
d=json.load(open(sys.argv[1])); bad=0
BAN=r"\b(never|always|nothing|nobody|everything|everyone|fate|fated|destiny|lucky|luck|fortune|verdict|room|maybe|perhaps|might|could|tends?)\b|you can\b"
seen=collections.defaultdict(set)
for k,t in d.items():
    n=len(t.split())
    if not 50<=n<=75: print('LEN',k,n); bad+=1
    if '—' in t or ';' in t: print('PUNCT',k); bad+=1
    m=re.search(BAN,t,re.I)
    if m: print('WORD',k,m.group(0)); bad+=1
    if not t.startswith('You'): print('OPEN',k); bad+=1
    w=re.sub(r"[^a-z' ]",' ',t.lower()).split()
    for i in range(len(w)-3): seen[' '.join(w[i:i+4])].add(k)
for g,ks in seen.items():
    if len(ks)>1: print('REPEAT',repr(g),sorted(ks)); bad+=1
print('FAIL' if bad else 'PASS',bad)
