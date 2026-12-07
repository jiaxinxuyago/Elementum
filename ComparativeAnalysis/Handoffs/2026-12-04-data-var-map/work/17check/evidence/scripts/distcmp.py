import os,re,sys,difflib
a,b=sys.argv[1:3]
H=re.compile(r'-[A-Za-z0-9_-]{8}(?=\.(js|css))')
def load(d):
    m={}
    for r,_,fs in os.walk(d):
        for f in fs:
            p=os.path.join(r,f); k=H.sub('',os.path.relpath(p,d)); m[k]=p
    return m
A,B=load(a),load(b)
print('only a',sorted(set(A)-set(B)),'only b',sorted(set(B)-set(A)))
for k in sorted(set(A)&set(B)):
    x=open(A[k],'rb').read(); y=open(B[k],'rb').read()
    if x==y: continue
    try: xs=H.sub('-HASH',x.decode()); ys=H.sub('-HASH',y.decode())
    except: print('binary differs',k); continue
    if xs==ys: continue
    # tokenise to find differing region
    sm=difflib.SequenceMatcher(None,xs,ys,autojunk=False) if len(xs)<300000 else None
    print('DIFF',k,len(xs),len(ys))
    if sm:
        for op in sm.get_opcodes():
            if op[0]!='equal': print('  ',op[0],repr(xs[max(0,op[1]-80):op[2]+80])[:400],'=>',repr(ys[max(0,op[3]-80):op[4]+80])[:400])
    else:
        i=0
        while i<min(len(xs),len(ys)) and xs[i]==ys[i]: i+=1
        j=0
        while j<min(len(xs),len(ys))-i and xs[-1-j]==ys[-1-j]: j+=1
        print('  a:',repr(xs[i-200:len(xs)-j+200])[:3000]); print('  b:',repr(ys[i-200:len(ys)-j+200])[:3000])
