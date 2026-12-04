#!/usr/bin/env python3
# Phase 1B: assemble the inventory files from the tmp/ products of the other scripts. Writes the six JSON outputs.
import json, os, re, collections, glob, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import keygram as KG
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
# ---------- readers in code ----------
SRC={}
for dp,dn,fn in os.walk(APP+'src'):
    for f in fn:
        if f.endswith(('.js','.jsx')): SRC[os.path.join(dp,f)[len(APP)+4:]]=open(os.path.join(dp,f),encoding='utf8').read()
NOT_A_SCREEN=lambda p: p.startswith(('content/','dev/','components/dev/','contract/')) or p.endswith('/index.js')
def export_uses(exp):
    """exp = 'file · NAME' as content_map names it. Returns the files outside the content folder that name it, and the count of uses inside its own file."""
    f,name=exp.split(' · '); rx=re.compile(r'\b'+re.escape(name)+r'\b')
    own=f if f in SRC else next((k for k in SRC if k.endswith(f)),None)
    outside=sorted(p for p,t in SRC.items() if p!=own and not NOT_A_SCREEN(p) and rx.search(t))
    inside=max(0,len(rx.findall(SRC.get(own,'')))-1) if own and not own.startswith('content/') else 0
    return outside,inside
USES={exp:export_uses(exp) for exp in cmap}
home=collections.defaultdict(set)
for exp,r in cmap.items():
    for h,n in r['homes'].items():
        if n>=1: home[h].add(exp)
short=lambda exp: exp.replace('content/','').replace('components/journey/','')
def camel(k): 
    parts=k.split('_'); return parts[0]+''.join(x.capitalize() for x in parts[1:])
READER_HINT={'POSITION.term_zh':dict(exists=True,tables=['positions.js · positionZh()'],files=['components/reading/positionsResolve.js','components/reading/ReadingPillarChartCard.jsx'],names_the_field=['components/reading/positionsResolve.js'])}
def reader_of(vid,key):
    """the code that can read a variable: its home tables, the files that use them, and whether one of them names the field."""
    if vid in READER_HINT: return READER_HINT[vid]
    hs=sorted(home.get(vid,[]))
    if not hs: return dict(exists=False,why='no table in src holds its text')
    files=set(); inside=0
    for h in hs:
        o,i=USES.get(h,([],0)); files|=set(o); inside+=i
        own=h.split(' · ')[0]
        if i and not own.startswith('content/'): files.add(own if own in SRC else 'components/journey/journeyData.js')
    if not files and not inside: return dict(exists=False,why='its table ('+', '.join(short(h) for h in hs[:3])+') is used by no screen, resolver or engine file',tables=[short(h) for h in hs[:3]])
    props={key,camel(key),key.replace('k2_',''),camel(key.replace('k2_','')),key.split('_')[-1]} if key else set()
    named=[]
    for f in sorted(files):
        t=SRC.get(f,'')
        for pr in props:
            if len(pr)>=4 and re.search(r'(\.|\b)'+re.escape(pr)+r'\b',t): named.append(f); break
    return dict(exists=True,tables=[short(h) for h in hs[:3]],files=sorted(files)[:6],names_the_field=named[:4])
