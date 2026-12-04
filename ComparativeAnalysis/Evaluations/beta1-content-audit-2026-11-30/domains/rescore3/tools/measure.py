"""Before and after measures for the third pass. python3 measure.py [overlay.json] [--list]
  1 · Day-seat and Day Gate lines with a partner or a household as fact (the gates' FACT word pattern, plus a wider
      pattern for this pass: a home of the reader's own, "closest bond", children or dependants)
  2 · era mentions per Hour seat card (defline excluded), and Hour fields with "this year"
  3 · the longest run of sentences opening on "You" on each rescore2 Domains page (domain text, seat cards excluded)
  4 · cards with a restated claim (two fields of one card sharing four or more content stems, or three and a third
      of the smaller field's), the card's teaser included, the defline excluded
  5 · Blueprint: the share of bond units of one tense opening on one form; "You" runs in part 3 (seen, inside)"""
import json, re, sys, os
from station import load
H = os.path.dirname(os.path.abspath(__file__)); R3 = os.path.dirname(H); R2 = os.path.join(os.path.dirname(R3), 'rescore2')
S0 = {k: t for k, (f, t) in load().items()}
S = dict(S0); OV = {}
if len(sys.argv) > 1 and sys.argv[1].endswith('.json'):
    for u in json.load(open(sys.argv[1]))['units']: S[u['key']] = u['text']; OV[u['key']] = u['text']
LIST = '--list' in sys.argv
sents = lambda t: [x.strip() for x in re.findall(r'[^.!?]+[.!?]+', t or '')]
SEATS = sorted({k.split(' · ')[0][9:] for k in S if k.startswith('POSITION ')})
CARD = ['teaser', 'reading', 'relations', 'turn_catalyst', 'turn_friction', 'shadow_line', 'health_line']
def card(seat):
    out = [(f, S[f'POSITION {seat} · {f}']) for f in CARD if f'POSITION {seat} · {f}' in S]
    out += [(k.split(' · ')[1], t) for k, t in S.items() if k.startswith(f'POSITION {seat} · domain_readings.')]
    return out
# 1
FACT = re.compile(r"\b(the relationship|inside the relationship|in a relationship|the romance|in the romance|for two|neither of you|either of you|the one you love|the person you love|(the )?people you (live|lived) with|the people at home|nobody at home|shared accounts|households?|home you share|home you made with|life you share with|your life with a partner|with a partner(?! who)|a partner (thinks|can|could|brings|backing|and the|and your)|kept a partner|keeping a partner|held a partner|holding a partner|give a partner|bring a partner|a partner met|your home life runs|home life fills|love and your money|in one pot)\b", re.I)
WIDE = re.compile(r"\b(your own home|a home of your own|home you (made|make|built|keep)|built your own home|your closest bond|joint spending|pooling|your house|the house\b|at home with|people at home|your partner|the person across from you|siblings|people who rely on you|family that leans on it|taken them in|took them in|takes after your)\b", re.I)
COND = re.compile(r'^(If|In a shared|With a partner|When you (have|share|live with)|Any home you share|Wherever you live)\b')
def day_scope(k):
    if k.startswith('POSITION ') and '_day_branch' in k: return not (k.endswith('· defline') or k.endswith('.ahead'))
    if re.match(r'TEMPLATED tpl_depth · bond\.\w+\.[a-z_]*day[a-z_]*(\.lived|\.lived_past)?$', k): return True
    if re.match(r'TEMPLATED tpl_depth · year_bond\.\w+\.day$', k): return True
    if re.match(r'TEMPLATED tpl_domains · domain_gaps\.\w+\.day$', k): return True
    return False
def fam_young(k):  # Family lines a reader under 35 can meet
    return ('Family' in k and not k.endswith('· defline') and not k.endswith('.lived_past')) or k == 'TEMPLATED tpl_domains · domain_gaps.Family.month'
