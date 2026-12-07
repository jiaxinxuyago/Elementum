import json,re,sys
R=json.load(open('dev844.json'))+json.load(open('dev844b.json'))
norm=lambda s: re.sub(r'\s+',' ',s).strip()
FOLD=['dmr-elline','dmr-recog','dmr-mani','dmr-foot','dmr-edge','dmr-elhead','dmr-asline','dmr-contrast','dmr-mode','dmr-need','dmr-step','dmp-circ','dmp-tline','dmr-typey']
checked=0; bad=[]; dups=[]; seal_mismatch=[]; folded_lines=[]
for r in R:
    tag=f"{r['chart']} {r['tier']}"
    if [ (p['cls'],[l['t'] for l in p['L']]) for p in r['name']] != [ (p['cls'],[l['t'] for l in p['L']]) for p in r['seal']]: seal_mismatch.append(tag)
    dmtexts=[norm(l['t']) for s in r['dm']['secs'] for l in s['L']]
    dmall=' | '.join(dmtexts)
    for p in r['name']:
        for l in p['L']:
            c=l['cls']; t=norm(l['t'])
            isfold = any(f in c for f in FOLD) or (p['cls']=='dmr-pnature' and c.startswith('paper-p') and not any(f in c for f in FOLD)) or (p['cls']=='dmr-ptype' and 'mg-link' in c)
            if not isfold or not t: continue
            tt=t
            if 'dmr-step' in c: tt=t.replace('Start here','',1).strip()
            ok = tt in dmtexts or any(tt in x for x in dmtexts)
            checked+=1; folded_lines.append((tag,p['cls'],c,t[:70],ok))
            if not ok: bad.append((tag,p['cls'],c,t))
    # dups: p/h2/li/dd leaves, len>20
    pages=[(p['cls'],[norm(l['t']) for l in p['L'] if re.match(r'^(paper-|dmr-|dmp-|P|H2|LI|DD)',l['cls']) and len(norm(l['t']))>20 and not l['cls'].startswith(('B','paper-ey','dmr-chip'))]) for p in r['name']]
    for i,(c,ts) in enumerate(pages):
        seen=set()
        for t in ts:
            if t in seen: dups.append((tag,'same',c,t[:80]))
            seen.add(t)
        if i+1<len(pages):
            for t in set(ts)&set(pages[i+1][1]): dups.append((tag,'adjacent',c+'/'+pages[i+1][0],t[:80]))
        # also near-dup: one contained in another across same/adjacent
        for j in (i,i+1):
            if j>=len(pages): continue
            for a in ts:
                for b in pages[j][1]:
                    if a!=b and len(a)>30 and a.lower().rstrip('.') in b.lower(): dups.append((tag,'contained',c+'/'+pages[j][0],a[:60]+' IN '+b[:60]))
print('folded lines checked',checked,'not found in seven-section page',len(bad))
for x in bad[:20]: print(' BAD',x)
print('name vs seal mismatch',seal_mismatch)
print('dups',len(dups))
for d in dups[:30]: print(' ',d)
json.dump(folded_lines,open('folded_lines.json','w'),ensure_ascii=False,indent=0)
