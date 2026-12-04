"""Before and after counts for the corrective batch. python3 measure.py [overlay.json] [--list]"""
import json, re, sys
from station import load
S = {k: t for k, (f, t) in load().items()}
if len(sys.argv) > 1 and sys.argv[1].endswith('.json'):
    for u in json.load(open(sys.argv[1]))['units']: S[u['key']] = u['text']
LIST = '--list' in sys.argv
sents = lambda t: [x.strip() for x in re.findall(r'[^.!?]+[.!?]+', t or '')]
SEATS = sorted({k.split(' · ')[0][9:] for k in S if k.startswith('POSITION ')})
CARD = ['teaser', 'reading', 'relations', 'turn_catalyst', 'turn_friction', 'shadow_line', 'health_line']
def card(seat):
    out = [(f, S[f'POSITION {seat} · {f}']) for f in CARD if f'POSITION {seat} · {f}' in S]
    out += [(k.split(' · ')[1], t) for k, t in S.items() if k.startswith(f'POSITION {seat} · domain_readings.')]
    return out
# 1 · a partner or a household stated as fact at the Day seat or the Day Gate (past and present lines; the defline, the
# ahead and coming lines excluded). The want-or-kind uses ("you want a partner who", "a partner who suits you") do not match.
FACT = re.compile(r"\b(the relationship|inside the relationship|in a relationship|the romance|in the romance|for two|neither of you|either of you|the one you love|the person you love|(the )?people you (live|lived) with|the people at home|nobody at home|shared accounts|households?|home you share|home you made with|life you share with|your life with a partner|with a partner(?! who)|a partner (thinks|can|could|brings|backing|and the|and your)|kept a partner|keeping a partner|held a partner|holding a partner|give a partner|bring a partner|a partner met|your home life runs|home life fills|love and your money|in one pot)\b", re.I)
def day_scope(k):
    if k.startswith('POSITION ') and '_day_branch' in k: return not (k.endswith('· defline') or k.endswith('.ahead'))
    if re.match(r'TEMPLATED tpl_depth · bond\.\w+\.[a-z_]*day[a-z_]*(\.lived|\.lived_past)?$', k): return True
    if re.match(r'TEMPLATED tpl_depth · year_bond\.\w+\.day$', k): return True
    if re.match(r'TEMPLATED tpl_domains · domain_gaps\.\w+\.day$', k): return True
    return False
COND = re.compile(r'^(If|In a shared|With a partner|When you (have|share|live with)|Any home you share|Wherever you live)\b')  # the gate's conditional openers (P-1): a sentence that opens on the condition may name a partner
p1 = sorted(k for k, t in S.items() if day_scope(k) and any(FACT.search(x) and not COND.match(x) for x in sents(t)))
# 2 · cards with more than three ", and you" joints (the defline excluded)
JOINT = re.compile(r', and you\b')
joints = {s: sum(len(JOINT.findall(t)) for f, t in card(s)) for s in SEATS}
over3 = sorted(s for s, n in joints.items() if n > 3)
per_field = sorted(f'{s} · {f}' for s in SEATS for f, t in card(s) if len(JOINT.findall(t)) > 1)
# 3 · a field that repeats the teaser: share of the teaser's content words a field repeats (RS-002 proposes 40%)
STOP = set('a an the and or but so of to in on at by for with from as is are was were be been being it its this that these those you your yours yourself not no than then too very just more most less some any each every all both one two first own same other such only also into over under about after before while when where which who what how why because if until up out off again here there can will would could have has had having get gets got make makes made keep keeps kept give gives gave take takes took come comes came go goes went them they their people later life'.split())
cw = lambda t: {w for w in re.findall(r"[a-z’']+", (t or '').lower()) if len(w) > 2 and w not in STOP}
def stem(w): return re.sub(r"(’s|'s|ing|ed|es|s)$", '', w)
def overlap(a, b):
    A = {stem(w) for w in cw(a)}; B = {stem(w) for w in cw(b)}
    return len(A & B) / max(1, len(A)), sorted(A & B)
TEASER_CUT = 0.4
teaser_rep = {}
for s in SEATS:
    t = S.get(f'POSITION {s} · teaser', '')
    for f, x in card(s):
        if f == 'teaser': continue
        r, sh = overlap(t, x)
        if r > TEASER_CUT and len(sh) >= 3: teaser_rep.setdefault(s, []).append((f, round(r, 2), sh))
# 4 · domain units that close on the best-when shape (domain_climb beats, seat-card domain paragraphs, pattern lines)
BEST = re.compile(r"\byou (\w+ ){0,3}?(do best|best|better|longest|strongest|sharpest|healthiest|steadiest|at your best|your best|your finest|stay well|keep well|well) (when|with|where|in|on|once|if|after|under|by|while|beside|among|around|as|through|whenever|at|from|for|inside)\b|\b(at (its|your) best|stays? well) (when|with|in|on|once|if|after)\b", re.I)
def closes_best(t):
    s = sents(t); return bool(s) and bool(BEST.search(s[-1])) and not re.search(r'\b(have|had|did|wear|wears|tire|tires)\b', BEST.search(s[-1]).group(0), re.I)
dom = sorted(k for k, t in S.items() if (re.search(r'· domain_climb\.\w+\.(recognition|lived|ahead|lived_past)$', k) or '· domain_readings.' in k or re.search(r'TG_PATTERN \w+ · domain_lines\.', k)) and closes_best(t))
res = {'day_partner_or_household_units': len(p1), 'cards_over_three_and_you': len(over3), 'fields_with_two_and_you': len(per_field),
       'and_you_total': sum(joints.values()), 'and_you_max': max(joints.values()),
       'cards_with_a_field_repeating_the_teaser': len(teaser_rep), 'fields_repeating_the_teaser': sum(len(v) for v in teaser_rep.values()),
       'domain_units_closing_on_best_when': len(dom)}
if __name__ == "__main__": print(json.dumps(res))
if LIST and __name__ == '__main__':
    print('\n# P1'); [print(' ', k, '|', S[k][:150]) for k in p1]
    print('\n# >3 and you'); [print(' ', s, joints[s]) for s in over3]
    print('\n# teaser'); [print(' ', s, v) for s, v in teaser_rep.items()]
    print('\n# best'); [print(' ', k, '|', sents(S[k])[-1]) for k in dom]
