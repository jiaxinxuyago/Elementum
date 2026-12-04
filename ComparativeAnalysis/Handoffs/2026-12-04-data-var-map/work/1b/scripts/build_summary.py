#!/usr/bin/env python3
# Phase 1B: the step 1 disagreement list (written into variables_existing.json) and SUMMARY.md.
import json, os, re, collections
ROOT='/home/user/elementum/'; W=ROOT+'ComparativeAnalysis/Handoffs/2026-12-04-data-var-map/work/1b/'
J=lambda f: json.load(open(W+f))
V=J('variables_existing.json'); M=J('metrics_existing.json'); IC=J('icons_existing.json'); IM=J('images_existing.json'); R=J('retired.json'); A=J('axes_existing.json'); rea=J('tmp/rea03.json'); st=J('tmp/station.json'); code=J('tmp/code.json')
reg=V['registry']; tpl=V['templated']; T=V['totals']
stkeys={r['key'] for r in reg}; names=set(rea['rea_names'])
rea_missing=sorted(n for n in names-stkeys-{t['id'] for t in tpl} if re.fullmatch(r'[a-z_0-9A-Z]+',n) and n not in ('ELEMENT_PAIR','POSITION','TG_PATTERN','echo_of','face'))
st_not_rea=sorted(stkeys-names); tpl_not_rea=sorted({t['id'] for t in tpl}-names)
R_=lambda k: next(r for r in reg if r['id']==k)
dis=[
 dict(n=1,between='station and _ORDER.json',what=f"TEMPLATED holds 34 files and _ORDER.json lists {st['order_counts']['TEMPLATED']}. Missing from the order: tpl_chapters, tpl_depth, tpl_domains, tpl_stars, tpl_year. The transcription checker also maps 29 of the 34 (those five go through their own build tools)"),
 dict(n=2,between='station and by_variable',what=f"98 registry fields sit under 91 key names, so the pivot has 91 files. Six names are shared across axes: {', '.join(k+' ('+' + '.join(v)+')' for k,v in V['keys_shared_across_axes'].items())}. A variable id must carry its axis"),
 dict(n=3,between='REA_03 §3 to §5 and the station',what=f"{len(rea_missing)} variables REA_03 names have no station key: {', '.join(rea_missing)}. self_card is LIVE LOCKED ×30 in REA_03 and sits in the station only as the retired set STEM_BAND · retired_2026-10-17_band_card"),
 dict(n=4,between='the station and REA_03 §3 to §5',what=f"{len(st_not_rea)} of the 91 registry key names are not named in REA_03 §3 to §5 (among them fn_reading, edge, adj_chips, domain_climb, decade_lines, ladder, head, story, bars, run_line, turn_catalyst). {len(tpl_not_rea)} of the 34 templated files are not named there: {', '.join(tpl_not_rea)}"),
 dict(n=5,between='REA_03 status and the station',what="tpl_carry_row and tpl_pool_bridge are LIVE in REA_03 and their station files hold retired content only. tpl_presence_frames and tpl_pattern_conclusion are PLANNED and hold empty patterns. dm_claims is PLANNED in REA_03, written 10 of 10 in the station and drawn by the new design. stem_keywords is RETIRED in REA_03 and the new Day Master page draws the keywords (28 of 30 seen). inscription is UNSURFACED in REA_03 and the new design draws it (8 of 10 seen)"),
 dict(n=6,between='REA_03 §1 and the station folders',what="§1 has no row for ELEMENT_PAIR ×25, TG_PATTERN ×9 or FUNCTION_METRICS ×5, and gives POSITION ×7 where the folder holds 70 (god by seat). §2.3 counts about 41 templated globals, the folder holds 34. §1 marks STEM·BAND and ELEMENT·GOD Planned, both are written and live (30 of 30, 50 of 50)"),
 dict(n=7,between='the code registry (archetypeSource.js) and the station',what="STEM_CARD_DATA still exports subtitle, chips, yourNature.phrase, elementIntro, blocks and manual, and TG_CARD_DATA exports every legacy ten-god field. The station holds all of that only as __ore (306 and 237 units). The walk saw none of it drawn with the switch on. EnergyManualScreen.jsx and readingResolve.js still import the two tables"),
 dict(n=8,between='the contract (archetypeSchema.js) and the code registry',what=f"ARCHETYPE_SCHEMA has groups gifts and shadows on the stem record. STEM_CARD_DATA has neither (they moved to dmPools.js, built from the station). The record has identity.inscription, keywords and overview, which the contract does not list. archetypeCoverage.js walks the contract and counts the two groups as optional and missing (15 fields present, 0 required missing for 庚)"),
 dict(n=9,between='the contract and everything else',what=f"VARY_DIMENSIONS has 13 dimensions. It has no dimension for the seat (7), the family (5), the element pair (25), the 8 parts of life, the star (19) or the period. tgPattern is 5 there and the station's TG_PATTERN is 9, a different class. lifeDomain is 4 there and the engine has 8. TIERS is free, pro, internal, mixed and pricing.js has free, seeker, advisor. The compound tg·lifeDomain×40 in code reads stem·lifeDomain×40 in REA_03 §1"),
 dict(n=10,between='the dev bar mirror (devVariables.js) and the station',what="the Schema tab lists 35 variables on 5 surfaces of the older screens. 10 of its names are not station keys (stem_literacy, condition, lead_god_per_element, function_noun, roles, adj, glossary_body, self_card, position, k2_energy_card). It lists no variable of Domains, Life Chapters, Stars, the Blueprint, the Almanac, the year or compatibility"),
 dict(n=11,between='station text and code text',what="11 tables in src/content hold text with no live station key: dailyGuidance RELATIONS (35 units), PERSONA_READING (50), ENERGY_CONTENT (30), PERSONA_DOMAINS (13), FACE_CARD ruleT and ruleB (10), RIBBON_INTRO (5), ENERGY_TILE pol and art (5), DM_READING_FALLBACK (4), and the two legacy card tables. The Codex (8 entries, CodexScreen.jsx) has no station file either"),
 dict(n=12,between='FUNCTION_METRICS and the checker',what="the measure scale sits beside candidates in FUNCTION_METRICS/*.json (key scale) and the retired lines sit under retired_gloss, outside __ore. The checker compares candidates only, so neither is under the transcription check (audit defect D5, still true)"),
 dict(n=13,between='the station folder STEM_BAND_PATTERN and the code',what="the README says 15 hand-authored 庚 variants live in stemVariants.js. STEM_VARIANTS holds 30 keys, all stem by band, and no pattern grain"),
 dict(n=14,between='CONDITION files and their fields',what="the folder holds 5 files. 3 are conditions with 10 fields each. 2 are remedy terms (channel, refill) with 5 fields (term, zh, defline, appr_tail, kind). remedy is written for 2 of the 3 conditions (Balanced has none by design)"),
]
V['disagreements']=dis
json.dump(V,open(W+'variables_existing.json','w'),ensure_ascii=False,separators=(',',':'))
# ---------- SUMMARY.md ----------
u=lambda xs: sum(x['units'] for x in xs)
by=lambda v: [r for r in reg if r['read_by_new_design']==v]
tc=collections.Counter(); tu=collections.Counter()
for e in tpl:
    for t in e['templates']: tc[t['read_by_new_design']]+=1; tu[t['read_by_new_design']]+=(t.get('units') or t.get('strings') or 0)
