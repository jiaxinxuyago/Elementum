#!/usr/bin/env python3
"""Phase 2A · build obsolete.json: the feed of work/1b with the corrections of rulings F, 21 and 22, the empty fields,
the retired sets of the station, the obsolete axes, the icons and pictures no page draws."""
import json, os, sys, re, collections
HERE = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.dirname(HERE)
B1 = os.path.join(BASE, '..', '..', '1b') + '/'
RT = json.load(open(B1 + 'retired.json')); VE = json.load(open(B1 + 'variables_existing.json')); IE = json.load(open(B1 + 'icons_existing.json'))
AX = {a['id']: a for a in json.load(open(BASE + '/axes.json'))['axes']}
NR = json.load(open(HERE + '/not_read.json')); F = json.load(open(BASE + '/facts.json'))
reg = {r['id']: r for r in VE['registry']}; tpl = {f"{t['id']} · {x['name']}": (t, x) for t in VE['templated'] for x in t['templates']}
out = []; ids = set()
def row(id, what, type, axis, count, units, words, lives_in, status, why, retired=None, replaced_by=None, flags=(), **extra):
    assert id not in ids, id; ids.add(id)
    r = {'id': id, 'what': what, 'type': type, 'axis': axis, 'count': count, 'units': units, 'words': words, 'lives_in': lives_in, 'status': status, 'retired': retired, 'why': why, 'replaced_by': replaced_by, 'flags': list(flags)}
    r.update(extra); out.append(r)
AXMAP = {'CONDITION + REMEDY': 'CONDITION'}
WHY = {'written_no_page': 'Written, and no page of the new design draws it (ruling 11).', 'old_design_only': 'Drawn only where the design switch is off. To be deleted on release (ruling 11).', 'parked_by_ruling': 'Parked by owner ruling GD14: the Self-Report has no door and its code stays.'}
SEAT = {'POSITION.defline', 'POSITION.reading', 'POSITION.teaser', 'POSITION.domain_readings', 'POSITION.relations', 'POSITION.turn_catalyst', 'POSITION.turn_friction', 'POSITION.shadow_line', 'POSITION.health_line'}
CODE_ID = {'STEM_CARD_DATA': 'code.archetypeSource.STEM_CARD_DATA', 'TG_CARD_DATA': 'code.archetypeSource.TG_CARD_DATA', 'FACE_CARD': 'code.facesContent.FACE_CARD', 'PERSONA_DOMAINS': 'code.facesContent.PERSONA_DOMAINS', 'DM_READING_FALLBACK': 'code.readingContent.DM_READING_FALLBACK', 'ENERGY_CONTENT': 'code.readingContent.ENERGY_CONTENT', 'ENERGY_TILE': 'code.surfaceContent.ENERGY_TILE', 'RIBBON_INTRO': 'code.surfaceContent.RIBBON_INTRO'}
ct = {x['what']: x for x in RT['code_tables_outside_the_station']}
n_feed = 0
for x in RT['variables_no_new_screen_reads']:
    name = x['what']
    if name in ('tpl_hour_chip · pattern', 'tpl_relation_row · pattern'): continue  # ruling 21: the station twin is the variable of the field, not obsolete
    n_feed += 1; status = x['status']; flags = ['NO_DOOR'] if status != 'parked_by_ruling' else []
    if name.startswith('code table '):
        key = name.replace('code table ', ''); c = ct[key]; axis = re.sub(r' ×.*| \(.*', '', x['axis']); axis = axis if axis in AX else 'TEMPLATED'
        why = WHY[status] + ' ' + c['proof']
        if key == 'STEM_CARD_DATA': why = 'The legacy fields of the table (subtitle, chips, yourNature.phrase, blocks, manual) are read by EnergyManualScreen.jsx only, on the route app-manual, which no door leads to. One field of the table is live and is not in this row: identity.elementIntro is sent to the Mentor (consultantPayload.js:148) and is the variable code.archetypeSource.STEM_CARD_DATA.elementIntro (ruling F).'
        if key == 'ENERGY_TILE': why += ' The pol field holds the same words as the station field ELEMENT.energy_tile_tag (N4).'
        row(CODE_ID[key], 'variable', 'text.reading', axis, AX[axis]['count'], x['units'] - (20 if key == 'STEM_CARD_DATA' else 0), None, x.get('lives_in') or c['file'], status, why, flags=flags + ['NOT_IN_STATION'])
        continue
    if name in reg:
        r = reg[name]; axis = AXMAP.get(r['axis'], r['axis']); units = r['units'] + r['labels'] + r['labels_in_chinese']
        why = ('Ruling 1: a seat field. The content is written and the new energy page has no door to the seats list. ' if name in SEAT else '') + WHY[status] + ' ' + x['basis']
        row(name, 'variable', 'text.reading' if r['units'] else 'text.vocab', axis, AX[axis]['count'] if axis in AX else r['axis_count'], units, r['words'], x['content_lives'].replace('by_axis/json/', ''), status, why.strip(), flags=flags, code_home=x.get('code_home'))
    else:
        t, tx = tpl[name]; axis = tx.get('axis') or 'TEMPLATED'; axis = axis if axis in AX else 'TEMPLATED'
        units = tx.get('strings', tx.get('units')); why = WHY[status] + ' ' + x['basis']
        if name == 'tpl_share_coreline · pattern': why = 'Ruling 21: the share card line is drawn nowhere. JourneyStage.jsx:1888 sits in the branch taken when SC_LIVE is false, and liveFlags.js sets it true.'
        if name.startswith('tpl_self_report'): why += ' A reader who owns a Self-Report still has it sent to the Mentor (consultantPayload.js:162, ruling 22).'
        row(name, 'variable', 'text.template', axis, AX[axis]['count'], units, tx.get('words'), x['content_lives'].replace('by_axis/json/', '') + f" · candidates.{tx['name']}", status, why, flags=flags)
