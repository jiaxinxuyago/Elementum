// ===================================================================
// ELEMENTUM · DevBar Schema tab (development only)
// ===================================================================
// The data variable map, page by page. Three views:
//   Page   the page on screen (or one picked from the list): every UI field with its variable,
//          its axis family and the count of that family, as `[UI Field] - [Var] - [AXIS] × [Count]`.
//          A catalogue or an art page shows its singleton fields only. Tap a row: its element
//          lights up on the page and the row opens.
//   Axes   the axis family catalogue.
//   Flags  what the owner must see: the new axes in three tiers, then the special families.
// The map is Reading/Database/datamap/*.json. This tab reads its slim copy through schemaPage.js
// and never the app's content or engine.
// ===================================================================

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { loadMap, findPageIds, bindingLine, singletonsOnly, lightField, axisShown, designOn, toldApart, TYPE_GROUP, OBSOLETE_PATH } from './schemaPage.js';

const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
// The dev bar's own colours, nothing new.
const C = { line: '#3a342d', well: '#2a2621', text: '#d8d2c2', bright: '#e0d6c3', soft: '#c7bfb0', dim: '#8a8378', dimmer: '#6c655a', pick: '#8b7355', amber: '#c79b4a', fire: '#B4755E', earth: '#B59A6B', wood: '#8D9C7A', blue: '#7a8a9a', sage: '#8fa88f', violet: '#8a7a9a', rose: '#9a7a8a', clay: '#a8908a', grey: '#7d766b' };
const TYPE_COLOR = { text: C.blue, metric: C.sage, icon: C.violet, image: C.rose, derived: C.grey, other: C.grey };
const FLAG = {
  NEW_AXIS: { label: 'new axis', color: C.fire },
  SPECIAL_FAMILY: { label: 'special family', color: C.amber },
  NOT_IN_STATION: { label: 'not in station', color: C.earth },
  COUNT_UNPROVEN: { label: 'count not proven', color: C.amber },
  AXIS_CHANGED: { label: 'axis changed', color: C.clay },
  NO_DOOR: { label: 'no door', color: C.clay },
};
const TIER = { free: { label: 'Free', color: C.wood }, seeker: { label: 'Seeker', color: C.earth }, advisor: { label: 'Advisor', color: C.fire } };
const NEW_TIER = { to_write: 'to write', to_home: 'to home', part_only: 'part only' };
const FILTERS = [['all', 'All'], ['text', 'Text'], ['metric', 'Metrics'], ['icon', 'Icons'], ['image', 'Pictures'], ['derived', 'Derived'], ['flag', 'Flagged']];
const passes = (filter, b) => filter === 'all' || (filter === 'flag' ? (b.flags || []).length > 0 : TYPE_GROUP(b.type) === filter);
const AREA_NAME = { firstrun: 'First run', revelation: 'Revelation', reading: 'Your reading', guidance: 'Guidance', codex: 'Codex', almanac: 'Almanac', compat: 'Compatibility', profile: 'Profile', upgrade: 'Upgrade', app: 'App' };
const wrap = { overflowWrap: 'anywhere', wordBreak: 'break-word', minWidth: 0 };
// How much of a variable exists. A mark or a derived value is worked out by the engine, never written.
// For a line written again for each year sign, units is the need of one sign and written counts every sign.
const writtenOf = (v) => (v.type === 'metric' || v.type === 'derived' ? 'worked out in code'
  : v.per ? `${v.written ?? 0} written over the year signs, ${v.units ?? 0} due each sign`
  : `${v.written ?? 0} of ${v.units ?? 0} ${v.type === 'icon' || v.type === 'image' ? 'made' : 'written'}`);
// The words of the legend (the brief of the map, sections 4 and 4b).
const LEGEND_TYPES = [
  ['text.teaser', 'written text on a tile, a sheet or a catalogue, to draw the reader in'],
  ['text.reading', 'written text of a reading page'],
  ['text.vocab', 'a short written label that varies by an axis: a name, a keyword, a condition term'],
  ['text.template', 'a sentence written once, whose slots fill from other variables'],
  ['metric', 'a value the engine works out at reading time and draws as a mark. The rule stays in code'],
  ['icon', 'a line or brush icon chosen by an axis'],
  ['image', 'a painting or a painted sign chosen by an axis'],
  ['derived', 'worked out from the chart and never written: a date, a pillar name, a percent'],
];
const LEGEND_FLAGS = [
  ['NEW_AXIS', 'the axis family has no station folder and no name in REA_01, and must be created'],
  ['SPECIAL_FAMILY', 'the home is not a plain class of one chart: a calendar sign, two charts at once, a worked-out outcome, or a set that grows'],
  ['NOT_IN_STATION', 'text a reader sees that lives in code and has no station file'],
  ['COUNT_UNPROVEN', 'the count could not be proven from the code'],
  ['AXIS_CHANGED', 'the axis in the old map differs from what the code now does'],
];

// ── small parts ─────────────────────────────────────────────────────

function Chip({ color = C.grey, solid = false, title, children }) {
  return (
    <span title={title} style={{ display: 'inline-block', fontSize: 9, lineHeight: '14px', letterSpacing: 0.3, padding: '0 5px', borderRadius: 3, border: `1px solid ${color}${solid ? '' : '66'}`, color: solid ? '#22201c' : color, background: solid ? color : `${color}18`, fontFamily: MONO, whiteSpace: 'nowrap' }}>{children}</span>
  );
}
const FlagChip = ({ flag }) => { const f = FLAG[flag] || { label: flag.toLowerCase().replace(/_/g, ' '), color: C.amber }; return <Chip color={f.color} solid title={flag}>{f.label}</Chip>; };
function Lock() {
  return (
    <svg width="8" height="10" viewBox="0 0 8 10" aria-hidden="true" style={{ verticalAlign: -1, marginRight: 3 }}>
      <rect x="0.5" y="4.5" width="7" height="5" rx="1" fill="currentColor" />
      <path d="M2 4.5V3a2 2 0 0 1 4 0v1.5" fill="none" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}
function Btn({ on = false, onClick, title, children, style }) {
  return (
    <button type="button" onClick={onClick} title={title} aria-pressed={on}
      style={{ padding: '3px 8px', borderRadius: 4, border: `1px solid ${on ? C.pick : C.line}`, background: on ? 'rgba(139,115,85,0.22)' : C.well, color: on ? C.bright : '#9d968a', cursor: 'pointer', fontFamily: 'inherit', fontSize: 11, letterSpacing: 0.3, ...style }}>
      {children}
    </button>
  );
}
function Fold({ label, count, open, onToggle, children, accent }) {
  return (
    <div style={{ marginBottom: 6 }}>
      <button type="button" onClick={onToggle} aria-expanded={open}
        style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, padding: '5px 8px', borderRadius: 6, border: `1px solid ${C.line}`, borderLeft: `3px solid ${accent || C.line}`, background: C.well, color: C.text, cursor: 'pointer', fontFamily: 'inherit', fontSize: 12, textAlign: 'left' }}>
        <span style={wrap}><span style={{ fontFamily: MONO, fontSize: 10, color: C.dim }}>{open ? '▾' : '▸'}</span> {label}</span>
        {count != null ? <span style={{ fontSize: 10, color: C.dim, flexShrink: 0 }}>{count}</span> : null}
      </button>
      {open ? <div style={{ padding: '6px 0 2px 6px' }}>{children}</div> : null}
    </div>
  );
}
const KV = ({ k, children }) => (
  <div style={{ display: 'grid', gridTemplateColumns: '62px 1fr', gap: 6, fontSize: 10.5, lineHeight: 1.45 }}>
    <span style={{ color: C.dimmer }}>{k}</span><span style={{ color: C.soft, ...wrap }}>{children}</span>
  </div>
);

