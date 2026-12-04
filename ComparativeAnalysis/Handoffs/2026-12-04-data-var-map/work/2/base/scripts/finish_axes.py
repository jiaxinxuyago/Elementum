#!/usr/bin/env python3
"""Phase 2A · after variables.json: the tier of every NEW_AXIS (ruling 29), decided from the variables, and remap.json."""
import json, os, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)); BASE = os.path.dirname(HERE); sys.path.insert(0, HERE)
from axes_def import ALIASES
A = json.load(open(BASE + '/axes.json')); VJ = json.load(open(BASE + '/variables.json')); V = VJ['variables']
keyed = collections.defaultdict(list); form = collections.Counter(v['form_axis'] for v in V if v['form_axis'])
for v in V:
    keyed[v['axis']].append(v)
    if v.get('per'): keyed[v['per']].append(v)
part_of = collections.defaultdict(list)
for a in A['axes']:
    for p in a['of']: part_of[p].append(a['id'])
for a in A['axes']:
    vs = keyed.get(a['id'], []); n = len(vs)
    a['used_by'] = {'variables': n, 'as_form': form.get(a['id'], 0), 'part_of': part_of.get(a['id'], [])}
    a.pop('new_axis_tier', None)
    if 'NEW_AXIS' not in a['flags']: continue
    # to_write: a planned variable, or a partial one whose missing units a ruling asks for, is keyed by it
    ask = [v for v in vs if v['status'] == 'planned' or (v['status'] == 'partial' and v.get('ruling'))]
    if ask:
        a['new_axis_tier'] = 'to_write'; rul = sorted({v['ruling'] for v in ask}); miss = sum(v['units'] - v['written'] for v in ask if not v.get('per'))
        a['flag_note']['NEW_AXIS'] = f"No folder in the station and no name in REA_01. To write: {len(ask)} of its {n} variable{'s' if n > 1 else ''} wait for content a ruling asks for ({', '.join(rul)})."
    elif n:
        a['new_axis_tier'] = 'to_home'
        a['flag_note']['NEW_AXIS'] = f"No folder in the station and no name in REA_01. To home: {n} variable{'s are' if n > 1 else ' is'} keyed by it, written and drawn. The content lives in a TEMPLATED file or in code and needs only a name and a home."
    else:
        a['new_axis_tier'] = 'part_only'; po = part_of.get(a['id'], [])
        a['flag_note']['NEW_AXIS'] = 'No folder in the station and no name in REA_01. Part only: no variable is keyed by it alone. ' + ('It is a part of ' + ', '.join(po[:6]) + (' and more.' if len(po) > 6 else '.') if po else 'It is a set of outcomes the engine or a page reads.')
json.dump(A, open(BASE + '/axes.json', 'w'), ensure_ascii=False, indent=2)
# the variables carry the finished notes of their axis
FN = {a['id']: a['flag_note'] for a in A['axes']}
for v in V:
    for f in ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED'):
        if f in v['flags'] and f in FN[v['axis']]: v['flag_note'][f] = f"{v['axis']}: {FN[v['axis']][f]}" + (f" Written again for each year sign (JIAZI): {FN['JIAZI'][f]}" if v.get('per') and f in FN['JIAZI'] else '')
        elif f in v['flags'] and v.get('per') and f in FN[v['per']]: v['flag_note'][f] = f"{v['per']}: {FN[v['per']][f]}"
json.dump(VJ, open(BASE + '/variables.json', 'w'), ensure_ascii=False, indent=2)
# remap.json: every id renamed or retired since the base was first handed over, and the one retired against work/1b
remap = {'note': 'Old id to new. The merge fixes the bindings of the page builders by this file. No variable id of work/1b was renamed.',
  'axes': [{'old': k, 'new': v['axis'], **({'per': v['per']} if v.get('per') else {}), 'ruling': 28 if k == 'ELEMENT_GOD_POLE' else 26, 'how': 'renamed' if k == 'ELEMENT_GOD_POLE' else 'the year sign left the axis: bind the chart class and carry per JIAZI'} for k, v in ALIASES.items()],
  'variables': [{'old': 'tpl_depth · TEMPLATED · season_need', 'new': None, 'now_in': 'obsolete.json', 'how': 'retired: no code builds its key and the engine never drew it'},
                {'old': 'tpl_share_coreline · pattern', 'new': None, 'now_in': 'obsolete.json', 'how': 'ruling 21: drawn nowhere'}],
  'variables_added_beside_a_1b_id': [{'beside': 'CONDITION.term', 'added': 'REMEDY.term', 'when': 'the field draws Channel or Refill'}, {'beside': 'CONDITION.defline', 'added': 'REMEDY.defline', 'when': 'the field draws the definition line of a remedy'}],
  'metric_aliases': {al: v['id'] for v in V if v['type'] in ('metric', 'derived') for al in v.get('aliases', [])}}
json.dump(remap, open(BASE + '/remap.json', 'w'), ensure_ascii=False, indent=2)
new = [a for a in A['axes'] if 'NEW_AXIS' in a['flags']]
print('NEW_AXIS', len(new), dict(collections.Counter(a['new_axis_tier'] for a in new)))
print('to_write:', [a['id'] for a in new if a['new_axis_tier'] == 'to_write'])
