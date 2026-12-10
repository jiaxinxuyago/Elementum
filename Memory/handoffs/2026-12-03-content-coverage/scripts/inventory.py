#!/usr/bin/env python3
# CB audit: walk every file under Reading/, parse every json, count units, words, __ore. Read-only.
import json, os, re, sys, collections
ROOT = '/home/user/elementum/Reading'
OUT = '/tmp/claude-0/-home-user-elementum/38f07762-0e2b-5fe4-ac80-7bcb73c29e1a/scratchpad/cb'
codemap = json.load(open(OUT + '/codemap.json'))
mapped = {}
def leaves(v, path=()):
    if isinstance(v, str):
        yield path, v
    elif isinstance(v, dict):
        for k, x in v.items(): yield from leaves(x, path + (k,))
    elif isinstance(v, list):
        for i, x in enumerate(v): yield from leaves(x, path + (i,))
def nulls(v):
    if v is None: return 1
    if isinstance(v, dict): return sum(nulls(x) for x in v.values())
    if isinstance(v, list): return sum(nulls(x) for x in v)
    return 0
WORD = re.compile(r"[A-Za-z0-9'’%]+")
def wc(s): return len(WORD.findall(s))
META = {'dim','echo_of','door','face','god','key','id','zh','hz','persona','status','$status','kind','pole','glyph','icon','el','element'}
def count(v):
    units = words = labels = tmpl = 0
    for p, s in leaves(v):
        if p and isinstance(p[-1], str) and p[-1] in META: continue
        n = wc(s)
        if n >= 4:
            units += 1; words += n
            if '{' in s: tmpl += 1
        elif n >= 1: labels += 1
    return units, words, labels, tmpl
for e in codemap:
    for f, v in e['fields'].items():
        u, w, l, t = count(v)
        mapped[(e['axis'], e['name'], f)] = (u, w, l)

fam = collections.OrderedDict()
def F(name):
    return fam.setdefault(name, dict(files=0, json=0, md=0, other=0, bytes=0, units=0, words=0, labels=0, nulls=0, ore_units=0, ore_words=0, parse_fail=0))
