# small helper: python3 sub.py <src file> then pairs of old/new fragments read from stdin as JSON [[old,new],...]
import sys,json
f=sys.argv[1]; s=open(f,encoding='utf8').read()
for a,b in json.load(sys.stdin):
    if s.count(a)!=1: print('!! count',s.count(a),a[:70]); continue
    s=s.replace(a,b)
open(f,'w',encoding='utf8').write(s); json.loads(s)
