# G4 J4b: CodexScreen.jsx reads its words through the loader. Every edited line keeps its number. python3 j4b-code.py <worktree>
import sys, re
p = sys.argv[1] + '/Elementum_App/src/components/dashboard/CodexScreen.jsx'
s = open(p, encoding='utf8').read().split('\n'); n0 = len(s)
def rep(n, old, new):
    assert s[n-1] == old, (n, s[n-1]); assert '\n' not in new; s[n-1] = new
rep(15, "import { useEffect, useState } from 'react';", "import { useEffect, useState } from 'react'; import { unit } from '../../content/readingContentLoader.js';")
rep(27, "", "const W = (title, form) => unit('code.CodexScreen.ENTRIES', title, form); const POL = (p) => unit('code.CodexScreen.ref', 'polarity', p === 'yin' ? 'yin' : 'yang');")
rep(28, "// Each entry: { key, title, hanzi, tier, def, body[], ref(chart) }",
    "const REF = (title, form, values) => unit('code.CodexScreen.ref', title, form, '-', { values: Object.fromEntries(Object.entries(values).map(([k, v]) => [k, `${v}`])) });   // B26 G4: each entry is { key, title, tier, ref(chart) }. title is the member of CODEX_ENTRY, the address of the entry's words in the content file (the title it prints, hanzi, def, body). A line of ref takes every value as its typed template set it")
i = 29
entries = 0
while not s[i].startswith('];'):
    m = re.match(r"^    key: '(\w+)', title: '([^']+)', hanzi: '([^']+)', tier: '(\w+)',$", s[i])
    if m:
        entries += 1
        s[i] = "    key: '%s', title: '%s', tier: '%s'," % (m.group(1), m.group(2), m.group(4))
        assert s[i+1].startswith("    def: '") and s[i+2] == '    body: [' and s[i+3].startswith("      '") and s[i+4].startswith("      '") and s[i+5] == '    ],', s[i+1:i+6]
        s[i+1] = "    get hanzi() { return W(this.title, 'hanzi'); }, get def() { return W(this.title, 'def'); },"
        s[i+2] = "    get body() { return ["
        s[i+3] = "      W(this.title, 'body.1'),"
        s[i+4] = "      W(this.title, 'body.2'),"
        s[i+5] = "    ]; },"
        i += 6; continue
    i += 1
assert entries == 8, entries
def rp(old, new):
    hits = [k for k, l in enumerate(s) if l == old]; assert len(hits) == 1, (old, hits); s[hits[0]] = new
rp("      return `Your four pillars: ${p.year.stem}${p.year.branch} · ${p.month.stem}${p.month.branch} · ${p.day.stem}${p.day.branch} · ${p.hour.stem}${p.hour.branch}.`;",
   "      return REF('What is BaZi?', '-', { year_stem: p.year.stem, year_branch: p.year.branch, month_stem: p.month.stem, month_branch: p.month.branch, day_stem: p.day.stem, day_branch: p.day.branch, hour_stem: p.hour.stem, hour_branch: p.hour.branch });")
rp("      return `Yours is ${dm.stem} — ${dm.polarity === 'yin' ? 'Yin' : 'Yang'} ${dm.element}${band ? `, ${band}` : ''}.`;",
   "      return REF('Day Master', band ? 'band' : 'no_band', { stem: dm.stem, polarity: POL(dm.polarity), element: dm.element, band });")
rp("      return `Your distribution: ${counts}${dom ? ` — ${dom} dominant.` : '.'}`;",
   "      return REF('The Five Elements', dom ? 'dominant' : 'no_dominant', { counts, dominant: dom });")
rp("      return names.length ? `Active in your chart: ${names.join(', ')}.` : null;",
   "      return names.length ? REF('The Council', '-', { names: names.join(', ') }) : null;")
rp("      return d ? `Your current chapter: ${d.element} — age ${d.startAge}–${d.endAge}.` : null;",
   "      return d ? REF('Life Chapters', '-', { element: d.element, start: d.startAge, end: d.endAge }) : null;")
rp("      return `Your chart has ${n} active ${n === 1 ? 'pattern' : 'patterns'} between its branches.`;",
   "      return REF('Clashes & Combinations', n === 1 ? 'one' : 'many', { number: n });")
rp("      return `Your Day Master is ${dm.polarity === 'yin' ? 'Yin' : 'Yang'} ${dm.element}.`;",
   "      return REF('Yin / Yang Polarity', '-', { polarity: POL(dm.polarity), element: dm.element });")
rp("              }}>{e.title}</span>", "              }}>{W(e.title, 'title')}</span>")
assert len(s) == n0, (len(s), n0)
open(p, 'w', encoding='utf8').write('\n'.join(s)); print('ok')
