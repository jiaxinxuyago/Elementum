# usage: python3 check.py <group>.out.json     Output shape: [{"id":..., "text": <old, verbatim>, "new": <rewrite or same as old>}]
import json,re,sys,os
out=json.load(open(sys.argv[1])); src=json.load(open(sys.argv[1].replace('.out.','.in.')))
BAN=r"\b(never|always|nothing|nobody|everything|everyone|fate|fated|destiny|lucky|luck|fortune|fortunes|verdict|room|maybe|perhaps|might|could|tend|tends)\b|\byou can\b"
SYS=r"\b(gate|gates|seat|seats|pillar|pillars|branch|branches|stem|stems|officer star|seal|ten gods?)\b"
def lim(i):
    p=i.split('::')[1]
    if p=='k2_functional': return (6,22)
    if p.startswith('k2_domain_readings'): return (18,55)
    if p.endswith('.clause'): return (4,18)
    if p.endswith('.remedy'): return (3,12)
    if 'turn' in p: return (10,35)
    if p=='line': return (10,40)
    if p=='reading': return (45,70)
    if p=='fused_line': return (8,25)
    if p.startswith('fn_reading'): return (15,55)
    if p.startswith('function'): return (20,60)
    return (1,999)
bad=0; ids={x['id']:x['text'] for x in src}; seen=set(); changed=0
for x in out:
    i=x.get('id'); 
    if i not in ids: print('UNKNOWN',i); bad+=1; continue
    seen.add(i)
    if x.get('text')!=ids[i]: print('OLD-MISMATCH',i); bad+=1
    n=x.get('new') or ''
    if n!=ids[i]: changed+=1
    if not n.strip(): print('EMPTY',i); bad+=1; continue
    lo,hi=lim(i); w=len(n.split())
    if n!=ids[i] and not lo<=w<=hi: print('LEN',i,w,(lo,hi)); bad+=1
    if n!=ids[i]:
        if '—' in n or '–' in n or ';' in n: print('PUNCT',i); bad+=1
        m=re.search(BAN,n,re.I)
        if m: print('WORD',i,m.group(0)); bad+=1
        m=re.search(SYS,n,re.I)
        if m: print('SYSTEM',i,m.group(0)); bad+=1
        if re.search(r"\w: [a-z]",n): print('COLON',i); bad+=1
        if '`' in n or '${' in n: print('CHAR',i); bad+=1
        # slots in braces must be preserved
        if sorted(re.findall(r"\{[^}]+\}",n))!=sorted(re.findall(r"\{[^}]+\}",ids[i])): print('SLOT',i); bad+=1
for i in ids:
    if i not in seen: print('MISSING',i); bad+=1
news=[x['new'] for x in out if x.get('new')!=x.get('text')]
if len(set(news))!=len(news): print('DUPLICATE rewrites'); bad+=1
print(('FAIL' if bad else 'PASS'),bad,'changed',changed,'of',len(ids))
