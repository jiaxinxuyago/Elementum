# R9: chaptersResolve.js reads the loader. Lines 31 and 32 (BOND_KIND, BOND_PRI) keep their line numbers: another record's engine_keys cite them.
import sys
p=sys.argv[1]
s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n, (s.count(a), a[:70])
    s=s.replace(a,b)
rep("""// Units come from content/depthChaptersEnergy.js (the station's tpl_chapters),
// then content/almanac.js (the shared ground lines); a unit not yet written
// gets a plain draft line flagged `draft` (B3).""",
"""// Units come from the one content file by their station key (stationUnits.js): the station's tpl_chapters, then
// Your Almanac's shared ground and year lines. A unit not yet written gets a plain draft line flagged `draft` (B3).
// B26 (9 December 2026): the labels and words typed here before are read from the content file too. The keys stay.""")
rep("""import { ENERGY_CHAPTER_UNITS as CHAPTER_UNITS } from '../../content/depthChaptersEnergy.js';
import { ALMANAC_UNITS } from '../../content/almanac.js';""",
"""import { unit as words } from '../../content/readingContentLoader.js';
import { stationWords } from './stationUnits.js';""")
rep("""const CHAPTER = { year: 'Early Chapter', month: 'Rising Chapter', day: 'Home Chapter', hour: 'Late Chapter' };
const GATE_NAME = { year: 'Year Gate', month: 'Month Gate', day: 'Day Gate', hour: 'Hour Gate' };
const FN_OF_FAMILY = { self: 'Body', seal: 'Mind', output: 'Expression', wealth: 'Action', officer: 'Order' };
const FN_WORD = { Body: 'your own energy', Mind: 'thinking and support', Expression: 'your voice and what you make', Action: 'reach and resources', Order: 'structure and pressure' };
const LIFT_WORD = ['Weighs on you', 'Leans against you', 'Even', 'Leans with you', 'Lifts you'];""",
"""const gateWords = (form) => Object.fromEntries(GATE_ORDER.map((g) => [g, words('code.positions.GATES', g, form)])); const CHAPTER = gateWords('chapter_short');
const GATE_NAME = gateWords('name'); const NONE = '-'; const fnLabel = (k) => words('code.k2.K2_FUNCTIONS', k);
const FN_OF_FAMILY = { self: fnLabel('body'), seal: fnLabel('mind'), output: fnLabel('expression'), wealth: fnLabel('action'), officer: fnLabel('order') };
const FN_WORD = Object.fromEntries(['body', 'mind', 'expression', 'action', 'order'].map((k) => [fnLabel(k), words('code.chaptersResolve.FN_WORD', k)]));
const LIFT_WORD = ['Weighs on you', 'Leans against you', 'Even', 'Leans with you', 'Lifts you'].map((step) => words('code.almanacResolve.LIFT_WORD', step)); // the five steps are keyed by their own words""")
rep("""const LAND_VERB = { clash: 'Strikes', punish: 'Grinds against', harm: 'Wears at', bind: 'Ties into', frame: 'Joins', repeat: 'Repeats' };""",
"""const LAND_VERB = Object.fromEntries(['clash', 'punish', 'harm', 'bind', 'frame', 'repeat'].map((k) => [k, words('code.chaptersResolve.LAND_VERB', k)]));""")
rep("""  const list = [].concat(keys); const key = list.find((k) => (CHAPTER_UNITS[k] ?? ALMANAC_UNITS[k]) != null) || list[0];
  const raw = CHAPTER_UNITS[key] ?? ALMANAC_UNITS[key];""",
"""  const list = [].concat(keys); const key = list.find((k) => stationWords(k) != null) || list[0];
  const raw = stationWords(key);""")
rep("""    const base = { key: g, name: `The ${CHAPTER[g]}`, short: CHAPTER[g],""", """    const base = { key: g, name: words('code.positions.GATES', g, 'chapter'), short: CHAPTER[g],""")
rep("""      const teen = teenK && CHAPTER_UNITS[teenK] != null;""", """      const teen = teenK && stationWords(teenK) != null;""")
rep("""        label: `${dt === 'now' ? 'Now · ' : ''}${an(l.el).replace(/^a/, dt === 'now' ? 'a' : 'A')} ${l.el} decade · ages ${l.startAge} to ${l.endAge} · from ${l.startYear}`,""",
"""        label: words('code.chaptersResolve.decade_label', 'one', dt === 'now' ? 'now' : 'line', NONE, { values: { an: an(l.el), An: an(l.el).replace(/^a/, 'A'), el: l.el, start_age: l.startAge, end_age: l.endAge, start_year: l.startYear } }),""")
rep("""        brings: first ? (brings ? (decTense(brings) === 'now' ? `${first} is in the decade you are in now` : `${first} arrives with your decade from ${brings.startYear}`) : `No decade of yours brings ${first}`) : null };""",
"""        brings: first ? words('code.chaptersResolve.brings', 'one', brings ? (decTense(brings) === 'now' ? 'now' : 'coming') : 'none', NONE, { values: { el: first, year: brings?.startYear } }) : null };""")
rep("""      return v && CHAPTER_UNITS[`${u.key}.${v}`] != null ? unit(`${u.key}.${v}`, '', fill) : u; };""", """      return v && stationWords(`${u.key}.${v}`) != null ? unit(`${u.key}.${v}`, '', fill) : u; };""")
rep("""    const b = minor ? (earlyK && CHAPTER_UNITS[earlyK] != null ? b0 : null) : b0;""", """    const b = minor ? (earlyK && stationWords(earlyK) != null ? b0 : null) : b0;""")
rep("""if (landSeen[landU.key] === 2 && CHAPTER_UNITS[`${landU.key}.b`] != null) landU""", """if (landSeen[landU.key] === 2 && stationWords(`${landU.key}.b`) != null) landU""")
rep("""  const claim = `You are in your ${CHAPTER[gateNow]}${chNow?.energy ? `, carrying ${chNow.energy.el}` : ''}${cur ? `, in ${an(cur.el)} ${cur.el} decade` : ''}.`;""",
"""  // the claim: the chapter, then the energy it carries and the decade, each where the reader has one
  const claim = words('code.chaptersResolve.claim', 'one', chNow?.energy ? (cur ? 'carrying_decade' : 'carrying') : cur ? 'decade' : 'plain', NONE, { values: { chapter: CHAPTER[gateNow], el: chNow?.energy?.el, an: cur ? an(cur.el) : null, decade_el: cur?.el } });""")
assert 'CHAPTER_UNITS' not in s and 'ALMANAC_UNITS' not in s
open(p,'w',encoding='utf8').write(s)
ls=s.split('\n')
print('31:',ls[30][:60]); print('32:',ls[31][:60])
