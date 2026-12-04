# Final pass: per page, the longest run of consecutive sentences opening on "You" (prose units in page order; the claim
# line and the favours chips are not prose), and the share of sentences that open on "You". Reads only.
#   python3 tools/you-runs.py <pages.json> [--list]
import json, sys, re, statistics
pages = [p for p in json.load(open(sys.argv[1])) if p['id'] != 'L999']
rows = []
for p in pages:
    sents = [s.strip() for x in p['sections'] if x.get('key') and not x.get('nonProse') for s in re.findall(r'[^.!?]+[.!?]+', x['text'])]
    best = cur = 0
    for s in sents:
        cur = cur + 1 if re.match(r"You\b", s) else 0; best = max(best, cur)
    rows.append((p['id'], best, sum(1 for s in sents if re.match(r'You\b', s)) / max(1, len(sents)), len(sents)))
if '--list' in sys.argv: print(' · '.join(f'{i} {b}' for i, b, _, _ in rows))
runs = [b for _, b, _, _ in rows]
print(f'{len(rows)} pages · longest run of "You" sentences: max {max(runs)}, mean {statistics.mean(runs):.2f}, median {statistics.median(runs)} · pages with a run of 7 or more: {sum(1 for r in runs if r >= 7)} · "You" share of sentences: mean {statistics.mean(x for _, _, x, _ in rows):.2f}')
