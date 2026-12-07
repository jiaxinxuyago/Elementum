import json, os, sys, re, collections
sys.path.insert(0, os.path.dirname(__file__))
from meta import *
from batches import S, R
WT = sys.argv[1]; OUT = sys.argv[2]; CMP = json.load(open(sys.argv[3]))
DB = WT + '/Reading/Database/'
V = [x for x in json.load(open(DB + 'datamap/variables.json'))['variables'] if x['type'].startswith('text.')]
assert len(V) == 293
tplpath = {}
for root, ds, fs in os.walk(DB + 'templates/by_axis/json'):
  for f in fs:
    if f.endswith('.template.json'):
      d = json.load(open(os.path.join(root, f))); tplpath[d['$template']] = (os.path.relpath(os.path.join(root, f), DB + 'templates/by_axis/json'), d)
batch_of = collections.defaultdict(list)
for b in S: 
  for v in b[2]: batch_of[v].append(b[0])
for b in R:
  for v in b[2]: batch_of[v].append(b[0])
rows = []
for x in V:
  i = x['id']; s = x['source']; r = dict(id=i, type=x['type'], status=x['status'], axis=x['axis'], units=x['units'], written=x['written'], template=tplpath[i][0])
  if s['kind'] == 'station' and s['path'] == '(not in the station)':
    r.update(cls='P', why='planned, no station file and no words yet')
  elif i in P_STATION:
    r.update(cls='P', station=s['path'] + ' :: ' + s['key'], why=P_STATION[i])
  elif s['kind'] == 'station':
    g = GEN.get(s['path']) or GEN_BY_ID.get(i)
    if i in B_STATION:
      r.update(cls='B', station=s['path'] + ' :: ' + s['key'], app=B_STATION[i])
      if i in CMP: r.update(agree=CMP[i]['agree'], evidence=CMP[i]['detail'])
      else: r.update(agree=True, evidence='export-reading-templates.mjs (in npm run check) compares this code table with the station field by field: in sync on d5aa8c5f')
      r['checked_by_check'] = i not in ('CONDITION.term', 'REMEDY.term') and not (i == 'STEM.archetype_name') and not (i == 'tpl_type · circle')
    elif g:
      r.update(cls='A', station=s['path'] + ' :: ' + s['key'], generator=g[0], app=[g[1]], planned=x['status'] == 'planned')
    else:
      raise SystemExit('unclassed station ' + i)
  else:
    if i in B_CODE:
      app, st = B_CODE[i]
      r.update(cls='B', app=app, station=st, agree=CMP[i]['agree'], evidence=CMP[i]['detail'], checked_by_check=i.startswith('POSITION.'))
    elif i in C:
      app, also, st, why = C[i]
      r.update(cls='C', app=app, also=also, station_should=st, reason=why, map_kind=s['kind'])
    else:
      raise SystemExit('unclassed code ' + i)
  r['batches'] = batch_of.get(i, [])
  rows.append(r)
cnt = collections.Counter(r['cls'] for r in rows)
print(cnt)
# coverage: every B and C variable is switched by an app batch; every C (and twin, elementIntro) has one station batch
SB = {b[0] for b in S}; RB = {b[0] for b in R if b[0] != 'M'}
for r in rows:
  if r['cls'] in 'BC':
    if not [b for b in r['batches'] if b in RB]: print('NO APP BATCH', r['id'])
    need_s = r['cls'] == 'C' or r['id'] in ('tpl_hour_chip · pattern', 'tpl_relation_row · pattern', 'code.archetypeSource.STEM_CARD_DATA.elementIntro')
    ns = [b for b in r['batches'] if b in SB]
    if need_s and len(ns) != 1: print('STATION BATCH COUNT', r['id'], ns)
  elif r['batches']: print('BATCH ON NON-BC', r['id'])
# disjointness of edited files
owner = {}
def norm(f): return re.sub(r' \(.*$', '', f).strip()
for b in S:
  for f in b[3] + b[4]:
    k = norm(f); 
    if k in owner: print('CLASH', k, owner[k], b[0])
    owner[k] = b[0]
for b in R:
  files = b[3] if b[0] != 'M' else b[3]
  for f in files:
    k = norm(f)
    if k in owner: print('CLASH', k, owner[k], b[0])
    owner[k] = b[0]
# every code file a B/C variable names sits in a batch that lists the variable
appfiles = {}
for b in R:
  if b[0] == 'M': continue
  for f in b[3]: appfiles[norm(f)] = b
for r in rows:
  if r['cls'] not in 'BC': continue
  for a in (r.get('app') or []) + (r.get('also') or []):
    m = re.match(r'(src/[\w/\.]+\.(?:jsx|js))', a)
    if not m or 'generated' in a: continue
    f = m.group(1)
    b = appfiles.get(f)
    if not b: print('FILE IN NO BATCH', r['id'], f)
    elif r['id'] not in b[2]: print('FILE BATCH MISSES VAR', r['id'], f, b[0])
for b in R:
  for f in b[3]:
    if b[0] != 'M' and not os.path.exists(WT + '/Elementum_App/' + norm(f)): print('NO SUCH FILE', f)
json.dump(rows, open(OUT + '/rows.json', 'w'), ensure_ascii=False, indent=1)
