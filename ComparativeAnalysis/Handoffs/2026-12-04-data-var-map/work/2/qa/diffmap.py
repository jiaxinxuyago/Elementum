#!/usr/bin/env python3
"""Re-check (QA2): every change between the map that was checked (git 4d65fa7, copied to the scratchpad) and the map now. Prints the changes by kind, short."""
import json,os,collections
H=os.path.dirname(os.path.abspath(__file__))+'/..'; OLD='/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/old-map/'
L=lambda p: json.load(open(p,encoding='utf-8'))
def J(x): return json.dumps(x,ensure_ascii=False,sort_keys=True)
def short(x,n=110): s=J(x); return s if len(s)<=n else s[:n]+'…'
# axes
ao={a['id']:a for a in L(OLD+'axes.json')['axes']}; an={a['id']:a for a in L(H+'/datamap/axes.json')['axes']}
print('AXES removed',sorted(set(ao)-set(an)),'added',sorted(set(an)-set(ao)))
ck=collections.defaultdict(list)
for i in an:
    if i not in ao: continue
    for k in set(ao[i])|set(an[i]):
        if J(ao[i].get(k))!=J(an[i].get(k)): ck[k].append(i)
for k,v in sorted(ck.items()): print('  axis key',k,len(v),v[:9])
for i in an:
    if i in ao:
        for k in ('kind','count','members','of','status','station_folder','name','display'):
            if J(ao[i].get(k))!=J(an[i].get(k)): print('   CORE',i,k,short(ao[i].get(k),70),'->',short(an[i].get(k),70))
        if set(ao[i]['flags'])!=set(an[i]['flags']) or ao[i].get('new_axis_tier')!=an[i].get('new_axis_tier'): print('   FLAGS',i,ao[i]['flags'],ao[i].get('new_axis_tier'),'->',an[i]['flags'],an[i].get('new_axis_tier'))
print('  aliases old',sorted(L(OLD+'axes.json').get('aliases',{})),'new',sorted(L(H+'/datamap/axes.json').get('aliases',{})))
# variables
vo={v['id']:v for v in L(OLD+'variables.json')['variables']}; vn={v['id']:v for v in L(H+'/datamap/variables.json')['variables']}
print('VARIABLES removed',sorted(set(vo)-set(vn)),'added',sorted(set(vn)-set(vo)))
ck=collections.defaultdict(list)
for i in vn:
    if i not in vo: continue
    for k in set(vo[i])|set(vn[i]):
        if J(vo[i].get(k))!=J(vn[i].get(k)): ck[k].append(i)
for k,v in sorted(ck.items()): print('  var key',k,len(v),v[:5])
for i in vn:
    if i in vo:
        for k in ('type','axis','count','forms','form_axis','alternates','units','written','status','per','per_written','name','outcomes','surface'):
            if J(vo[i].get(k))!=J(vn[i].get(k)): print('   CORE',i,k,short(vo[i].get(k),60),'->',short(vn[i].get(k),60))
        if J(vo[i]['source'])!=J(vn[i]['source']): print('   SOURCE',i,[k for k in set(vo[i]['source'])|set(vn[i]['source']) if J(vo[i]['source'].get(k))!=J(vn[i]['source'].get(k))])
        if set(vo[i]['pages'])!=set(vn[i]['pages']): print('   PAGES',i,'lost',sorted(set(vo[i]['pages'])-set(vn[i]['pages'])),'gained',sorted(set(vn[i]['pages'])-set(vo[i]['pages'])))
        if set(vo[i]['flags'])!=set(vn[i]['flags']): print('   FLAGS',i,sorted(set(vo[i]['flags'])^set(vn[i]['flags'])))
