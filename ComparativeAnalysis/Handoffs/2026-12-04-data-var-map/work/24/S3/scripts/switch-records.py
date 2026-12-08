# B26 S3: switch the map records of the S3 variables from code to the station.
# python3 switch-records.py <repo root>
import json, sys, collections
root = sys.argv[1]
P = f'{root}/Reading/Database/datamap/variables.json'
d = json.load(open(P))
st = {}
for f in ['tpl_domains', 'tpl_stars']:
    st[f] = json.load(open(f'{root}/Reading/Database/templates/by_axis/json/TEMPLATED/{f}.json'))
# variable -> (station file, key)
SW = {
 'code.DomainsViews.claim': ('tpl_domains', 'claim'),
 'code.depthResolve.domain_intro': ('tpl_domains', 'domain_intro'),
 'code.DepthViews.seatHead': ('tpl_domains', 'seat_head'),
 'code.depthResolve.seat_meta': ('tpl_domains', 'seat_meta'),
 'code.depthResolve.gap_label': ('tpl_domains', 'gap_label'),
 'code.depthResolve.period_label': ('tpl_domains', 'period_label'),
 'code.domainsResolve.notes': ('tpl_domains', 'notes'),
 'code.DepthViews.domain_frames': ('tpl_domains', 'frames'),
 'code.depthResolve.star_where': ('tpl_stars', 'star_where'),
 'code.DepthViews.stars_years_lock': ('tpl_stars', 'years_lock'),
}
done = []
for v in d['variables']:
    i = v['id']
    if i == 'code.AlmanacYearB2.lock_whole_year':
        add = ' B26 S3 (8 December 2026): the year voice gate refused this line (build-year-content.mjs --gate: unknown family "lock", slot {year} not allowed), so it does not go into tpl_year. By the fallback of work/21/PLAN.md S3 it goes to tpl_almanac in batch S4.'
        if 'B26 S3' not in v.get('notes', ''):
            v['notes'] = v.get('notes', '') + add
        done.append((i, 'kept on code, notes'))
        continue
    if i not in SW:
        continue
    f, key = SW[i]
    val = st[f]['candidates'][key]
    forms = sorted(val.keys()) if isinstance(val, dict) else []
    n = max(1, len(forms))
    old = v['source']
    also = []
    if old.get('kind') == 'code':
        also.append(f"{old['path']} ({old['key']})")
        also += old.get('also', [])
    prov = [r for r in st[f]['$provenance'] if isinstance(r, dict) and r.get('batch') == 'B26 S3' and r.get('field') == key][0]
    v['source'] = {'kind': 'station', 'path': f'TEMPLATED/{f}.json', 'key': f'candidates.{key}', 'also': [s.strip() for s in prov['adopted_from'].split(': ', 1)[1].split(' · ')] + [a for a in old.get('also', []) if a.split(':')[0] not in prov['adopted_from'] or a.split(' ')[0] not in prov['adopted_from']]}
    v['forms'] = n
    v['form_axis'] = 'PART' if n > 1 else None
    v['units'] = n
    v['written'] = n
    v['flag_note']['NOT_IN_STATION'] = f'The station holds the words since B26 S3 (8 December 2026), TEMPLATED/{f}.json, candidates.{key}. No code reads them yet: the app reads its own copy (source.also) until the B26 batch of its file.'
    note = f" B26 S3 (8 December 2026): the words moved into the station, read from the code: {n} {'unit' if n == 1 else 'units'}" + (f", each a form ({', '.join(forms)})" if forms else '') + '. Fill-ins and where each copy lives: the $provenance row of the key in the station file. The code before the switch: ' + ', and '.join(also) + '.'
    if 'B26 S3' not in v.get('notes', ''):
        v['notes'] = v.get('notes', '') + note
    done.append((i, f'{f}.{key}', n))
open(P, 'w').write(json.dumps(d, ensure_ascii=False, indent=2) + '\n')
for x in done: print(*x)
