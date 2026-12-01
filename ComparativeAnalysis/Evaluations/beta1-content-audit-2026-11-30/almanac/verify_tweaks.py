# Verifies every TWEAK against the station: the key exists, the new text obeys the laws and the field's budget, keeps its
# slots and required opening, and adds no word the pages that show it already carry. Writes tweaks.json and tweaks-dropped.json.
import json, re, os, subprocess, collections
from tweaks_src import TWEAKS, DROPPED, OTHER
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'; ROOT = os.path.abspath(HERE + '../../../..') + '/'
FILE = 'Reading/Database/templates/by_axis/json/TEMPLATED/tpl_almanac.json'
st = json.load(open(ROOT + FILE, encoding='utf8'))['candidates']['units']
sample = {u['key'] for u in json.load(open(ROOT + 'ComparativeAnalysis/Handoffs/2026-11-29-humanized-language/almanac/sample.json', encoding='utf8'))['units']}
pages = json.load(open(HERE + 'pages.json', encoding='utf8'))
LAW = [('dash', r'[—–]'), ('semicolon', r';'), ('colon', r':'), ('hedge', r'\b(may|might|perhaps|probably|likely|tends? to|sometimes|often|could)\b'), ('you can', r'\byou can\b'), ('fate word', r'\b(fate|destiny|lucky|luck|fortune|verdict)\b'), ('digit', r'\d'), ('system word', r'\b(gate|seat|bond|pillar|branch|stem|root|void)\b'), ('already', r'\balready\b'), (', and you', r', and you\b'), ('you feel', r'\byou feel\b'), ('ask', r'\basks?\b|\basking\b'), ('reach', r'\breach'), (', so', r', so\b')]
def budget(k):
    if k.startswith('PUSH'): return (4, 14, 2)
    if k.startswith('ENERGY'): return (16, 32, 2)
    if '· head.land' in k: return (2, 7, 0)
    if '· head.' in k: return (2, 6, 0)
    if '· land.' in k: return (16, 38, 2)
    if '· echo.' in k: return (10, 25, 1)
    if '· mark.' in k or k.startswith('STAR'): return (12, 30, None)
    if k.startswith('PUSH'): return (4, 14, 2)
    return (1, 99, None)
STOP = set('that this with your you the and from them they their into each some more what which while though over where when have has been were will does than then it its a an of to in on at as is are for by or not no own one'.split())
def words(t): return [w for w in re.findall(r"[a-z']+", t.lower()) if len(w) > 3 and w not in STOP]
out, bad = [], []
for i, (k, new, ids, why) in enumerate(TWEAKS, 1):
    errs = []
    if k not in st: errs.append('key not in station'); old = None
    else: old = st[k]
    if k in sample or k.startswith('TEMPLATED tpl_almanac · rule.'): errs.append('owner-ruled word for word')
    if old == new: errs.append('no change')
    for name, rx in LAW:
        if name == 'ask' and not k.startswith('ENERGY') and 'echo' not in k and 'head' not in k: continue
        if re.search(rx, new, re.I): errs.append('law: ' + name)
    sents = [s for s in re.split(r'(?<=[.!?])\s+', new) if s]
    if any(s.count(',') > 2 for s in sents): errs.append('more than two commas in a sentence')
    lo, hi, ns = budget(k); body = new.replace(' Read your year.', '').replace(' Read your day.', '').replace(' Read your month.', '') if k.startswith('PUSH') else new
    n = len(body.split())
    if not lo <= n <= hi: errs.append(f'budget {n} words, wants {lo}-{hi}')
    if ns and len(sents) != ns: errs.append(f'{len(sents)} sentences, wants {ns}')
    if old and set(re.findall(r'\{\w+\}', old)) != set(re.findall(r'\{\w+\}', new)): errs.append('slot lost')
    if k.startswith('ENERGY') and not re.match(r'\{el\} brings (more )?(Body|Mind|Expression|Action|Order)\b', new): errs.append('opening')
    if k.startswith('ENERGY') and '· month.' in k and not re.search(r'this month|for a whole month', new): errs.append('month phrase')
    if not re.search(r'\byou(r)?\b', sents[-1], re.I) and 'head.' not in k: errs.append('reader not in the last sentence')
    # words the new text adds that the page already carries elsewhere
    added = set(words(new)) - set(words(old or '')); clash = collections.Counter()
    for p in pages:
        if p['group'] == 'unreached': continue
        if not any(k in (s.get('key') or '').split(' + ') for s in p['sections']): continue
        rest = ' '.join(s['text'] for s in p['sections'] if k not in (s.get('key') or '').split(' + ') and not s.get('nonProse'))
        for w in added & set(words(rest)): clash[w] += 1
    row = {'id': f'ALM-T{i:02d}', 'key': k, 'file': FILE, 'old': old, 'new': new, 'auditors': ids, 'why': why, 'adds_word_already_on_pages': dict(clash)}
    (bad if errs else out).append(row | ({'errors': errs} if errs else {}))
json.dump([{k: r[k] for k in ('id', 'key', 'file', 'old', 'new')} | {'auditors': r['auditors'], 'why': r['why']} for r in out], open(HERE + 'tweaks.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
# other sections' lines, checked against the app's content modules
js = "const R='%sElementum_App/src/content/';const a=await import(R+'depthChaptersEnergy.js');const b=await import(R+'depth.js');console.log(JSON.stringify(Object.fromEntries(%s.map(k=>[k,a.ENERGY_CHAPTER_UNITS[k]??b.DEPTH_UNITS[k]??null]))))" % (ROOT, json.dumps([o[1] for o in OTHER], ensure_ascii=False))
cur = json.loads(subprocess.run(['node', '--input-type=module', '-e', js], capture_output=True, text=True).stdout)
other = [{'id': i, 'key': k, 'owner': o, 'old': cur.get(k), 'new': n, 'verified': bool(cur.get(k)) and cur.get(k) != n} for i, k, n, o in OTHER]
json.dump({'failed_verification': bad, 'not_landed': [{'auditors': a, 'key': k, 'old': st.get(k), 'proposed': n, 'reason': r} for a, k, n, r in DROPPED], 'other_sections': other}, open(HERE + 'tweaks-dropped.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
print(len(out), 'verified,', len(bad), 'failed')
for r in bad: print('FAIL', r['key'], r['errors'])
for r in out:
    if r['adds_word_already_on_pages']: print('note', r['id'], r['key'], r['adds_word_already_on_pages'])
for o in other: print(o['id'], o['verified'], (o['old'] or '')[:90])
