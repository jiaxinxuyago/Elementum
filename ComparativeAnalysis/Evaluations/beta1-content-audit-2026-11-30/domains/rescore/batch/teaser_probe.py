import re
from measure import S, SEATS, card, cw, stem, sents
TEN = ['bijian_month_stem','bijian_hour_branch','shishen_year_branch','shangguan_month_branch','piancai_year_stem','zhengcai_hour_stem','qisha_year_stem','qisha_month_branch','qisha_hour_stem','zhengyin_year_branch']
def W(t): return {stem(w) for w in cw(t)}
import sys
cut=float(sys.argv[1]) if len(sys.argv)>1 else 0.5
hits={}
for s in SEATS:
    T = S[f'POSITION {s} · teaser']; t1 = W(sents(T)[0])
    for f,x in card(s):
        if f=='teaser': continue
        for i,se in enumerate(sents(x)[:2]):
            sh = t1 & W(se)
            if len(sh)>=2 and len(sh)/max(1,len(t1))>=cut: hits.setdefault(s,[]).append((f,i,sorted(sh)))
print(len(hits), 'of ten found', sum(1 for s in TEN if s in hits))
for s,v in hits.items(): print(('*' if s in TEN else ' '), s, v)
