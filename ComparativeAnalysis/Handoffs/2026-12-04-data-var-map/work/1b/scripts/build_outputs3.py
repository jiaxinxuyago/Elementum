#!/usr/bin/env python3
# Phase 1B: retired.json. Reads the station for provenance, and the other outputs.
import json, os, re, collections
ROOT='/home/user/elementum/'; J=ROOT+'Reading/Database/templates/by_axis/json/'; W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'; APP=ROOT+'Elementum_App/'
L=lambda f: json.load(open(W+'tmp/'+f))
st=L('station.json'); rea=L('rea03.json'); V=json.load(open(W+'variables_existing.json')); IC=json.load(open(W+'icons_existing.json')); IM=json.load(open(W+'images_existing.json'))
# provenance: (axis, date) -> rulings, and ore notes
prov=collections.defaultdict(collections.Counter); repl=collections.defaultdict(collections.Counter); notes={}
for ax in sorted(os.listdir(J)):
    p=J+ax
    if not os.path.isdir(p): continue
    for f in sorted(os.listdir(p)):
        if not f.endswith('.json'): continue
        d=json.load(open(p+'/'+f)); pv=d.get('$provenance') or []
        if isinstance(pv,list):
            for e in pv:
                if isinstance(e,dict) and e.get('date'):
                    if e.get('ruling'): prov[(ax,e['date'])][e['ruling'][:160]]+=1
                    if e.get('field'): repl[(ax,e['date'])][str(e['field']).split('.')[0].split('[')[0]]+=1
        for o in (d.get('__ore') or {}, (d.get('candidates') or {}).get('__ore') or {}):
            for k,v in o.items():
                if isinstance(v,dict):
                    n=v.get('note') or v.get('$note') or v.get('why') or v.get('$status')
                    if isinstance(n,str) and (ax,k) not in notes: notes[(ax,k)]=n[:220]
                elif k in ('note','ore_gifts_shadows_note') and isinstance(v,str) and (ax,k) not in notes: notes[(ax,k)]=v[:220]
live_keys={(r['axis_folder'],r['key']) for r in V['registry']}
sets=[]
for o in st['ore']:
    ax=o['axis']; k=o['set']; date=o['date']
    why=notes.get((ax,k)); rul=prov.get((ax,date)) if date else None
    holds=list(o['holds'].keys())
    replaced=[h for h in holds if (ax,h) in live_keys]
    sets.append(dict(what=f"{ax} · {k}",axis=ax,set=k,is_note_only=(k in ('note','ore_gifts_shadows_note')),where='top-level __ore' if o['where']==['top'] else 'candidates.__ore' if o['where']==['candidates'] else 'both',files=o['files'],units=o['units'],labels=o['labels'],words=o['words'],content_lives=f"by_axis/json/{ax}/*.json · __ore.{k}" ,example_files=o['example_files'],retired_on=date,why=why or (rul.most_common(1)[0][0] if rul else None),why_source=('the set’s own note' if why else ('$provenance of the same date' if rul else None)),holds=o['holds'],replaced_by=([f"the live field {ax}.{h}" for h in replaced][:6] or None),named_legacy_field=(not date and not replaced)))
other=[dict(what=f"{o['file']} · {o['key']}",axis=o['axis'],units=o['units'],labels=o['labels'],words=o['words'],content_lives='by_axis/json/'+o['file']+' · '+o['key'],retired_on='2026-10-15 (audit COVERAGE.md)',why=o.get('status'),replaced_by='nothing yet: the measure lines are a gap (COVERAGE.md gap 1)') for o in st['other_retired']]
# variables no screen of the new design reads. A row with a reader in a switch-on path that no walk drew is kept apart and is not obsolete.
def status_of(read,basis,with_text=True,key_role=False,axis=None):
    if not with_text: return 'empty','the field holds no text'
    if key_role: return 'key','a key the code reads, not content'
    if 'parked by ruling' in basis: return 'parked_by_ruling','GD14'
    if 'NOT_IN_STATION' in basis: return 'written_no_page','NO_DOOR. The sentence the page draws is code text (NOT_IN_STATION)'
    if read=='only-with-the-switch-off' and axis=='GOD_POSITION': return 'written_no_page','NO_DOOR (ruling 1: the seat fields)'
    if read=='only-with-the-switch-off': return 'old_design_only','NO_DOOR'
    if 'push' in basis: return 'not_a_page','read by the push worker'
    return 'written_no_page','NO_DOOR'
unread=[]; kept_apart=[]; not_content=[]
for r in V['registry']:
    row=dict(what=r['id'],type='text',axis=r['axis'],count=r['variant_files'],units=r['units'],content_lives=r['station_path'],code_home=r['code_home'],read=r['read_by_new_design'],basis=r['basis'],screens_before=r.get('screens_before'))
    if r['read_by_new_design'] in ('no','only-with-the-switch-off'):
        row['status'],row['flag']=status_of(r['read_by_new_design'],r['basis'],r['variants_with_text']>0,'role' in r,r['axis']); (not_content if row['status'] in ('key','empty','not_a_page') else unread).append(row)
    elif r['read_by_new_design']=='reader_exists_not_drawn': kept_apart.append(row)
for e in V['templated']:
    for t in e['templates']:
        row=dict(what=f"{e['id']} · {t['name']}",type='text.template',axis='TEMPLATED',count=t.get('units') or t.get('strings'),content_lives=e['station_path'],read=t['read_by_new_design'],basis=t['basis'],screens_before=t.get('screens_before'))
        if t['read_by_new_design'] in ('no','only-with-the-switch-off'):
            row['status'],row['flag']=status_of(t['read_by_new_design'],t['basis'],bool(t.get('units') or t.get('strings'))); (not_content if row['status'] in ('key','empty','not_a_page') else unread).append(row)
        elif t['read_by_new_design']=='reader_exists_not_drawn': kept_apart.append(row)