// ── which pages are on screen, kept fresh while the tab is open ─────

function useOnScreen(map) {
  const [found, setFound] = useState(null);
  useEffect(() => {
    if (!map) return undefined;
    let timer = null; let last = 0; let sig = '';
    const run = () => {
      timer = null; last = Date.now();
      const f = findPageIds(map);
      const s = JSON.stringify([f.ids, f.secondFields, f.under, f.at.hash, f.at.screen, f.at.reader]);
      if (s !== sig) { sig = s; setFound(f); }
    };
    const kick = () => { if (timer == null) timer = setTimeout(run, Math.max(30, 250 - (Date.now() - last))); };
    const mine = (n) => { const e = n && (n.nodeType === 1 ? n : n.parentElement); return !!(e && e.closest('[data-devbar]')); };
    const mo = new MutationObserver((recs) => { if (!recs.every((r) => mine(r.target))) kick(); });
    mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['class', 'style', 'hidden', 'data-lf-off', 'data-leaf', 'data-phase', 'data-screen', 'aria-label'] });
    window.addEventListener('hashchange', kick);
    window.addEventListener('journey-screen', kick);
    // The app sets window.__screen in an effect, after the page has changed and with no event: look for it.
    let screenSeen = window.__screen;
    const watch = setInterval(() => { if (window.__screen !== screenSeen) { screenSeen = window.__screen; kick(); } }, 100);
    kick();
    return () => { mo.disconnect(); clearInterval(watch); window.removeEventListener('hashchange', kick); window.removeEventListener('journey-screen', kick); if (timer != null) clearTimeout(timer); };
  }, [map]);
  return found;
}

// ── the tab ─────────────────────────────────────────────────────────

export default function SchemaTab() {
  const [map, setMap] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    let live = true;
    loadMap().then((m) => { if (live) setMap(m); }, (e) => { if (live) setError(String(e?.message || e)); });
    return () => { live = false; };
  }, []);
  const [view, setView] = useState('page');       // 'page' | 'axes' | 'flags'
  const [follow, setFollow] = useState(true);
  const [picked, setPicked] = useState(null);
  const [focus, setFocus] = useState(null);       // a field to open after a jump: `${page}#${fi}`
  const [axisQuery, setAxisQuery] = useState('');
  const [axisOpen, setAxisOpen] = useState(null);
  const [flagFolds, setFlagFolds] = useState({ to_write: true });
  const [flagAxis, setFlagAxis] = useState(null);
  const found = useOnScreen(map);

  if (error) return <div style={{ fontSize: 11, color: C.amber, ...wrap }}>The map did not load: {error}. Run node tools/build-data-var-map.mjs in Elementum_App.</div>;
  if (!map) return <div style={{ fontSize: 11, color: C.dim }}>Loading the data variable map</div>;

  const jump = (pageId, fi = null) => { setPicked(pageId); setFollow(false); setFocus(fi == null ? null : `${pageId}#${fi}`); setView('page'); };
  // A link to an axis shows that axis alone, opened.
  const toAxis = (id) => { setAxisQuery(`=${id}`); setAxisOpen(id); setView('axes'); };
  const t = map.totals || {};
  return (
    <div style={{ minWidth: 0 }}>
      <div style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
        <Btn on={view === 'page'} onClick={() => setView('page')} style={{ flex: 1 }}>Page</Btn>
        <Btn on={view === 'axes'} onClick={() => setView('axes')} style={{ flex: 1 }}>Axes · {t.axes}</Btn>
        <Btn on={view === 'flags'} onClick={() => setView('flags')} style={{ flex: 1 }}>Flags</Btn>
      </div>
      {view === 'page' ? <PageView map={map} found={found} follow={follow} setFollow={setFollow} picked={picked} setPicked={setPicked} focus={focus} setFocus={setFocus} jump={jump} toAxis={toAxis} /> : null}
      {view === 'axes' ? <AxesView map={map} query={axisQuery} setQuery={setAxisQuery} open={axisOpen} setOpen={setAxisOpen} jump={jump} /> : null}
      {view === 'flags' ? <FlagsView map={map} jump={jump} toAxis={toAxis} open={flagFolds} setOpen={setFlagFolds} openAxis={flagAxis} setOpenAxis={setFlagAxis} /> : null}
      <div style={{ marginTop: 12, paddingTop: 8, borderTop: `1px solid ${C.line}`, fontSize: 10, color: C.dim, lineHeight: 1.5, ...wrap }}>
        {t.pages} pages · {t.fields} fields · {t.variables} variables · {t.axes} axes
        <div>{t.obsolete} obsolete rows, kept for reference in <span style={{ fontFamily: MONO, color: C.soft }}>{OBSOLETE_PATH}</span></div>
        <div style={{ color: C.dimmer }}>map {String(map.hash || '').slice(0, 12)}</div>
      </div>
    </div>
  );
}

// ── view 1: a page ──────────────────────────────────────────────────

