# R9: domainsResolve.js reads the loader, not the content it is passed.
import sys
p=sys.argv[1]
s=open(p,encoding='utf8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n, (s.count(a), a[:70])
    s=s.replace(a,b)
rep("""// on); calendar years from the decades. Authored text carries neither:
// the labels built here do (Q8). Pure: content is passed in, so the same
// function feeds the app, the audit kit and the review pages.
// ===================================================================
""", """// on); calendar years from the decades. Authored text carries neither:
// the labels built here do (Q8). Pure: the same function feeds the app,
// the audit kit and the review pages.
// B26 (9 December 2026): the words are read from the one content file
// (stationUnits.js, by station key), not from the content a caller passes.
// The `content` argument stays for the callers and is not read.
// ===================================================================
""")
rep("""import { SLOT_RANK, CHAPTERS, GATES, DOMAIN_TAXONOMY } from '../../content/positions.js';
""", """import { SLOT_RANK, CHAPTERS, GATES, DOMAIN_TAXONOMY } from '../../content/positions.js';
import { unit as words } from '../../content/readingContentLoader.js';
import { stationWords } from './stationUnits.js';
""")
rep("""export const GATE_SPAN = { year: 'birth to 15', month: '16 to 34', day: '35 to 47', hour: '48 on' };""",
"""export const GATE_SPAN = Object.fromEntries(GATE_ORDER.map((g) => [g, words('code.positions.GATES', g, 'age_span')]));""")
rep("""const OWN = { Wealth: 'your money', Family: 'your family', Career: 'your work', Social: 'your social life', Mind: 'your mind', Growth: 'your growth', Health: 'your body', Love: 'your love life' };""",
"""const OWN = Object.fromEntries(['Wealth', 'Family', 'Career', 'Social', 'Mind', 'Growth', 'Health', 'Love'].map((d) => [d, words('code.domainsResolve.OWN', d)]));
// the lines a seat holds for a part of life (POSITION.domain_climb), or null when it holds none
const CLIMB = ['headline', 'recognition', 'lived', 'lived_past', 'ahead'];
export function seatDomain(id, d) {
  const u = {};
  for (const f of CLIMB) { const w = stationWords(`POSITION ${id} · domain_climb.${d}.${f}`); if (w != null) u[f] = w; }
  return Object.keys(u).length ? u : null;
}
// a line of tpl_domains by its key
const tpl = (key) => stationWords(`TEMPLATED tpl_domains · ${key}`);""")
rep(""" * @param content    { seats, decades, gaps, patterns, unruled } (station shape)""", """ * @param content    not read since B26 (the words come from the content file)""")
rep("""export function resolveDomains(chart, positions, content, opts = {}) {""", """export function resolveDomains(chart, positions, content, opts = {}) { // eslint-disable-line no-unused-vars""")
rep("""  const S = content?.seats || {}; const D = content?.decades || {};
  const unit = (p, d) => S[p.id]?.domains?.[d] || null;
""", """  const unit = (p, d) => seatDomain(p.id, d);
""")
rep("""    const waiting = !opened.length && seats.length > 0 && !!content?.waiting?.[d];""", """    const waiting = !opened.length && seats.length > 0 && !!tpl(`domain_waiting.${d}`);""")
rep("""      const pc = content?.patterns?.[tp.key];
      const body = pc?.readings?.[d] || pc?.reading;
      if (body) pattern = { key: tp.key, src: `TG_PATTERN ${tp.key} · domain_lines.${d}${fused && pc.fused_line ? ' + fused_line' : ''}`, text: fused && pc.fused_line ? `${body} ${pc.fused_line}` : body };""",
"""      const body = stationWords(`TG_PATTERN ${tp.key} · domain_lines.${d}`);
      const fusedLine = fused ? stationWords(`TG_PATTERN ${tp.key} · fused_line`) : null;
      if (body) pattern = { key: tp.key, src: `TG_PATTERN ${tp.key} · domain_lines.${d}${fusedLine ? ' + fused_line' : ''}`, text: fusedLine ? `${body} ${fusedLine}` : body };""")
rep("""    const how = lead ? (leadU?.recognition || null) : waiting ? (content?.waiting?.[d] || content?.unruled?.[d] || null) : (content?.unruled?.[d] || null);""",
"""    const how = lead ? (leadU?.recognition || null) : waiting ? (tpl(`domain_waiting.${d}`) || tpl(`domain_unruled.${d}`) || null) : (tpl(`domain_unruled.${d}`) || null);""")
rep("""    const decText = (l, tense) => D[l.god]?.[d]?.[l.pole]?.[tense] || null;""", """    const decText = (l, tense) => stationWords(`GOD ${GOD_ID[l.god]} · decade_lines.${d}.${l.pole}.${tense}`) || null;""")
rep("""      const g = content?.gaps?.[d]?.[curGate];""", """      const g = tpl(`domain_gaps.${d}.${curGate}`);""")
rep("""    const N = content?.notes || {};
    const aheadNote = (fallback) => N.ahead?.[d] || fallback;
    if (!laterSeat && seats.length && age < 48 && !(hourUnknown && HOUR_DOMAINS.has(d))) notes.push(aheadNote(`Nothing in your later chapters rules ${OWN[d]}, so your decades set its course from here.`));
    if (d === 'Love') notes.push(N.love?.[age < 35 ? 'before35' : 'from35'] || (age < 35 ? 'Love has no decade of its own, and you read it from your Home Chapter alone.' : 'Love has no decade of its own, and the pattern of your Home Chapter is the one your love life keeps.'));
    else if (!future.length && !notes.length && seats.length) notes.push(aheadNote(age >= 48 ? `All four of your chapters have opened, so ${OWN[d]} moves with your decades from here.` : `Nothing in your later chapters rules ${OWN[d]}, so your decades set its course from here.`));
    if (hourUnknown && HOUR_DOMAINS.has(d)) notes.push(seats.length ? 'Your Late Chapter opens once you add your birth hour.' : `Your Late Chapter, and what it holds for ${OWN[d]}, opens once you add your birth hour.`);""",
"""    // the note the code built before the keys (code.domainsResolve.notes, a station key since B26 S3)
    const built = (form) => words('code.domainsResolve.notes', 'one', form, NONE, { values: { own: OWN[d] } });
    const aheadNote = (form) => tpl(`domain_note.ahead.${d}`) || built(form);
    if (!laterSeat && seats.length && age < 48 && !(hourUnknown && HOUR_DOMAINS.has(d))) notes.push(aheadNote('later_none'));
    if (d === 'Love') notes.push(tpl(`domain_note.love.${age < 35 ? 'before35' : 'from35'}`) || built(age < 35 ? 'love_before35' : 'love_from35'));
    else if (!future.length && !notes.length && seats.length) notes.push(aheadNote(age >= 48 ? 'all_open' : 'later_none'));
    if (hourUnknown && HOUR_DOMAINS.has(d)) notes.push(built(seats.length ? 'hour_with_seats' : 'hour_no_seat'));""")
rep("""      headline: leadU?.headline || (waiting ? content?.waitingHeadline?.[d] || null : seats.length ? null : content?.unruledHeadline?.[d] || null),""",
"""      headline: leadU?.headline || (waiting ? tpl(`domain_waiting_headline.${d}`) || null : seats.length ? null : tpl(`domain_unruled_headline.${d}`) || null),""")
rep("""const gateIdx = (age) =>""", """const NONE = '-';
const gateIdx = (age) =>""")
assert 'content?.' not in s
open(p,'w',encoding='utf8').write(s)