# the fields that hold no text, and the one unit the engine settled
n_empty = 0
for x in RT['empty_fields_and_push_lines_not_content']:
    if x['status'] != 'empty': continue
    n_empty += 1; name = x['what']
    if name in reg:
        r = reg[name]; axis = AXMAP.get(r['axis'], r['axis'])
        row(name, 'variable', 'text.reading', axis, AX[axis]['count'], 0, 0, f"{r['axis_folder']}/*.json · candidates.{r['key']}", 'written_no_page', 'The field is held in the station and holds no text in any file. No page of the new design reads it.', flags=[])
    else:
        t, tx = tpl[name]
        row(name, 'variable', 'text.template', 'TEMPLATED', 1, 0, 0, f"TEMPLATED/{t['id']}.json · candidates.{tx['name']}", 'written_no_page', 'The template is held in the station and holds no text. REA_03 lists it as planned. No page of the new design reads it.', flags=[])
t, tx = tpl['tpl_depth · TEMPLATED · season_need']
row('tpl_depth · TEMPLATED · season_need', 'variable', 'text.template', 'TEMPLATED', 1, 1, tx.get('words'), 'TEMPLATED/tpl_depth.json · candidates.units["TEMPLATED tpl_depth · season_need.none"]', 'written_no_page', 'Settled by the engine and the code: no file builds this key (depthResolve.js builds GOD <id> · season_need.<state> only), and the main and young runs drew it for 0 of 51,000 charts. work/1b had it as a reader that no walk drew.', flags=['NO_DOOR'])
assert len([r for r in out]) == len(NR['registry_not_read']) + len(NR['templated_not_read']) + 8, (len(out), len(NR['registry_not_read']), len(NR['templated_not_read']))
# the retired sets of the station
for s in RT['station_ore_sets']:
    row(f"ore.{s['axis']}.{s['set']}" + ('' if s['where'].startswith('top') else '.in_candidates'), 'variable', 'text.reading', AXMAP.get(s['axis'], s['axis']) if s['axis'] in AX else {'POSITION': 'GOD_POSITION', 'TG_PATTERN': 'TG_PAIRING'}.get(s['axis'], s['axis']), None, s['units'] + s['labels'], s['words'], s['content_lives'].replace('by_axis/json/', ''), 'retired_ore',
        (s.get('why') or 'Retired content, kept in the station.') + (' A note only, not content.' if s.get('is_note_only') else ''), retired=s.get('retired_on'), replaced_by='. '.join(s['replaced_by']) if isinstance(s.get('replaced_by'), list) else s.get('replaced_by'), files=s['files'])