p1 = sorted(k for k, t in S.items() if day_scope(k) and any(FACT.search(x) and not COND.match(x) for x in sents(t)))
p1w = sorted(k for k, t in S.items() if (day_scope(k) or fam_young(k) or re.match(r'TEMPLATED tpl_depth · bond\.\w+\.[a-z_]*day', k)) and any(WIDE.search(x) and not COND.match(x) for x in sents(t)))
# 2
ERA = re.compile(r"\b(later (life|years|working years|working life|decades)|late chapter|later in (your )?(working )?life|later on|from your late forties|as you age|with age|as you grow older|in age|by then)\b", re.I)
hour = [s for s in SEATS if '_hour_' in s]
era = {s: sum(len(ERA.findall(t)) for f, t in card(s)) for s in hour}
thisyear = sorted(f'{s} · {f}' for s in hour for f, t in card(s) if re.search(r'\bthis year\b', t, re.I)) + sorted(k for k in S if k.startswith('POSITION ') and '_hour_' in k and '· domain_climb.' in k and re.search(r'\bthis year\b', S[k], re.I))
# 3
def you_run(texts):
    best = cur = 0
    for t in texts:
        for x in sents(t):
            if re.match(r'You\b', x): cur += 1; best = max(best, cur)
            else: cur = 0
    return best
pages = json.load(open(os.path.join(R2, 'domains/pages.json')))
sample = [x['id'] for x in json.load(open(os.path.join(R2, 'sample.json')))['D']]
samp_titles = {x['title']: x['id'] for x in json.load(open(os.path.join(R2, 'sample.json')))['D']}
def page_texts(p, src):
    out = []
    for s in p['sections']:
        if s['head'].startswith('SEAT CARD'): continue
        t = s['text']; k = s['key']
        if k in src and k in S0 and S0[k] == t: t = src[k]
        out.append(t)
    return out
runs_before = {p['id']: you_run(page_texts(p, {})) for p in pages}
runs_after = {p['id']: you_run(page_texts(p, OV)) for p in pages}
sp = {samp_titles[p['title']]: p['id'] for p in pages if p['title'] in samp_titles}
# 4
STOP = set('a an the and or but so of to in on at by for with from as is are was were be been being it its this that these those you your yours yourself not no than then too very just more most less some any each every all both one two first own same other such only also into over under about after before while when where which who what how why because if until up out off again here there can will would could have has had having get gets got make makes made keep keeps kept give gives gave take takes took come comes came go goes went them they their people later life love week month day days year years time way ways thing things something someone anyone everyone nobody others other close closest feel feels felt want wants find finds side'.split())
def stem(w): return re.sub(r"(’s|'s|ing|ed|es|s|ly)$", '', w)
cw = lambda t: {stem(w) for w in re.findall(r"[a-z’']+", (t or '').lower()) if len(w) > 2 and w not in STOP}
def restated(seat):
    fs = card(seat); out = []
    for i in range(len(fs)):
        for j in range(i + 1, len(fs)):
            A, B = cw(fs[i][1]), cw(fs[j][1]); sh = A & B
            if len(sh) >= 4 or (len(sh) >= 3 and len(sh) / max(1, min(len(A), len(B))) >= 0.34): out.append((fs[i][0], fs[j][0], sorted(sh)))
    return out
rest = {s: restated(s) for s in SEATS}
rest = {s: v for s, v in rest.items() if v}
# 5
BOND = re.compile(r'^TEMPLATED tpl_depth · bond\.\w+\.[a-z_]+\.(lived|coming|lived_past)$')
def opener(t):
    m = re.match(r'(In your \w+ Chapter, you|You have|You|By your|Once|Through|Into|From|Across|Whenever|Each|Every|Over|Since|Between|In \w+|What)', t)
    if not m: return ' '.join(t.split()[:2])
    return 'In your … Chapter, you' if m.group(1).startswith('In your') else m.group(1)
from collections import Counter
bond_open = {}
for tense in ('lived', 'coming', 'lived_past'):
    c = Counter(opener(t) for k, t in S.items() if BOND.match(k) and k.endswith('.' + tense))
    bond_open[tense] = (c.most_common(3), sum(c.values()))
