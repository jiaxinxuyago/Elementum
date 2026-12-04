#!/usr/bin/env python3
# Phase 1B: the step 1 disagreement list (written into variables_existing.json) and SUMMARY.md. Revised after the buddy check.
import json, os, re, collections
ROOT='/home/user/elementum/'; W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'
J=lambda f: json.load(open(W+f))
V=J('variables_existing.json'); M=J('metrics_existing.json'); IC=J('icons_existing.json'); IM=J('images_existing.json'); R=J('retired.json'); A=J('axes_existing.json'); rea=J('tmp/rea03.json'); st=J('tmp/station.json')
reg=V['registry']; tpl=V['templated']; T=V['totals']; runs=V['walk_runs']
stkeys={r['key'] for r in reg}; names=set(rea['rea_names'])
rea_missing=sorted(n for n in names-stkeys-{t['id'] for t in tpl} if re.fullmatch(r'[a-z_0-9A-Z]+',n) and n not in ('ELEMENT_PAIR','POSITION','TG_PATTERN','echo_of','face'))
st_not_rea=sorted(stkeys-names); tpl_not_rea=sorted({t['id'] for t in tpl}-names)
G=lambda k: next(r for r in reg if r['id']==k)
seenof=lambda k: (lambda r: f"{r.get('seen_deep',0)+r.get('seen_first_walk_only',0)} of {r.get('probed',0)}" if r.get('probed') else f"{r.get('labels_seen_on',0)} of {r.get('labels_probed',0)} labels")(G(k))
dis=[
 dict(n=1,between='station and _ORDER.json',what=f"TEMPLATED holds 34 files and _ORDER.json lists {st['order_counts']['TEMPLATED']}. Missing from the order: tpl_chapters, tpl_depth, tpl_domains, tpl_stars, tpl_year. The transcription checker also maps 29 of the 34 (those five go through their own build tools)"),
 dict(n=2,between='station and by_variable',what=f"98 registry fields sit under 91 key names, so the pivot has 91 files. Six names are shared across axes: {', '.join(k+' ('+' + '.join(v)+')' for k,v in V['keys_shared_across_axes'].items())}. A variable id must carry its axis"),
 dict(n=3,between='REA_03 §3 to §5 and the station',what=f"{len(rea_missing)} variables REA_03 names have no station key: {', '.join(rea_missing)}. self_card is LIVE LOCKED ×30 in REA_03 and sits in the station only as the retired set STEM_BAND · retired_2026-10-17_band_card"),
 dict(n=4,between='the station and REA_03 §3 to §5',what=f"{len(st_not_rea)} of the 91 registry key names are not named in REA_03 §3 to §5 (among them fn_reading, edge, adj_chips, domain_climb, decade_lines, ladder, head, story, bars, run_line, turn_catalyst). {len(tpl_not_rea)} of the 34 templated files are not named there: {', '.join(tpl_not_rea)}"),
 dict(n=5,between='REA_03 status and the station',what=f"tpl_carry_row and tpl_pool_bridge are LIVE in REA_03 and their station files hold retired content only. tpl_presence_frames and tpl_pattern_conclusion are PLANNED and hold empty patterns. dm_claims and dm_mechanism are PLANNED in REA_03, written 10 of 10 in the station and drawn by the new design. stem_keywords is RETIRED in REA_03 and the new Day Master page draws the keywords ({seenof('STEM.stem_keywords')}). inscription is UNSURFACED in REA_03 and the new design draws it"),
 dict(n=6,between='REA_03 §1 and the station folders',what="§1 has no row for ELEMENT_PAIR ×25, TG_PATTERN ×9 or FUNCTION_METRICS ×5, and gives POSITION ×7 where the folder holds 70 (god by seat). §2.3 counts about 41 templated globals, the folder holds 34. §1 marks STEM·BAND and ELEMENT·GOD Planned, both are written and live (30 of 30, 50 of 50)"),
 dict(n=7,between='the code registry (archetypeSource.js) and the station',what="STEM_CARD_DATA still exports subtitle, chips, yourNature.phrase, elementIntro, blocks and manual, and TG_CARD_DATA exports every legacy ten-god field. The station holds all of that only as __ore (306 and 237 units). The walks saw none of it drawn with the switch on. EnergyManualScreen.jsx and readingResolve.js still import the two tables, and the route app-manual still opens with no door to it"),
 dict(n=8,between='the contract (archetypeSchema.js) and the code registry',what="ARCHETYPE_SCHEMA has groups gifts and shadows on the stem record. STEM_CARD_DATA has neither (they moved to dmPools.js, built from the station). The record has identity.inscription, keywords and overview, which the contract does not list. archetypeCoverage.js walks the contract and counts the two groups as optional and missing (15 fields present, 0 required missing for 庚)"),
 dict(n=9,between='the contract and everything else',what="VARY_DIMENSIONS has 13 dimensions. It has no dimension for the seat (7), the family (5), the element pair (25), the 8 parts of life, the star (19) or the period. tgPattern is 5 there and the station's TG_PATTERN is 9, a different class. lifeDomain is 4 there and the engine has 8. TIERS is free, pro, internal, mixed and pricing.js has free, seeker, advisor. The compound tg·lifeDomain×40 in code reads stem·lifeDomain×40 in REA_03 §1"),
 dict(n=10,between='the dev bar mirror (devVariables.js) and the station',what="the Schema tab lists 35 variables on 5 surfaces of the older screens. 10 of its names are not station keys (stem_literacy, condition, lead_god_per_element, function_noun, roles, adj, glossary_body, self_card, position, k2_energy_card). It lists no variable of Domains, Life Chapters, Stars, the Blueprint, the Almanac, the year or compatibility"),
 dict(n=11,between='station text and code text',what="11 tables in src/content hold text with no live station key: dailyGuidance RELATIONS (35 units), PERSONA_READING (50), ENERGY_CONTENT (30), PERSONA_DOMAINS (13), FACE_CARD ruleT and ruleB (10), RIBBON_INTRO (5), ENERGY_TILE pol and art (5), DM_READING_FALLBACK (4), and the two legacy card tables. Code text with no station file: the Codex (8 entries, CodexScreen.jsx), the words sheet of the Reading tab (8 entries, one by CONDITION), GLOSS (GOD × 10, depthResolve.js:43) and STAGE_EN (LIFE_STAGE × 12, dayMetrics.js:60)"),
 dict(n=12,between='FUNCTION_METRICS and the checker',what="the measure scale sits beside candidates in FUNCTION_METRICS/*.json (key scale) and the retired lines sit under retired_gloss, outside __ore. The checker compares candidates only, so neither is under the transcription check (audit defect D5, still true)"),
 dict(n=13,between='the station folder STEM_BAND_PATTERN and the code',what="the README says 15 hand-authored 庚 variants live in stemVariants.js. STEM_VARIANTS holds 30 keys, all stem by band, and no pattern grain"),
 dict(n=14,between='CONDITION files and their fields',what="the folder holds 5 files. 3 are conditions with 10 fields each. 2 are remedy terms (channel, refill) with 5 fields (term, zh, defline, appr_tail, kind). remedy is written for 2 of the 3 conditions (Balanced has none by design)"),
 dict(n=15,between='station patterns and the code that prints the sentence',what="tpl_hour_chip: the station line joins \"Cast without your hour\" and \"close, not exact\" with a dash, and ReadingPillarChartCard.jsx:116 writes them in JSX as two sentences with full stops. tpl_relation_row: the station pattern is \"{El} is your {Relation}\" and JourneyStage.jsx:560 and :1198 write \"{El} is your {function noun}\" in JSX. Both sentences are drawn. Neither is read from the station"),
]
V['disagreements']=dis
u=lambda xs: sum(x['units'] for x in xs)
by=lambda v: [r for r in reg if r['read_by_new_design']==v]
tc=collections.Counter(); tu=collections.Counter()
for e in tpl:
    for t in e['templates']: tc[t['read_by_new_design']]+=1; tu[t['read_by_new_design']]+=(t.get('units') or t.get('strings') or 0)
