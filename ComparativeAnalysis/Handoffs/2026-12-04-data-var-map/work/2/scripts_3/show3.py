import json,sys
d=json.load(open('../pages_3.json'))
for p in d['pages']:
    if sys.argv[1:] and not any(p['id'].startswith(a) for a in sys.argv[1:]): continue
    print('==',p['id'],p['tiers'],len(p['fields']),'fields')
    for f in p['fields']:
        print('  -',f['field'],'|',f['type'],'|',f['from'],f.get('locked_for',''),'S' if f['singleton'] else '','|',' + '.join('%s[%s×%d]'%(v['var'],v['axis'],v['count']) for v in f['vars']),'|',','.join(f['flags']))
    fx=p['fixed']; print('  fixed: labels',len(fx['labels']),fx['labels'][:40],'| icons',fx['icons'],'| images',fx['images'],'| marks',fx['marks'])
