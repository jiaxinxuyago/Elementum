#!/usr/bin/env python3
"""Phase 2A · merge the engine runs and set reached cells against written units. Read-only on the app."""
import json, sys, collections, os
S = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/2a/'
BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def merge(files):
    T = collections.defaultdict(collections.Counter); yr = {}; run = {'charts': 0, 'hourless': 0, 'seconds': 0, 'errors': {}, 'years': []}
    last = None
    for f in files:
        J = json.load(open(S + f)); last = J
        for k, v in J['tallies'].items(): T[k].update(v)
        for k, (n, has) in J['year_reads'].items():
            e = yr.setdefault(k, [0, has]); e[0] += n
        for k in ('charts', 'hourless', 'seconds'): run[k] += J['run'][k]
        run['years'].append(J['run']['years']); run['errors'].update(J['run']['errors'])
    return {k: dict(v) for k, v in T.items()}, yr, run, last
def families(T, yr, last):
    """for each unit family of the five built files: written, reached, unreached, asked and not written"""
    drawn = collections.Counter(); draft = collections.Counter()
    for name, v in T.items():
        if name.startswith('keys.'):
            for k, n in v.items():
                flag, key = k.split('|', 1); (draft if flag == 'D' else drawn)[key] += n
    for k, (n, has) in yr.items():
        if has: drawn[k] += n
        else: draft[k] += n
    out = {}; allkeys = set()
    for f, keys in last['units'].items():
        fam_of = last['fam_of'][f]; fams = collections.defaultdict(list)
        for k in keys: fams[fam_of[k]].append(k); allkeys.add(k)
        for fam, ks in fams.items():
            reached = [k for k in ks if drawn.get(k)]; un = [k for k in ks if not drawn.get(k)]
            out[f + ' · ' + fam] = {'written': len(ks), 'reached': len(reached), 'unreached': len(un), 'unreached_keys': sorted(un), 'draws': sum(drawn[k] for k in reached)}
    # keys a page asked for that no file holds (a draft line stood in), by family
    def famname(k):
        if ' · ' in k:
            h, t = k.split(' · '); return h.split(' ')[0] + ' · ' + t.split('.')[0]
        tk = k.split('.'); f = []; i = 0
        if tk[i] == 'lived': f.append(tk[i]); i += 1
        if i < len(tk) and tk[i] == 'title': f.append(tk[i]); i += 1
        if i < len(tk): f.append(tk[i])
        return '.'.join(f)
    asked = collections.defaultdict(dict)
    for k, n in draft.items(): asked[famname(k)][k] = n
    stray = {k: n for k, n in drawn.items() if k not in allkeys}
    return out, {k: v for k, v in asked.items()}, stray
if __name__ == '__main__':
    main = ['ec_a.json', 'ec_b.json', 'ec_c.json', 'ec_d.json']
    T, yr, run, last = merge(main); fam, asked, stray = families(T, yr, last)
    res = {'run': run, 'tallies': T, 'families': fam, 'asked_not_written': asked, 'drawn_keys_in_no_unit_file': stray, 'compat_art_all_pairs': last['compat_art_all_pairs']}
    if os.path.exists(S + 'ec_young.json'):
        T2, yr2, run2, last2 = merge(['ec_young.json']); fam2, asked2, stray2 = families(T2, yr2, last2)
        # the cells only a reader under sixteen reaches
        res['young'] = {'run': run2, 'tallies': T2, 'families': fam2, 'asked_not_written': asked2}
        T3, yr3, run3, last3 = merge(main + ['ec_young.json']); fam3, asked3, stray3 = families(T3, yr3, last3)
        res['both'] = {'families': fam3}
    json.dump(res, open(BASE + '/engine_counts.json', 'w'), ensure_ascii=False, separators=(',', ':'))
    print('charts', run['charts'], 'hourless', run['hourless'], 'errors', run['errors'], 'tallies', len(T), 'families', len(fam), 'young', res.get('young', {}).get('run', {}).get('charts'))
