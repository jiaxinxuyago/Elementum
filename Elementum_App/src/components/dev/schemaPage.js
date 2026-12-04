// ===================================================================
// ELEMENTUM · the Schema tab's reader of the data variable map (development only)
// ===================================================================
// Three jobs, none of them React:
//   1. loadMap()      fetches the slim copy of the map (dataVarMap.generated.json, written by
//                     tools/build-data-var-map.mjs) the first time the Schema tab opens. It is
//                     fetched as a file, not imported as code, so it sits in no script chunk
//                     and the service worker does not precache it for readers.
//   2. findPageIds()  tells which page templates of the map are on screen, from each page's
//                     tested signal (the key `test`) and nothing else.
//   3. lightField()   outlines a field's element on the page and reads the text it holds now.
//
// The keys of a test, all of which must hold (work/2/qa/build_signals_fix.py of the map task):
//   hash      the route                       screen   window.__journeyScreen
//   reader    a regex on data-leaf of the card reader on screen
//   visible   a selector with a match on screen
//   absent    selectors with no match on screen
//   text      { sel, re } some match of sel on screen reads re
//   no_text   [{ sel, re }] none does
//   guide     a regex on the part guide of the reader     no_guide  no part guide on screen
//   tab       a regex on the chosen tab of a domain page  no_tab    the same, negated
// "On screen" leaves out an inactive journey screen and a card the reader has turned off
// (every page of a reader is in the DOM at once), and the dev bar itself.
// The route is the screen the app has on show (window.__screen, set by App.jsx in dev), so the
// Welcome screen of an address with no hash, and an older link, are named too.
// ===================================================================

import mapUrl from './dataVarMap.generated.json?url';

export const OBSOLETE_PATH = 'Reading/Database/datamap/obsolete.json';

// ── the map ─────────────────────────────────────────────────────────

let mapPromise = null;
let MAP = null;

// The members of an axis: the list, or for a long class the rule in words and a few samples.
// Read in every spelling the slim copy has had: `members` as the list or as the samples beside `rule`,
// `samples` in place of `members`, or `members` as { rule, samples }.
const memberList = (a) => {
  const m = a.members;
  if (m && !Array.isArray(m) && typeof m === 'object') return { list: m.samples || m.sample || m.list || [], rule: m.rule || a.rule || null };
  const samples = Array.isArray(a.samples) ? a.samples : Array.isArray(a.sample) ? a.sample : null;
  return { list: Array.isArray(m) && m.length ? m : (samples || []), rule: a.rule || null };
};

function index(raw) {
  if (!raw || !Array.isArray(raw.pages) || !raw.axes || !raw.variables) throw new Error('the map file holds no pages, axes or variables');
  const map = { ...raw, pageById: {}, axisFields: {}, varFields: {}, varsByAxis: {}, areas: [] };
  const areas = {};
  for (const p of raw.pages) {
    map.pageById[p.id] = p;
    (areas[p.area] ||= []).push(p);
    for (const f of p.fields) {
      const seenA = new Set(); const seenV = new Set();
      for (const b of f.vars) {
        if (!seenA.has(b.axis)) { seenA.add(b.axis); (map.axisFields[b.axis] ||= []).push({ page: p.id, field: f.field, v: b.var }); }
        if (!seenV.has(b.var)) { seenV.add(b.var); (map.varFields[b.var] ||= []).push({ page: p.id, field: f.field, v: b.var }); }
      }
    }
  }
  map.areas = Object.keys(areas).map((k) => ({ area: k, pages: areas[k] }));
  for (const [id, v] of Object.entries(raw.variables)) (map.varsByAxis[v.axis] ||= []).push(id);
  for (const a of Object.values(raw.axes)) { const m = memberList(a); a.list = m.list; a.rule = m.rule; }
  map.sampled = Object.values(raw.axes).filter((a) => a.rule).length;
  return map;
}

export function loadMap() {
  if (!mapPromise) {
    mapPromise = fetch(mapUrl).then((r) => { if (!r.ok) throw new Error(`map ${r.status}`); return r.json(); }).then((raw) => { MAP = index(raw); return MAP; });
    mapPromise.catch(() => { mapPromise = null; });
  }
  return mapPromise;
}

// ── what is on screen ───────────────────────────────────────────────