function PageView({ map, found, follow, setFollow, picked, setPicked, focus, setFocus, jump, toAxis }) {
  const [filter, setFilter] = useState('all');
  const [everyFor, setEveryFor] = useState(null);   // the one page whose every field is shown. Another page shows its singletons again
  const [open, setOpen] = useState(null);         // `${page}#${fi}`
  const [legend, setLegend] = useState(false);
  const [lit, setLit] = useState(null);           // { key, n, text | why }
  // A jump from the Flags or Axes view opens its field: every field of that page shown, no filter.
  const [seenFocus, setSeenFocus] = useState(null);
  const [seenShown, setSeenShown] = useState('');
  const onScreen = found?.ids || [];
  const ids = follow ? onScreen : (picked ? [picked] : onScreen);
  let jumped = false;
  if (focus !== seenFocus) { setSeenFocus(focus); if (focus) { jumped = true; setOpen(focus); setLit(null); setEveryFor(focus.split('#')[0]); setFilter('all'); } }
  // "Show every field" ends when the page shown changes, or Follow is turned on or off. A jump opens its own page in full.
  const shownNow = `${follow ? 'follow' : 'picked'}|${ids.join('+')}`;
  if (shownNow !== seenShown) { setSeenShown(shownNow); if (!jumped) setEveryFor(null); }

  const pages = ids.map((id) => map.pageById[id]).filter(Boolean);
  const tap = (page, fi) => {
    const key = `${page.id}#${fi}`;
    if (open === key) { setOpen(null); setLit(null); return; }
    setOpen(key); setFocus(null);
    setLit({ key, ...lightField(map, page.id, page.fields[fi]) });
  };
  const at = found?.at;
  return (
    <>
      <div style={{ display: 'flex', gap: 4, alignItems: 'center', marginBottom: 6 }}>
        <Btn on={follow} onClick={() => { setFollow(true); setFocus(null); }} title="Show the page that is on screen, and keep up with it">Follow the screen</Btn>
        <select aria-label="Pick a page of the map" value={ids[0] || ''} onChange={(e) => { setPicked(e.target.value); setFollow(false); setFocus(null); setOpen(null); }}
          style={{ flex: 1, minWidth: 0, padding: '3px 4px', borderRadius: 4, border: `1px solid ${follow ? C.line : C.pick}`, background: C.well, color: follow ? '#9d968a' : C.bright, fontFamily: MONO, fontSize: 10 }}>
          {!ids[0] ? <option value="">no page of the map</option> : null}
          {map.areas.map((a) => (
            <optgroup key={a.area} label={`${AREA_NAME[a.area] || a.area} (${a.pages.length})`}>
              {a.pages.map((p) => <option key={p.id} value={p.id}>{p.id}</option>)}
            </optgroup>
          ))}
        </select>
      </div>
      {!follow && picked ? (
        <div style={{ fontSize: 10, color: C.dim, marginBottom: 6, ...wrap }}>
          Picked from the list. On screen now: <span style={{ fontFamily: MONO, color: C.soft }}>{onScreen.join(', ') || 'no page of the map'}</span>
        </div>
      ) : null}
      {follow && found?.sheet && found.under.length ? (
        <div style={{ fontSize: 10, color: C.dim, marginBottom: 6, ...wrap }}>
          A sheet is open. Under it:{' '}
          {found.under.map((u) => <button key={u} type="button" onClick={() => jump(u)} style={{ ...linkBtn, marginRight: 6 }}>{u}</button>)}
        </div>
      ) : null}
      {!designOn() ? <div style={{ fontSize: 10.5, color: C.amber, lineHeight: 1.4, marginBottom: 6, ...wrap }}>The design switch is off. The map describes the new design, so a page of before may be named by the new page of its route, or by none.</div> : null}
      {follow && pages.length === 0 && found?.orphan ? (
        <div style={{ fontSize: 11, color: C.amber, lineHeight: 1.5, padding: '6px 2px', ...wrap }}>
          A page of the reader <span style={{ fontFamily: MONO }}>{at?.reader}</span> is on screen and the map has no test that holds on it. The templates of this reader:{' '}
          {found.orphan.map((u) => <button key={u} type="button" onClick={() => jump(u)} style={{ ...linkBtn, marginRight: 6 }}>{u}</button>)}
        </div>
      ) : null}
      {pages.length === 0 && !(follow && found?.orphan) ? (
        <div style={{ fontSize: 11, color: C.dim, lineHeight: 1.5, padding: '6px 2px', ...wrap }}>
          No page of the map is on screen{at ? <> (route <span style={{ fontFamily: MONO }}>{at.hash || 'none'}</span>{at.screen ? <>, screen <span style={{ fontFamily: MONO }}>{at.screen}</span></> : null}{at.reader ? <>, reader <span style={{ fontFamily: MONO }}>{at.reader}</span></> : null})</> : null}. Pick a page from the list to read it.
        </div>
      ) : null}
      {pages.length > 0 ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, marginBottom: 8 }}>
          {FILTERS.map(([k, label]) => {
            const sf = (follow && found?.secondFields) || {};
            const hidden = (p, f, fi) => (sf[p.id] ? !sf[p.id].includes(fi) : singletonsOnly(p) && everyFor !== p.id && !f.singleton);
            const n = pages.reduce((s, p) => s + p.fields.reduce((x, f, fi) => x + (hidden(p, f, fi) ? 0 : f.vars.filter((b) => passes(k, b)).length), 0), 0);
            return <Btn key={k} on={filter === k} onClick={() => setFilter(k)} style={{ padding: '2px 6px', fontSize: 10, color: k === 'flag' && n ? C.amber : undefined }}>{label} {n}</Btn>;
          })}
        </div>
      ) : null}
      {pages.map((p, i) => (
        <PageBlock key={p.id} map={map} page={p} continued={follow && found?.continued?.of === p.id ? found.continued : null} second={follow && (found?.second || []).includes(p.id)} only={follow ? (found?.secondFields || {})[p.id] || null : null} many={pages.length > 1} nth={i}
          filter={filter} every={everyFor === p.id} setEvery={(on) => setEveryFor(on ? p.id : null)} open={open} lit={lit} tap={tap} toAxis={toAxis} />
      ))}
      <Fold label="What the chips mean" open={legend} onToggle={() => setLegend((v) => !v)}><Legend /></Fold>
    </>
  );
}

const linkBtn = { background: 'none', border: 'none', padding: 0, color: C.earth, cursor: 'pointer', fontFamily: MONO, fontSize: 10, textDecoration: 'underline', textAlign: 'left', overflowWrap: 'anywhere' };

