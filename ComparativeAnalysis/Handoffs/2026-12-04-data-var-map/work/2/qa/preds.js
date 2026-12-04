// QA check 7: reads signals_fix.json (set on window.__qaSig by the walker) and tests each working signal in the page. See build_signals_fix.py for the keys.
(() => {
  const vis = (e) => window.__fc.vis(e);
  const all = (sel) => { try { return [...document.querySelectorAll(sel)].filter(vis); } catch { return []; } };
  const tx = (e) => (e.textContent || '').replace(/\s+/g, ' ').trim();
  const guide = () => { const g = all('.alp-guide')[0]; if (!g) return null; const x = g.querySelector('.on') || g.querySelector('b') || g; return tx(x); };
  const tabs = () => [...document.querySelectorAll('.jscreen.active .dpp-domain .dpp-tab.on')].map(tx).join(' ');
  const holds = (t) => {
    if (t.hash != null && location.hash.replace(/^#\//, '') !== t.hash) return false;
    if (t.screen != null && (window.__journeyScreen || '') !== t.screen) return false;
    if (t.reader != null) { const l = all('.lf')[0]; if (!l || !new RegExp(t.reader).test(l.getAttribute('data-leaf') || '')) return false; }
    if (t.visible != null && !all(t.visible).length) return false;
    for (const s of t.absent || []) if (all(s).length) return false;
    if (t.text && !all(t.text.sel).some((e) => new RegExp(t.text.re, 'i').test(tx(e)))) return false;
    for (const n of t.no_text || []) if (all(n.sel).some((e) => new RegExp(n.re, 'i').test(tx(e)))) return false;
    if (t.guide != null) { const g = guide(); if (g == null || !new RegExp(t.guide, 'i').test(g)) return false; }
    if (t.no_guide && guide() != null) return false;
    if (t.tab != null && !new RegExp(t.tab, 'i').test(tabs())) return false;
    if (t.no_tab != null && new RegExp(t.no_tab, 'i').test(tabs())) return false;
    return true;
  };
  const P = {}; for (const s of (window.__qaSig || [])) P[s.id] = () => holds(s.test);
  window.__qaPreds = P;
})();
