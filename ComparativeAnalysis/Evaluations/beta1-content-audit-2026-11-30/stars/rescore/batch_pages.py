# Stars corrective batch after the re-score (2026-12-04): the per-page measures, before and after, on assembled pages.
#   node ComparativeAnalysis/Prompts/audit/pages.mjs --surface stars --out <dir>   (the live pages, from today's resolver)
#   python3 batch_pages.py <dir>   -> <dir>/pages-overlay.json (each section's text replaced by the batch text for its key)
#                                     and batch-page-check.json here: per page, before and after, and the summary.
# Measured on the prose a reader sees (chips, readings, decade and year units, Empty Seat notes; not the title or the
# fixed page note). T999 (units no sampled reader reaches) is left out, as in the audit.
#   joint      share of sentences that hold ", and you"
#   you_open   share of sentences that open on the word "You"
#   opener     the commonest first three words among the page's readings and decade and year units; a page "leads" when
#              one opener holds more than a third of them (pages with six such units or more)
import json, os, re, sys, collections
HERE = os.path.dirname(os.path.abspath(__file__)) + '/'
D = sys.argv[1].rstrip('/') + '/'
pages = json.load(open(D + 'pages.json', encoding='utf8'))
batch = {r['key']: r['new'] for r in json.load(open(HERE + 'batch.json', encoding='utf8'))}
sents = lambda t: [x.strip() for x in re.findall(r'[^.!?]+[.!?]+', t)]
AY = re.compile(r', and you\b')

def overlay(pg):
    out = json.loads(json.dumps(pg))
    for s in out['sections']:
        if s.get('key') in batch: s['text'] = batch[s['key']]
    out.pop('check', None); return out

def measure(pg):
    prose = [s for s in pg['sections'] if s.get('key', '').startswith(('STAR', 'TEMPLATED tpl_stars'))]
    ss = [x for s in prose for x in sents(s['text'])]
    units = [s for s in prose if re.search(r' · (reading\.|arriving\.)', s['key'])]
    op = collections.Counter(' '.join(s['text'].split()[:3]).lower() for s in units)
    top = op.most_common(1)[0] if op else ('', 0)
    return {'sentences': len(ss), 'joint': sum(bool(AY.search(x)) for x in ss), 'joint_share': round(sum(bool(AY.search(x)) for x in ss) / len(ss), 3),
            'you_open': sum(x.startswith('You ') for x in ss), 'you_open_share': round(sum(x.startswith('You ') for x in ss) / len(ss), 3),
            'units': len(units), 'top_opener': top[0], 'top_opener_count': top[1], 'top_opener_share': round(top[1] / len(units), 3) if units else 0,
            'leads': len(units) >= 6 and top[1] * 3 > len(units)}

over = [overlay(p) for p in pages]
json.dump(over, open(D + 'pages-overlay.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
rep = [{'id': a['id'], 'title': a['title'], 'before': measure(a), 'after': measure(b)} for a, b in zip(pages, over) if a['id'] != 'T999']

def summ(side):
    xs = [r[side] for r in rep]
    tot = sum(x['sentences'] for x in xs)
    lead = [r['id'] for r in rep if r[side]['leads']]
    leaders = collections.Counter(r[side]['top_opener'] for r in rep if r[side]['leads'])
    return {'pages': len(xs), 'sentences': tot,
            'joint share, all pages': round(sum(x['joint'] for x in xs) / tot, 3),
            'joint share a page: mean, lowest, highest': [round(sum(x['joint_share'] for x in xs) / len(xs), 3), min(x['joint_share'] for x in xs), max(x['joint_share'] for x in xs)],
            'pages with the joint in more than a quarter of sentences': sum(x['joint_share'] > 0.25 for x in xs),
            '"You" opener share, all pages': round(sum(x['you_open'] for x in xs) / tot, 3),
            '"You" opener share a page: mean, lowest, highest': [round(sum(x['you_open_share'] for x in xs) / len(xs), 3), min(x['you_open_share'] for x in xs), max(x['you_open_share'] for x in xs)],
            'pages where one opener leads more than a third (6 units or more)': len(lead), 'those pages': lead, 'the leading openers': dict(leaders.most_common())}

S = {'before': summ('before'), 'after': summ('after')}
json.dump({'summary': S, 'pages': rep}, open(HERE + 'batch-page-check.json', 'w', encoding='utf8'), indent=1, ensure_ascii=False)
for k in ('before', 'after'): print(k, json.dumps({a: b for a, b in S[k].items() if a != 'those pages'}, ensure_ascii=False))
print('pages that still lead after:', S['after']['those pages'])
