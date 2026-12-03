# The live Stars station in the gate's file shape ({units: [{key, kind, page, text}], _approved}), for
#   python3 station_units.py [out.json]      (default: batch-landed-units.json beside this file)
#   node ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/gate.mjs <out.json> --all
# Kind and page come from the humanized handoff's current.json; a star_void key it does not hold is a star_void unit.
import json, os, sys
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
ROOT = os.path.abspath(HERE + '../../../..') + '/'
H = ROOT + 'ComparativeAnalysis/Prompts/out/handoff/2026-11-29-stars-humanized/'
units = json.load(open(ROOT + 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_stars.json', encoding='utf8'))['candidates']['units']
meta = {x['key']: x for x in json.load(open(H + 'current.json', encoding='utf8'))['units']}
approved = [x['key'] for x in json.load(open(H + 'approved.json', encoding='utf8'))['units']]
out = []
for k, t in units.items():
    if k in meta: out.append({'key': k, 'kind': meta[k]['kind'], 'page': meta[k]['page'], 'text': t})
    elif 'star_void' in k: out.append({'key': k, 'kind': 'star_void', 'page': 'void', 'text': t})
    else: sys.exit('no kind for ' + k)
dst = sys.argv[1] if len(sys.argv) > 1 else HERE + 'batch-landed-units.json'
json.dump({'units': out, '_approved': approved}, open(dst, 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print(len(out), 'units ->', dst)