function PageBlock({ map, page, continued, second, only, many, nth, filter, every, setEvery, open, lit, tap, toAxis }) {
  const [labelsOpen, setLabelsOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const cut = singletonsOnly(page);
  const single = page.fields.filter((f) => f.singleton).length;
  const showAll = every || !cut;
  const fx = page.fixed || {};
  const labels = fx.labels || [];
  const shown = page.fields.map((f, fi) => ({ f, fi })).filter(({ f, fi }) => (only ? only.includes(fi) : (showAll || f.singleton)) && f.vars.some((b) => passes(filter, b)));
  const listKind = page.kind === 'catalogue' || page.kind === 'art';
  return (
    <div style={{ marginBottom: 14, paddingTop: many && nth ? 10 : 0, borderTop: many && nth ? `1px solid ${C.line}` : 'none' }}>
      <div style={{ marginBottom: 6 }}>
        {continued ? <div style={{ fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', color: C.amber, marginBottom: 2 }}>A card that continues this reading</div> : null}
        {second ? <div style={{ fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', color: C.amber, marginBottom: 2 }}>A second block on the same page{only ? ` · ${only.length} of its ${page.fields.length} fields are here and not listed above` : ''}</div> : null}
        <div data-schema-page={page.id} style={{ fontFamily: MONO, fontSize: 12, color: C.bright, ...wrap }}>{page.id}</div>
        <div style={{ fontSize: 13, color: C.text, lineHeight: 1.3, ...wrap }}>{page.name}</div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center', marginTop: 3 }}>
          <Chip color={listKind ? C.earth : C.grey}>{page.kind}</Chip>
          {(page.tiers || []).map((tr) => <Chip key={tr} color={TIER[tr]?.color}>{TIER[tr]?.label || tr}</Chip>)}
          {page.from_code ? <Chip color={C.amber} title="Read from the component. No walk reached this page.">from code, not walked</Chip> : null}
          <span style={{ fontSize: 10, color: C.dim }}>{page.fields.length} fields</span>
        </div>
        {page.note ? (
          <button type="button" onClick={() => setNoteOpen((v) => !v)} style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: 0, marginTop: 4, textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', fontSize: 10.5, lineHeight: 1.4, color: C.dim, ...wrap }}>
            {noteOpen || page.note.length <= 120 ? page.note : `${page.note.slice(0, 110)}… more`}
          </button>
        ) : null}
      </div>
      {listKind && !only ? (
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, fontSize: 10.5, color: C.soft, background: C.well, border: `1px solid ${C.line}`, borderRadius: 6, padding: '4px 8px', marginBottom: 6 }}>
          <span style={wrap}>{cut ? (every ? `Every field shown. ${single} of ${page.fields.length} are singletons.` : `Singletons only: ${single} of ${page.fields.length} fields.`) : 'No singleton on this page: every field is shown.'}</span>
          {cut ? <Btn on={every} onClick={() => setEvery(!every)} style={{ flexShrink: 0, fontSize: 10, padding: '2px 6px' }}>{every ? 'Singletons only' : 'Show every field'}</Btn> : null}
        </div>
      ) : null}
      {continued ? (
        <div style={{ fontSize: 10.5, lineHeight: 1.4, color: C.soft, background: C.well, border: `1px solid ${C.line}`, borderLeft: `3px solid ${C.amber}`, borderRadius: 6, padding: '4px 8px', marginBottom: 6, ...wrap }}>
          {continued.lock ? 'This card holds a lock and no reading of its own.' : 'No test of the map names this card. It holds no block of this reader that the map knows.'}
          {' '}It continues the reading named above. {(only || []).length ? `Listed: the ${only.length} of that page's ${page.fields.length} fields that are on this card.` : 'No field of the map is on this card.'}
        </div>
      ) : null}
      {shown.length === 0 && !continued ? <div style={{ fontSize: 11, color: C.dim, padding: '2px 2px 6px' }}>{page.fields.length === 0 ? 'No data field on this page: interface labels only.' : 'No field passes this filter.'}</div> : null}
      {shown.map(({ f, fi }) => (
        <FieldRow key={fi} map={map} page={page} field={f} fi={fi} filter={filter} open={open === `${page.id}#${fi}`} lit={lit && lit.key === `${page.id}#${fi}` ? lit : null} tap={tap} toAxis={toAxis} />
      ))}
      <div style={{ marginTop: 8 }}>
        <Fold label="Interface labels" count={labels.length} open={labelsOpen} onToggle={() => setLabelsOpen((v) => !v)}>
          {labels.length === 0 ? <div style={{ fontSize: 10.5, color: C.dim }}>None.</div> : labels.map((s, i) => <div key={i} style={{ fontSize: 10.5, color: C.soft, lineHeight: 1.4, padding: '1px 0', ...wrap }}>{s}</div>)}
        </Fold>
        <div style={{ fontSize: 10.5, color: C.dim, padding: '0 8px', ...wrap }}>
          Fixed, the same for every reader: icons {fx.icons || 0} · pictures {fx.images || 0} · marks {fx.marks || 0}
        </div>
      </div>
    </div>
  );
}

function FieldRow({ map, page, field, fi, filter, open, lit, tap, toAxis }) {
  const ref = useRef(null);
  // After a jump the opened row is brought into the panel's view.
  useEffect(() => {
    if (!open || lit || !ref.current) return;
    const bar = ref.current.closest('[data-devbar]');
    if (!bar) return;
    const r = ref.current.getBoundingClientRect(); const b = bar.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) bar.scrollTop += r.top - b.top - 60;
  }, [open, lit]);
  const binds = field.vars.filter((b) => passes(filter, b));
  const flagged = field.vars.some((b) => (b.flags || []).length);
  // Fields of this page that the map finds by the same path. None is named where the reader tells this field apart.
  const shared = open && field.sel && !toldApart(field) ? page.fields.filter((f) => f !== field && f.sel === field.sel).map((f) => f.field) : [];
  const locked = field.locked || [];
  // The tier the field opens at, a lock where a lower tier meets it locked, and what kind of field it is.
  const meta = (
    <>
      {' '}<Chip color={TIER[field.from]?.color} title="The lowest tier that sees this field">from {TIER[field.from]?.label || field.from}</Chip>
      {locked.length ? <>{' '}<span style={{ fontSize: 10, color: C.amber, whiteSpace: 'nowrap' }} title="These tiers see the field behind a lock"><Lock />locked for {locked.map((x) => TIER[x]?.label || x).join(', ')}</span></> : null}
      {field.singleton ? <>{' '}<Chip color={C.earth} title="Persistent data of this reader: one value, drawn here whatever the page holds">singleton</Chip></> : null}
      {field.all_shown ? <>{' '}<Chip color={C.sage} title="The whole set shows to every reader">all shown</Chip></> : null}
    </>
  );
  return (
    <div ref={ref} data-schema-row={`${page.id}#${fi}`} style={{ borderLeft: `2px solid ${flagged ? C.amber : C.line}`, background: open ? C.well : 'transparent', borderRadius: 3, marginBottom: 3 }}>
      <button type="button" onClick={() => tap(page, fi)} aria-expanded={open}
        style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: '3px 6px 4px 7px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', color: C.text }}>
        {binds.map((b, bi) => <BindingLine key={bi} map={map} field={field} b={b}>{binds.length === 1 ? meta : null}</BindingLine>)}
        {binds.length > 1 ? <div style={{ fontSize: 10, lineHeight: 1.5, marginTop: 1 }}>{meta}</div> : null}
      </button>
      {open ? (
        <div style={{ padding: '2px 8px 8px 9px' }}>
          <div style={{ fontSize: 10.5, lineHeight: 1.4, marginBottom: 5, padding: '3px 6px', borderRadius: 4, border: `1px solid ${lit?.n ? C.amber : C.line}`, color: lit?.n ? C.bright : C.dim, ...wrap }}>
            {lit?.n ? <>On the page now{lit.n > 1 ? ` (${lit.n} places)` : ''}: {lit.text}</> : (lit?.why || 'not on screen')}
            {lit?.n && !lit.shown ? <div style={{ color: C.amber }}>It is on the page and outside the frame (on a card beside the one in view, or off to the side): no outline is drawn.</div> : null}
            {lit?.n && lit.loose ? <div style={{ color: C.amber }}>Found by a looser path: a class of the map's path changes with the chart.</div> : null}
            {lit?.n && shared.length ? <div style={{ color: C.amber }}>The map gives the same path to {shared.length === 1 ? 'another field' : `${shared.length} other fields`} of this page ({shared.join(', ')}), so the outline may be theirs.</div> : null}
          </div>
          {field.note ? <div style={{ fontSize: 10.5, lineHeight: 1.4, color: C.soft, marginBottom: 5, ...wrap }}>{field.note}</div> : null}
          {field.vars.map((b, bi) => <VarDetail key={bi} map={map} b={b} toAxis={toAxis} many={field.vars.length > 1} />)}
          {field.sel ? <div style={{ fontFamily: MONO, fontSize: 9, color: C.dimmer, marginTop: 4, ...wrap }}>{field.sel}</div> : null}
        </div>
      ) : null}
    </div>
  );
}

// `[UI Field] - [Var] - [AXIS] × [Count]`
function BindingLine({ map, field, b, children }) {
  const line = bindingLine(map, field, b);
  const tail = line.slice(`${field.field} - ${b.var} - `.length);
  const none = tail === 'no axis';
  // "× 5" and "no axis" never break in two. A long axis id still wraps.
  const tailShown = tail.replace(/ × /g, '\u00a0×\u00a0').replace(/^no axis$/, 'no\u00a0axis').replace(/\((\d+) to write\)/, '($1\u00a0to\u00a0write)');
  return (
    <div data-schema-line="" style={{ fontSize: 11.5, lineHeight: 1.45, marginBottom: 1, ...wrap }}>
      <span data-w="" style={{ color: C.bright }}>{field.field}</span>
      <span style={{ color: C.dimmer }}> - </span>
      <span data-w="" style={{ fontFamily: MONO, fontSize: 10.5, color: C.soft }}>{b.var}</span>
      <span style={{ color: C.dimmer }}> - </span>
      <span data-w="" style={{ fontFamily: MONO, fontSize: 10.5, color: none ? C.dim : C.earth, fontWeight: none ? 400 : 600 }}>{tailShown}</span>
      {' '}<Chip color={TYPE_COLOR[TYPE_GROUP(b.type)]} title="The type of this binding">{b.type}</Chip>
      {(b.flags || []).map((f) => <React.Fragment key={f}>{' '}<FlagChip flag={f} /></React.Fragment>)}
      {children}
    </div>
  );
}

function VarDetail({ map, b, toAxis, many }) {
  const v = map.variables[b.var];
  const a = map.axes[b.axis];
  return (
    <div style={{ borderTop: `1px solid ${C.line}`, paddingTop: 4, marginTop: 4 }}>
      {many ? <div style={{ fontFamily: MONO, fontSize: 10.5, color: C.bright, marginBottom: 2, ...wrap }}>{b.var}</div> : null}
      {v ? (
        <>
          <KV k="name">{v.name}</KV>
          {b.when ? <KV k="when">{b.when}</KV> : null}
          <KV k="axis">
            {b.axis === 'NONE' ? 'no axis: a number or a date of this chart, never written' : (
              <><button type="button" onClick={() => toAxis(b.axis)} style={linkBtn}>{axisShown(map, b.axis)} × {b.count}</button>{a ? ` ${a.name}` : ''}{b.per || v.per ? `. Written again for each year sign (${b.per || v.per})` : ''}</>
            )}
          </KV>
          <KV k="forms">{v.forms ?? 1}</KV>
          <KV k="alternates">{v.alternates ?? 1}</KV>
          <KV k="units">{v.units ?? 'none'}{v.to_write != null && v.to_write !== v.count ? ` (${v.to_write} of ${v.count} members to write)` : ''}</KV>
          <KV k="written">{writtenOf(v)}</KV>
          <KV k="status"><span style={{ color: v.status === 'live' ? C.wood : C.amber }}>{v.status}</span></KV>
          <KV k="source"><span style={{ fontFamily: MONO, fontSize: 10 }}>{v.source}</span></KV>
          {(v.flags || []).length ? <KV k="flags">{v.flags.map((f) => <React.Fragment key={f}><FlagChip flag={f} />{' '}</React.Fragment>)}</KV> : null}
          {v.note ? <KV k="note">{v.note}</KV> : null}
        </>
      ) : <div style={{ fontSize: 10.5, color: C.amber }}>This variable is not in the map.</div>}
    </div>
  );
}

// ── view 2: the axis families ───────────────────────────────────────

function AxesView({ map, query, setQuery, open, setOpen, jump }) {
  const q = query.trim().toLowerCase();
  // "=ID" is a link from a row or a flag: that axis alone.
  const rows = useMemo(() => Object.entries(map.axes).filter(([id, a]) => (q.startsWith('=') ? id.toLowerCase() === q.slice(1) : !q || id.toLowerCase().includes(q) || String(a.display || '').toLowerCase().includes(q) || String(a.name || '').toLowerCase().includes(q) || (a.list || []).some((m) => String(m).toLowerCase().includes(q)))), [map, q]);
  return (
    <>
      <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search an axis, a name or a member" aria-label="Search the axes"
        style={{ width: '100%', boxSizing: 'border-box', padding: '5px 8px', marginBottom: 6, borderRadius: 4, border: `1px solid ${C.line}`, background: C.well, color: C.bright, fontFamily: 'inherit', fontSize: 12 }} />
      <div style={{ fontSize: 10, color: C.dim, marginBottom: 6, lineHeight: 1.4, ...wrap }}>
        {rows.length} of {Object.keys(map.axes).length} axis families. Count is the number of variants each must be written for.
        {map.sampled ? ` A class of more than thirty members is searched by its rule and its samples only (${map.sampled} classes): the full lists are in Reading/Database/datamap/axes.json.` : ''}
        {q.startsWith('=') ? <>{' '}<button type="button" onClick={() => setQuery('')} style={linkBtn}>show every axis</button></> : null}
      </div>
      {rows.map(([id, a]) => {
        const uses = (map.axisFields[id] || []).length;
        const isOpen = open === id;
        const flagged = (a.flags || []).length > 0;
        return (
          <div key={id} style={{ borderLeft: `2px solid ${flagged ? C.amber : C.line}`, background: isOpen ? C.well : 'transparent', borderRadius: 3, marginBottom: 3 }}>
            <button type="button" onClick={() => setOpen(isOpen ? null : id)} aria-expanded={isOpen}
              style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: '3px 6px 4px 7px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', color: C.text }}>
              <div style={{ fontSize: 11.5, lineHeight: 1.4, ...wrap }}>
                <span style={{ fontFamily: MONO, fontSize: 10.5, color: C.earth, fontWeight: 600 }}>{a.display || id} × {a.count}</span>
                <span style={{ color: C.soft }}> {a.name}</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center', marginTop: 2, fontSize: 10, color: C.dim }}>
                <Chip color={C.grey}>{a.kind}</Chip>
                {a.tier ? <Chip color={a.tier === 'to_write' ? C.fire : C.amber} solid={a.tier === 'to_write'} title="The tier of a new axis">new · {NEW_TIER[a.tier] || a.tier}</Chip> : null}
                {(a.flags || []).filter((f) => f !== 'NEW_AXIS' || !a.tier).map((f) => <FlagChip key={f} flag={f} />)}
                {a.status && a.status !== 'live' ? <Chip color={C.clay}>{a.status}</Chip> : null}
                <span>{uses} {uses === 1 ? 'field' : 'fields'} · {(map.varsByAxis[id] || []).length} {(map.varsByAxis[id] || []).length === 1 ? 'variable' : 'variables'}</span>
              </div>
            </button>
            {isOpen ? <AxisDetail map={map} id={id} a={a} jump={jump} /> : null}
          </div>
        );
      })}
    </>
  );
}

function AxisDetail({ map, id, a, jump }) {
  const vars = map.varsByAxis[id] || [];
  const fields = map.axisFields[id] || [];
  const [allFields, setAllFields] = useState(false);
  return (
    <div style={{ padding: '2px 8px 8px 9px' }}>
      <KV k="id"><span style={{ fontFamily: MONO, fontSize: 10 }}>{id}</span></KV>
      {(a.of || []).length ? <KV k="made of"><span style={{ fontFamily: MONO, fontSize: 10 }}>{a.of.join(' × ')}</span></KV> : null}
      <KV k="members">{a.rule ? `${a.rule}${(a.list || []).length ? `. For example: ${a.list.join(', ')}` : ''}` : ((a.list || []).join(', ') || 'none listed')}</KV>
      <KV k="basis">{a.basis}</KV>
      <KV k="folder">{a.folder ? <span style={{ fontFamily: MONO, fontSize: 10 }}>templates/by_axis/json/{a.folder}</span> : 'no station folder'}</KV>
      <div style={{ fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', color: C.dimmer, margin: '6px 0 2px' }}>Variables homed here · {vars.length}</div>
      {vars.map((vid) => { const v = map.variables[vid]; return (
        <div key={vid} style={{ fontSize: 10.5, lineHeight: 1.4, ...wrap }}>
          <span style={{ fontFamily: MONO, fontSize: 10, color: C.soft }}>{vid}</span>{' '}
          <Chip color={TYPE_COLOR[TYPE_GROUP(v.type)]}>{v.type}</Chip>{' '}
          <span style={{ color: v.status === 'live' ? C.dim : C.amber }}>{v.status}, {writtenOf(v)}</span>
        </div>
      ); })}
      <div style={{ fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', color: C.dimmer, margin: '6px 0 2px' }}>Fields that use it · {fields.length}</div>
      {(allFields ? fields : fields.slice(0, 8)).map((f, i) => <JumpRow key={i} map={map} f={f} jump={jump} />)}
      {fields.length > 8 && !allFields ? <button type="button" onClick={() => setAllFields(true)} style={linkBtn}>all {fields.length}</button> : null}
    </div>
  );
}

// A field of some page, as a way to that page in the picker.
function JumpRow({ map, f, jump }) {
  const page = map.pageById[f.page];
  const fi = page ? page.fields.findIndex((x) => x.field === f.field) : -1;
  return (
    <button type="button" onClick={() => jump(f.page, fi < 0 ? null : fi)} title="Open this page in the picker"
      style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: '1px 0', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', fontSize: 10.5, lineHeight: 1.4, color: C.soft, ...wrap }}>
      <span style={{ fontFamily: MONO, fontSize: 10, color: C.earth, textDecoration: 'underline' }}>{f.page}</span>
      <span style={{ color: C.dimmer }}> · </span>{f.field}
      <span style={{ color: C.dimmer }}> - </span><span style={{ fontFamily: MONO, fontSize: 10 }}>{f.v}</span>
    </button>
  );
}

// ── view 3: the flags ───────────────────────────────────────────────

function FlagsView({ map, jump, toAxis, open, setOpen, openAxis, setOpenAxis }) {
  const toggle = (k) => setOpen((s) => ({ ...s, [k]: !s[k] }));
  const data = useMemo(() => {
    const axes = Object.entries(map.axes);
    const tier = (t) => axes.filter(([, a]) => (a.flags || []).includes('NEW_AXIS') && a.tier === t);
    // A special family: every axis flagged so, and every axis a field binding is flagged on.
    const special = {};
    for (const [id, a] of axes) if ((a.flags || []).includes('SPECIAL_FAMILY')) special[id] = [];
    const unproven = []; const offStation = {}; const once = new Set();
    for (const p of map.pages) p.fields.forEach((f, fi) => f.vars.forEach((b) => {
      const row = { page: p.id, field: f.field, v: b.var };
      const k = `${b.axis}|${p.id}|${fi}`;   // one row a field, whatever the number of its bindings on the axis
      if ((b.flags || []).includes('SPECIAL_FAMILY') && !once.has(k)) { once.add(k); (special[b.axis] ||= []).push(row); }
      if ((b.flags || []).includes('COUNT_UNPROVEN')) unproven.push(row);
      if ((b.flags || []).includes('NOT_IN_STATION')) (offStation[b.var] ||= []).push(row);
    }));
    const changed = axes.filter(([, a]) => (a.flags || []).includes('AXIS_CHANGED'));
    const changedVars = Object.entries(map.variables).filter(([, v]) => (v.flags || []).includes('AXIS_CHANGED'));
    return { tiers: { to_write: tier('to_write'), to_home: tier('to_home'), part_only: tier('part_only') }, special, unproven, offStation, changed, changedVars };
  }, [map]);
  const axisRow = (id, a, fields, keyPrefix) => {
    const key = `${keyPrefix}:${id}`;
    const isOpen = openAxis === key;
    const vars = map.varsByAxis[id] || [];
    const list = fields || map.axisFields[id] || [];
    const due = vars.map((v) => map.variables[v]).filter((v) => v.status === 'planned' || v.status === 'partial');
    return (
      <div key={key} style={{ borderLeft: `2px solid ${keyPrefix === 'to_write' ? C.fire : C.amber}`, background: isOpen ? C.well : 'transparent', borderRadius: 3, marginBottom: 3 }}>
        <button type="button" onClick={() => setOpenAxis(isOpen ? null : key)} aria-expanded={isOpen}
          style={{ display: 'block', width: '100%', background: 'none', border: 'none', padding: '3px 6px 3px 7px', textAlign: 'left', cursor: 'pointer', fontFamily: 'inherit', color: C.text }}>
          <div style={{ fontSize: 11.5, lineHeight: 1.4, ...wrap }}>
            <span style={{ fontFamily: MONO, fontSize: 10.5, color: C.earth, fontWeight: 600 }}>{a?.display || id} × {a?.count ?? '?'}</span>
            <span style={{ color: C.soft }}> {a?.name}</span>
          </div>
          <div style={{ fontSize: 10, color: C.dim }}>
            {list.length} {list.length === 1 ? 'field' : 'fields'} · {vars.length} {vars.length === 1 ? 'variable' : 'variables'}{due.length ? <span style={{ color: C.fire }}> · {due.length} to write</span> : null}
          </div>
        </button>
        {isOpen ? (
          <div style={{ padding: '2px 8px 8px 9px' }}>
            {a?.basis ? <div style={{ fontSize: 10.5, lineHeight: 1.4, color: C.soft, marginBottom: 4, ...wrap }}>{a.basis}</div> : null}
            <button type="button" onClick={() => toAxis(id)} style={{ ...linkBtn, marginBottom: 4 }}>members and variables in the Axes view</button>
            {due.length ? <div style={{ fontSize: 10.5, color: C.fire, lineHeight: 1.4, marginBottom: 4, ...wrap }}>To write: {vars.filter((v) => ['planned', 'partial'].includes(map.variables[v].status)).map((v) => `${v} (${writtenOf(map.variables[v])})`).join(', ')}</div> : null}
            {list.length === 0 ? <div style={{ fontSize: 10.5, color: C.dim }}>No field of a page is bound to it.</div> : list.map((f, i) => <JumpRow key={i} map={map} f={f} jump={jump} />)}
          </div>
        ) : null}
      </div>
    );
  };
  const T = data.tiers;
  const specialIds = Object.keys(data.special);
  // F15 (2026-12-04): the number on each fold is read from totals.flags of the map copy, the one count of a flag
  // (flagTotalsOf, tools/datamap/load.mjs), so the dev bar, REA_03 and the workbook show one number. The lists under a
  // fold are still built here: where a list is not that number of rows, a line under the fold says why.
  const F = map.totals.flags;
  const specialRows = specialIds.reduce((s, id) => s + data.special[id].length, 0);
  const byField = specialIds.filter((id) => !(map.axes[id]?.flags || []).includes('SPECIAL_FAMILY'));   // not flagged itself: a field binding on it is
  const offVars = Object.keys(data.offStation);
  return (
    <>
      <div style={{ fontSize: 10.5, color: C.dim, lineHeight: 1.45, marginBottom: 8, ...wrap }}>
        What needs a decision or a hand. A new axis is a class with no station folder and no name in REA_01. A special family is a field whose home is not a plain class of one chart. Each field row opens its page in the picker.
      </div>
      <Fold accent={C.fire} label="New axes: content to write" count={F.NEW_AXIS.tiers.to_write} open={!!open.to_write} onToggle={() => toggle('to_write')}>
        {T.to_write.map(([id, a]) => axisRow(id, a, null, 'to_write'))}
      </Fold>
      <Fold accent={C.amber} label="New axes: written, in need of a name and a home" count={F.NEW_AXIS.tiers.to_home} open={!!open.to_home} onToggle={() => toggle('to_home')}>
        {T.to_home.map(([id, a]) => axisRow(id, a, null, 'to_home'))}
      </Fold>
      <Fold accent={C.amber} label="New axes: a part of a compound only" count={F.NEW_AXIS.tiers.part_only} open={!!open.part_only} onToggle={() => toggle('part_only')}>
        {T.part_only.map(([id, a]) => axisRow(id, a, null, 'part_only'))}
      </Fold>
      <Fold accent={C.amber} label="Special families and their fields" count={`${F.SPECIAL_FAMILY.axes} axes · ${F.SPECIAL_FAMILY.fields} fields`} open={!!open.special} onToggle={() => toggle('special')}>
        <div style={{ fontSize: 10.5, color: C.dim, lineHeight: 1.4, marginBottom: 4, ...wrap }}>{specialIds.length - byField.length} axes are flagged in the source{byField.length ? `. ${byField.length} more ${byField.length === 1 ? 'is' : 'are'} here because a field binding on ${byField.length === 1 ? 'it' : 'them'} is flagged: ${byField.map((id) => map.axes[id]?.display || id).join(', ')}` : ''}.{specialRows !== F.SPECIAL_FAMILY.fields ? ` A field bound to more than one of these axes is listed under each, so the rows below add up to ${specialRows}.` : ''}</div>
        {specialIds.map((id) => axisRow(id, map.axes[id], data.special[id], 'special'))}
      </Fold>
      <Fold label="Count not proven" count={`${F.COUNT_UNPROVEN.fields} fields`} open={!!open.unproven} onToggle={() => toggle('unproven')}>
        {data.unproven.map((f, i) => <JumpRow key={i} map={map} f={f} jump={jump} />)}
      </Fold>
      <Fold label="Axis changed since the old map" count={`${F.AXIS_CHANGED.axes} axes · ${F.AXIS_CHANGED.variables} variables`} open={!!open.changed} onToggle={() => toggle('changed')}>
        {data.changed.map(([id, a]) => (
          <div key={id} style={{ fontSize: 10.5, lineHeight: 1.45, ...wrap }}>
            <button type="button" onClick={() => toAxis(id)} style={linkBtn}>{a.display || id} × {a.count}</button> <span style={{ color: C.soft }}>{a.name}</span>{a.status !== 'live' ? <span style={{ color: C.clay }}> · {a.status}</span> : null}
          </div>
        ))}
        <div style={{ fontSize: 10.5, color: C.dim, lineHeight: 1.45, marginTop: 4, ...wrap }}>Variables: {data.changedVars.map(([id]) => id).join(', ')}</div>
      </Fold>
      <Fold label="Text a reader sees that is not in the station" count={`${F.NOT_IN_STATION.variables} variables`} open={!!open.off} onToggle={() => toggle('off')}>
        {offVars.length !== F.NOT_IN_STATION.variables ? <div style={{ fontSize: 10.5, color: C.dim, lineHeight: 1.4, marginBottom: 4, ...wrap }}>{F.NOT_IN_STATION.variables} variables carry the flag in the source. Listed below: the {offVars.length} that a field of a page draws with the flag on its binding.</div> : null}
        {offVars.map((v) => (
          <div key={v} style={{ marginBottom: 3 }}>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.soft, ...wrap }}>{v} <span style={{ color: C.dimmer }}>{map.variables[v]?.source}</span></div>
            <JumpRow map={map} f={data.offStation[v][0]} jump={jump} />
            {data.offStation[v].length > 1 ? <div style={{ fontSize: 10, color: C.dimmer }}>and {data.offStation[v].length - 1} more</div> : null}
          </div>
        ))}
      </Fold>
    </>
  );
}

// ── the legend ──────────────────────────────────────────────────────

function Legend() {
  const line = { fontSize: 10.5, lineHeight: 1.5, color: C.soft, ...wrap };
  const head = { fontSize: 9, letterSpacing: 1.2, textTransform: 'uppercase', color: C.dimmer, margin: '6px 0 2px' };
  return (
    <div>
      <div style={line}>A row reads [UI Field] - [Var] - [AXIS] × [Count]: where the reader sees it, the variable that fills it, the axis family the variable is written by, and how many variants that family has.</div>
      <div style={head}>The end of a row</div>
      <div style={line}><span style={{ fontFamily: MONO, color: C.earth }}>(n to write)</span> the variable is read for fewer members than the family holds: n is what must be written.</div>
      <div style={line}><span style={{ fontFamily: MONO, color: C.earth }}>, each year sign</span> the line is written again for every year sign. The count is the need of one sign.</div>
      <div style={line}><span style={{ fontFamily: MONO, color: C.dim }}>no axis</span> a number or a date of this chart. Nothing is written for it.</div>
      <div style={head}>Type</div>
      {LEGEND_TYPES.map(([t, words]) => <div key={t} style={line}><Chip color={TYPE_COLOR[TYPE_GROUP(t)]}>{t}</Chip> {words}.</div>)}
      <div style={head}>Flags</div>
      {LEGEND_FLAGS.map(([f, words]) => <div key={f} style={line}><FlagChip flag={f} /> {words}.</div>)}
      <div style={line}>A field with a flag has an amber edge.</div>
      <div style={head}>Who sees it</div>
      <div style={line}><Chip color={TIER.free.color}>from Free</Chip> the lowest tier that sees the field.</div>
      <div style={line}><span style={{ color: C.amber }}><Lock />locked for Free</span> that tier meets the field behind a lock.</div>
      <div style={line}><Chip color={C.earth}>singleton</Chip> persistent data of this reader: one value, the same wherever it is drawn. A catalogue or an art page shows these only.</div>
      <div style={line}><Chip color={C.sage}>all shown</Chip> the whole set shows to every reader, whatever the chart.</div>
      <div style={head}>At the head of a page</div>
      <div style={line}><Chip color={C.earth}>catalogue</Chip> <Chip color={C.earth}>art</Chip> <Chip color={C.grey}>reading</Chip> <Chip color={C.grey}>flow</Chip> <Chip color={C.grey}>utility</Chip> the kind of page: a catalogue of tiles, a page of art, a page of a reading, a step of a flow (first run, add a person, the hour finder), or a page of the app itself (profile, sheets, the Mentor).</div>
      <div style={line}><Chip color={TIER.free.color}>Free</Chip> <Chip color={TIER.seeker.color}>Seeker</Chip> <Chip color={TIER.advisor.color}>Advisor</Chip> the tiers that can stand on this page.</div>
      <div style={line}><Chip color={C.amber}>from code, not walked</Chip> the census read this page from its component. No walk of the app reached it.</div>
      <div style={head}>In the Axes view</div>
      <div style={line}><Chip color={C.grey}>primitive</Chip> a plain class of the chart. <Chip color={C.grey}>compound</Chip> two or more classes multiplied. <Chip color={C.grey}>computed</Chip> a class the engine works out. <Chip color={C.grey}>calendar</Chip> a class of the calendar, not of the chart. <Chip color={C.grey}>pair</Chip> a class of two charts. <Chip color={C.grey}>form</Chip> <Chip color={C.grey}>alternate</Chip> a set of forms or of versions of one line, not archetypes.</div>
      <div style={line}><Chip color={C.fire} solid>new · to write</Chip> a new axis with content that is not written yet. <Chip color={C.amber}>new · to home</Chip> its content is written and drawn, and needs only a name and a home. <Chip color={C.amber}>new · part only</Chip> no variable is keyed by it alone: it is a part of a compound or a set of outcomes.</div>
    </div>
  );
}
