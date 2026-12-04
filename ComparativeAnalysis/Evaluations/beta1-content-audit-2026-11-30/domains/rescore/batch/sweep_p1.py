import re, json, sys
from station import load
S = load()
PAT = re.compile(r"\b(partner|partners|partnership|the one you love|the person you love|someone you love|relationship|romance|romantic|household|households|shared accounts?|joint (account|spending|money)|for two|neither of you|the two of you|both of you|you both|people you live with|live with|living with|at home|your home|the home|home life|nobody at home|spouse|couple|love life|lover|date|dating)\b", re.I)
def inscope(k):
    if k.startswith('POSITION ') and '_day_branch' in k:
        if k.endswith('· defline'): return False
        if k.endswith('.ahead'): return False
        return True
    if k.startswith('TEMPLATED tpl_depth · bond.') and 'day' in k.split('bond.')[1] and not k.endswith('.coming'): return True
    if k.startswith('TEMPLATED tpl_domains · domain_gaps.') and k.endswith('.day'): return True
    return False
hits = []
for k,(f,t) in S.items():
    if not inscope(k): continue
    m = PAT.findall(t)
    if m: hits.append((k, sorted(set(x if isinstance(x,str) else x[0] for x in m)), t))
for k,m,t in hits: print(f'## {k}  {m}\n{t}\n')
print(len(hits), file=sys.stderr)
