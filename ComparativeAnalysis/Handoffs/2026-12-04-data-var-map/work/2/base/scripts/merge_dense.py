#!/usr/bin/env python3
"""Phase 2A · merge the dense runs (count_engine.mjs dense: every day 1940 to 2010 at the twelve double-hours, and one cast with no hour)."""
import json, collections, os
S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/2a/'
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = collections.defaultdict(collections.Counter); run = {'charts': 0, 'hourless': 0, 'seconds': 0, 'errors': {}, 'years': [], 'mode': 'dense'}
for f in ['dense_a.json', 'dense_b.json', 'dense_c.json', 'dense_d.json']:
    J = json.load(open(S + f))
    for k, v in J['tallies'].items(): T[k].update(v)
    for k in ('charts', 'hourless', 'seconds'): run[k] += J['run'][k]
    run['years'].append(J['run']['years']); run['errors'].update(J['run']['errors'])
# the status note each chart would read: the path key when it is written, the structure key otherwise (depthResolve.js:253)
units = set(J['units']['tpl_depth'])
SID = {'正官': 'zhengguan_ge', '七杀': 'qisha_ge', '正财': 'zhengcai_ge', '偏财': 'piancai_ge', '正印': 'zhengyin_ge', '偏印': 'pianyin_ge', '食神': 'shishen_ge', '伤官': 'shangguan_ge', '建禄': 'jianlu_ge', '月刃': 'yueren_ge', '月劫': 'yuejie_ge'}
keys = collections.Counter()
for k, n in T['STRUCTURE·STATUS·BREAKER·PATH'].items():
    s, st, b, p = k.split('|'); base = f'STRUCTURE {SID[s]} · status.{st}.{b}'; kp = f'{base}.{p}'
    keys[kp if (p != '-' and kp in units) else base] += n
written = sorted(u for u in units if u.startswith('STRUCTURE ') and ' · status.' in u)
res = {'run': run, 'tallies': {k: dict(v) for k, v in T.items()},
       'structure_status_keys': {'asked': dict(keys), 'written': len(written), 'written_reached': sorted(k for k in written if k in keys), 'written_unreached': sorted(k for k in written if k not in keys), 'asked_not_written': sorted(k for k in keys if k not in units)}}
json.dump(res, open(BASE + '/dense_counts.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('charts', run['charts'], 'hourless', run['hourless'], 'errors', run['errors'])
