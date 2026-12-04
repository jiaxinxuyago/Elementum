# checker's own station finder: walks every station json, returns file#keypath for strings holding the needle
import json,sys,os,re
ROOT='/home/user/elementum/Reading/Database/templates/by_axis/json'
IDX=None
def build():
    global IDX
    IDX=[]
    for ax in sorted(os.listdir(ROOT)):
        d=os.path.join(ROOT,ax)
        if not os.path.isdir(d): continue
        for fn in sorted(os.listdir(d)):
            if not fn.endswith('.json'): continue
            try: j=json.load(open(os.path.join(d,fn)))
            except Exception as e: continue
            def walk(o,p):
                if isinstance(o,str): IDX.append((ax+'/'+fn,p,o))
                elif isinstance(o,dict):
                    for k,v in o.items(): walk(v,p+'.'+k if p else k)
                elif isinstance(o,list):
                    for i,v in enumerate(o): walk(v,f'{p}[{i}]')
            walk(j,'')
def find(needle,exact=False,live=True,limit=6):
    if IDX is None: build()
    out=[]
    n=needle.strip()
    for f,p,s in IDX:
        if live and ('__ore' in p): continue
        if (s.strip()==n) if exact else (n in s):
            out.append((f,p,len(s)))
    return out
if __name__=='__main__':
    for n in sys.argv[1:]:
        r=find(n); ex=find(n,True)
        print('##',n[:70],'| contains',len(r),'exact',len(ex))
        import collections
        c=collections.Counter((f.split('/')[0],re.sub(r'\[\d+\]','[]',p)) for f,p,_ in ex or r)
        for (a,p),k in c.most_common(6): print('   ',k,a,p)
        for f,p,l in (ex or r)[:3]: print('     e.g.',f,'#',p,l)