const OFF = '.jscreen:not(.active), [data-lf-off], .fit-probe, [data-devbar], .devbar-hl, symbol, defs, script, style, noscript, template';
const sideways = (e) => {
  for (let p = e.parentElement, k = 0; p && k < 6; p = p.parentElement, k++) {
    if (p.scrollWidth > p.clientWidth + 8) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; }
  }
  return false;
};
export function vis(e) {
  if (!e || !e.isConnected) return false;
  if (e.closest(OFF)) return false;
  if (e.checkVisibility && !e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true })) return false;
  const r = e.getBoundingClientRect();
  if (!(r.width > 0.5 && r.height > 0.5)) return false;
  if (!(r.right > 0 && r.left < window.innerWidth) && !sideways(e)) return false;
  return true;
}
const all = (sel) => { try { return [...document.querySelectorAll(sel)].filter(vis); } catch { return []; } };
const any = (sel) => { try { for (const e of document.querySelectorAll(sel)) if (vis(e)) return true; } catch { /* not a selector */ } return false; };
const squash = (s) => (s || '').replace(/\s+/g, ' ').trim();
// The text of an element, without the dev bar's own words when the element holds the bar (body).
const textOf = (e) => {
  let t = e.textContent || '';
  for (const bar of document.querySelectorAll('[data-devbar]')) if (e !== bar && e.contains(bar)) t = t.replace(bar.textContent || '', ' ');
  return squash(t);
};
const guideNow = () => { const g = all('.alp-guide')[0]; if (!g) return null; return squash((g.querySelector('.on') || g.querySelector('b') || g).textContent); };
// The chosen tab of a domain page sits on the opening page, which is turned off on later pages: read it seen or not.
const tabsNow = () => [...document.querySelectorAll('.jscreen.active .dpp-domain .dpp-tab.on')].map((e) => squash(e.textContent)).join(' ');
// The route is the screen the app has on show: App.jsx sets window.__screen in dev, after it has read the address
// its own way (lower case, older links, an empty or unknown name is the Welcome screen). Before its first effect
// has run, for one frame, the hash is read: a name of the app's own route list, or the Welcome screen.
const hashNow = () => {
  if (typeof window.__screen === 'string') return window.__screen;
  const h = window.location.hash.replace(/^#\/?/, '').toLowerCase(); const flow = window.__screens;
  return h && (!Array.isArray(flow) || flow.includes(h)) ? h : 'welcome';
};
const readerNow = () => { const l = all('.lf')[0]; return l ? (l.getAttribute('data-leaf') || '') : null; };

// One pass of tests shares what it reads from the page.
function snapshot() {
  return { hash: hashNow(), screen: window.__journeyScreen || '', reader: readerNow(), guide: guideNow(), tabs: tabsNow() };
}

// `skip(sel)` lets a caller drop one `absent` selector (a block that shares the page, or an open sheet).
function holds(t, now, skip) {
  if (!t) return false;
  if (t.hash != null && now.hash !== t.hash) return false;
  if (t.screen != null && now.screen !== t.screen) return false;
  if (t.reader != null && (now.reader == null || !new RegExp(t.reader).test(now.reader))) return false;
  if (t.visible != null && !any(t.visible)) return false;
  for (const s of t.absent || []) { if (skip && skip(s)) continue; if (any(s)) return false; }
  if (t.text && !all(t.text.sel).some((e) => new RegExp(t.text.re, 'i').test(textOf(e)))) return false;
  for (const n of t.no_text || []) if (all(n.sel).some((e) => new RegExp(n.re, 'i').test(textOf(e)))) return false;
  if (t.guide != null && (now.guide == null || !new RegExp(t.guide, 'i').test(now.guide))) return false;
  if (t.no_guide && now.guide != null) return false;
  if (t.tab != null && !new RegExp(t.tab, 'i').test(now.tabs)) return false;
  if (t.no_tab != null && new RegExp(t.no_tab, 'i').test(now.tabs)) return false;
  return true;
}

// Pages that open over another page. When one is on screen it is shown as the page, and the
// page under it is named. First in the list wins when two are open at once. The app's error
// screen leads: it takes the place of the page whose route still shows.
const SHEETS = ['app.error', 'upgrade.ceremony', 'upgrade.welcome', 'upgrade.sheet', 'profile.recovery', 'profile.auth', 'compat.add.leave', 'reading.wordsheet', 'reading.share', 'reading.sheet'];
const isBar = (p) => p.overlay || p.id === 'app.tabbar';   // a bar, never the page
const splitSel = (s) => String(s || '').split(',').map((x) => x.trim()).filter(Boolean);
const fieldKey = (f) => `${f.field}|${f.vars.map((b) => b.var).join(',')}`;

// Returns { ids, second, secondFields, under, sheet, at }.
//   ids     the page templates on screen, the page first, then any second block packed onto it
//   second  the ids among them that are a second block (their own test names the first as absent)
//   secondFields  for each second block, the fields it adds: on the page now and not listed by a template before it
//   under   when a sheet is open, the pages under it
//   orphan  when a reader is on screen and no test holds: the templates of that reader
//   continued  set with it: { of, lock }. The card continues that reader's reading (a lock on a card of its own,
//           or a card of labels only), so the reader's opening template is named and only its fields that are
//           on the card are listed (secondFields), which may be none
//   at      the route, journey screen and reader id, for the head and for tests
export function findPageIds(map = MAP) {
  const now = snapshot();
  const out = { ids: [], second: [], secondFields: {}, under: [], sheet: false, orphan: null, continued: null, at: now };
  if (!map) return out;
  const pages = map.pages.filter((p) => !isBar(p));
  const strict = pages.filter((p) => holds(p.test, now));
  const sheets = SHEETS.filter((id) => strict.some((p) => p.id === id));
  if (sheets.length) {
    // The sheet is the page. What holds under it: the other tests, with the sheet's own element let through their `absent` lists.
    const top = map.pageById[sheets[0]];
    const roots = top.test.visible ? all(top.test.visible) : [];
    const inSheet = (sel) => { const hit = all(sel); return hit.length > 0 && hit.every((e) => roots.some((r) => r === e || r.contains(e))); };
    out.sheet = true; out.ids = [top.id];
    out.under = pages.filter((p) => p.id !== top.id && !SHEETS.includes(p.id) && holds(p.test, now, inSheet)).map((p) => p.id);
    return out;
  }
  out.ids = strict.map((p) => p.id);
  // A reader is on screen and no test holds: say so and name that reader's templates, never "nothing here".
  if (!out.ids.length && now.reader != null) {
    const family = pages.filter((p) => p.test.reader && new RegExp(p.test.reader).test(now.reader));
    out.orphan = family.map((p) => p.id);
    // A card of a reader that no test names continues that reader's reading: on a short screen a lock can fall on a
    // card of its own. The reading is named by its opening template, and no row is listed that is not on the card.
    const first = family.find((p) => /\.open$/.test(p.id)) || family[0];
    if (first) {
      const lock = all('[class*="lock"]').some((e) => String(e.getAttribute('class') || '').split(/\s+/).some((c) => /(^|-)lock(ed)?$/.test(c)));
      out.ids = [first.id];
      out.secondFields[first.id] = first.fields.map((f, fi) => ({ f, fi })).filter(({ f }) => elementsOf(f.sel, f).length > 0).map(({ fi }) => fi);
      out.continued = { of: first.id, lock };
    }
  }
  // A second block on the same page of a reader. Its test fails only because it lists a sibling block as absent
  // (the census order of precedence). It is on screen when its own block is, with those sibling selectors let through.
  // The templates of one reader overlap (the census listed on each the blocks it met there), so a second block
  // is shown for the fields it adds: those found on the page now that no template before it lists.
  const readers = new Set(strict.map((p) => p.test.reader).filter(Boolean));
  if (readers.size) {
    const blocks = new Set();
    for (const p of pages) if (p.test.reader && readers.has(p.test.reader)) for (const s of splitSel(p.test.visible)) blocks.add(s);
    const sibling = (sel) => blocks.has(sel.trim());
    for (const p of pages) {
      if (out.ids.includes(p.id) || !p.test.reader || !readers.has(p.test.reader) || !p.test.visible) continue;
      if (!(p.test.absent || []).some(sibling)) continue;
      if (!holds(p.test, now, sibling)) continue;
      const have = new Set(out.ids.flatMap((id) => map.pageById[id].fields.map(fieldKey)));
      const adds = p.fields.map((f, fi) => ({ f, fi })).filter(({ f }) => !have.has(fieldKey(f)) && elementsOf(f.sel, f).length > 0).map(({ fi }) => fi);
      if (adds.length) { out.ids.push(p.id); out.second.push(p.id); out.secondFields[p.id] = adds; }
    }
  }
  return out;
}

// ── the rows of a page ──────────────────────────────────────────────

export const TYPE_GROUP = (type) => (String(type).startsWith('text') ? 'text' : type === 'metric' ? 'metric' : type === 'icon' ? 'icon' : type === 'image' ? 'image' : type === 'derived' ? 'derived' : 'other');
export const axisShown = (map, id) => (id === 'NONE' || !id ? 'no axis' : (map.axes[id]?.display || id));

// `[UI Field] - [Var] - [AXIS] × [Count]`, with what the map adds: a line written again for each year sign,
// the members left to write where they are fewer than the class, and no axis for a number or a date.
export function bindingLine(map, field, b) {
  const v = map.variables[b.var] || {};
  let tail;
  if (b.axis === 'NONE' || !b.count) tail = 'no axis';
  else {
    tail = `${axisShown(map, b.axis)} × ${b.count}`;
    if (v.to_write != null && v.to_write !== b.count) tail += ` (${v.to_write} to write)`;
    if (b.per || v.per) tail += ', each year sign';
  }
  return `${field.field} - ${b.var} - ${tail}`;
}

// A catalogue or an art page shows its singletons only, and every field when it has none (ruling 36).
export function singletonsOnly(page) {
  return (page.kind === 'catalogue' || page.kind === 'art') && page.fields.some((f) => f.singleton);
}

// `only` is a list of field indexes (the fields a second block adds).
export function rowsOf(map, page, { every = false, only = null } = {}) {
  const cut = !every && !only && singletonsOnly(page);
  const rows = [];
  page.fields.forEach((f, fi) => {
    if (only && !only.includes(fi)) return;
    if (cut && !f.singleton) return;
    f.vars.forEach((b, bi) => rows.push({
      page: page.id, fi, bi, field: f.field, var: b.var, axis: b.axis, count: b.count, type: b.type, flags: b.flags || [],
      from: f.from, locked: f.locked || [], singleton: !!f.singleton, all_shown: !!f.all_shown, text: bindingLine(map, f, b),
    }));
  });
  return rows;
}

// For tests (window.__schemaPage in dev): the ids on screen and the rows the tab shows for them.
// With { probe: true } each row also says whether its field's element is found on the page now.
export async function schemaPage({ probe = false } = {}) {
  const map = await loadMap();
  const found = findPageIds(map);
  const rows = found.ids.flatMap((id) => rowsOf(map, map.pageById[id], { only: found.secondFields[id] || null }));
  if (probe) {
    const seen = {};
    for (const r of rows) {
      const k = `${r.page}#${r.fi}`;
      if (!(k in seen)) seen[k] = elementsOf(map.pageById[r.page].fields[r.fi].sel, map.pageById[r.page].fields[r.fi]).length;
      r.on = seen[k];
    }
  }
  return { ids: found.ids, second: found.second, secondFields: found.secondFields, under: found.under, sheet: found.sheet, orphan: found.orphan, continued: !!found.continued, lock: !!(found.continued && found.continued.lock), at: found.at, rows, hash: map.hash };
}

// ── light a field on the page ───────────────────────────────────────

// A field's `sel` is the census path of its element: `tag.class.class > tag.class > tag~17/400`.
// Each step names the nearest ancestor that has a class, nearest last, so no classed ancestor sits between two
// steps (wrappers of the app shell are passed over). Classes that change with the chart were written as `{el}`
// or `#`, and an element with no class is named by its font (`~size/weight`).
const WRAPPER = /^(scrollwrap|padv2|dp-pad|lf|lf-cards|lf-body|jscreen|jny|stage|app|phone|phone-frame|el-screen-enter|el-screen-settle|dash-shell|dash-scroll)$/;
function stepCss(step, loose) {
  const s = step.replace(/::[a-z]+$/, '');
  const f = s.match(/^([a-z0-9]+)~(\d+)\/(\d+)((?:\/[a-z]+)*)$/i);
  if (f) return { css: f[1], font: { size: Number(f[2]), weight: f[3], uc: /\/uc/.test(f[4]), it: /\/it/.test(f[4]) } };
  const [tag, ...cls] = s.split('.');
  let css = tag; let plain = 0;
  for (const c of cls) {
    if (/[{#]/.test(c)) { const stem = c.split(/[{#]/)[0]; if (stem.length >= 2) css += `[class*="${stem}"]`; }
    else if (!loose || plain++ < 1) css += `.${window.CSS?.escape ? window.CSS.escape(c) : c}`;
  }
  return { css, font: null };
}
const fontIs = (e, font) => {
  const cs = getComputedStyle(e);
  return Math.round(parseFloat(cs.fontSize)) === font.size && String(cs.fontWeight) === font.weight && (cs.textTransform === 'uppercase') === font.uc && (cs.fontStyle === 'italic') === font.it;
};
// True when the classed ancestors of `e`, nearest first, are the steps before the last, one after the other.
function chained(e, steps) {
  let k = steps.length - 2;
  for (let p = e.parentElement; p && p !== document.body && k >= 0; p = p.parentElement) {
    const cls = (p.getAttribute('class') || '').trim();
    if (!cls || WRAPPER.test(cls.split(/\s+/)[0])) continue;
    try { if (!p.matches(steps[k].css)) return false; } catch { return false; }
    k--;
  }
  return true;
}
// Fields of Life Chapters that share one path. The heading over a paragraph tells them apart (ChaptersViews.jsx, Sec).
// A regex is the heading the paragraph sits under. null is a paragraph with no heading over it.
const UNDER_HEADING = { 'Chapter energy reading': /^The energy/i, 'Chapter ground line': /^Underneath/i, 'Working with it line': /^Working with it/i, 'Decade ground line': /^Underneath/i, 'Decade line': null };
const OWN_TEXT = { 'Underneath heading of the chapter': /^Underneath/i, 'Underneath heading of the decade': /^Underneath/i };
const headingOver = (e) => { for (let p = e.previousElementSibling; p; p = p.previousElementSibling) if (p.classList && p.classList.contains('lc-sec')) return squash(p.textContent); return null; };
function tellApart(field, els) {
  if (!field || !els.length) return els;
  const name = field.field;
  if (name in OWN_TEXT) return els.filter((e) => OWN_TEXT[name].test(squash(e.textContent)));
  if (name in UNDER_HEADING) { const want = UNDER_HEADING[name]; return els.filter((e) => { const h = headingOver(e); return want ? (h != null && want.test(h)) : h == null; }); }
  return els;
}
// The elements of a path on screen. `how` says how they were found:
//   path   the path as written        loose  only the first class of each step (a class of the path changes with the chart)
function find(sel, field) {
  if (!sel || /^\(from code\)/.test(sel)) return { els: [], how: null };
  if (/[[\]]/.test(sel)) {                                   // written as a selector by hand
    let els = all(sel);
    if (!els.length) els = all(sel.replace(/\s*>\s*/g, ' '));   // its steps name ancestors, not parents
    return { els, how: els.length ? 'path' : null };
  }
  const words = sel.split(/\s*>\s*/).flatMap((x) => x.trim().split(/\s+/)).filter(Boolean);
  for (const loose of [false, true]) {
    const steps = words.map((w) => stepCss(w, loose));
    const last = steps[steps.length - 1];
    let els = all(steps.map((s) => s.css).join(' '));
    if (last.font) els = els.filter((e) => fontIs(e, last.font));
    const near = els.filter((e) => chained(e, steps));
    // A field told apart by its heading answers to its own chain only: a looser match would be another block's element.
    els = tellApart(field, toldApart(field) ? near : (near.length ? near : els));
    if (els.length) return { els, how: loose ? 'loose' : 'path' };
    if (field && (field.field in UNDER_HEADING || field.field in OWN_TEXT)) break;   // told apart by its heading: never by a looser path
  }
  return { els: [], how: null };
}
export function elementsOf(sel, field = null) { return find(sel, field).els; }
// True for a field the reader tells apart from the others on its path.
export const toldApart = (field) => !!field && (field.field in UNDER_HEADING || field.field in OWN_TEXT);

const pictureOf = (e) => {
  const img = e.tagName === 'IMG' ? e : e.querySelector('img');
  if (img) return img.getAttribute('alt') || (img.getAttribute('src') || '').split('/').pop() || 'a picture';
  const bg = getComputedStyle(e).backgroundImage;
  if (bg && bg !== 'none') return (bg.match(/([^/"')]+)["']?\)$/) || [])[1] || 'a picture';
  return null;
};
const holdsNow = (e) => {
  if (e.matches('input, textarea, select')) return e.value || e.getAttribute('placeholder') || '';
  const t = squash(e.textContent);
  if (t) return t;
  if (e.getAttribute('aria-label')) return e.getAttribute('aria-label');
  const pic = pictureOf(e);
  if (pic) return pic;
  if (e.namespaceURI === 'http://www.w3.org/2000/svg' || e.querySelector('svg')) return 'a drawing, no text';
  return 'no text';
};
// Scrolls the page's own scrollers, up and down and sideways, never a clipped box (scrollIntoView would move those too).
function bringIn(e) {
  let doneY = false; let doneX = false;
  for (let p = e.parentElement; p && p !== document.body && !(doneX && doneY); p = p.parentElement) {
    const cs = getComputedStyle(p); const r = e.getBoundingClientRect(); const pr = p.getBoundingClientRect();
    if (!doneY && (cs.overflowY === 'auto' || cs.overflowY === 'scroll') && p.scrollHeight > p.clientHeight + 4) {
      if (r.top < pr.top || r.bottom > pr.bottom) p.scrollTop += r.top - pr.top - Math.max(20, (pr.height - r.height) / 2);
      doneY = true;
    }
    if (!doneX && (cs.overflowX === 'auto' || cs.overflowX === 'scroll') && p.scrollWidth > p.clientWidth + 4) {
      if (r.left < pr.left || r.right > pr.right) p.scrollLeft += r.left - pr.left - Math.max(12, (pr.width - r.width) / 2);
      doneX = true;
    }
  }
}
// Draws a box over each element, cut to the phone frame. Returns how many boxes can be seen.
function outline(els) {
  for (const old of document.querySelectorAll('.devbar-hl')) old.remove();
  let shown = 0;
  for (const e of els.slice(0, 12)) {
    const r = e.getBoundingClientRect();
    const frame = e.closest('.el-frame'); const fr = frame ? frame.getBoundingClientRect() : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
    const left = Math.max(r.left - 3, fr.left); const top = Math.max(r.top - 3, fr.top); const right = Math.min(r.right + 3, fr.right); const bottom = Math.min(r.bottom + 3, fr.bottom);
    if (right - left < 2 || bottom - top < 2) continue;      // on a card beside the one in view, or scrolled out of the frame
    shown++;
    const box = document.createElement('div');
    box.className = 'devbar-hl';
    box.setAttribute('data-devbar', 'hl');
    box.style.cssText = `position:fixed;left:${left}px;top:${top}px;width:${right - left}px;height:${bottom - top}px;box-sizing:border-box;border:2px solid #c79b4a;border-radius:4px;background:rgba(199,155,74,0.16);pointer-events:none;z-index:2147483000`;
    document.body.appendChild(box);
    // Holds, then fades. A script animation, so the app's reduced-motion rules do not cut it short.
    const fade = box.animate ? box.animate([{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: 2800, fill: 'forwards' }) : null;
    if (fade) fade.onfinish = () => box.remove(); else setTimeout(() => box.remove(), 2800);
  }
  return shown;
}
// Lights the field's element. Returns { n, shown, text, loose } with the text it holds now, or { n: 0, why }.
//   n      the elements the path finds on the page        shown  the boxes that can be seen inside the phone frame
//   loose  found by a looser path: a class of the path changes with the chart
export function lightField(map, pageId, field) {
  for (const old of document.querySelectorAll('.devbar-hl')) old.remove();   // the row before may have left its boxes up
  const here = findPageIds(map);
  if (!here.ids.includes(pageId) && !here.under.includes(pageId)) return { n: 0, why: 'not on screen: this page is not the one on screen' };
  if (!field.sel) return { n: 0, why: 'not on screen: the map holds no path for this field' };
  if (/^\(from code\)/.test(field.sel)) return { n: 0, why: `not on screen: read from code, never walked ${field.sel.replace(/^\(from code\)\s*/, '')}` };
  const { els, how } = find(field.sel, field);
  if (!els.length) return { n: 0, why: 'not on screen' };
  bringIn(els[0]);
  const shown = outline(els);
  return { n: els.length, shown, loose: how === 'loose', text: holdsNow(els[0]).slice(0, 80) };
}

// The map describes the new design. With the design switch off the app draws the screens of before.
export const designOn = () => document.documentElement.classList.contains('dp2');