L=[]; a=L.append
a('# Phase 1B: the variable base as it stands'); a('')
a('Date 2026-12-04. Every number here comes from a script in `scripts/` and can be made again. Nothing outside this folder was changed.'); a('')
a('## 1. How it was made')
a('- `inv_station.py` walks the station. `codemap.mjs` is the transcription checker with its writes removed: it gives the field map between the station and `src/content`. `map_content.mjs` matches every string of `src/content` against the station. `inv_code.mjs` reads every set from the code\'s own constants. `inv_icons.mjs` reads the icon sources and the census of 2026-12-03. `assets.py` is the audit\'s picture walker, run again today.')
n_on=sum(len(r['chart'].split(','))*len(r['tiers']) for r in V['walk_runs'] if r['design']=='on' and 'almanac' not in r['file'])
a(f"- `textwalk.mjs`, `yearwalk.mjs` and `seatwalk.mjs` walk the running build and keep every line of text and every picture path a page draws: {n_on} chart and tier runs with the switch on (0 steps missed), 104 Almanac readings opened tile by tile, 1 run with the switch off, and the seats list of an energy with the switch off. `probe_walk.py` then asks of each station string: was it drawn. A string counts only through text no other variable holds.")
a('- `read_by_new_design` has the values yes, no, only-with-the-switch-off, and for 8 unit families not-seen-in-walk (a resolver selects them, no walked chart or day called them).'); a('')
a('## 2. Totals'); a('')
a('| File | What | Count |'); a('|---|---|---|')
a(f"| variables_existing.json | station JSON files | {T['station_json_files']} (+ README of STEM_BAND_PATTERN + _ORDER.json = 260) |")
a(f"| | registry variables (axis and key) | {T['registry_variables']} under {T['distinct_registry_keys']} key names. {T['registry_units']:,} units, {T['registry_labels']:,} labels, {T['registry_words']:,} words |")
a(f"| | templated files | {T['templated_files']}, holding {T['templated_templates']} templates or unit families. {T['templated_units']:,} units, {T['templated_labels']} labels, {T['templated_words']:,} words |")
a(f"| | live units in all | {T['registry_units']+T['templated_units']:,} (the audit counted 7,291 on 2026-12-03) |")
a(f"| | registry variables read by the new design | yes {len(by('yes'))} ({u(by('yes')):,} units). no {len(by('no'))} ({u(by('no'))} units). only with the switch off {len(by('only-with-the-switch-off'))} ({u(by('only-with-the-switch-off'))} units) |")
a(f"| | templates and unit families read | yes {tc['yes']} ({tu['yes']:,} strings). no {tc['no']} ({tu['no']}). not seen in the walk {tc['not-seen-in-walk']} ({tu['not-seen-in-walk']}). only with the switch off {tc['only-with-the-switch-off']} ({tu['only-with-the-switch-off']}) |")
a(f"| | tables in src/content with text outside the live station | {T['outside_station_tables']} |")
mt=M['totals']; a(f"| metrics_existing.json | measure families | {mt['families']}, holding {mt['single_measures']} single measures. {mt['measures_a_reader_sees_as_levels']} are level or thread measures (15 function, 5 day, 7 pair, 3 domain). {mt['plain_marks']} plain marks |")
it=IC['totals']; a(f"| icons_existing.json | icons | {it['distinct_ids']} ({it['with_an_id']} with an id, {it['inline']} inline). {it['in_use']} in use, {it['not_in_use']} not. {it['reading_collection']} in the reading collection, in {sum(1 for f in IC['families'] if f['axis']!='none')} axis families |")
im=IM['totals']; a(f"| images_existing.json | pictures | {im['images_on_disk']} files, {im['megabytes']} MB, {im['families']} families. {im['variant_grid_families']} variant grids need {im['files_needed']} files and hold {im['files_present']} ({im['files_missing']} missing). {im['families_seen_new_design']} families seen drawn by the new design |")
rt=R['totals']; a(f"| retired.json | retired sets in `__ore` | {rt['ore_sets']} ({rt['ore_units']:,} units, {rt['ore_words']:,} words). The audit's 112 plus 3 written since (`retired_2026-12-03_beta1_batch` in GOD, POSITION, TEMPLATED). 3 of the 115 are notes, not content |")
a(f"| | other retired keys | {rt['other_retired_keys']} (`retired_gloss`, {rt['other_retired_units']} measure lines). Held: STEM_BAND_PATTERN ×150 |")
a(f"| | variables no new screen reads | {rt['variables_not_read_by_new_design']} rows ({rt['of_which_only_switch_off']} only with the switch off). {rt['icon_ids_not_in_use']} icon ids not in use. {rt['image_families_not_seen']} picture families not seen |")
a(f"| axes_existing.json | sets found in code | {len(A['axes'])}. {len(A['unit_key_classes'])} unit key classes. {len(A['doc_vs_code'])} places where a document and the code differ |"); a('')
a('## 3. Every set found, with its count and proof'); a('')
a('| Set | Count | Proof (file under `Elementum_App/src/`, constant, line) |'); a('|---|---|---|')
for x in A['axes']:
    a(f"| {x['id']} | {x['count']} | `{x['proof'].replace('src/','')}`{':'+str(x['line']) if x['line'] else ''} |")