# rows settled from the code, after the buddy check. Used only where the walks did not draw the row.
NO='no'; RX='reader_exists_not_drawn'; OFF='only-with-the-switch-off'
SETTLED={
 'ELEMENT_GOD.structural_interaction':(NO,'no reader: K2_CELLS does not carry the field and no file names it'),
 'ELEMENT_GOD.k2_overview':(NO,'no reader: journeyData.js reads fnReading, adj, edge, functional and domain_readings of a cell, never overview'),
 'FAMILY.family_line':(NO,'no reader: FAMILY_LINE is defined in journeyData.js and used nowhere'),
 'FAMILY.shadow_noun':(NO,'no reader: SHADOW_NOUN (journeyData.js:46) has no importer. The label match was the domain measure named Weight (QA S3)'),
 'FAMILY.family_key':(NO,'a key (self, wealth, officer and so on), not text'),
 'GOD.charge':(NO,'no table in src holds it and no file reads it. The ten words are common words (QA S3)'),
 'FUNCTION_METRICS.element_note':(NO,'no reader: metrics.js carries element_note and no file names it'),
 'GOD.family_brief':(NO,'no reader: FAMILY_BRIEF is exported by content/reading and imported by no screen'),
 'GOD.family_clause':(NO,'no reader: FAMILY_CLAUSE is exported by content/reading and imported by no screen'),
 'GOD.family_element':(NO,'no reader: FAMILY_ELEMENT is exported by content/reading and imported by no screen'),
 'ELEMENT.energy_tile_hook':(NO,'no page reader: journeyData.js puts hook on the model row and only the dev bar prints it'),
 'ELEMENT.energy_tile_tag':(NO,'no page reader: journeyData.js puts tag on the model row and only the dev bar prints it'),
 'GOD.face_kw':(NO,'no page reader: the model row carries faceKw and no page prints it'),
 'GOD.pole_friction':(NO,'no page reader: the model carries it and only the dev bar prints it'),
 'TG_PATTERN.line':(NO,'no reader: TG_PATTERNS[].line is named by no screen or resolver'),
 'STEM.pinyin_display':(NO,'its one reader, share/ShareIdentityCard.jsx:37, sits under ShareCardOverlay, which nothing imports'),
 'GOD.adj_catalyst':(RX,'journeyData.js:450 reads it as a fallback where a cell has no chips of its own. All 50 cells have chips, so it cannot show today'),
 'GOD.adj_friction':(RX,'journeyData.js:450 reads it as a fallback where a cell has no chips of its own. All 50 cells have chips, so it cannot show today'),
 'GOD.face_teaser':(OFF,'static: its reader is the older energy page and its seats list (JourneyStage.jsx), which have no door with the switch on'),
 'POSITION.defline':(OFF,'static: its readers are JourneyStage.jsx:1138 and :1549, the older energy page and its seats list, which have no door with the switch on (the new energy page has two tiles, EP1)'),
 'POSITION.teaser':(OFF,'static: its reader is JourneyStage.jsx:1138, the older energy page, which has no door with the switch on'),
 'tpl_almanac.units::ENERGY · year':(RX,'almanacResolve.js:67 builds the key. Life Chapters holds a unit under the same key and is read first (L9 A), so these 19 do not show'),
 'tpl_depth.units::TEMPLATED · season_job':(NO,'no reader: no resolver builds a season_job key'),
 'tpl_carry_lead.Overfueled':(NO,'buildDiagnosisModel (journeyData.js:915) writes the sentence in code for ReadingDayMasterCard.jsx:205, the older Day Master card. Its route merges into the Reading tab (MERGE_V1), so no page prints it'),
 'tpl_carry_lead.Underfueled':(NO,'buildDiagnosisModel (journeyData.js:915) writes the sentence in code for ReadingDayMasterCard.jsx:205, the older Day Master card. Its route merges into the Reading tab (MERGE_V1), so no page prints it'),
 'tpl_carry_lead.Balanced':(NO,'buildDiagnosisModel (journeyData.js:915) writes the sentence in code for ReadingDayMasterCard.jsx:205, the older Day Master card. Its route merges into the Reading tab (MERGE_V1), so no page prints it'),
 'tpl_cast_line.pattern':(NO,'buildIdentity makes the cast line and puts it on the model (m.cast). The revelation and the share card no longer print it (QA N2)'),
 'tpl_cast_line.example':(NO,'an example of the pattern, not read'),'tpl_cast_line.hour_unknown_fallback':(NO,'part of the cast line, which no page prints'),'tpl_cast_line.tz_derivation':(NO,'a note on the pattern, not read'),
 'tpl_pill_title.pattern':(NO,'the shelf pills of the older catalogue. No page of the new design prints the sentence (QA N2)'),
 'tpl_core_energy_line.pattern':(NO,'the folio of the older catalogue. Not printed by the new design (QA N2)'),
 'tpl_core_own_element.pattern':(NO,'the folio of the older catalogue. Not printed by the new design (QA N2)'),
 'tpl_core_seal_explainer.pattern':(NO,'the folio of the older catalogue. Not printed by the new design (QA N2)'),
 'tpl_dx_line.pattern':(NO,'the model carries dx and no page of the new design prints the sentence (QA N2)'),'tpl_dx_line.clauses':(NO,'the model carries dx and no page of the new design prints the sentence (QA N2)'),
 'tpl_verdict_line.pattern':(OFF,'static: the pole and verb line of the older shelf pills'),'tpl_verdict_line.clauses':(OFF,'static: the pole and verb line of the older shelf pills'),
 'tpl_self_report.chapter_element':(NO,'parked by ruling GD14: the route app-selfreport still opens and the Guidance hub has no door to it'),
 'tpl_self_report.domain_element':(NO,'parked by ruling GD14: the route app-selfreport still opens and the Guidance hub has no door to it'),
 'tpl_self_report.catalyst_close':(NO,'parked by ruling GD14: the route app-selfreport still opens and the Guidance hub has no door to it'),
 'tpl_elemental_draw.decks':(OFF,'static: the Elemental Draw shows only where the pass is off (DRAW_ON in designPass.js)'),
}
IN_DOUBT={'tpl_relation_row.pattern':'the sentence is drawn ("Metal is your Body", JourneyStage.jsx:560 and :1198). The code writes it in JSX and fills the slot with the function noun, not the relation noun, so the station pattern is not what the code reads. For the director (QA B1)'}
STRUCT={'POSITION.gate','POSITION.slot_kind','TG_PATTERN.trigger_gods','TG_PATTERN.target_domains','FUNCTION_METRICS.gods','FUNCTION_METRICS.function','ELEMENT_GOD.dm_element','CONDITION.kind','FAMILY.family_key','GOD.domains','POSITION.domains','GOD.ruling_domains'}
SCREEN_COMP={'Reading tab':'journey/JourneyStage.jsx + MergedViews.jsx','Energy sheet':'journey/MergedViews.jsx (sheet)','Energy page, two tiles':'journey/EnergyJourney.jsx',"The energy's own pages":'journey/EnergyJourney.jsx + LadderViews.jsx','The function pages':'journey/FunctionReading.jsx','Day Master reading':'journey/RunSequence.jsx','Day Master page':'journey/V5Views.jsx + MergedViews.jsx','Share card':'share/ShareIdentityCard.jsx','Birth chart':'reading/ReadingPillarChartScreen.jsx + ReadingPillarChartCard.jsx','Guidance hub':'journey/GuidanceHub.jsx','Domains':'journey/DomainsViews.jsx','A domain':'journey/DepthViews.jsx + DomainsViews.jsx','Life Chapters':'journey/ChaptersViews.jsx','Stars':'journey/DepthViews.jsx (StarsPage)','Blueprint':'journey/DepthViews.jsx (BlueprintPage) + BlueprintFigures.jsx','Codex':'dashboard/CodexScreen.jsx','A Codex entry':'dashboard/CodexScreen.jsx','Your Mentor':'dashboard/AIConsultantScreen.jsx','Upgrade sheet':'dashboard/UpgradeModal.jsx','Almanac hub':'dashboard/almanac/AlmanacHubB1.jsx','Almanac day':'dashboard/almanac/AlmanacDayB1.jsx','Almanac day, a reading':'dashboard/almanac/AlmanacDayB1.jsx','Almanac month':'dashboard/almanac/AlmanacMonthB1.jsx','Almanac month, a reading':'dashboard/almanac/AlmanacMonthB1.jsx','Almanac year':'dashboard/almanac/AlmanacYearB2.jsx','Almanac year, a reading':'dashboard/almanac/AlmanacYearB2.jsx','Compatibility door':'dashboard/tabs/CompatB1.jsx','Adding a person':'dashboard/CompatFriendB1.jsx','Compatibility reveal':'dashboard/tabs/CompatB1.jsx','How you two fit':'dashboard/tabs/CompatB1.jsx','How you two measure':'dashboard/tabs/CompatB1.jsx','Profile':'dashboard/tabs/ProfileScreen.jsx','Finding your hour':'dashboard/ChartResonanceScreen.jsx','First run':'onboarding/OnboardingSteps.jsx','The revelation':'journey/JourneyStage.jsx (reveal) + LadderViews.jsx'}
DEEP=[r for r in RUNS if r.get('walk')=='deep']; FIRST=[r for r in RUNS if r.get('walk')=='first']
WALK_NOTE=f"{len(DEEP)} deep runs (every expander, tab and control opened) and {sum(len(r['chart'].split(','))*len(r['tiers']) for r in FIRST)} first runs"
RESOLVERS=''.join(t for f,t in SRC.items() if f.endswith('Resolve.js') or f.startswith('engine/almanac/') or f.startswith('engine/depth/'))
def verdict(vid, key=None, kind='registry', structural=False, has_text=True, resolver_tail=None):
    s=SEEN.get(vid)
    if not has_text or not s: return dict(read_by_new_design='no',basis='the field holds no text today (every variant is empty)')
    scr=[('app start (first screen)' if x=='boot' else x) for x in s['screens'].keys()]
    lab=s['labels']; ld=s['labels_deep']; lf=s['labels_first']; lon=max(ld,lf); lbf=s['labels_before']
    on=s['deep']+s['first']+s['pattern_on']
    r=dict(seen_deep=s['deep'],seen_first_walk_only=s['first'],seen_by_pattern=s['pattern_on'],probed=s['probed']+ (s['pattern_probed'] if not s['probed'] else 0),labels_seen_on=lon,labels_probed=lab,seen_only_before=s['only_before'])
    if s.get('pattern_hit'): r['pattern_hit']=s['pattern_hit']
    if s.get('shared_on'): r['seen_only_through_text_shared_with']=s.get('shared_with')
    rd=reader_of(vid,key) if kind!='unit' else dict(exists=bool(resolver_tail and re.search(r"[·'`.\s{]"+re.escape(resolver_tail)+r"[.`'$]",RESOLVERS)),why='no resolver builds this key')
    def yes(basis,**kw): r.update(read_by_new_design='yes',basis=basis,screens=scr[:6],reader=sorted({SCREEN_COMP.get(x.replace(' (first walk)',''),x) for x in scr[:6]}),**kw)
    lab_ok=lab>=1 and lon>=max(1,0.6*lab) and (lab<=2 or lon>=3)
    if structural:
        r.update(read_by_new_design='no',basis='a key or a list the code reads to pick other text. It is not printed as text of its own'+(' (reader: '+', '.join(rd.get('files',[])[:2])+')' if rd.get('exists') else ''),key_read_by_code=bool(rd.get('exists')))
    elif vid in IN_DOUBT and on:
        yes('pattern match by its fixed words',in_doubt=IN_DOUBT[vid])
    elif vid in SETTLED and on<=3 and (s['deep']==0 or (s['probed']>=8 and on/s['probed']<0.1)):
        r.update(read_by_new_design=SETTLED[vid][0],basis='settled from the code: '+SETTLED[vid][1]+(f'. A walk matched {on} of {s["probed"]} strings, which reads as a chance match' if on else ''))
    elif 0<on<=3 and s['only_before']>=3*on and s['deep']==0:
        r.update(read_by_new_design=OFF,basis=f"text walk: {s['only_before']} variants drawn only with the switch off. {on} seen with it on in the first walk, never in the deep walk",rare_on=on,screens_before=list(s['screens_before'].keys())[:5],confidence='medium')
    elif s['deep']>0: yes('deep walk: text only this variable holds was drawn')
    elif s['pattern_on']>0: yes('walk: the pattern was drawn, matched by its fixed words in order',confidence='medium')
    elif s['first']>0: yes('first walk only: text only this variable holds was drawn. The first walk also read journey screens that were mounted and not active',confidence='medium')
    elif s['only_before']>0: r.update(read_by_new_design=OFF,basis='text walk: drawn with the switch off, never with it on',screens_before=list(s['screens_before'].keys())[:5])
    elif vid in SETTLED: r.update(read_by_new_design=SETTLED[vid][0],basis='settled from the code: '+SETTLED[vid][1])
    elif s['probed']==0 and s['pattern_probed']==0 and lab_ok and rd.get('exists') and not structural:
        yes((f"short labels: {lon} of {lab} seen as whole words, and a resolver builds this key" if kind=='unit' else f"short labels: {lon} of {lab} seen as whole words, and a reader is named in code ({', '.join(rd.get('tables',[])[:2])} read by {', '.join(rd.get('files',[])[:3])})"),confidence='medium')
    elif s['probed']==0 and lab>=1 and lbf>=max(1,0.6*lab) and (lab<=2 or lbf>=3) and not lab_ok:
        r.update(read_by_new_design=OFF,basis=f'short labels only: {lbf} of {lab} seen with the switch off, {lon} with it on',confidence='weak')
    elif s.get('shared_on') and s['probed'] and s['shared_on']/s['probed']>=0.3 and rd.get('exists'):
        yes('walk: its text was drawn, and every drawn piece is shared word for word with another variable. A reader is named in code ('+', '.join(rd.get('tables',[])[:2])+')',confidence='medium')
    elif not rd.get('exists'): r.update(read_by_new_design='no',basis='no reader in code: '+rd.get('why',''))
    else:
        r.update(read_by_new_design=RX,basis=('a resolver builds this key' if kind=='unit' else 'a reader exists in code ('+', '.join(rd.get('tables',[])[:2])+' used by '+', '.join(rd.get('files',[])[:3])+(', which names the field' if rd.get('names_the_field') else ', the field is not named there')+')')+f'. Not drawn in {WALK_NOTE}',unseen_sample=s.get('unseen_sample'))
    if kind!='unit' and rd.get('exists'): r['code_reader']=dict(tables=rd.get('tables'),files=rd.get('files'),names_the_field=rd.get('names_the_field'))
    return r
