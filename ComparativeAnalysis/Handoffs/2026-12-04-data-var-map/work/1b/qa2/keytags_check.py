#!/usr/bin/env python3
# checker: every tag of the 103 unit families against the key values in the station and the member lists of the sets
import json,collections,re
J='/home/user/elementum/Reading/Database/templates/by_axis/json/TEMPLATED/'
AX=json.load(open('../axes_existing.json'))
sets={}
for a in AX['axes']+AX['form_and_alternate_sets']:
    m=set()
    for x in a.get('members') or []:
        for p in str(x).split('='): m.add(p.strip().lower())
    for k,v in (a.get('aliases') or {}).items():
        m.add(k.lower()); m|={y.lower() for y in v}
    sets.setdefault(a['id'],set()).update(m)
# ids used in station keys for gods, stems, stars
GOD_ID={'bijian','jiecai','shishen','shangguan','piancai','zhengcai','qisha','zhengguan','pianyin','zhengyin'}
sets['GOD']|=GOD_ID; sets['TENSE']|={'early','late','teen','ahead','lived_past'}
sets['POLE']|={'grow','release','keep','even','helping','heavy','catalyst','friction','balanced'}
sets['STRUCTURE']|={x+'_ge' for x in GOD_ID}|{'jianlu_ge','yueren_ge','yuejie_ge'}
sets['JIAZI']|={'乙巳','丙午','丁未'}; sets['HEXAGRAM']={str(i) for i in range(1,65)}
sets['STEM']|={'jia','yi','bing','ding','wu','ji','geng','xin','ren','gui'}; sets['BRANCH']|={'zi','chou','yin','mao','chen','si','wu','wei','shen','you','xu','hai'}
fams=collections.OrderedDict()
for f in ['tpl_almanac','tpl_chapters','tpl_depth','tpl_stars']:
    u=json.load(open(J+f+'.json'))['candidates']['units']
    for k in u:
        head,rest=k.split(' · ',1); hk=head.split(' ')[0]; hid=' '.join(head.split(' ')[1:]); segs=rest.split('.')
        fams.setdefault((f,f'{hk} · {segs[0]}'),[]).append(([hid] if hk not in('TEMPLATED','PUSH') else [])+segs[1:])
def tokens(v): 
    out=set()
    for p in v:
        for s in p:
            for t in ([s]+s.split('_') if False else [s]): out.add(t.lower())
    return out
issues=0
for u in AX['unit_key_classes']:
    key=(u['file'],u['family'])
    if key not in fams: continue
    v=fams[key]; L=max(len(p) for p in v); pos=[{p[i].lower() for p in v if len(p)>i} for i in range(L)]
    alltok=tokens(v)
    for tag in u['keyed_by']+u['forms']+u['alternates']:
        s,_,n=tag.partition('×'); n=int(re.match(r'\d+',n).group(0)) if re.match(r'\d+',n) else None
        mem=sets.get(s)
        if mem is None: print('SET NOT IN TABLE',key,tag); issues+=1; continue
        # the values of this family that belong to the set, at any position
        cand=[(i,p&mem) for i,p in enumerate(pos) if p&mem]
        best=max((len(c) for _,c in cand),default=0)
        if best!=n and not any(len(c)==n for _,c in cand):
            # compound position values (a.b joined)? report
            print('COUNT',key,tag,'| positions',[sorted(p)[:9] for p in pos]); issues+=1
    # tokens no tag explains
    explained=set()
    for tag in u['keyed_by']+u['forms']+u['alternates']:
        explained|=sets.get(tag.partition('×')[0],set())
    lit=set()
    for o in u['other_key_tokens']:
        m=re.search(r'\((.*)\)',o); lit|={x.strip().lower() for x in (m.group(1).split(',') if m else [])}
    left=alltok-explained-lit
    if left: print('TOKENS NO TAG NAMES',key,sorted(left)[:12],'| tags',u['keyed_by'],u['forms'],u['other_key_tokens']); issues+=1
print('families checked',sum(1 for u in AX['unit_key_classes'] if (u['file'],u['family']) in fams),'issues',issues)