station_fields = collections.OrderedDict()   # (axis, field) -> dict
ore_sets = collections.OrderedDict()          # (axis, setkey) -> units, words, files
other_retired = collections.OrderedDict()
rew = collections.OrderedDict()
nfiles = 0
allfiles = []
for dp, dn, fn in os.walk(ROOT):
    dn.sort()
    for f in sorted(fn):
        p = os.path.join(dp, f); rel = os.path.relpath(p, ROOT); nfiles += 1
        allfiles.append(rel)
        parts = rel.split(os.sep)
        ext = f.rsplit('.', 1)[-1].lower() if '.' in f else ''
        if parts[0] == 'Documents': famname = 'Documents'
        elif parts[:2] == ['Database', 'templates']:
            famname = 'station ' + '/'.join(parts[2:4]) if len(parts) > 3 else 'station (root files)'
        elif parts[:2] == ['Database', 'Rewrites']:
            famname = 'Rewrites/' + (parts[2] if len(parts) > 3 else '(root)')
        elif parts[:2] == ['Database', 'Prompts']:
            famname = 'Prompts/' + (parts[2] if len(parts) > 3 else '(pack)')
        else: famname = 'Database (root files)'
        g = F(famname); g['files'] += 1; g['bytes'] += os.path.getsize(p)
        if ext == 'json': g['json'] += 1
        elif ext == 'md': g['md'] += 1
        else: g['other'] += 1
        if ext == 'md':
            try: g['words'] += wc(open(p, encoding='utf8').read())
            except Exception: g['parse_fail'] += 1
        if ext != 'json': continue
        try: d = json.load(open(p, encoding='utf8'))
        except Exception as ex:
            g['parse_fail'] += 1; continue
        if parts[:4] == ['Database', 'templates', 'by_axis', 'json'] and len(parts) == 6:
            axis = parts[4]; name = f[:-5]
            cand = d.get('candidates') or {}
            for field, v in cand.items():
                if field == '__ore': continue
                u, w, l, t = count(v)
                sf = station_fields.setdefault((axis, field), dict(files=0, units=0, words=0, labels=0, nulls=0, tmpl=0, mapped_files=0, mapped_units=0, empty_files=0))
                sf['files'] += 1; sf['units'] += u; sf['words'] += w; sf['labels'] += l; sf['tmpl'] += t; sf['nulls'] += nulls(v)
                if u + l == 0: sf['empty_files'] += 1
                if (axis, name, field) in mapped:
                    sf['mapped_files'] += 1; sf['mapped_units'] += mapped[(axis, name, field)][0]
                g['units'] += u; g['words'] += w; g['labels'] += l; g['nulls'] += nulls(v)
            ore = dict(d.get('__ore') or {})
            if isinstance(cand.get('__ore'), dict): ore.update(cand['__ore'])
            for k, v in ore.items():
                u, w, l, t = count(v)
                kk = re.sub(r'^retired_', '', k)
                o = ore_sets.setdefault((axis, k), dict(files=0, units=0, words=0, labels=0))
                o['files'] += 1; o['units'] += u; o['words'] += w; o['labels'] += l
                g['ore_units'] += u; g['ore_words'] += w
            for k, v in d.items():
                if k in ('candidates', '__ore', '$provenance', 'provenance', 'sources', 'construct', 'candidate_note', 'status_note', 'field_status', 'derivation_law', 'reading_note', 'budget', 'scale', '$archetype', 'axis', 'key', 'canonical_name'): continue
                if isinstance(v, (dict, list)):
                    u, w, l, t = count(v)
                    if u + l:
                        o = other_retired.setdefault((axis, k), dict(files=0, units=0, words=0, labels=0))
                        o['files'] += 1; o['units'] += u; o['words'] += w; o['labels'] += l
        elif parts[:2] == ['Database', 'Rewrites'] and 'by_axis' in parts and len(parts) > 3:
            run = parts[2]
            cand = d.get('candidates') or {}
            u, w, l, t = count(cand)
            r = rew.setdefault(run, dict(cells=0, units=0, words=0, fields=collections.Counter(), filed=d.get('$filed'), by=d.get('$generated_by')))
            r['cells'] += 1; r['units'] += u; r['words'] += w
            axis = parts[5] if len(parts) > 5 else '?'
            for field in cand: r['fields'][axis + '.' + field] += 1
            g['units'] += u; g['words'] += w
        elif parts[:3] == ['Database', 'templates', 'by_variable'] or (parts[:2] == ['Database', 'Rewrites'] and 'by_variable' in parts):
            pass  # generated pivots of the by_axis truth: counted as files only

# adoption of rewrites: $provenance entries in the station naming a model
adopt = collections.Counter()
for dp, dn, fn in os.walk(ROOT + '/Database/templates/by_axis/json'):
    for f in fn:
        if not f.endswith('.json'): continue
        d = json.load(open(os.path.join(dp, f), encoding='utf8'))
        pv = d.get('$provenance') or []
        if isinstance(pv, list):
            for e in pv:
                if isinstance(e, dict): adopt[str(e.get('model') or e.get('from') or e.get('source') or '?')] += 1

res = dict(nfiles=nfiles, families=fam, station_fields={f'{a}.{b}': v for (a, b), v in station_fields.items()}, ore_sets={f'{a}::{b}': v for (a, b), v in ore_sets.items()}, other_retired={f'{a}::{b}': v for (a, b), v in other_retired.items()}, rewrites={k: dict(v, fields=dict(v['fields'])) for k, v in rew.items()}, adopt=dict(adopt))
json.dump(res, open(OUT + '/inventory.json', 'w'), ensure_ascii=False, indent=1)
print('FILES WALKED', nfiles)
print('\nFAMILIES  files json md other | units words labels nulls | ore_units ore_words | parse_fail')
tot = collections.Counter()
for k, v in fam.items():
    if k.startswith('Rewrites/'): 
        for kk in v: tot[kk] += v[kk]
        continue
    print(f"{k:42s} {v['files']:5d} {v['json']:4d} {v['md']:4d} {v['other']:3d} | {v['units']:6d} {v['words']:8d} {v['labels']:6d} {v['nulls']:5d} | {v['ore_units']:6d} {v['ore_words']:7d} | {v['parse_fail']}")
print(f"{'Rewrites (all runs)':42s} {tot['files']:5d} {tot['json']:4d} {tot['md']:4d} {tot['other']:3d} | {tot['units']:6d} {tot['words']:8d}")