# ---------- axis of a registry variable (rulings B and D) ----------
def axis_of(folder,files):
    if folder=='POSITION': return 'GOD_POSITION',70
    if folder=='TG_PATTERN': return 'TG_PAIRING',9
    if folder=='FUNCTION_METRICS': return 'FAMILY',5
    if folder=='CONDITION': return ('CONDITION',3) if files==3 else ('REMEDY',2) if files==2 else ('CONDITION + REMEDY',5)
    return folder,{'STEM':10,'STEM_BAND':30,'ELEMENT':5,'GOD':10,'ELEMENT_GOD':50,'FAMILY':5,'ELEMENT_PAIR':25}.get(folder)
def inner_summary(inner):
    axes=[];forms=[];alts=[];parts=[]
    for i in inner:
        tag=f"{i['set']}×{i['n']}"+(f" ({i['per_variant_max']} a variant at most)" if i['per_variant_max']<i['n'] else '')
        if i['role']=='form': forms.append(tag)
        elif i['role']=='alternate': alts.append(tag)
        elif i['role']=='part':
            tf=[m for m in i['members'] if m in KG.SETS['TENSE']]
            parts.append(f"{i['n']} parts ({', '.join(i['members'][:9])})"); 
            if tf: forms.append(f"TENSE×{len(tf)} among the parts ({', '.join(tf)})")
        else: axes.append(tag)
    return dict(inner_axes=axes,forms=forms,alternates=alts,parts=parts)