a('')
a('Station folders. POSITION\'s 70 files are GOD × POSITION: 10 gods by 7 seats (year, month and hour stem and branch, and the day branch. The day stem is the Day Master and holds no god). TG_PATTERN\'s 9 are the nine named classical pairings of gods (食神制杀, 伤官见官, 财官相生 and six more), each with its trigger gods and target parts of life. It is not the contract\'s tgPattern ×5.'); a('')
a('| Folder | JSON files | Made of |'); a('|---|---|---|')
for f in A['station_folders']: a(f"| {f['folder']} | {f['json_files']} | {f['made_of']} |")
a('')
a('## 4. What the new design does not read'); a('')
no_real=[r for r in by('no') if 'role' not in r and r['variants_with_text']>0]
a(f"- Registry, written and not drawn ({len(no_real)}): {', '.join(r['id'] for r in no_real)}.")
a(f"- Registry, drawn only with the switch off ({len(by('only-with-the-switch-off'))}): {', '.join(r['id'] for r in by('only-with-the-switch-off'))}. The seats list of an energy has no door in the new energy page (two tiles, EP1), so the seat readings are off the new design.")
a(f"- Registry, empty today: {', '.join(r['id'] for r in reg if r['variants_with_text']==0 and 'role' not in r)}.")
a(f"- Templated files with nothing drawn: {', '.join(e['id'] for e in tpl if e['families_read'].startswith('0/'))}.")
a('- Unit families not drawn: tpl_almanac ENERGY · year (19, Life Chapters\' lines took their place) and PUSH (15, read by the push worker). tpl_depth season_job (18, no resolver builds the key).')
a('- Icons not in use (30): 10 Day Master line marks, 5 older section marks, 2 remedies, 2 yin and yang marks, dom-rel, 4 interface icons, 6 inline drawings. Pictures with no reader: pair painting 3:2 (5 files), fan painting (5), function painting (5), persona painting (0 of 10 painted).'); a('')
a('## 5. Disagreements, step 1: station, registry, contract, REA_03'); a('')
for d in dis: a(f"{d['n']}. **{d['between']}.** {d['what']}.")
a('')
a('## 6. Disagreements, step 8: a document\'s count against the code'); a('')
for i,d in enumerate(A['doc_vs_code'],1): a(f"{i}. **{d['what']}.** Document: {d['doc']}. Code: {d['code']}. {d['finding'][0].upper()+d['finding'][1:]}.")
a('')
a('## 7. Counts I could not prove'); a('')
a('- A no rests on the walk: 17 runs of every page, 104 Almanac readings, and one static check (the seats list). It is proof that those charts did not draw the text, not that no chart can. GOD.decade_lines (120 units) is the weakest: `domainsResolve.js` reads it and no walked page showed it, switch on or off.')
a(f"- Short labels (one to three words) are matched as whole words. {sum(1 for r in reg if r.get('confidence')=='weak')} registry answers rest on labels or shared text alone and are marked weak.")
a('- JIAZI 60 has no list in code. ENERGY_STATE 7, GROUND 5, BOND 6, STRUCTURE_STATUS 3 and DOMAIN_MEASURE 3 are read from function bodies, not constants.')
a('- The sentence frames behind the day and pair measure facts (142 and 53 distinct sentences) are the audit\'s numbers, not recounted.')
a('- A picture set by a CSS class is not caught by the walk. The icon census is that of 2026-12-03: today\'s walk saw again 44 of its 59 sprite ids and no new id (the other 15 are drawn inline).')
a('- One render error came up during the walk: `LadderReading` threw "Cannot read properties of undefined (reading \'el\')" twice and the error boundary recovered (`tmp/vite.log`). Not traced.'); a('')
a('## 8. Open questions for the director'); a('')
Q=['The seat class: is the true axis GOD × POSITION (70), and do the seat fields off the new design (reading, relations, turns, shadow, health) go to the obsolete section or wait for a page.',
 'CONDITION holds two classes in one folder: 3 conditions and 2 remedies. One axis of 5 or two axes.',
 'FAMILY has five key sets (core, root, voice, drive, duty. self, resource or seal. Body to Order. own, feeds, tames) and two folders (FAMILY, FUNCTION_METRICS). Which names are the members.',
 'The yin lines: is ELEMENT_PAIR 25 with sparse yin twins (16 to 25 written), or ELEMENT_PAIR × POLARITY 50, or STEM × ELEMENT 50 as the scroll strips already are.',
 'Tense (lived, now, coming, ahead) and the a and b variants in Life Chapters, Stars, Domains and the year: an axis that multiplies the count, or lines inside a variant.',
 'ENERGY_STATE 7 in the Almanac and the year (grow, need, heavy, even and three for the core): one axis, or POLE and VOLUME and CONDITION under one key.',
 'The year: JIAZI 60 with 3 signs written and one more needed a year. Is the count 60 or one a year. The hexagram class is 64 with 6 lines each (449 units).',
 'The pair class for compatibility: text by 15 unordered element pairs, teaser by 5 relations, pictures by 11, measures by the two whole charts.',
 'The grain of a measure line: LEVEL 5 or the 3 bands, and for trait measures by POLE as the retired drafts were (75 lines).',
 'Blueprint classes: STEM × month BRANCH 120 for the season, STRUCTURE 11 with status 3 and a breaker (116 written, sparse). What is the full count.',
 'Written and unread: k2_overview, structural_interaction, decade_lines, face_teaser, the Self-Report (55), the Elemental Draw (20), the legacy card tables. Obsolete, or planned for a page.',
 'Text with no station file: the Codex (8 entries), dailyGuidance (35), PERSONA_READING (50), the measure fact sentences. Into the station, or left in code as interface text.',
 'STEM_BAND_PATTERN ×150: obsolete or planned. And the contract file archetypeSchema.js: rewrite to the new axes or retire.']
for i,q in enumerate(Q,1): a(f"{i}. {q}")
open(W+'SUMMARY.md','w').write('\n'.join(L)+'\n')
print('SUMMARY.md lines',len(L)); V['open_questions']=Q
json.dump(V,open(W+'variables_existing.json','w'),ensure_ascii=False,separators=(',',':'))
weak=sum(1 for r in reg if r.get('confidence')=='weak'); print('weak',weak,'no_real',len(no_real))
