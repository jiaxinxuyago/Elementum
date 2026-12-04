import json,sys,re
W='/home/user/elementum/ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/'
v=json.load(open(W+'2/base/variables.json'))
pat=re.compile(sys.argv[1],re.I) if len(sys.argv)>1 else None
full=len(sys.argv)>2
for x in v['variables']:
    s=json.dumps(x,ensure_ascii=False)
    if pat and not (pat.search(x['id']) or (full and pat.search(s))): continue
    src=x.get('source',{})
    print(f"{x['id']} | {x['type']} | {x['axis']}×{x['count']} f{x.get('forms')} a{x.get('alternates')} u{x.get('units')} w{x.get('written')} | {x['status']} | {','.join(x.get('flags',[]))} | {x['name'][:60]} | {src.get('kind')}:{src.get('path')}#{src.get('key')}")