# ---------- registry variables ----------
registry=[]
for f in st['fields']:
    vid=f['id']; k=f['key']; ax=f['axis_folder']
    rr=rea_names.get(k); axis,axis_n=axis_of(ax,f['files'])
    e=dict(id=vid,key=k,kind='registry',axis=axis,axis_count=axis_n,axis_folder=ax,folder_files=f['axis_files'],variant_files=f['files'],variants_with_text=f['with_text'],units=f['units'],labels=f['labels'],labels_in_chinese=f.get('cjk_labels',0),words=f['words'],empty_slots=f['empty_slots'],lines_per_variant=f['lines_per_variant'],value_kind=f['value_kind'],leaf_paths=f['leaf_paths'],inner=f['inner'],slots=f['slots'],station_path=f'by_axis/json/{ax}/*.json · candidates.{k}',by_variable_file=f'by_variable/json/{k}.json' if f['by_variable_file'] else None,code_mapped_files=f['code_mapped_files'],code_home=sorted(short(h) for h in home.get(vid,[]))[:5],rea03=dict(listed=bool(rr),section=rr['sec'] if rr else None,line=rr['line'] if rr else None,axis_text=(rr['cells'][2][:80] if rr and len(rr['cells'])>2 else None),status=(re.sub(r'\*','',rr['cells'][-1])[:90] if rr else None)))
    e.update(inner_summary(f['inner']))
    e['transcribed_to_code']=bool(f['code_mapped_files']>0 or home.get(vid))
    e.update(verdict(vid,key=k,structural=(vid in STRUCT),has_text=f['with_text']>0))
    if vid in STRUCT: e['role']='key or taxonomy label: code reads it to pick or name other text'
    mr=reach_reg(vid)
    if mr: e['page_model_reach']=mr
    subs={x.split('::')[1]:SEEN[x] for x in SEEN if x.startswith(vid+'::')}
    if len(subs)>1: e['sub_key_seen']={kk:f"{v['deep']+v['first']}/{v['probed']}" for kk,v in subs.items() if v['probed']}
    registry.append(e)
