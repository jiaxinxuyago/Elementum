#!/usr/bin/env python3
"""Phase 2A · merge the calendar runs (count_calendar.mjs)."""
import json, collections, os
S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/2a/'
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
T = collections.defaultdict(collections.Counter); run = {'charts': 0, 'seconds': 0, 'errors': {}, 'years': []}
for f in ['cal_a.json', 'cal_b.json', 'cal_c.json', 'cal_d.json']:
    J = json.load(open(S + f))
    for k, v in J['tallies'].items(): T[k].update(v)
    run['charts'] += J['run']['charts']; run['seconds'] += J['run']['seconds']; run['years'].append(J['run']['years']); run['errors'].update(J['run']['errors'])
run['span'] = {'year_signs': '2024 to 2083 (60 signs)', 'year_sign_in_full': '2024 to 2035', 'months': 'February 2025 to January 2028 (36)', 'days': '365 from 2026-02-04'}
json.dump({'run': run, 'tallies': {k: dict(v) for k, v in T.items()}}, open(BASE + '/calendar_counts.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('charts', run['charts'], 'errors', run['errors'], 'tallies', len(T))
