#!/usr/bin/env python3
# Phase 1B: assemble the inventory files from the tmp/ products of the other scripts. Writes the six JSON outputs.
import json, os, re, collections, glob
ROOT='/home/user/elementum/'; J=ROOT+'Reading/Database/templates/by_axis/json/'; W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'; APP=ROOT+'Elementum_App/'
L=lambda f: json.load(open(W+'tmp/'+f))
st=L('station.json'); code=L('code.json'); cmap=L('content_map.json'); imp=L('importers.json'); seen=L('seen.json'); assets=L('assets.json'); loose=L('loose_strings.json')
dump=lambda name,obj: (json.dump(obj,open(W+name,'w'),ensure_ascii=False,separators=(',',':')), print(name, os.path.getsize(W+name),'bytes'))
SEEN=seen['seen']; RUNS=seen['runs']
REACH=json.load(open('/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/cb/reach.json'))['fields']
def reach_reg(vid):
    hits=[v for k,v in REACH.items() if k==vid or k.startswith(vid+'.')]
    return dict(reached=sum(v['reached'] for v in hits),units=sum(v['units'] for v in hits),source='audit reach.mjs, 600 charts, 2026-12-03') if hits else None
def reach_fam(file,fam):
    if ' · ' in fam: ns,tail=fam.split(' · '); key=f'{file}.units {ns} {tail}'; hits=[v for k,v in REACH.items() if k==key]
    else: hits=[v for k,v in REACH.items() if k.startswith(f'{file}.units {fam}.') or k==f'{file}.units {fam}']
    return dict(reached=sum(v['reached'] for v in hits),units=sum(v['units'] for v in hits),source='audit reach.mjs, 600 charts, 2026-12-03') if hits else None