for s in RT['station_other_retired_keys']:
    row('ore.' + s['what'].replace(' · ', '.').replace('/', '.').replace('.json', ''), 'variable', 'text.reading', 'FUNCTION_MEASURE_BAND', 75, s['units'], s['words'], s['content_lives'].replace('by_axis/json/', ''), 'retired_ore',
        'Retired draft of 2026-10-15 (owner: no level lines, static bars). Owner ruling CBR-1 A of 2026-12-03 revives these lines: the five files hold 75, which are the planned variable MEASURES.function_line.', retired='2026-10-15', replaced_by='MEASURES.function_line (planned, CBR-1 A)')
n_ore = len(RT['station_ore_sets']); n_gloss = len(RT['station_other_retired_keys'])
# obsolete axes
n_ax = 0
for a in AX.values():
    if a['status'] != 'obsolete': continue
    n_ax += 1
    row('axis.' + a['id'], 'axis', None, a['id'], a['count'], None, None, a['count_source'], 'axis_obsolete', (a['flag_note'].get('AXIS_CHANGED') or a.get('note') or a['basis']), flags=a['flags'])
row('axis.contract.archetypeSchema', 'axis', None, None, None, None, None, 'Elementum_App/src/contract/archetypeSchema.js', 'axis_obsolete', 'The contract file describes the legacy model: 13 dimensions with no seat, family, element pair, 8 parts of life, star or period, tier names that pricing no longer uses, and the record of the legacy stem card. The generated map replaces it as the source of axes. The file is app code and is left in place (ruling 13). archetypeCoverage.js still reads it.', flags=['AXIS_CHANGED'])
# icons no page draws
n_ic = 0
fam_of = {i['id']: i for i in IE['icons']}
for f in RT['icons']['not_drawn_by_new_design']:
    for i in f['ids']:
        n_ic += 1; ic = fam_of.get(i, {})
        row('icon.' + i, 'icon', 'icon', f['axis'].upper() if f['axis'] != 'none' else None, None, 1, None, ', '.join(ic.get('sources') or []) or 'see icons_existing.json', 'icon_unused', f"{f['name']}: no page of the new design draws it." + (f" Its twin in the new collection: {ic['obsolete_twin']}." if ic.get('obsolete_twin') else ''), replaced_by=ic.get('obsolete_twin') or None)
# picture families no page draws
for g in RT['images']:
    ax_id = {'STEM × ELEMENT': 'STEM_ELEMENT', 'FAMILY': 'FAMILY', 'GOD': 'GOD'}.get(g['axis'])
    row('image.' + re.sub(r'[^a-z0-9]+', '_', g['family'].lower()).strip('_'), 'image', 'image', ax_id, AX[ax_id]['count'] if ax_id else None, g['files_present'], None, 'Elementum_App/public' + g['path'], 'image_unused', g['basis'] + ('. ASR-1 A: the scroll strip stands for it.' if g['family'].startswith('Pair painting') else '. ASR-2 A: the persona seal slot is hidden.' if g['family'].startswith('Persona') else ''), replaced_by='image.scroll_strip' if g['family'].startswith('Pair painting') else None)
json.dump({'obsolete': out}, open(BASE + '/obsolete.json', 'w'), ensure_ascii=False, indent=2)
c = collections.Counter(r['status'] for r in out)
print('obsolete rows', len(out), dict(c)); print('feed', n_feed, 'empty', n_empty, 'season_need 1', 'ore', n_ore, 'retired_gloss', n_gloss, 'axes', n_ax, '+ the contract file', 'icons', n_ic, 'pictures', len(RT['images']))
print('units in retired_ore', sum(r['units'] or 0 for r in out if r['status'] == 'retired_ore'), 'units written with no page', sum(r['units'] or 0 for r in out if r['status'] in ('written_no_page', 'old_design_only', 'parked_by_ruling')))
