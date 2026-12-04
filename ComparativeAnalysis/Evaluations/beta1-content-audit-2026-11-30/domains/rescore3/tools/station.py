"""Flat read of the live Domains / Blueprint / seat station: key -> (file, text). Read only.
A copy of ../../rescore/batch/station.py with the Domains notes (tpl_domains domain_note.*) added."""
import json, os
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../../../..'))
ST = 'Reading/Database/templates/by_axis/json/'
def rd(p): return json.load(open(os.path.join(ROOT, p)))
SEAT_FIELDS = ['defline','teaser','reading','relations','turn_catalyst','turn_friction','shadow_line','health_line']
def load():
    out = {}
    pdir = ST + 'POSITION/'
    for f in sorted(os.listdir(os.path.join(ROOT, pdir))):
        if not f.endswith('.json'): continue
        seat = f[:-5]; c = rd(pdir + f)['candidates']
        for k in SEAT_FIELDS:
            if isinstance(c.get(k), str): out[f'POSITION {seat} · {k}'] = (pdir + f, c[k])
        for d, t in (c.get('domain_readings') or {}).items(): out[f'POSITION {seat} · domain_readings.{d}'] = (pdir + f, t)
        for d, u in (c.get('domain_climb') or {}).items():
            for k, t in u.items():
                if isinstance(t, str): out[f'POSITION {seat} · domain_climb.{d}.{k}'] = (pdir + f, t)
    for f in sorted(os.listdir(os.path.join(ROOT, ST + 'GOD'))):
        if not f.endswith('.json'): continue
        g = f[:-5]; c = rd(ST + 'GOD/' + f)['candidates']
        for d, poles in (c.get('decade_lines') or {}).items():
            for pole, ts in poles.items():
                for tense, t in ts.items(): out[f'GOD {g} · decade_lines.{d}.{pole}.{tense}'] = (ST + 'GOD/' + f, t)
    for k, t in rd(ST + 'TEMPLATED/tpl_depth.json')['candidates']['units'].items():
        out[k] = (ST + 'TEMPLATED/tpl_depth.json', t)
    tpl = rd(ST + 'TEMPLATED/tpl_domains.json')['candidates']
    for fam in ['domain_gaps']:
        for d, gs in tpl[fam].items():
            for g, t in gs.items(): out[f'TEMPLATED tpl_domains · {fam}.{d}.{g}'] = (ST + 'TEMPLATED/tpl_domains.json', t)
    for fam in ['domain_unruled','domain_unruled_headline','domain_waiting','domain_waiting_headline']:
        for d, t in tpl[fam].items(): out[f'TEMPLATED tpl_domains · {fam}.{d}'] = (ST + 'TEMPLATED/tpl_domains.json', t)
    for grp, m in (tpl.get('domain_note') or {}).items():
        for k, t in m.items(): out[f'TEMPLATED tpl_domains · domain_note.{grp}.{k}'] = (ST + 'TEMPLATED/tpl_domains.json', t)
    for f in sorted(os.listdir(os.path.join(ROOT, ST + 'TG_PATTERN'))):
        if not f.endswith('.json'): continue
        k = f[:-5]; c = rd(ST + 'TG_PATTERN/' + f)['candidates']
        for d, t in (c.get('domain_lines') or {}).items(): out[f'TG_PATTERN {k} · domain_lines.{d}'] = (ST + 'TG_PATTERN/' + f, t)
        if c.get('fused_line'): out[f'TG_PATTERN {k} · fused_line'] = (ST + 'TG_PATTERN/' + f, c['fused_line'])
    return out
if __name__ == '__main__':
    s = load(); print(len(s))