GODS = ['bijian', 'jiecai', 'shishen', 'shangguan', 'piancai', 'zhengcai', 'qisha', 'zhengguan', 'pianyin', 'zhengyin']
seen_you = {k: sum(1 for g in GODS if re.match(r'You\b', S.get(f'GOD {g} · seen.{k}', ''))) for k in ('plain', 'inside')}
miss_you = sum(1 for g in GODS if re.match(r'You\b', S.get(f'GOD {g} · missing', '')))
res = {
  '1 FACT units (gate pattern)': len(p1), '1 wider pattern units': len(p1w),
  '2 era per Hour card min/max/mean': (min(era.values()), max(era.values()), round(sum(era.values()) / len(era), 2)), '2 Hour fields with "this year"': len(thisyear),
  '3 longest You run, sample D (30 pages) max/mean': (max(runs_after[sp[i]] for i in sp), round(sum(runs_after[sp[i]] for i in sp) / len(sp), 2)),
  '3 longest You run, all 241 pages max/mean': (max(runs_after.values()), round(sum(runs_after.values()) / len(runs_after), 2)),
  '3 pages with a run over 5 (sample, all)': (sum(1 for i in sp if runs_after[sp[i]] > 5), sum(1 for v in runs_after.values() if v > 5)),
  '4 cards with a restated claim': len(rest), '4 restated pairs': sum(len(v) for v in rest.values()),
  '5 bond openers by tense (top, of n)': bond_open, '5 seen lines opening on You (plain, inside)': seen_you, '5 missing lines opening on You': miss_you,
}
if __name__ == '__main__':
    for k, v in res.items(): print(k, '=', v)
    if LIST:
        print('\n# 1 wider'); [print(' ', k, '|', S[k][:160]) for k in p1w]
        print('\n# 2 era'); [print(' ', s, n) for s, n in era.items()]; print(thisyear)
        print('\n# 3 sample runs (before -> after)'); [print(' ', i, runs_before[sp[i]], '->', runs_after[sp[i]]) for i in sorted(sp)]
        print('\n# 4 restated'); [print(' ', s, v) for s, v in rest.items()]
# 5 (pages) · on the rescore2 Blueprint pages: the most bond lines opening "In your … Chapter," on one page, and the longest
# run of part 3 lines (seen, inside, close) opening on "You"
bp = json.load(open(os.path.join(R2, 'blueprint/pages.json')))
def bp_measure(src):
    chap, run3 = [], []
    for p in bp:
        n = 0; best = cur = 0
        for s in p['sections']:
            t = s['text']; k = s['key']
            if k in src and k in S0 and S0[k] == t: t = src[k]
            if s['head'] == '4 · BOND' and re.match(r'In your \w+ Chapter,', t): n += 1
            if s['head'].startswith('3 ·'):
                if re.match(r'You\b', t): cur += 1; best = max(best, cur)
                else: cur = 0
        chap.append(n); run3.append(best)
    return max(chap), sum(1 for x in chap if x >= 3), max(run3), round(sum(run3) / len(run3), 2)
# 1 (read) · the lines read for item 1 and the rows that changed them
def read_set(src):
    out = set()
    for k in src:
        if k.endswith('· defline'): continue
        if k.startswith('POSITION ') and '_day_branch' in k: out.add(k)
        elif re.match(r'TEMPLATED tpl_depth · bond\.\w+\.[a-z_]*day', k) or re.match(r'TEMPLATED tpl_depth · year_bond\.\w+\.day$', k): out.add(k)
        elif 'domain_gaps.' in k: out.add(k)
        elif 'Family' in k and not k.endswith('.lived_past'): out.add(k)
    return out
if __name__ == '__main__':
    print('5 Blueprint pages (161): most "In your … Chapter," bond openers on a page, pages with 3 or more, longest part 3 "You" run, mean run: before', bp_measure({}), 'after', bp_measure(OV))
    rs = read_set(S0)
    ch = []
    bj = os.path.join(R3, 'batch.json')
    if os.path.exists(bj): ch = [x for x in json.load(open(bj)) if x['key'] in rs and x['item'].startswith('1 ')]
    from collections import Counter
    grp = lambda k: 'Day seat' if '_day_branch' in k else 'Day Gate bond or year bond' if 'tpl_depth' in k else 'gap row' if 'domain_gaps' in k else 'Family (under 35)'
    print('1 read for item 1:', len(rs), dict(Counter(grp(k) for k in rs)), '; changed by item 1 rows:', len(ch), dict(Counter(grp(x['key']) for x in ch)))