outside_unread=[dict(what=o['id'],file=o['file'],axis=o['axis'],status=o.get('status'),flag=o.get('flag'),proof=o.get('proof'),importers=o.get('importers_outside_content'),units_with_no_station_home=o['in_no_station_file'],units_retired_in_station_but_live_in_code=o['in_station_ore_only'],note=o['note']) for o in V['outside_station']]
for o in outside_unread:
    if o['status']=='written_no_page': unread.append(dict(what='code table '+o['what'],type='text (code, not in the station)',axis=o['axis'],count=None,units=(o['units_with_no_station_home'] or 0)+(o['units_retired_in_station_but_live_in_code'] or 0),content_lives=o['file'],lives_in=o['file'],read='no',basis=o['proof'],status='written_no_page',flag='NO_DOOR'))
icons_off=[dict(family=f['family'],name=f['name'],axis=f['axis'],ids=f['not_in_use']) for f in IC['families'] if f['not_in_use']]
images_off=[dict(family=f['family'],path=f['path_pattern'],axis=f['axis'],files_present=f['files_present'],status=f['status_walk'],basis=f.get('status_basis'),helper=f['helper']) for f in IM['families'] if f.get('obsolete_feed')]
rea_lines=open(ROOT+'Reading/Documents/REA_03_Reading_Generation_Schema.md',encoding='utf8').read().split('\n')
i24=[i for i,l in enumerate(rea_lines) if l.startswith('### 2.4')][0]
r24=[x.strip() for x in rea_lines[i24+2].split(' · ')]
r8=[dict(corpus=r['first'],grain=None,line=r['line'],note=r['last']) for r in rea['rea_rows'] if r['sec']=='§8']
r9=[dict(slot=r['first'],line=r['line'],status=r['last']) for r in rea['rea_rows'] if r['sec']=='§9']
rea_retired_rows=[dict(var=r['first'],line=r['line'],status=r['last']) for r in rea['rea_rows'] if r['sec'] in('§3','§4','§5') and re.search(r'RETIRED',r['last'])]
out=dict(generated='2026-12-04',
 totals=dict(ore_sets=len(sets),ore_units=sum(s['units'] for s in sets),ore_words=sum(s['words'] for s in sets),ore_sets_by_axis=dict(collections.Counter(s['axis'] for s in sets)),ore_sets_with_a_date=sum(1 for s in sets if s['retired_on']),ore_sets_with_a_reason=sum(1 for s in sets if s['why']),other_retired_keys=len(other),other_retired_units=sum(o['units'] for o in other),variables_not_read_by_new_design=len(unread),of_which_only_switch_off=sum(1 for u in unread if u['read']=='only-with-the-switch-off'),by_status=dict(collections.Counter(u['status'] for u in unread)),reader_exists_not_drawn=len(kept_apart),empty_fields_and_push_lines=len(not_content),keys=len(V['keys']),icon_ids_not_in_use=sum(len(x['ids']) for x in icons_off),image_families_not_seen=len(images_off)),
 audit_check=dict(audit_said=112,today=len(sets),note='Appendix C counted a set once an axis, whether it sits at the top of a file or inside candidates. Counted the same way today the station holds 115: the 3 new ones are retired_2026-12-03_beta1_batch in GOD, POSITION and TEMPLATED, written after the audit'),
 station_ore_sets=sets,station_other_retired_keys=other,held=dict(what='STEM_BAND_PATTERN ×150',where='by_axis/json/STEM_BAND_PATTERN/README.md',why='parked until its data ruling (owner 2026-07-30). Obsolete by ruling 13, flag AXIS_CHANGED: REA_01 and REA_03 still name it',json_files=0),
 variables_no_new_screen_reads=unread,reader_exists_not_drawn_kept_out_of_the_obsolete_feed=kept_apart,empty_fields_and_push_lines_not_content=not_content,keys_table='variables_existing.json · keys ('+str(len(V['keys']))+' rows, ruling 15: not variables, not obsolete)',mentor_context=[o for o in outside_unread if o['status']=='mentor_context'],code_tables_outside_the_station=outside_unread,
 icons=dict(not_drawn_by_new_design=icons_off,obsolete_files=IC['obsolete']),images=images_off,
 rea03=dict(section_2_4_retired_or_migrating=r24,rows_marked_retired_in_sections_3_to_5=rea_retired_rows,section_8_backlog=r8,section_9_ui_slot_index=dict(status='stale: it indexes the layout before the Beta 1 design (slots A to M)',rows=r9)),
 contract=dict(what='src/contract/archetypeSchema.js ARCHETYPE_SCHEMA, UI_SURFACES, ASSET_CONVENTIONS',why='describes the legacy STEM_CARD_DATA record (identity, subtitle, chips, yourNature, gifts, shadows, blocks, manual) and five surfaces of the older reveal and detail screens',still_read_by='src/content/archetypeCoverage.js'))
json.dump(out,open(W+'retired.json','w'),ensure_ascii=False,separators=(',',':')); print('retired.json',os.path.getsize(W+'retired.json'),'bytes'); print(out['totals']); print('2.4:',len(r24),'§8 rows',len(r8),'§9 rows',len(r9),'retired rows',len(rea_retired_rows))
print('sets without date',[s['set'] for s in sets if not s['retired_on']][:40])