RX='reader_exists_not_drawn'; OFF='only-with-the-switch-off'
deep=[r for r in runs if r.get('walk')=='deep']; first=[r for r in runs if r.get('walk')=='first']; before=[r for r in runs if r.get('walk')=='before']
n_first=sum(len(r['chart'].split(','))*len(r['tiers']) for r in first if 'almanac' not in r['file'])
dsum=lambda k: sum((r.get(k) or 0) for r in deep)
L=[]; a=L.append
a('# Phase 1B: the variable base as it stands'); a('')
a('Date 2026-12-04. Revised the same day after the buddy check (section 9). Every number here comes from a script in `scripts/` and can be made again. Nothing outside this folder was changed.'); a('')
a('## 1. How it was made')
a('- `inv_station.py` walks the station and counts text in any script. `keygram.py` holds the key grammar: every key token is put in a set by its value and by the place the resolver gives it. `codemap.mjs` is the transcription checker with its writes removed. `map_content.mjs` matches every string of `src/content` against the station. `inv_code.mjs` reads every set from the code. `inv_icons.mjs` reads the icon sources and the census of 2026-12-03. `assets.py` is the audit\'s picture walker, run again.')
a(f"- `deepwalk.mjs` walks the running build with the switch on and opens every disclosure: at each of {dsum('stops'):,} stops it reads the visible text (inactive journey screens hidden), opens every closed expander ({dsum('expanders_opened')} sets), every tab ({dsum('tabs_opened')} tab sets), and taps every other control once ({dsum('taps'):,} taps that opened something: word pills, keyword chips, links, doors, tiles, wheel dots), then puts the page back. {len(deep)} runs: {', '.join(sorted(set(r['chart']+' '+r['tiers'][0] for r in deep)))}, with the reading, Almanac and compatibility parts of three of them walked a second time so that every page behind a door is read. The first walks ({n_first} chart and tier runs, 104 Almanac readings tile by tile) stay as a second body of evidence. One run and the seats list were walked with the switch off.")
a('- `probe_walk.py` asks of each station string: was it drawn. A string counts through runs of its words that no other variable holds. Slot patterns are also looked for by their fixed words in order. Short labels count only with a reader named in code.')
a(f"- `read_by_new_design`: **yes** drawn in a walk. **no** no reader in any switch-on code path, or no text. **{RX}** a reader exists in a switch-on path and no walk drew it. **{OFF}** drawn or readable only with the switch off."); a('')
a('## 2. Totals'); a('')
a('| File | What | Count |'); a('|---|---|---|')
a(f"| variables_existing.json | station JSON files | {T['station_json_files']} (+ README of STEM_BAND_PATTERN + _ORDER.json = 260) |")
a(f"| | registry variables (axis and key) | {T['registry_variables']} under {T['distinct_registry_keys']} key names. {T['registry_units']:,} units, {T['registry_labels']:,} labels, {sum(r['labels_in_chinese'] for r in reg)} more labels in Chinese, {T['registry_words']:,} words |")
a(f"| | templated files | {T['templated_files']}, holding {T['templated_templates']} templates or unit families. {T['templated_units']:,} units, {T['templated_labels']} labels, {T['templated_words']:,} words |")
a(f"| | live units in all | {T['registry_units']+T['templated_units']:,} (the audit counted 7,291 on 2026-12-03) |")
a(f"| | registry variables read by the new design | yes {len(by('yes'))} ({u(by('yes')):,} units). no {len(by('no'))} ({u(by('no'))}). {RX} {len(by(RX))} ({u(by(RX))}). switch-off only {len(by(OFF))} ({u(by(OFF))}) |")
a(f"| | templates and unit families read | yes {tc['yes']} ({tu['yes']:,} strings). no {tc['no']} ({tu['no']}). {RX} {tc[RX]} ({tu[RX]}). switch-off only {tc[OFF]} ({tu[OFF]}) |")
a(f"| | tables in src/content with text outside the live station | {T['outside_station_tables']} |")
mt=M['totals']; a(f"| metrics_existing.json | measure families | {mt['families']}, holding {mt['single_measures']} single measures. {mt['measures_a_reader_sees_as_levels']} are level or thread measures (15 function, 5 day, 7 pair, 3 domain). {mt['plain_marks']} plain marks |")
it=IC['totals']; a(f"| icons_existing.json | icons | {it['distinct_ids']} ({it['with_an_id']} with an id, {it['inline']} inline). {it['in_use']} in use, {it['not_in_use']} not. The {it['reading_collection']} collection icons sit in {len(it['collection_families'])} families |")
im=IM['totals']; a(f"| images_existing.json | pictures | {im['raster_files_on_disk']} raster files (and 2 svg), {im['megabytes']} MB, {im['families']} families. {im['variant_grid_families']} variant grids need {im['files_needed']} files and hold {im['files_present']} ({im['files_missing']} missing). {im['families_seen_new_design']} families seen drawn by the new design |")
rt=R['totals']; a(f"| retired.json | retired sets in `__ore` | {rt['ore_sets']} ({rt['ore_units']:,} units, {rt['ore_words']:,} words). The audit's 112 plus 3 written since. 3 of the 115 are notes, not content |")
a(f"| | other retired keys | {rt['other_retired_keys']} (`retired_gloss`, {rt['other_retired_units']} measure lines). STEM_BAND_PATTERN ×150 is obsolete (ruling 13) |")
a(f"| | rows for the obsolete section | {rt['variables_not_read_by_new_design']}: {', '.join(f'{k} {v}' for k,v in rt['by_status'].items())}. Kept out of it: {rt['reader_exists_not_drawn']} rows with a reader that no walk drew, and {rt['keys_and_empty_fields']} keys, empty fields and push lines. {rt['icon_ids_not_in_use']} icon ids not in use. {rt['image_families_not_seen']} picture families |")
a(f"| axes_existing.json | sets found in code | {len(A['axes'])} ({len(A['form_and_alternate_sets'])} of them form or alternate sets). {len(A['unit_key_classes'])} unit families with their key grammar. {len(A['doc_vs_code'])} places where a document and the code differ |"); a('')
a('## 3. Every set found, with its count and proof'); a('')
a('Proof is a file under `Elementum_App/src/`, the constant, and its line. Ids follow ruling D. (form) and (alt) mark the sets that are forms and alternates, not axes.'); a('')
a('| Set | Count | Proof | Set | Count | Proof |'); a('|---|---|---|---|---|---|')
cell=lambda x: f"{x['id']}{' (form)' if x.get('role')=='form' else ' (alt)' if x.get('role')=='alternate' else ''} | {x['count']} | `{x['proof'].replace('src/','')}`{':'+str(x['line']) if x['line'] else ''}"
ax=A['axes']; half=(len(ax)+1)//2
for i in range(half): a('| '+cell(ax[i])+' | '+(cell(ax[i+half]) if i+half<len(ax) else ' | | ')+' |')
a('')
a('Station folders. The folder POSITION is the axis GOD_POSITION: 10 gods by 7 seats (the year, month and hour stem and branch, and the day branch. The day stem is the Day Master and holds no god). The folder TG_PATTERN is the axis TG_PAIRING: the nine named classical pairings of gods (食神制杀, 伤官见官, 财官相生 and six more), each with its trigger gods and target parts of life. It is not the contract\'s tgPattern ×5.'); a('')
a('| Folder | Axis id | JSON files | Made of |'); a('|---|---|---|---|')
for f in A['station_folders']: a(f"| {f['folder']} | {f['axis_id']} | {f['json_files']} | {f['made_of']} |")
a('')
a('## 4. What the new design does not read'); a('')
no_real=[r for r in by('no') if 'role' not in r and r['variants_with_text']>0]
a(f"- Registry, written and with no reader ({len(no_real)}): {', '.join(r['id'] for r in no_real)}.")
a(f"- Registry, a reader exists and no walk drew it ({len(by(RX))}): {', '.join(r['id'] for r in by(RX)) or 'none'}.")
a(f"- Registry, switch off only ({len(by(OFF))}): {', '.join(r['id'] for r in by(OFF))}. The seats list of an energy has no door in the new energy page (two tiles, EP1). By ruling 1 the seat fields go to the obsolete section as written_no_page, NO_DOOR. The others go as old_design_only.")
a(f"- Registry, empty today: {', '.join(r['id'] for r in reg if r['variants_with_text']==0)}.")
a(f"- Templated files with nothing drawn: {', '.join(e['id'] for e in tpl if e['families_read'].startswith('0/'))}.")
rxt=[f"{e['id']} {t['name']}" for e in tpl for t in e['templates'] if t['read_by_new_design']==RX]
a(f"- Templates and unit families with a reader that no walk drew ({len(rxt)}): {', '.join(rxt)}.")
a(f"- Icons not in use (30): 10 Day Master line marks, 5 older section marks, 2 remedies, 2 yin and yang marks, dom-rel, 4 interface icons, 6 inline drawings. Picture families for the obsolete section ({len(im['families_for_the_obsolete_section'])}): {', '.join(im['families_for_the_obsolete_section'])}."); a('')
a('## 5. Disagreements, step 1: station, registry, contract, REA_03'); a('')
for d in dis: a(f"{d['n']}. **{d['between']}.** {d['what']}.")
a('')
a('## 6. Disagreements, step 8: a document\'s count against the code'); a('')
for i,d in enumerate(A['doc_vs_code'],1): a(f"{i}. **{d['what']}.** Document: {d['doc']}. Code: {d['code']}. {d['finding'][0].upper()+d['finding'][1:]}.")
a('')
a('## 7. Counts I could not prove, and what the walk did not open'); a('')
fails=[m for r in deep for m in (r.get('missed') or [])]
a(f"- The deep walk taps a control once in a run (by its class, text and label), at most 16 new controls a stop. It does not type in a field, sign in, pay, share, or send a Mentor message. It does not open the routes app-selfreport, app-manual and app-draw as pages of the new design: they open by route and no door leads to them. Steps that failed: {len(fails)}{' ('+'. '.join(fails[:4])+')' if fails else ''}.")
a(f"- A yes rests on text drawn in a walk. {sum(1 for r in reg if r['read_by_new_design']=='yes' and r.get('seen_deep',0)==0)} registry yes answers rest on the first walk, on a pattern or on labels with a named reader, and carry a confidence note.")
a('- JIAZI 60 has no list in code. ENERGY_STATE 7, GROUND 5, STRUCTURE_STATUS 3 and DOMAIN_MEASURE 3 are read from function bodies. SHOWN, SEEN_KIND, SEASON_JOB, GATE_SET, STRUCTURE_RULE, MEET_KIND, TURN_KIND and WORLD_PART are read from the unit keys, with no constant behind them.')
a('- The sentence frames behind the day and pair measure facts (142 and 53 distinct sentences) are the audit\'s numbers, not recounted.')
a('- A picture set by a style rule is not caught by the walk. The icon census is that of 2026-12-03, checked against the sprite ids of today\'s walks.')
a('- One render error came up in the first walk: `LadderReading` threw "Cannot read properties of undefined (reading \'el\')" twice and the error boundary recovered (`tmp/vite.log`). Not traced.'); a('')
a('## 8. Open questions'); a('')
a('The thirteen questions of the first report are answered by `01_AXIS_RULINGS.md`. Left for the director:')
Q=['`tpl_relation_row`: the sentence "{El} is your {function}" is drawn from JSX. Is the station pattern the variable of that field, or is the field code text to move into the station (QA B1, in doubt).',
 'The rows marked reader_exists_not_drawn: a reader exists and no walk drew them. Keep them live, or settle each with the engine over a large set of charts in Phase 2.',
 'POLE in the keys is written three ways (grow, release, even. helping, heavy. catalyst, friction, balanced). The map needs one member list with these as aliases.']
