# Station, built-content and source indexes for the 1A classifier.
import json, os, re, collections
ROOT = '/home/user/elementum'
STATION = ROOT + '/Reading/Database/templates/by_axis/json'
SRC = ROOT + '/Elementum_App/src'
def N(s):
    s = s.replace('’', "'").replace('‘', "'").replace('“', '"').replace('”', '"').replace(' ', ' ').replace('…', '...')
    return re.sub(r'\s+', ' ', s).strip()
def K(s):  # match key: lower case, no trailing punctuation
    return re.sub(r'[\s.!?:;,—–-]+$', '', N(s))
def K2(s):  # letters, digits and CJK only, case kept: for a line whose dots or quote marks the page changes
    return re.sub(r'[^A-Za-z0-9\u4e00-\u9fff]+', '', N(s))
IDKEY = re.compile(r'(^|\.)(metric|domains|dm_element|door_note|function|ruling_domains|target_domains|family_key|key|slot_kind|trigger_gods|gods|god|primary)(\[\d+\])?(\.[a-z]+)?$')
SNAKE = re.compile(r'^[a-z0-9]+(_[a-z0-9]+)+$')
SENT = re.compile(r'(?<=[.!?])["\')\]]*\s+(?=[A-Z0-9"\'(一-鿿{])')
def sents(s):
    return [x for x in (p.strip() for p in SENT.split(N(s))) if x]
SLOT = re.compile(r'\{[^{}]{1,24}\}')
WORD = re.compile(r"[a-z0-9']+")
def words(s): return WORD.findall(N(s).lower())
class Index:
    def __init__(self, content_json):
        self.exact = collections.defaultdict(list)   # K(sentence or whole) -> [(src, file, key)]
        self.exact2 = collections.defaultdict(list)
        self.tpl = []                                # (regex, src, file, key)
        self.tpl_gram = collections.defaultdict(set) # word 2-gram -> template ids
        self.nst = 0; self.nct = 0; self.files = set()
        for f, kp, v in self.station_rows():
            self.add('st', f, kp, v); self.nst += 1; self.files.add(f)
        for f, kp, v in json.load(open(content_json)):
            self.add('ct', f, kp, v); self.nct += 1
    def station_rows(self):
        def walk(v, kp, f):
            if isinstance(v, str):
                if len(v.strip()) > 1: yield (f, kp, v)
            elif isinstance(v, list):
                for i, x in enumerate(v): yield from walk(x, f'{kp}[{i}]', f)
            elif isinstance(v, dict):
                for k, x in v.items():
                    if k == '__ore' or k.startswith('$'): continue
                    yield from walk(x, f'{kp}.{k}' if kp else k, f)
        for ax in sorted(os.listdir(STATION)):
            p = os.path.join(STATION, ax)
            if not os.path.isdir(p): continue
            for fn in sorted(os.listdir(p)):
                if fn.endswith('.json'):
                    d = json.load(open(os.path.join(p, fn)))
                    yield from walk(d.get('candidates', {}), '', ax + '/' + fn)
    def add(self, src, f, kp, v):
        ref = (src, f, kp)
        # an id or a tag is not a line a reader sees (edge.metric, edge.domains[], door_note, function ...)
        if SNAKE.match(v.strip()) or (IDKEY.search(kp) and len(v.split()) <= 2): return
        k2 = K2(v)
        if (len(k2) >= 20 or (re.search(r'[\u4e00-\u9fff]', k2) and len(k2) >= 6)) and len(self.exact2[k2]) < 20: self.exact2[k2].append(ref)
        parts = [v] + ([x for x in v.split('|')] if '|' in v and len(v) < 160 else [])
        for part in parts:
            units = [part] + sents(part)
            for u in dict.fromkeys(units):
                if SLOT.search(u):
                    lits = [x for x in SLOT.split(N(u)) if x.strip()]
                    if sum(len(x.strip()) for x in lits) < 8: continue
                    rx = re.compile('^' + '(.{1,80}?)'.join(re.escape(x) for x in SLOT.split(K(u))) + '$')
                    tid = len(self.tpl); self.tpl.append((rx, ref))
                    for lit in lits:
                        w = words(lit)
                        for i in range(len(w) - 1): self.tpl_gram[(w[i], w[i + 1])].add(tid)
                else:
                    k = K(u)
                    if len(k) > 1:
                        L = self.exact[k]
                        if len(L) < 40: L.append(ref)
    def match_unit(self, u):
        k = K(u)
        if not k: return []
        if k in self.exact: return self.exact[k]
        k2 = K2(u)
        if k2 in self.exact2: return self.exact2[k2]
        w = words(u); cand = collections.Counter()
        for i in range(len(w) - 1):
            for t in self.tpl_gram.get((w[i], w[i + 1]), ()): cand[t] += 1
        out = []
        for t, _ in cand.most_common(12):
            rx, ref = self.tpl[t]
            if rx.match(k): out.append(ref)
        return out
    def build_short(self):
        self.short = collections.defaultdict(list)
        for k, refs in self.exact.items():
            w = words(k)
            if 2 <= len(w) <= 9 and len(k) >= 12: self.short[(w[0], w[1])].append((k, refs))
    def contained(self, text):
        """station lines of two to nine words that sit whole inside a longer block"""
        if not hasattr(self, 'short'): self.build_short()
        kt = K(text); w = words(text); out = []
        for i in range(len(w) - 1):
            for k, refs in self.short.get((w[i], w[i + 1]), ()):
                if k in kt and len(k) < len(kt): out.extend(r for r in refs if r[0] == 'st')
        return out
    def match(self, text):
        """returns (refs, matched sentences, total sentences)"""
        refs = self.match_unit(text)
        ss = sents(text)
        if refs: return refs, len(ss) or 1, len(ss) or 1
        if len(ss) < 2:
            # a clause of a station sentence set off by a colon or a dash
            return [], 0, max(1, len(ss))
        got = 0; allr = []
        for s in ss:
            r = self.match_unit(s)
            if r: got += 1; allr.extend(r[:6])
        return allr, got, len(ss)
