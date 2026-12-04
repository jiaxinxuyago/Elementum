#!/usr/bin/env python3
"""Phase 2A · after variables.json: say on every NEW_AXIS how many variables are keyed by it, or that it is a part only."""
import json, os, collections
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = json.load(open(BASE + '/axes.json')); VJ = json.load(open(BASE + '/variables.json')); V = VJ['variables']
use = collections.Counter(v['axis'] for v in V); form = collections.Counter(v['form_axis'] for v in V if v['form_axis'])
part_of = collections.defaultdict(list)
for a in A['axes']:
    for p in a['of']: part_of[p].append(a['id'])
for a in A['axes']:
    n = use.get(a['id'], 0); a['used_by'] = {'variables': n, 'as_form': form.get(a['id'], 0), 'part_of': part_of.get(a['id'], [])}
    if 'NEW_AXIS' in a['flags']:
        if n: a['flag_note']['NEW_AXIS'] = f"No folder in the station and no name in REA_01. {n} variable{'s are' if n > 1 else ' is'} keyed by it, so it must be created."
        elif part_of.get(a['id']): a['flag_note']['NEW_AXIS'] = 'No folder in the station and no name in REA_01. No variable is keyed by it alone: it is a part of ' + ', '.join(part_of[a['id']][:6]) + ('.' if len(part_of[a['id']]) <= 6 else ' and more.')
        elif form.get(a['id']): a['flag_note']['NEW_AXIS'] = 'No folder in the station and no name in REA_01. It is used as a form of other variables.'
        else: a['flag_note']['NEW_AXIS'] = 'No folder in the station and no name in REA_01. No variable of the base is keyed by it today: the engine or a page reads it as a set.'
json.dump(A, open(BASE + '/axes.json', 'w'), ensure_ascii=False, indent=2)
# the variables carry the finished notes of their axis
FN = {a['id']: a['flag_note'] for a in A['axes']}
for v in VJ['variables']:
    for f in ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED'):
        if f in v['flags'] and f in FN[v['axis']]: v['flag_note'][f] = f"{v['axis']}: {FN[v['axis']][f]}"
json.dump(VJ, open(BASE + '/variables.json', 'w'), ensure_ascii=False, indent=2)
new = [a for a in A['axes'] if 'NEW_AXIS' in a['flags']]
print('NEW_AXIS', len(new), 'keyed by a variable', sum(1 for a in new if a['used_by']['variables']), 'part only', sum(1 for a in new if not a['used_by']['variables'] and a['used_by']['part_of']), 'neither', [a['id'] for a in new if not a['used_by']['variables'] and not a['used_by']['part_of']])
