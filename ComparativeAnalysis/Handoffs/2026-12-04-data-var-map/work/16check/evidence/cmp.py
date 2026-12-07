import json,sys
a=json.load(open(sys.argv[1]+'/res.json')); b=json.load(open(sys.argv[2]+'/res.json'))
nk=0; td=0; pd=0; ns=0
for k in sorted(set(a)|set(b)):
    x=a.get(k); y=b.get(k)
    if k.endswith('-meta') or k.endswith('-errs'):
        if x!=y: print('META/ERR DIFF',k,x,y)
        elif k.endswith('-errs') and x: print('errs',k,x)
        continue
    nk+=1
    if x is None or y is None: print('MISSING',k); continue
    if x['txt']!=y['txt']: td+=1; print('TEXT DIFF',k)
    ns+=len(x['shots'])
    if x['shots']!=y['shots']: pd+=1; print('PIXEL DIFF',k,sum(1 for p,q in zip(x['shots'],y['shots']) if p!=q),'of',len(x['shots']), len(x['shots']),len(y['shots']))
print('screens',nk,'shots',ns,'textdiff',td,'pixeldiff',pd)
