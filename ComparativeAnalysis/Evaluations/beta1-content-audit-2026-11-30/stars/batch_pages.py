# Stars rewrite batch (2026-12-03): the per-page repetition check of P-4, on assembled pages.
#   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface stars --out <dir>     (the live pages, from today's resolver)
#   python3 batch_pages.py <dir>     -> <dir>/pages-overlay.json (each section's text replaced by the batch text for its key;
#                                       an Empty Seat note under a lived reading takes the proposed .lived form), and
#                                       batch-page-check.json here: per page, before and after.
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
sys.path.insert(0, HERE)
from batch_build import opener, sents
D = sys.argv[1].rstrip('/') + '/'
pages = json.load(open(D + 'pages.json'))
batch = {r['key']: r['new'] for r in json.load(open(HERE + 'batch.json'))}
newk = {r['key']: r['new'] for r in json.load(open(HERE + 'batch-new-keys.json'))}
def overlay(pg):
    out = json.loads(json.dumps(pg)); last = ''
    for s in out['sections']:
        k = s.get('key') or ''
        if 'star_void' in k and last.endswith('.lived') and k + '.lived' in newk: s['text'] = newk[k + '.lived']
        elif k in batch: s['text'] = batch[k]
        if k.startswith('STAR'): last = k
    out.pop('check', None); return out
def measure(pg):
    R = [s for s in pg['sections'] if re.search(r' · (reading\.|arriving\.)', s.get('key') or '')]
    op = collections.Counter(opener(s['text']) for s in R)
    still = sum(1 for s in R if sents(s['text'])[-1].startswith('You still'))
    cl = collections.Counter(' '.join(re.findall(r"[a-z']+", sents(s['text'])[-1].lower())[:3]) for s in R)
    notes = [s['text'] for s in pg['sections'] if 'star_void' in (s.get('key') or '')]
    top = op.most_common(1)[0] if op else ('', 0)
    return {'units': len(R), 'top_opener': top[0], 'top_opener_count': top[1], 'top_opener_share': round(top[1] / len(R), 2) if R else 0,
            'you_still': still, 'top_close3': cl.most_common(1)[0] if cl else None, 'void_notes': len(notes), 'void_note_forms': len(set(notes))}
over = [overlay(p) for p in pages]
json.dump(over, open(D + 'pages-overlay.json', 'w'), indent=1, ensure_ascii=False)
rep = []
for a, b in zip(pages, over):
    if a['id'] == 'T999': continue
    rep.append({'id': a['id'], 'title': a['title'], 'before': measure(a), 'after': measure(b)})
json.dump(rep, open(HERE + 'batch-page-check.json', 'w'), indent=1, ensure_ascii=False)
def summ(side):
    xs = [r[side] for r in rep if r[side]['units'] >= 6]
    return {'pages (6 units or more)': len(xs), 'mean share of the commonest opener': round(sum(x['top_opener_share'] for x in xs) / len(xs), 2),
            'pages where one opener leads more than a third': sum(1 for x in xs if x['top_opener_share'] > 1 / 3),
            'largest count of one opener on a page': max(x['top_opener_count'] for x in xs),
            'mean "You still" closes a page': round(sum(x['you_still'] for x in xs) / len(xs), 2), 'most "You still" closes on a page': max(x['you_still'] for x in xs),
            'most closes on one page that share their first three words': max(x['top_close3'][1] for x in xs)}
print('before', json.dumps(summ('before'))); print('after ', json.dumps(summ('after')))
worst = sorted(rep, key=lambda r: -r['after']['top_opener_share'])[:8]
for r in worst: print(r['id'], r['after'])