for i,q in enumerate(Q,1): a(f"{i}. {q}")
a('')
a('## 9. After the buddy check'); a('')
fixed=lambda k: G(k)['read_by_new_design']
tp=lambda f,n: next(t['read_by_new_design'] for e in tpl if e['id']==f for t in e['templates'] if t['name']==n)
a(f"- **B1, live content marked not read.** The walk now opens every expander, tab and control (`deepwalk.mjs`) and every answer was computed again. Now: GOD.decade_lines {fixed('GOD.decade_lines')} ({seenof('GOD.decade_lines')}), tpl_depth GOD · year_domain {tp('tpl_depth','GOD · year_domain')}, CONDITION.defline {fixed('CONDITION.defline')}, CONDITION.fold_verdict {fixed('CONDITION.fold_verdict')}, STEM.dm_mechanism {fixed('STEM.dm_mechanism')}, POSITION.slot_zh {fixed('POSITION.slot_zh')}, tpl_codex_tests score {tp('tpl_codex_tests','score')}, reason {tp('tpl_codex_tests','reason')}, root {tp('tpl_codex_tests','root')}, allies {tp('tpl_codex_tests','allies')}, tpl_ladder function_plain {tp('tpl_ladder','function_plain')}, tpl_hour_chip {tp('tpl_hour_chip','pattern')}, tpl_rx_ribbon pattern {tp('tpl_rx_ribbon','pattern')}, tpl_type name {tp('tpl_type','name')}. tpl_relation_row is {tp('tpl_relation_row','pattern')} and flagged in doubt. A row with a reader that no walk drew is {RX}, never no, and stays out of the obsolete feed.")
six=['POSITION.term_zh','POSITION.slot_zh','CONDITION.zh','TG_PATTERN.name_zh','TG_PATTERN.trigger_gods','FUNCTION_METRICS.gods']
a(f"- **B2, variants with text.** `inv_station.py` now counts text in any script and in lists. The six fields read {', '.join(str(G(k)['variants_with_text']) for k in six)}. Every variable was counted again: {sum(1 for r in reg if r['variants_with_text']==r['variant_files'])} of 98 hold text in every variant file. The Latin unit and label counts are unchanged, and labels in Chinese are counted beside them.")
inn=lambda k: ' · '.join(f"{i['set']}×{i['n']}"+(f" ({i['per_variant_max']} a variant)" if i['per_variant_max']<i['n'] else '') for i in G(k)['inner'])
a(f"- **B3, inner dimensions.** Each inner set is now the union of the sub keys over all files, named only when every member belongs to the set. ELEMENT_PAIR.carry: {inn('ELEMENT_PAIR.carry')}. carry_yin: {inn('ELEMENT_PAIR.carry_yin')}. GOD.decade_lines: {inn('GOD.decade_lines')}. POSITION.domain_climb: {inn('POSITION.domain_climb')}, where the 5 are headline and recognition and the three tense forms. STEM.ladder: {G('STEM.ladder')['inner'][0]['n']} sub keys.")
a(f"- **B4, axis tags of unit families.** `keygram.py` replaces the tags guessed from sizes. All 103 families are placed and {sum(1 for x in A['unit_key_classes'] if x['unplaced_tokens'])} hold a token no rule took. mark is MARK×5. STAR · arriving is PERIOD×2 (decade, year). head is LEAD_KIND×7 with its own sub sets. rule is FAMILY×5 and POLE. Tense and a, b are recorded as forms and alternates. none, any and quiet are literals.")
a(f"- **S1, S2.** {len(A['axes'])} sets now (59 before): TENSE and ALTERNATE as form and alternate sets, STRENGTH, LEAD_KIND, CARRY_STATE, STEM_ELEMENT, ELEMENT_POLARITY, COMPAT_ART, HEXAGRAM_LINE, TIE, and the sets the unit keys use. The eight proofs of S2 cite the right constant and line.")
a(f"- **S3.** A label answer needs a reader named in code. FAMILY.shadow_noun {fixed('FAMILY.shadow_noun')}, GOD.charge {fixed('GOD.charge')}, FAMILY.family_key {fixed('FAMILY.family_key')}. tpl_carry_lead: Overfueled {tp('tpl_carry_lead','Overfueled')}, Underfueled {tp('tpl_carry_lead','Underfueled')}, Balanced {tp('tpl_carry_lead','Balanced')}.")
a('- **S4.** The zero probe patterns are now looked for by their fixed words in order and settled from code where the walk is silent. Each carries its basis. The tpl_hour_chip difference is disagreement 15 of section 5.')
a(f"- **S5.** The journey sprite is a source for its 23 base symbols and no id is left without a source. The family ar is POLE × 3 with 2 drawn. The 24 inline drawings have a file, a line and a name. The five first run signs are filed under ELEMENT and the two taichi marks under POLARITY. The collection sits in {len(it['collection_families'])} families.")
a(f"- **S6.** {im['raster_files_on_disk']} raster files and 2 svg. App icons are out of the obsolete feed. `retired.json · images` and section 4 list the same {len(im['families_for_the_obsolete_section'])} families. The fourth year sign is dropped: the Year page shows three years, so the grid needs {im['files_needed']} and holds {im['files_present']}.")
a('- **S7.** The measure family is named ROLE (5), folding to POLE × 3 on the page. The third domain measure is effort.')
a('- **S8.** Section 7 says what the walk opens and what it does not.')
a('- **N3.** Recorded: the words sheet of the Reading tab, GLOSS and STAGE_EN (`variables_existing.json · code_built_text`), the birth chart as an engine output (`metrics_existing.json`, family BIRTH_CHART), and the routes with no door.')
a('- **Rulings.** Axis ids follow `01_AXIS_RULINGS.md` section D (GOD_POSITION, TG_PAIRING, ELEMENT_PAIR_UNORDERED, the ELEMENT order, FAMILY members with aliases). The obsolete feed carries the statuses of ruling 11.')
open(W+'SUMMARY.md','w').write('\n'.join(L)+'\n')
V['open_questions']=Q
json.dump(V,open(W+'variables_existing.json','w'),ensure_ascii=False,separators=(',',':'))
print('SUMMARY.md lines',len(L))