# ---------- templated ----------
templated=[]
for t in st['templated']:
    name=t['file'].split('/')[1][:-5]
    rr=rea_names.get(name)
    e=dict(id=name,kind='templated',axis_folder='TEMPLATED',station_path='by_axis/json/'+t['file'],construct=t['construct'],status_note=t['status_note'],candidate_keys=t['candidate_keys'],units=t['units'],labels=t['labels'],words=t['words'],in_order_json=t['in_order'],code_mapped=bool(t['code_mapped_keys']),rea03=dict(listed=bool(rr),line=rr['line'] if rr else None,status=(re.sub(r'\*','',rr['cells'][-1])[:90] if rr else None)),templates=[])
    homes=set()
    for tp in t['templates']:
        if 'key_positions' in tp:
            vid=f"{name}.units::{tp['name']}"; g=tp['grammar']
            x=dict(name=tp['name'],units=tp['units'],words=tp['words'],slots=tp['slots'],keyed_by=[f"{c['set']}×{c['n']}" for c in g if c['role'].startswith('axis')],forms=[f"{c['set']}×{c['n']}" for c in g if c['role']=='form'],alternates=[f"{c['set']}×{c['n']}" for c in g if c['role']=='alternate'],other_key_tokens=[f"{c['set']}×{c['n']} ({', '.join(c['members'][:6])})" for c in g if c['role'] in ('part','gate, not an axis')],grammar=g,unplaced_tokens=tp.get('unplaced_tokens') or {},example_key=tp['example_key'])
            homes|={short(h) for h in home.get(f'{name}.units',set())}
            x.update(verdict(vid,kind='unit',resolver_tail=tp['name'].split(' · ')[-1].split('.')[-1]))
            if tp['name'].startswith('PUSH') and x['read_by_new_design']!='yes': x.update(read_by_new_design='no',basis='push notification copy: read by the push worker (tools/build-push-copy.mjs), not by a page')
            mr=reach_fam(name,tp['name'])
        else:
            vid=f"{name}.{tp['name']}"; c=KG.strict_class(tp['first_level']) if tp['first_level'] and tp['first_level_n']==len(tp['first_level']) else None
            x=dict(name=tp['name'],strings=tp['strings'],words=tp['words'],slots=tp['slots'],value_kind=tp['value_kind'],first_level_keys=tp['first_level'],first_level_n=tp['first_level_n'],keyed_by=([f"{c}×{tp['first_level_n']}"] if c else ([f"{tp['first_level_n']} named keys"] if tp['first_level'] else [])))
            homes|={short(h) for h in home.get(vid,set())}
            x.update(verdict(vid,key=tp['name'],kind='template',has_text=tp['strings']>0))
            mr=reach_reg(vid)
        if mr: x['page_model_reach']=mr
        e['templates'].append(x)
    e['code_home']=sorted(homes)[:6]
    vs=[x['read_by_new_design'] for x in e['templates']]
    e['read_by_new_design']=('yes' if vs and all(v=='yes' for v in vs) else 'partly' if 'yes' in vs else RX if RX in vs else OFF if OFF in vs else 'no' if vs else 'no (the file holds retired content only)')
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
 dict(id='words_sheet',what='the words sheet of the Reading tab ("The words on this page"): Core, the condition, Grow, Release, Seat, Gate, Decade, Star. Eight entries, one of them by CONDITION (it prints CONDITION.defline and, for Balanced, fold_verdict)',files=['src/components/journey/journeyData.js:260 to 283 (buildGlossary)','src/components/journey/JourneyStage.jsx:146 to 151'],axis='8 entries, 1 by CONDITION ×3',count=8,station_file=None,flag='NOT_IN_STATION',added='after the buddy check (QA N3)'),
 dict(id='gloss',what='GLOSS: a short gloss of each god that reading lines print',files=['src/components/reading/depthResolve.js:43 · GLOSS'],axis='GOD ×10',count=10,station_file=None,flag='NOT_IN_STATION',added='after the buddy check (QA N3)'),
 dict(id='stage_en',what='STAGE_EN: the English word of each life stage, printed in the facts of the day measures',files=['src/engine/dayMetrics.js:60 · STAGE_EN'],axis='LIFE_STAGE ×12',count=12,station_file=None,flag='NOT_IN_STATION',added='after the buddy check (QA N3)'),
 dict(id='routes_with_no_door',what='the routes app-selfreport, app-manual and app-draw still open with the switch on. The Guidance hub has no door to them',files=['src/App.jsx'],axis='none',station_file=None,added='after the buddy check (QA N3)'),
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
variables=dict(generated='2026-12-04',revised='after the buddy check of 2026-12-04',read_values=dict(yes='drawn by the new design in a walk',no='no reader in any switch-on code path, or the field holds no text',reader_exists_not_drawn='a reader exists in a switch-on code path and no walk drew it',**{'only-with-the-switch-off':'drawn or readable only where the design switch is off'}),method='scripts/inv_station.py (walk), codemap.mjs (the transcription checker’s own field map), map_content.mjs (text match between src/content and the station), textwalk.mjs + probe_walk.py (what the running build drew, design switch on and off), build_outputs.py',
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
