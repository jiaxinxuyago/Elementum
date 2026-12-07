import json,sys,re
R=json.load(open(sys.argv[1]))
STEMS={}
out=[]
def strip(m): return {k:m[k] for k in ('cls','w','h','after','gap','dy','va','mr','disp')}
bad=0
for r in R:
    if r['tier']!='free': continue
    pages={x['cls'].split(' ')[0]:x for x in r['name']}
    p1=pages['dmr-p1']; pl=pages['dmr-pline']
    new_el=[m for m in pl['marks'] if 'dmr-elline' in str(m['blkCls'])]
    new_edge=[m for m in pl['marks'] if 'dmr-edge' in str(m['blkCls'])]
    new_ov=p1['marks']
    old=r['dm']
    line=f"{r['chart']} {r['cat']['name']} {r['cat']['cond']}"
    out.append(line)
    for nm,new,o in (('element line',new_el,old['elline']['marks']),('overview',new_ov,old['overview']['marks']),('edge',new_edge,old['edge']['marks'])):
        for i in range(max(len(new),len(o))):
            a=new[i] if i<len(new) else None; b=o[i] if i<len(o) else None
            same_html = a and b and a['html']==b['html']
            out.append(f"  {nm:12} new: {a and (a['cls'],a['w'],a['after'],a['gap'],a['dy'])}  old: {b and (b['cls'],b['w'],b['after'],b['gap'],b['dy'])}  svg same: {same_html}")
            if not same_html or a['after']!=b['after']: bad+=1
print('\n'.join(out)); print('mismatches',bad)
