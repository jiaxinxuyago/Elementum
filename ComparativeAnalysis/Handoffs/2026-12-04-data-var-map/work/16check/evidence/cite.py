import re,subprocess,os,collections
D=open('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/c16/mapdiff.txt').read().split('\n')
C=re.compile(r'([A-Za-z0-9_]+\.(?:jsx|js|mjs|css)):(\d+)')
files={}
for root,_,fs in os.walk('Elementum_App/src'):
    for f in fs: files.setdefault(f,[]).append(os.path.join(root,f))
for root,_,fs in os.walk('Elementum_App/tools'):
    for f in fs: files.setdefault(f,[]).append(os.path.join(root,f))
def line(rev,path,n):
    try: return subprocess.run(['git','show',f'{rev}:{path}'],capture_output=True,text=True).stdout.split('\n')[n-1].strip()
    except Exception: return None
cache={}
def L(rev,path,n):
    k=(rev,path)
    if k not in cache: cache[k]=subprocess.run(['git','show',f'{rev}:{path}'],capture_output=True,text=True).stdout.split('\n')
    a=cache[k]; return a[n-1].strip() if 0<n<=len(a) else None
minus=[];plus=[]; pairs=0; same=0; diff=[]; unpaired=0
def flush():
    global minus,plus,pairs,same,unpaired
    pm=collections.defaultdict(list)
    for m in minus: pm[C.sub('X',m)].append(m)
    for p in plus:
        k=C.sub('X',p)
        if pm.get(k):
            m=pm[k].pop(0)
            for (fa,na),(fb,nb) in zip(C.findall(m),C.findall(p)):
                if na==nb: continue
                pairs+=1
                path=[x for x in files.get(fb,[])]
                if len(path)!=1: diff.append(('AMBIG',fb,path)); continue
                old=L('71ab0b9',path[0],int(na)); new=L('ff14ac5',path[0],int(nb))
                if old==new: same+=1
                else: diff.append((fb,na,nb,(old or '')[:90],(new or '')[:90]))
    minus=[];plus=[]
for l in D:
    if l.startswith('@@'): flush()
    elif l.startswith('-') and not l.startswith('---'): minus.append(l[1:])
    elif l.startswith('+') and not l.startswith('+++'): plus.append(l[1:])
flush()
print('moved citation instances',pairs,'same line content',same,'differ',len(diff))
for d in diff: print(d)
