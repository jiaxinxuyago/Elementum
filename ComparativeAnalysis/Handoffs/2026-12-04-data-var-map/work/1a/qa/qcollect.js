// QA collector (checker's own). Lists every visible text, icon, image and mark candidate.
window.__qa = (() => {
  const vis = (e) => {
    if (!e || !e.getClientRects().length) return false;
    const r = e.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return false;
    if (r.right <= 0 || r.left >= window.innerWidth) return false;
    for (let x = e; x && x.nodeType === 1; x = x.parentElement) {
      const cs = getComputedStyle(x);
      if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < 0.02) return false;
      if (x.hasAttribute('data-lf-off')) return false;
    }
    return true;
  };
  const seg = (e) => {
    const c = (e.getAttribute('class') || '').trim().split(/\s+/).filter(Boolean);
    const t = e.tagName.toLowerCase();
    if (c.length) return t + '.' + c.join('.');
    const cs = getComputedStyle(e); return t + '~' + Math.round(parseFloat(cs.fontSize)) + '/' + cs.fontWeight + (cs.textTransform === 'uppercase' ? '/uc' : '');
  };
  const path = (e, n = 4) => { const o = []; for (let x = e; x && x !== document.body && o.length < n; x = x.parentElement) o.unshift(seg(x)); return o.join(' > '); };
  const collect = (scopeSel) => {
    const root = scopeSel ? document.querySelector(scopeSel) : document.body; if (!root) return [];
    const out = [];
    const skip = (e) => e.closest('.devbar, .dev-bar, [data-devbar], .status2, script, style');
    for (const e of root.querySelectorAll('*')) {
      if (skip(e)) continue;
      const tag = e.tagName.toLowerCase();
      if (!vis(e)) continue;
      const insvg = !!e.closest('svg');
      // text: direct text nodes
      let t = ''; for (const n of e.childNodes) if (n.nodeType === 3) t += n.nodeValue;
      t = t.replace(/\s+/g, ' ').trim();
      const r = e.getBoundingClientRect();
      if (t && tag !== 'title' && tag !== 'desc') out.push({ k: 't', s: path(e), t, y: Math.round(r.top), svg: insvg ? 1 : 0 });
      if (tag === 'use') out.push({ k: 'i', s: path(e.closest('svg') || e), v: e.getAttribute('href') || e.getAttribute('xlink:href'), a: (e.closest('[aria-label]') || {}).getAttribute?.('aria-label') || '' });
      if (tag === 'img') out.push({ k: 'g', s: path(e), v: e.getAttribute('src'), a: e.getAttribute('alt') || '' });
      if (tag === 'image') out.push({ k: 'g', s: path(e), v: e.getAttribute('href') || e.getAttribute('xlink:href') });
      const cs = getComputedStyle(e);
      if (cs.backgroundImage && cs.backgroundImage.includes('url(')) { const m = [...cs.backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)].map((x) => x[1].replace(location.origin, '')).filter((u) => !u.startsWith('data:')); if (m.length) out.push({ k: 'g', s: path(e), v: m.join(' | '), bg: 1 }); }
      for (const ps of ['::before', '::after']) { const p = getComputedStyle(e, ps); if (p.content && p.content !== 'none' && p.content !== 'normal' && p.content !== '""' ) { const c = p.content.replace(/^"|"$/g, ''); if (c.trim() && !/^counter|^attr/.test(c)) out.push({ k: 't', s: path(e) + ps, t: c, y: Math.round(r.top), pseudo: 1 }); } if (p.backgroundImage && p.backgroundImage.includes('url(') ) { const m = [...p.backgroundImage.matchAll(/url\("?([^")]+)"?\)/g)].map((x) => x[1].replace(location.origin, '')).filter((u) => !u.startsWith('data:')); if (m.length) out.push({ k: 'g', s: path(e) + ps, v: m.join(' | '), bg: 1 }); } }
      // marks: inline drawings without <use>, or elements carrying a level through style/data/aria
      if (tag === 'svg' && !e.querySelector('use') ) out.push({ k: 'm', s: path(e), a: e.getAttribute('aria-label') || (e.closest('[aria-label]') || {}).getAttribute?.('aria-label') || '', d: [...e.attributes].filter((x) => x.name.startsWith('data-')).map((x) => x.name + '=' + x.value).join(' '), n: e.querySelectorAll('*').length });
      else if (!insvg) {
        const st = e.getAttribute('style') || ''; const da = [...e.attributes].filter((x) => x.name.startsWith('data-') && !/^data-(fc|lf|qa)/.test(x.name)).map((x) => x.name + '=' + x.value).join(' ');
        const cl = e.getAttribute('class') || '';
        if (/(^|[\s-])(ink|bar|brush|thread|bead|meter|lvl|level|gauge|fill|track|pips?|dots?|ring|seat|lift|wash)([\s-]|$)/.test(cl) || /--[a-z]|width:\s*[\d.]+%|left:\s*[\d.]+%|height:\s*[\d.]+%/.test(st) || e.getAttribute('role') === 'img' || e.getAttribute('role') === 'meter' || e.getAttribute('role') === 'progressbar')
          out.push({ k: 'c', s: path(e), a: e.getAttribute('aria-label') || '', st: st.slice(0, 160), d: da.slice(0, 160) });
      }
    }
    return out;
  };
  const scroller = () => { let best = null, bh = 0; for (const e of document.querySelectorAll('*')) { if (!vis(e)) continue; const d = e.scrollHeight - e.clientHeight; if (d > 20 && /auto|scroll/.test(getComputedStyle(e).overflowY) && e.clientHeight > bh) { best = e; bh = e.clientHeight; } } return best; };
  return { vis, collect, path, scroller };
})();