ko=L(OLD+'variables.json'); kn=L(H+'/datamap/variables.json'); print('  keys same',J(ko['keys'])==J(kn['keys']),'fixed same',J(ko.get('fixed'))==J(kn.get('fixed')))
# pages
po={p['id']:p for p in L(OLD+'pages.json')['pages']}; pn={p['id']:p for p in L(H+'/datamap/pages.json')['pages']}
print('PAGES removed',sorted(set(po)-set(pn)),'added',sorted(set(pn)-set(po)),'order same',[p for p in po]==[p for p in pn])
pk=collections.defaultdict(list); fk=collections.Counter(); core=[]; sig=collections.defaultdict(list)
for i,p in pn.items():
    o=po[i]
    for k in set(o)|set(p):
        if k in ('fields','signal'): continue
        if J(o.get(k))!=J(p.get(k)): pk[k].append(i)
    for k in set(o['signal'])|set(p['signal']):
        if J(o['signal'].get(k))!=J(p['signal'].get(k)): sig[k].append(i)
    fo={f['field']:f for f in o['fields']}; fn={f['field']:f for f in p['fields']}
    for x in sorted(set(fo)-set(fn)): core.append(('FIELD REMOVED',i,x,[e['var'] for e in fo[x]['vars']]))
    for x in sorted(set(fn)-set(fo)): core.append(('FIELD ADDED',i,x,[e['var'] for e in fn[x]['vars']]))
    if [f for f in fo if f in fn]!=[f for f in fn if f in fo]: core.append(('FIELD ORDER',i))
    for x in fn:
        if x not in fo: continue
        a=fo[x]; b=fn[x]
        for k in set(a)|set(b):
            if J(a.get(k))!=J(b.get(k)): fk[k]+=1
        for k in ('from','locked_for','type','singleton','sel','all_shown'):
            if J(a.get(k))!=J(b.get(k)): core.append((k,i,x,short(a.get(k),40),'->',short(b.get(k),40)))
        va=[(e['var'],e['axis'],e['count'],e.get('when'),e.get('per')) for e in a['vars']]; vb=[(e['var'],e['axis'],e['count'],e.get('when'),e.get('per')) for e in b['vars']]
        if va!=vb: core.append(('vars',i,x,[t for t in va if t not in vb][:2],'->',[t for t in vb if t not in va][:2]))
        if (a.get('note') or '')!=(b.get('note') or ''): core.append(('note',i,x,'…'+(b.get('note') or '')[-90:]))
        fx=set(a['flags'])-{'AXIS_CHANGED'}
        if fx!=set(b['flags']): core.append(('flags',i,x,sorted(fx),'->',b['flags']))
    xo=o.get('fixed') or {}; xn=p.get('fixed') or {}
    for k in set(xo)|set(xn):
        if J(xo.get(k))!=J(xn.get(k)): core.append(('fixed.'+k,i,'gone',[y for y in xo.get(k,[]) if y not in xn.get(k,[])][:3],'new',[y for y in xn.get(k,[]) if y not in xo.get(k,[])][:4]))
for k,v in sorted(pk.items()): print('  page key',k,len(v),v[:8])
for k,v in sorted(sig.items()): print('  signal key',k,len(v),v[:4])
print('  field keys changed:',dict(fk))
kinds=collections.Counter(c[0] for c in core); print('  field changes by kind:',dict(kinds))
for c in core:
    if c[0] in ('note',) : continue
    print('   ',' | '.join(str(x) for x in c)[:330])
print('  notes changed on:',[(c[1],c[2][:30]) for c in core if c[0]=='note'][:12])
# obsolete
oo={o['id']:o for o in L(OLD+'obsolete.json')['obsolete']}; on={o['id']:o for o in L(H+'/datamap/obsolete.json')['obsolete']}
print('OBSOLETE removed',sorted(set(oo)-set(on)),'added',sorted(set(on)-set(oo)))
ck=collections.defaultdict(list)
for i in on:
    if i in oo:
        for k in set(oo[i])|set(on[i]):
            if J(oo[i].get(k))!=J(on[i].get(k)): ck[k].append(i)
for k,v in sorted(ck.items()): print('  obsolete key',k,len(v),v[:9])
# trace
to={(t['page'],t['ord']):t for t in L(OLD+'trace.json')['trace']}; tn={(t['page'],t['ord']):t for t in L(H+'/trace.json')['trace']}
ch=[(k,to[k],tn[k]) for k in tn if J(to[k])!=J(tn[k])]
print('TRACE rows changed',len(ch),collections.Counter((a['to'],b['to']) for k,a,b in ch)); [print('   ',k,a.get('field') or a.get('list'),'->',b.get('field') or b.get('list')) for k,a,b in ch[:12]]
