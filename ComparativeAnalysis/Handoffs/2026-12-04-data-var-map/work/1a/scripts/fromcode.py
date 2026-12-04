# Fields of pages that cannot be walked, read from the source: every string the JSX shows in a line range.
import re
APP = '/home/user/elementum/Elementum_App/'
RANGES = [
 ('upgrade.ceremony', 'src/components/dashboard/UpgradeModal.jsx', 483, 592),
 ('profile', 'src/components/dashboard/tabs/ProfileScreen.jsx', 240, 264),
 ('profile.recovery', 'src/components/dashboard/PasswordRecoveryModal.jsx', 1, 69),
 ('app.error', 'src/components/ErrorBoundary.jsx', 1, 68),
 ('guidance.mentor', 'src/components/dashboard/AIConsultantScreen.jsx', 88, 130),
 ('guidance.mentor', 'src/components/dashboard/AIConsultantScreen.jsx', 280, 312),
 ('profile.auth', 'src/components/dashboard/AuthModal.jsx', 84, 110),
 ('profile.auth', 'src/components/dashboard/AuthModal.jsx', 205, 232),
]
CSS = re.compile(r'Garamond|Georgia|Cormorant|px|rgba?\(|serif|#[0-9a-fA-F]{3,6}|var\(|=>|^\w+$|^[a-z-]+$|flex|center|none|solid|ease|absolute|relative|%|^use |^\.|/|_')
def fields():
    out = []; seen = set()
    for pid, f, a, b in RANGES:
        L = open(APP + f, encoding='utf8').read().split('\n')
        for i in range(a - 1, min(b, len(L))):
            line = L[i]; st = line.strip()
            if st.startswith('//') or st.startswith('*') or st.startswith('/*') or st.startswith('{/*'): continue
            found = []
            for m in re.finditer(r'>([^<>{}]*[A-Za-z][^<>{}]*)<', line): found.append((m.group(1).strip(), 'LABEL'))
            if re.match(r"^[A-Z][^<>=;(){}]*[a-z.!?…]$", st) and len(st.split()) >= 2: found.append((st, 'LABEL'))
            if re.match(r"^[A-Z][^<>=;()]*\{[^}]+\}[^<>=;()]*$", st): found.append((st, 'CODE-BUILT'))
            for m in re.finditer(r"""(?:placeholder|aria-label|title|alt)=["']([^"']+)["']""", line): found.append((m.group(1), 'LABEL'))
            for m in re.finditer(r"""['"`]([A-Z][^'"`]{7,160})['"`]""", line):
                s = m.group(1)
                if ' ' in s and not CSS.search(s): found.append((s, 'LABEL' if '${' not in s else 'CODE-BUILT'))
            for s, cl in found:
                s = re.sub(r'\s+', ' ', s.replace('&apos;', "'").replace('&amp;', '&')).strip()
                if len(s) < 2 or (pid, s) in seen or CSS.search(s) and ' ' not in s: continue
                seen.add((pid, s))
                out.append({'page': pid, 'kind': 'text', 'sel': f'(from code) {f}:{i + 1}', 'y': 9000 + i, 'x': 0, 'n': 0, 'snaps': 0, 'of': 0, 'tiers': {}, 'charts': 0, 'nvals': 1, 'cls': cl, 'samples': [s[:150]], 'code': f'{f}:{i + 1}', 'from_code': True})
    C = 'src/components/dashboard/UpgradeModal.jsx'
    out.append({'page': 'upgrade.ceremony', 'kind': 'image', 'sel': f'(from code) {C}:469 SealMedallion', 'y': 8990, 'x': 0, 'n': 0, 'snaps': 0, 'of': 0, 'tiers': {}, 'charts': 0, 'nvals': 10, 'cls': 'VARIES', 'driven_by': "the Day Master's stem (STEM × 10): its seal", 'samples': ['/concept-arts/stems/{stem}.png'], 'patterns': ['/concept-arts/stems/{stem}.png'], 'code': f'{C}:469', 'from_code': True})
    out.append({'page': 'upgrade.ceremony', 'kind': 'mark', 'sel': f'(from code) {C}:483 CeremonyScreen flood', 'y': 8991, 'x': 0, 'n': 0, 'snaps': 0, 'of': 0, 'tiers': {}, 'charts': 0, 'nvals': 5, 'cls': 'VARIES', 'driven_by': "the Day Master's element (ELEMENT × 5): the flood colour", 'samples': ['flood colour by element'], 'code': f'{C}:483', 'from_code': True})
    return out
if __name__ == '__main__':
    import collections
    F = fields(); print(len(F), dict(collections.Counter(x['page'] for x in F)))
    for x in F[:400]:
        if x['page'] in ('upgrade.ceremony', 'profile', 'app.error'): print(' ', x['page'], x['cls'], '|', x['samples'][0][:80])