class Source:
    """every line of the app source outside src/content: 3-word index, class index, literal lookup"""
    def __init__(self):
        self.gram = {}; self.cls = collections.defaultdict(list); self.lines = {}
        for d, _, fs in os.walk(SRC):
            for fn in fs:
                if not re.search(r'\.(jsx|js)$', fn): continue
                p = os.path.join(d, fn); rel = os.path.relpath(p, ROOT + '/Elementum_App')
                is_content = '/src/content/' in p.replace('\\', '/') or rel.startswith('src/content')
                try: L = open(p, encoding='utf8').read().split('\n')
                except Exception: continue
                self.lines[rel] = L
                for i, line in enumerate(L):
                    if 'class' in line:
                        for m in re.finditer(r'[A-Za-z][A-Za-z0-9]*(?:-[A-Za-z0-9]+)+|\b[a-z]{3,}\b', line):
                            t = m.group(0)
                            if '-' in t and len(self.cls[t]) < 6: self.cls[t].append((rel, i + 1))
                    if is_content: continue
                    s = line.strip()
                    if s.startswith('//') or s.startswith('*') or s.startswith('/*'): continue
                    w = words(line.replace('&apos;', "'").replace('&amp;', '&'))
                    for j in range(len(w) - 2):
                        g = (w[j], w[j + 1], w[j + 2])
                        if g not in self.gram: self.gram[g] = (rel, i + 1)
    def frame(self, text):
        w = words(text); best = None; run = 0; cur = None
        for j in range(len(w) - 2):
            h = self.gram.get((w[j], w[j + 1], w[j + 2]))
            if h and cur and h[0] == cur[0]: run += 1
            elif h: cur = h; run = 1
            else: cur = None; run = 0
            if cur and (best is None or run > best[1]): best = (cur, run)
        return best  # ((file, line), run length)
    def literal(self, text):
        t = N(text)
        if len(t) < 2: return None
        pats = [f"'{t}'", f'"{t}"', f'>{t}<', f'`{t}`', f"{t}"]
        esc = t.replace("'", "\\'"); pats.insert(0, f"'{esc}'")
        alt = t.replace("'", '&apos;'); alt2 = t.replace("'", '’')
        for pat in pats + [alt, alt2]:
            for rel, L in self.lines.items():
                if rel.startswith('src/content'): continue
                for i, line in enumerate(L):
                    if pat in line and not line.strip().startswith('//'): return (rel, i + 1)
        return None
    def class_at(self, tokens):
        # the file that holds most of the path's classes, then the line of the nearest class in that file
        votes = collections.Counter()
        for t in dict.fromkeys(tokens):
            for f in {h[0] for h in self.cls.get(t, [])}: votes[f] += 1
        if not votes: return None, []
        top = max(votes.values()); files = [f for f, v in votes.items() if v == top]
        for t in tokens:
            hs = [h for h in self.cls.get(t, []) if h[0] in files]
            if hs: return t, hs
        return None, []
    def build_blob(self):
        parts = []; self.off = []; pos = 0
        for rel, L in self.lines.items():
            for i, line in enumerate(L):
                st = line.strip()
                if st.startswith('//') or st.startswith('*') or st.startswith('/*'): continue
                t = N(line.replace('&apos;', "'").replace('&amp;', '&').replace("\\'", "'")) + '\n'
                parts.append(t); self.off.append((pos, rel, i + 1)); pos += len(t)
        self.blob = ''.join(parts)
    def find_sub(self, text):
        """the longest run of the text's own words (two or more, nine characters or more) found verbatim in a source line"""
        if not hasattr(self, 'blob'): self.build_blob()
        import bisect
        t = N(text); toks = [m for m in re.finditer(r"\S+", t)]
        for size in (6, 4, 3, 2):
            for i in range(0, len(toks) - size + 1):
                sub = t[toks[i].start():toks[i + size - 1].end()].strip('.,;:!?"()')
                if len(sub) < 9: continue
                p = self.blob.find(sub)
                if p >= 0:
                    j = bisect.bisect_right([o[0] for o in self.off], p) - 1 if len(self.off) < 5000 else self._bis(p)
                    return (self.off[j][1], self.off[j][2], size)
        return None
    def _bis(self, p):
        lo, hi = 0, len(self.off) - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if self.off[mid][0] <= p: lo = mid
            else: hi = mid - 1
        return lo