# ---------- class detector for inner keys ----------
CLS={
 'DOMAIN':set('Career Wealth Love Family Social Health Mind Growth'.split()),
 'GATE':set('year month day hour'.split()),
 'POLE':set('catalyst friction balanced grow release keep helping heavy'.split()),
 'TENSE':set('lived now coming ahead lived_past early late teen'.split()),
 'VOLUME':set('absent thin present abundant dominant'.split()),
 'FUNCTION':set('body mind expression action order Body Mind Expression Action Order'.split()),
 'CONDITION':set('Overfueled Underfueled Balanced overfueled underfueled'.split()),
 'CARRY_STATE':set('wide missing spared excess unrooted'.split()),
 'ELEMENT':set('wood fire earth metal water Wood Fire Earth Metal Water 木 火 土 金 水'.split()),
 'GOD':set('bijian jiecai shishen shangguan piancai zhengcai qisha zhengguan pianyin zhengyin 比肩 劫财 食神 伤官 偏财 正财 七杀 正官 偏印 正印'.split()),
 'STAR':set('tianyi wenchang tiande yuede lu jinyu jiangxing hongluan tianxi huagai yima taohua yangren jiesha wangshen guchen guasu kuigang kongwang'.split()),
 'EVENT_KIND':set('clash punish harm bind frame repeat selfpunish'.split()),
 'ENERGY_STATE':set('even need core_even core_over core_under'.split()),
 'GROUND':set('feeds drains presses resists matches'.split()),
 'STEM':set('jia yi bing ding wu ji geng xin ren gui 甲 乙 丙 丁 戊 己 庚 辛 壬 癸'.split()),
 'BRANCH':set('zi chou yin mao chen si wei shen you xu hai'.split()),
 'STRENGTH':set('strong weak'.split()),
 'TIER':set('free seeker advisor'.split()),
 'STATUS':set('formed strained broken'.split()),
 'VARIANT':set('a b'.split()),
 'SHOWN':set('hidden rooted shown inside plain'.split()),
 'FAMILY_KEY':set('self output wealth officer seal resource'.split()),
}
HS='甲乙丙丁戊己庚辛壬癸'; EB='子丑寅卯辰巳午未申酉戌亥'
def cls_of(vals):
    vals=[v for v in vals if v!='…']
    if not vals: return None
    if all(re.fullmatch(r'\d+',v) for v in vals): return 'NUMBER'
    if all(len(v)==2 and v[0] in HS and v[1] in EB for v in vals): return 'JIAZI'
    hits=collections.Counter()
    for c,s in CLS.items():
        n=sum(1 for v in vals if v in s)
        if n: hits[c]=n
    if not hits: return None
    c,n=hits.most_common(1)[0]
    # 'grow' and 'heavy' sit in two classes: decide by company
    if set(vals)<= (CLS['ENERGY_STATE']|{'grow','heavy'}) and (set(vals)&CLS['ENERGY_STATE']): c='ENERGY_STATE'
    return c if n>=max(1,len(vals)//2) else None
# ---------- REA_03 rows ----------
rea=open(ROOT+'Reading/Documents/REA_03_Reading_Generation_Schema.md',encoding='utf8').read().split('\n')
rea_rows=[]; sec=None
for i,l in enumerate(rea):
    m=re.match(r'^#{2,3} (§\d+\w?)',l)
    if m: sec=m.group(1)
    if l.startswith('|') and not re.match(r'^\|[-| ]+\|$',l) and sec in ('§1','§3','§4','§5','§8','§9'):
        cells=[c.strip() for c in l.strip().strip('|').split('|')]
        if cells[0] in ('Var','Axis','Key','Slot','Corpus'): continue
        rea_rows.append(dict(sec=sec,line=i+1,first=cells[0],cells=cells))
rea_names={}
for r in rea_rows:
    if r['sec'] in ('§3','§4','§5'):
        for n in re.findall(r'`([A-Za-z_][A-Za-z0-9_.\[\]{},]*)`',r['first']):
            rea_names.setdefault(n.split('.')[-1] if n.startswith(('STEM.','POSITION.','ELEMENT_PAIR.')) else n, r)
        # names after a slash or plus inside the same cell
rea6=re.findall(r'`([a-z_0-9/]+)`', rea[[i for i,l in enumerate(rea) if l.startswith('## §6')][0]+2])
# ---------- code homes ----------
home=collections.defaultdict(set)
for exp,r in cmap.items():
    for h,n in r['homes'].items():
        if n>=1: home[h].add(exp.replace('content/','').replace('components/journey/',''))
# ---------- station strings for inner dims ----------
def inner_dims(shape_top):
    dims=collections.OrderedDict()
    keys_at=collections.defaultdict(set)
    for pth,n in shape_top:
        for i,seg in enumerate(pth.split('.')): keys_at[i].add(seg)
    for i,vals in keys_at.items():
        vals={v for v in vals if v!='[]'}
        c=cls_of(sorted(vals))
        if c: dims[c]=max(dims.get(c,0),len(vals))
    return [f'{k}×{v}' for k,v in dims.items()]
STRUCT={'gate','slot_zh','slot_kind','trigger_gods','target_domains','gods','function','dm_element','kind','family_key','zh','term_zh','domains','ruling_domains','name_zh'}
SCREEN_COMP={'Reading tab':'journey/JourneyStage.jsx + MergedViews.jsx','Energy sheet':'journey/MergedViews.jsx (sheet)','Energy page, two tiles':'journey/EnergyJourney.jsx',"The energy's own pages":'journey/EnergyJourney.jsx + LadderViews.jsx','The function pages':'journey/FunctionReading.jsx','Day Master reading':'journey/RunSequence.jsx','Share card':'share/ShareIdentityCard.jsx','Birth chart':'reading/ReadingPillarChartScreen.jsx','Guidance hub':'journey/GuidanceHub.jsx','Domains':'journey/DomainsViews.jsx','A domain':'journey/DepthViews.jsx + DomainsViews.jsx','Life Chapters':'journey/ChaptersViews.jsx','Stars':'journey/DepthViews.jsx (StarsPage)','Blueprint':'journey/DepthViews.jsx (BlueprintPage) + BlueprintFigures.jsx','Codex':'dashboard/CodexScreen.jsx','A Codex entry':'dashboard/CodexScreen.jsx','Your Mentor':'dashboard/AIConsultantScreen.jsx','Upgrade sheet':'dashboard/UpgradeModal.jsx','Almanac hub':'dashboard/almanac/AlmanacHubB1.jsx','Almanac day':'dashboard/almanac/AlmanacDayB1.jsx','Almanac day, a reading':'dashboard/almanac/AlmanacDayB1.jsx','Almanac month':'dashboard/almanac/AlmanacMonthB1.jsx','Almanac month, a reading':'dashboard/almanac/AlmanacMonthB1.jsx','Almanac year':'dashboard/almanac/AlmanacYearB2.jsx','Almanac year, a reading':'dashboard/almanac/AlmanacYearB2.jsx','Compatibility door':'dashboard/tabs/CompatB1.jsx','Adding a person':'dashboard/CompatFriendB1.jsx','Compatibility reveal':'dashboard/tabs/CompatB1.jsx','How you two fit':'dashboard/tabs/CompatB1.jsx','How you two measure':'dashboard/tabs/CompatB1.jsx','Profile':'dashboard/tabs/ProfileScreen.jsx','Finding your hour':'dashboard/ChartResonanceScreen.jsx','First run':'onboarding/OnboardingSteps.jsx','The revelation':'journey/JourneyStage.jsx (reveal) + LadderViews.jsx'}
N_ON=sum(len(r['chart'].split(','))*len(r['tiers']) for r in RUNS if r['design']=='on')
def verdict(vid, text_bearing=True, code_mapped=True, structural=False):
    s=SEEN.get(vid)
    if not s: return dict(read_by_new_design='no',basis='the field holds no text today (every variant is empty)')
    scr=[('app start (first screen)' if x=='boot' else x) for x in s['screens'].keys()]
    lab=s.get('labels',0); lon=s.get('labels_on',0); lbf=s.get('labels_before',0)
    r=dict(seen_on=s['on'],probed=s['probed'],labels_seen_on=lon,labels_probed=lab,seen_only_before=s['only_before'])
    if s.get('on_shared'): r['seen_only_through_text_shared_with']=s.get('shared_with')
    lab_ok=lab>=1 and lon>=max(1,0.6*lab) and (lab<=2 or lon>=3)
    if 0<s['on']<=3 and s['only_before']>=3*s['on']:
        r.update(read_by_new_design='only-with-the-switch-off',basis=f"text walk: {s['only_before']} variants drawn only with the switch off. {s['on']} seen with it on, which reads as a fallback or a chance match",rare_on=s['on'],screens_before=list(s['screens_before'].keys())[:5],confidence='medium')
    elif s['on']>0:
        r.update(read_by_new_design='yes',basis='text walk: text only this variable holds was drawn',screens=scr[:6],reader=sorted({SCREEN_COMP.get(x,x) for x in scr[:6]}))
    elif s['only_before']>0:
        r.update(read_by_new_design='only-with-the-switch-off',basis='text walk: drawn with the switch off, never with it on',screens_before=list(s['screens_before'].keys())[:5])
    elif s['probed']==0 and lab_ok:
        r.update(read_by_new_design='yes',basis=f'text walk, short labels only: {lon} of {lab} seen as whole words (weaker evidence: a short word matches by chance at times)',confidence='weak')
    elif s['probed']==0 and lab>=1 and lbf>=max(1,0.6*lab) and (lab<=2 or lbf>=3):
        r.update(read_by_new_design='only-with-the-switch-off',basis=f'text walk, short labels only: {lbf} of {lab} seen with the switch off, {lon} with it on',confidence='weak')
    elif structural:
        r.update(read_by_new_design='no',basis='structural key or metadata, not shown as text')
    elif not code_mapped:
        r.update(read_by_new_design='no',basis='station only: not transcribed into src/content, so no screen can read it')
    elif s.get('on_shared') and s['probed'] and s['on_shared']/s['probed']>=0.3:
        r.update(read_by_new_design='yes',basis='text walk: its text was drawn, and every drawn piece is shared word for word with another variable, so the walk cannot tell which of the two the page read',confidence='weak')
    elif s.get('on_shared'):
        r.update(read_by_new_design='no',basis='its own text was never drawn. Only a little text it shares word for word with another variable was seen',confidence='medium')
    elif s['probed']==0 and lab:
        r.update(read_by_new_design='no',basis=f'short labels only: {lon} of {lab} seen with the switch on, below the bar of 60 percent',confidence='weak')
    else:
        r.update(read_by_new_design='no',basis=f'transcribed to code and not seen on any walked page, switch on ({N_ON} chart and tier runs) or off',unseen_sample=s.get('unseen_sample'))
    return r
# ---------- registry variables ----------
registry=[]
for f in st['fields']:
    vid=f['id']; k=f['key']; ax=f['axis_folder']
    rr=rea_names.get(k)
    e=dict(id=vid,key=k,kind='registry',axis_folder=ax,axis_count=f['axis_files'],variant_files=f['files'],variants_with_text=f['with_text'],units=f['units'],labels=f['labels'],words=f['words'],empty_slots=f['empty_slots'],lines_per_variant=f['lines_per_variant'],value_kind=f['value_kind'],leaf_paths=f['leaf_paths'],sub_keys=[p for p,n in f['shape_top'][:10]],inner_dims=inner_dims(f['shape_top']),slots=f['slots'],station_path=f'by_axis/json/{ax}/*.json · candidates.{k}',by_variable_file=f'by_variable/json/{k}.json' if f['by_variable_file'] else None,code_mapped_files=f['code_mapped_files'],code_home=sorted(home.get(vid,[]))[:5],rea03=dict(listed=bool(rr),section=rr['sec'] if rr else None,line=rr['line'] if rr else None,axis_text=(rr['cells'][2][:80] if rr and len(rr['cells'])>2 else None),status=(re.sub(r'\*','',rr['cells'][-1])[:90] if rr else None)))
    e['transcribed_to_code']=bool(f['code_mapped_files']>0 or home.get(vid)); e.update(verdict(vid,code_mapped=e['transcribed_to_code'],structural=(k in STRUCT)))
    if k in STRUCT: e['role']='key or taxonomy label: code reads it to pick or name other text'
    mr=reach_reg(vid)
    if mr:
        e['page_model_reach']=mr
        if e['read_by_new_design']=='no' and mr['units']:
            e['basis']+=('. A page model carries it ('+str(mr['reached'])+' of '+str(mr['units'])+' units), so it is carried and not printed' if mr['reached'] else '. No page model carries it (0 of '+str(mr['units'])+' units over 600 charts)')
    subs={s.split('::')[1]:SEEN[s] for s in SEEN if s.startswith(vid+'::')}
    if len(subs)>1: e['sub_key_seen']={kk:f"{v['on']}/{v['probed']}" for kk,v in subs.items() if v['probed']}
    registry.append(e)
RESOLVERS=''.join(open(f,encoding='utf8').read() for f in glob.glob(APP+'src/components/reading/*Resolve.js')+glob.glob(APP+'src/components/dashboard/almanac/*Resolve.js')+glob.glob(APP+'src/engine/almanac/*.js')+glob.glob(APP+'src/engine/depth/*.js'))
# ---------- templated ----------
templated=[]
for t in st['templated']:
    name=t['file'].split('/')[1][:-5]
    rr=rea_names.get(name)
    e=dict(id=name,kind='templated',axis_folder='TEMPLATED',station_path='by_axis/json/'+t['file'],construct=t['construct'],status_note=t['status_note'],candidate_keys=t['candidate_keys'],units=t['units'],labels=t['labels'],words=t['words'],in_order_json=t['in_order'],code_mapped=bool(t['code_mapped_keys']),rea03=dict(listed=bool(rr),line=rr['line'] if rr else None,status=(re.sub(r'\*','',rr['cells'][-1])[:90] if rr else None)),templates=[])
    homes=set()
    for tp in t['templates']:
        if 'key_positions' in tp:
            vid=f"{name}.units::{tp['name']}"; keyed=[]
            fam=tp['name']
            for pi,pos in enumerate(tp['key_positions']):
                vals=[v.split(' ')[-1] if ' ' in v else v for v in pos['vals']]
                c=cls_of(vals)
                if set(vals)<= {'day','month','year','decade'} and name in ('tpl_almanac','tpl_chapters') and pi<=2 and 'land' not in fam and 'PUSH' not in fam and 'mark' not in fam and 'echo' not in fam: c='PERIOD'
                if name=='tpl_year':
                    if 'react' in fam and c is None and pos['n']>=9: c='YEAR_REACTION'
                    if fam.endswith('hex') and c=='NUMBER': c='HEXAGRAM' if pos['n']>6 else 'LINE'
                    if 'hexname' in fam: c='HEXAGRAM'
                    if 'world' in fam and c is None and pos['n']>=6: c='WORLD_PART'
                    if 'meet' in fam and c is None: c='MEET_KIND'
                    if 'turn' in fam and c=='EVENT_KIND': c='TURN_KIND'
                if name=='tpl_depth':
                    if fam.startswith('SEASON') and c in ('STEM','GOD',None) and pos['n']==10: c='STEM'
                    if fam.startswith('STRUCTURE') and pi==0: c='STRUCTURE (or its family)'
                    if fam.startswith('TG_PATTERN'): c='TG_PATTERN'
                    if 'bond' in fam and c is None and pos['n']>=6: c='GATE_SET'
                    if 'season_job' in fam and c is None: c='SEASON_JOB'
                if name=='tpl_stars' and pi==0 and pos['n']>=18: c='STAR'
                if pos['n']>1: keyed.append(f"{c or 'KEY'}×{pos['n']}")
            x=dict(name=tp['name'],units=tp['units'],words=tp['words'],slots=tp['slots'],keyed_by=keyed,key_positions=[dict(n=p['n'],vals=p['vals'][:8]) for p in tp['key_positions']],example_key=tp['example_key'])
            homes|=home.get(f'{name}.units',set())
        else:
            vid=f"{name}.{tp['name']}"
            x=dict(name=tp['name'],strings=tp['strings'],words=tp['words'],slots=tp['slots'],value_kind=tp['value_kind'],first_level_keys=tp['first_level'],first_level_n=tp['first_level_n'],keyed_by=([f"{cls_of(tp['first_level']) or 'KEY'}×{tp['first_level_n']}"] if tp['first_level'] else []))
            homes|=home.get(vid,set())
        x.update(verdict(vid,code_mapped=True))
        mr=reach_fam(name,tp['name']) if 'key_positions' in tp else reach_reg(f"{name}.{tp['name']}")
        if mr:
            x['page_model_reach']=mr
            if x['read_by_new_design']=='no' and mr['reached']>0 and 'key_positions' in tp and not tp['name'].startswith('PUSH'):
                x['read_by_new_design']='not-seen-in-walk'; x['basis']=f"a resolver selects these units ({mr['reached']} of {mr['units']} reached a page model over 600 charts in the audit). The walk met no chart or day that calls them"
            elif x['read_by_new_design']=='no' and mr['units']:
                x['basis']+=('. A page model carries it ('+str(mr['reached'])+' of '+str(mr['units'])+')' if mr['reached'] else '. No page model carries it (0 of '+str(mr['units'])+' over 600 charts)')
        if x['read_by_new_design']=='no' and 'key_positions' in tp and not (mr and mr['units']) and not tp['name'].startswith('PUSH'):
            tail=tp['name'].split(' · ')[-1].split('.')[-1]
            if re.search(r"[·'`.\s{]"+re.escape(tail)+r"[.`'$]",RESOLVERS):
                x['read_by_new_design']='not-seen-in-walk'; x['basis']='a resolver builds this key (found in the resolver source). The walk met no chart or day that calls it'
        if tp['name'].startswith('PUSH') and x['read_by_new_design']=='no': x['basis']='push notification copy: read by the push worker (tools/build-push-copy.mjs), not by a page'
        e['templates'].append(x)
    e['code_home']=sorted(homes)[:6]
    vs=[x['read_by_new_design'] for x in e['templates']]
    e['read_by_new_design']=('yes' if 'yes' in vs and all(v in('yes','not-seen-in-walk') for v in vs) else 'partly' if 'yes' in vs else 'only-with-the-switch-off' if 'only-with-the-switch-off' in vs else 'no' if vs else 'no (the file holds retired content only)')
    e['families_read']=f"{vs.count('yes')}/{len(vs)}"
    templated.append(e)
# ---------- outside the station ----------
def norm(s): return re.sub(r'\s+',' ',s.replace('’',"'").replace('‘',"'").replace('“','"').replace('”','"')).strip().lower()
hay_on=None
def load_hay():
    on=[];bf=[]
    for f in sorted(glob.glob(W+'tmp/tw-*.json')):
        d=json.load(open(f))
        for lab,v in d['data'].items():
            (bf if d.get('design')=='before' else on).append((lab,'\n'.join(norm(x) for x in v.get('t',[]))))
    return on,bf
HON,HBF=load_hay()
def probe_list(strs):
    on=bf=0; scr=collections.Counter(); scb=collections.Counter()
    for s in strs:
        n=norm(s)
        if len(n)<14: continue
        p=n[:40].strip(' .,;:')
        h=[lab for lab,t in HON if p in t]
        if h:
            on+=1
            for x in set(h): scr[x]+=1
        else:
            hb=[lab for lab,t in HBF if p in t]
            if hb:
                bf+=1
                for x in set(hb): scb[x]+=1
    return on,bf,dict(scr.most_common(5)),dict(scb.most_common(5))
OUT_NOTES={
 'content/archetypeSource.js · STEM_CARD_DATA':('STEM ×10','the code registry: identity (name, manifesto, inscription, keywords, overview) is live and station-mapped. subtitle, chips, yourNature.phrase, elementIntro, blocks and manual are in the station only as __ore, yet stay in the code file'),
 'content/archetypeSource.js · TG_CARD_DATA':('GOD ×10','the legacy ten-god cards: every field is __ore in the station (GOD/*.json candidates.__ore) and the code file still exports them'),
 'content/dailyGuidance.js · RELATIONS':('FAMILY ×5 (the day stem’s relation to the Day Master)','label, tone, narrative, doThis, avoid for each of 5 relations. No station file'),
 'content/reading/facesContent.js · PERSONA_READING':('GOD ×10','ledeTail, r, pull, x for each god. No station file. REA_03 §8 backlog: awaiting the faces pages'),
 'content/reading/facesContent.js · PERSONA_DOMAINS':('GOD (2 of 10 written: 正财, 偏财)','secSub, domains, gateLabel, gateBody. No station file'),
 'content/reading/facesContent.js · FACE_CARD':('GOD ×10','kw and teaser are station GOD.face_kw and GOD.face_teaser. ruleT and ruleB have no station key'),
 'content/reading/readingContent.js · ENERGY_CONTENT':('ELEMENT ×5','persona, tail, r, x, gate, art for each element (the older energy screen). No station file'),
 'content/reading/readingContent.js · DM_READING_FALLBACK':('none ×1','the fallback claims and edge where a stem has none'),
 'content/reading/surfaceContent.js · RIBBON_INTRO':('ELEMENT ×5','one intro line an element. No station file'),
 'content/reading/surfaceContent.js · ENERGY_TILE':('ELEMENT ×5','hook is station ELEMENT.energy_tile_hook. pol and art have no station key'),
 'content/tgPatterns.js · TG_PATTERNS':('TG_PATTERN ×9','line, reading, fused_line map to the station. The 8 unmatched strings differ from the station text by form (the code joins or trims them)'),
}
outside=[]
for exp,r in cmap.items():
    if r['nowhere']==0 and r['in_ore']==0: continue
    ls=loose.get(exp,{'ore':[],'none':[]})
    on_n,bf_n,scr_n,scb_n=probe_list(ls['none']); on_o,bf_o,scr_o,scb_o=probe_list(ls['ore'])
    name=exp.split(' · ')[1]; f=exp.split(' · ')[0]
    cx=code['content'].get(f,{}).get('exports',{}).get(name,{})
    ax,note=OUT_NOTES.get(exp,(None,None))
    outside.append(dict(id=name,file='src/'+f,keys=cx.get('keys'),key_sample=cx.get('key_sample'),inner_keys=cx.get('inner_keys'),axis=ax,units=r['units'],labels=r['labels'],in_station_live=r['in_station'],in_station_ore_only=r['in_ore'],in_no_station_file=r['nowhere'],importers=[p for p in imp.get(name,[]) if not p.startswith('content/')][:8],
      text_with_no_station_home=dict(units=r['nowhere'],seen_new_design=on_n,seen_only_switch_off=bf_n,screens=scr_n,screens_before=scb_n),
      text_retired_in_station_but_live_in_code=dict(units=r['in_ore'],seen_new_design=on_o,seen_only_switch_off=bf_o,screens=scr_o,screens_before=scb_o),note=note))
# code-built text (string literals in components and engine)
code_built=[]
for dp,dn,fn in os.walk(APP+'src'):
    if '/content' in dp or '/icons' in dp or '/dev' in dp or '/contract' in dp: continue
    for f in fn:
        if not f.endswith(('.js','.jsx')): continue
        t=open(os.path.join(dp,f),encoding='utf8').read()
        t2=re.sub(r'/\*.*?\*/','',re.sub(r'(?m)^\s*//[^\n]*','',t),flags=re.S)
        strs=re.findall(r"'((?:[^'\\\n]|\\.){24,})'|\"((?:[^\"\\\n]|\\.){24,})\"|`((?:[^`\\]|\\.){24,})`",t2); n=w=0
        for a,b,c in strs:
            s=a or b or c
            if re.search(r'[<>=;]|\bM\d|rgba|\dpx|var\(|http|\.jsx?\b|\.png|className|translate|cubic-bezier|\bsvg\b|stroke|TEMPLATED tpl|ENERGY \$|GOD \$|STAR \$',s): continue
            k=len(re.findall(r"[A-Za-z']+",s))
            if k>=6: n+=1; w+=k
        if n>=5: code_built.append(dict(file=os.path.join(dp,f)[len(APP):],sentence_literals=n,words=w))
code_built.sort(key=lambda x:-x['sentence_literals'])
CODE_TEXT_CLASSES=[
 dict(id='resolver_fallback_drafts',what='a draft sentence built in a resolver where a station unit is absent (the second argument of unit(key, draft))',files=['src/components/reading/depthResolve.js','src/components/reading/chaptersResolve.js','src/components/reading/domainsResolve.js','src/components/dashboard/almanac/almanacResolve.js','src/components/dashboard/almanac/yearResolve.js'],axis='the same keys as the unit it stands in for',station_file=None),
 dict(id='codex_entries',what='the Codex: 8 entries, each with title, hanzi, tier and body',files=['src/components/dashboard/CodexScreen.jsx · ENTRIES'],axis='CODEX_ENTRY ×8 (no archetype axis: fixed teaching text, the Five Elements entry lists 5 elements)',count=8,station_file=None),
 dict(id='measure_facts_day',what='the facts behind each day measure (Advisor door)',files=['src/engine/dayMetrics.js'],axis='DAY_MEASURE ×5, sentence frames filled from the day and the chart',count='142 distinct sentences over 2,000 days (audit M5, not recounted)',station_file=None),
 dict(id='measure_facts_pair',what='the facts behind each pair measure',files=['src/engine/compatMetrics.js'],axis='PAIR_MEASURE ×7',count='53 distinct sentences over 1,797 pairs (audit M5, not recounted)',station_file=None),
 dict(id='stand_words',what='N of 5, Leans X, Between the two. Thread stands You, clearly to Them, clearly. Lift words. Year cue words. Tie lines',files=['src/components/journey/MetricBars.jsx','src/components/dashboard/tabs/CompatB1.jsx','src/components/dashboard/almanac/almanacResolve.js','src/components/journey/DepthViews.jsx'],axis='LEVEL ×5, THREAD_STAND ×5, LIFT ×5',station_file=None),
 dict(id='upgrade_and_tier_copy',what='the upgrade sheet: feature lists by tier',files=['src/components/dashboard/UpgradeModal.jsx · SEEKER_FEATURES, ADVISOR_FEATURES, FOUNDING_FEATURES'],axis='TIER (interface text, count 1 each)',station_file=None),
 dict(id='mentor_prompts',what='the Mentor chat: consent, openers, and the payload sent to the model',files=['src/components/dashboard/AIConsultantScreen.jsx','src/components/dashboard/consultantPayload.js'],axis='none (interface text). The payload reads DM_READING, PERSONA_READING, TG_PERSONA, STEM_CARD_DATA',station_file=None),
 dict(id='push_copy',what='the push notification lines',files=['Elementum_App/tools/build-push-copy.mjs','station tpl_almanac units PUSH · *'],axis='EVENT_KIND × GATE, MARK',count=15,station_file='TEMPLATED/tpl_almanac.json (PUSH · keys)'),
 dict(id='structure_and_star_names',what='the English names of structures and stars',files=['src/engine/depth/chartDepth.js · STRUCTURE_NAME','src/engine/depth/stars.js · STARS[].en'],axis='STRUCTURE ×11, STAR ×19',station_file=None),
 dict(id='gate_and_domain_words',what='gate life phrases, gate names, chapter names',files=['src/engine/almanac/index.js · GATE_LIFE','src/content/positions.js · GATES, CHAPTERS'],axis='GATE ×4',station_file=None),
]
tot=lambda xs,k: sum(x.get(k) or 0 for x in xs)
vc=collections.Counter(e['read_by_new_design'] for e in registry); tc=collections.Counter(x['read_by_new_design'] for e in templated for x in e['templates'])
variables=dict(generated='2026-12-04',method='scripts/inv_station.py (walk), codemap.mjs (the transcription checker’s own field map), map_content.mjs (text match between src/content and the station), textwalk.mjs + probe_walk.py (what the running build drew, design switch on and off), build_outputs.py',
 walk_runs=RUNS,
 totals=dict(station_json_files=sum(a['files_json'] for a in st['axes'].values()),registry_variables=len(registry),distinct_registry_keys=st['by_variable']['distinct_station_keys'],by_variable_files=st['by_variable']['files'],templated_files=len(templated),templated_templates=sum(len(e['templates']) for e in templated),registry_units=tot(registry,'units'),registry_labels=tot(registry,'labels'),registry_words=tot(registry,'words'),templated_units=tot(templated,'units'),templated_labels=tot(templated,'labels'),templated_words=tot(templated,'words'),registry_read=dict(vc),templated_templates_read=dict(tc),outside_station_tables=len(outside)),
 registry=registry,templated=templated,outside_station=outside,code_built_text=dict(classes=CODE_TEXT_CLASSES,files_by_sentence_literals=code_built[:30]),
 keys_shared_across_axes=st['by_variable']['multi_axis'])
dump('variables_existing.json',variables)
json.dump(dict(rea_names={k:dict(sec=v['sec'],line=v['line']) for k,v in rea_names.items()},rea6=rea6,rea_rows=[dict(sec=r['sec'],line=r['line'],first=r['first'][:120],last=r['cells'][-1][:140],n=len(r['cells'])) for r in rea_rows]),open(W+'tmp/rea03.json','w'),ensure_ascii=False)
print('registry read',dict(vc)); print('templated templates read',dict(tc))
print('REA_03 names',len(rea_names)); stkeys={f['key'] for f in st['fields']}|{t['file'].split('/')[1][:-5] for t in st['templated']}
print('REA_03 vars not in station:',sorted(set(rea_names)-stkeys))
print('station keys not in REA_03 §3-§5:',sorted(stkeys-set(rea_names)))
for o in outside: print(' outside',o['id'],o['units'],'none',o['in_no_station_file'],o['text_with_no_station_home']['seen_new_design'],o['text_with_no_station_home']['seen_only_switch_off'],'| ore',o['in_station_ore_only'],o['text_retired_in_station_but_live_in_code']['seen_new_design'],o['text_retired_in_station_but_live_in_code']['seen_only_switch_off'])
