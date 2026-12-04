// In-page collector for the 1A field census. Installed by addInitScript. window.__fc.collect(scopeSel) returns every visible data item.
(() => {
  const VAL = /(^|[-_])(wood|fire|earth|metal|water)(?=$|[-_])/g;
  const DROP = /^(on|off|active|open|opened|closed|cur|current|sel|selected|done|play|playing|in|show|shown|ready|is-[a-z-]+|has-[a-z-]+|el-screen-enter|el-screen-settle|mo-[a-z0-9-]+|vt-[a-z0-9-]+|settled|entered|visible|hidden|animate|animated|reveal|revealed|pressed|hover|focus|today|now|past|future|dim|hot|lit|seen|unseen|read|unread)$/;
  const SKIPWRAP = /^(scrollwrap|padv2|dp-pad|lf|lf-cards|lf-body|jscreen|jny|stage|app|phone|phone-frame|el-screen-enter|el-screen-settle|dash-shell|dash-scroll)$/;
  const norm = (c) => c.replace(VAL, '$1{el}').replace(/([-_])\d+$/g, '$1#').replace(/^(n|lv|l|s|p|c|i|k|w|d|g|t|x|y|z)\d+$/, '$1#');
  const tok = (e) => {
    const tag = e.tagName.toLowerCase();
    const cl = (e.getAttribute('class') || '').split(/\s+/).filter((c) => c && !DROP.test(c)).map(norm);
    const u = [...new Set(cl)].slice(0, 3);
    if (u.length) return `${tag}.${u.join('.')}`;
    if (e.namespaceURI === 'http://www.w3.org/2000/svg') return tag;
    const cs = getComputedStyle(e); return `${tag}~${Math.round(parseFloat(cs.fontSize))}/${cs.fontWeight}${cs.textTransform === 'uppercase' ? '/uc' : ''}${cs.fontStyle === 'italic' ? '/it' : ''}`;
  };
  const hasCls = (e) => !!(e.getAttribute('class') || '').trim();
  const pathOf = (e) => {
    const parts = [tok(e)]; let n = 0;
    for (let p = e.parentElement; p && p !== document.body && n < 3; p = p.parentElement) {
      if (!hasCls(p)) continue;
      const first = (p.getAttribute('class') || '').trim().split(/\s+/)[0];
      if (SKIPWRAP.test(first)) continue;
      parts.unshift(tok(p)); n++;
    }
    return parts.join(' > ');
  };
  const OFF = '.jscreen:not(.active), [data-lf-off], .fit-probe, [class*="devbar" i], [class*="dev-bar" i], [data-devbar], symbol, defs, script, style, noscript, template';
  const horiz = (e) => { for (let p = e.parentElement, k = 0; p && k < 6; p = p.parentElement, k++) { if (p.scrollWidth > p.clientWidth + 8) { const o = getComputedStyle(p).overflowX; if (o === 'auto' || o === 'scroll') return true; } } return false; };
  const vis = (e) => {
    if (!e || !e.isConnected) return false;
    if (e.closest(OFF)) return false;
    const ok = e.checkVisibility ? e.checkVisibility({ opacityProperty: true, visibilityProperty: true, contentVisibilityAuto: true }) : true;
    if (!ok) return false;
    const r = e.getBoundingClientRect();
    if (!(r.width > 0.5 && r.height > 0.5)) return false;
    if (!(r.right > 0 && r.left < innerWidth) && !horiz(e)) return false;
    return true;
  };
  // opacity through the ancestor chain is covered by checkVisibility; clip by a zero-size ancestor is covered by the rect of the owner
  const box = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; };
  const ws = (s) => (s == null ? '' : String(s).replace(/\s+/g, ' ').trim());
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const fp = (s) => hash([...s.querySelectorAll('path,circle,rect,line,ellipse,polyline,polygon')].map((e) => { const t = e.tagName.toLowerCase(); const a = (k) => ws(e.getAttribute(k)); return t + ':' + (t === 'path' ? a('d') : t === 'circle' ? [a('cx'), a('cy'), a('r')].join(',') : t === 'rect' ? [a('x'), a('y'), a('width'), a('height')].join(',') : t === 'line' ? [a('x1'), a('y1'), a('x2'), a('y2')].join(',') : t === 'ellipse' ? [a('cx'), a('cy'), a('rx'), a('ry')].join(',') : a('points')); }).join('|'));
  const urlOf = (v) => { const out = []; if (!v || v === 'none') return out; const re = /url\((['"]?)(.*?)\1\)/g; let m; while ((m = re.exec(v))) { let u = m[2]; if (u.startsWith('data:')) { out.push('data:' + u.slice(5, 30) + '#' + hash(u)); continue; } try { const x = new URL(u, location.href); u = x.pathname; } catch {} out.push(u); } return out; };
  const MARK = '.ink-level, .ink-thread, .ink-count, .ink-lift, .ink-ripples, .ink-ring, .ink-row, .al-meter, .al-loud, .al-mix, .al-prog, .al-btrack, .el-metric-track, .cb-mtrack, .dp-mtrack, .al-ring, .al-land, .al-five, .al-pills, .al-ribbon, .al-signs, .bpf, .mg-dbar, .ej-nbar, .yr-hex, .dp-life, .lifeline, .el-chardir-track, svg.mg-wheel, .wheel, [role="img"], [role="meter"], [role="progressbar"], [role="slider"], .lf-prog, .v5-cprog';
  const attrs = (e) => { const o = {}; for (const a of e.attributes) { if (/^data-/.test(a.name) && a.name !== 'data-lf-off') o[a.name] = ws(a.value).slice(0, 60); } const st = e.getAttribute('style'); if (st) { const cp = st.match(/--[a-z0-9-]+\s*:\s*[^;]+/gi); if (cp) o.vars = cp.join(';').slice(0, 120); const w = st.match(/(?:^|;)\s*(width|height|left|top|transform)\s*:\s*[^;]+/gi); if (w) o.style = w.join('').replace(/^;/, '').slice(0, 100); } return o; };
  const ariaOf = (e) => { const a = e.getAttribute('aria-label'); if (a) return ws(a); const t = e.querySelector && e.querySelector(':scope > title'); return t ? ws(t.textContent) : ''; };
  const measureOf = (e) => { for (let p = e.parentElement, k = 0; p && k < 4; p = p.parentElement, k++) { const l = [...p.querySelectorAll(':scope .ink-lab, :scope .ej-mhead b, :scope [class$="lab"], :scope [class*="lab "], :scope > b, :scope > span > b')].find((x) => !x.contains(e) && !e.contains(x) && ws(x.textContent).length > 1 && ws(x.textContent).length <= 40); if (l) return ws(l.textContent); } return ''; };
  const collect = (scopeSel) => {
    const scope = (scopeSel && document.querySelector(scopeSel)) || document.body;
    const items = []; let ord = 0;
    const inScope = (e) => scope.contains(e);
    // 1. text blocks: text nodes grouped by the nearest ancestor that is not inline
    const owners = new Map();
    const tw = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    for (let n = tw.nextNode(); n; n = tw.nextNode()) {
      if (!n.nodeValue) continue;
      const blank = !n.nodeValue.trim();
      let p = n.parentElement; if (!p) continue;
      if (p.closest('script,style,noscript,template,title,desc,defs,symbol')) continue;
      let o = p;
      if (p.namespaceURI === 'http://www.w3.org/2000/svg') { o = p.closest('text') || p; }
      else { for (let k = 0; o && k < 8; k++) { const d = getComputedStyle(o).display; if (d !== 'inline' && d !== 'contents') break; if (!o.parentElement || o.parentElement === document.body) break; o = o.parentElement; } }
      if (!vis(p)) continue;
      let g = owners.get(o); if (!g) { if (blank) continue; g = []; owners.set(o, g); }
      let top = p; while (top !== o && top.parentElement && top.parentElement !== o) top = top.parentElement;
      g.push([n.nodeValue, p, top === o ? null : top, !!(n.previousSibling && n.previousSibling.nodeName === 'BR')]);
    }
    for (const [o, raw] of owners) {
      // pieces from different elements are joined with a space where the page shows a gap the markup does not hold
      let joined = ''; let prevEl = null; const segs = []; let segTop; let segTxt = '';
      for (const [v, el, top, br] of raw) {
        if (joined && (el !== prevEl || br) && /[A-Za-z0-9%),.:;!?\u4e00-\u9fff]$/.test(joined) && /^[A-Za-z0-9(\u4e00-\u9fff]/.test(v) && (br || /[A-Za-z0-9%)\u4e00-\u9fff]$/.test(joined))) joined += ' ';
        joined += v; prevEl = el;
        if (segTop !== top && segTxt.trim()) { segs.push(ws(segTxt)); segTxt = ''; }
        segTop = top; segTxt += v;
      }
      if (segTxt.trim()) segs.push(ws(segTxt));
      const parts = null; const t = ws(joined); if (!t) continue;
      const inl = [...o.querySelectorAll(':scope b, :scope em, :scope i, :scope strong, :scope span')].filter((c) => hasCls(c) && getComputedStyle(c).display === 'inline').map((c) => tok(c)).slice(0, 4);
      const it = { k: 't', p: pathOf(o), t: t.slice(0, 1200), b: box(o), o: ord++ };
      if (inl.length) it.inl = [...new Set(inl)];
      if (segs.length > 1 && segs.length <= 14) it.sg = segs.map((x) => x.slice(0, 400));
      const btn = o.closest('button,a,[role="button"],[role="tab"]'); if (btn) it.act = 1;
      items.push(it);
    }
    // 2. every element: css text, pictures, marks, inputs
    const all = scope.querySelectorAll('*');
    for (const e of all) {
      const tag = e.tagName.toLowerCase();
      if (tag === 'script' || tag === 'style') continue;
      const svgNs = e.namespaceURI === 'http://www.w3.org/2000/svg';
      if (svgNs && tag !== 'svg') { if (tag === 'image') { if (vis(e.ownerSVGElement || e)) items.push({ k: 'g', via: 'svgimage', p: pathOf(e.ownerSVGElement || e), u: urlOf(`url(${e.getAttribute('href') || e.getAttribute('xlink:href')})`)[0], b: box(e), o: ord++ }); } continue; }
      if (!vis(e)) continue;
      if (tag === 'svg') {
        if (e.ownerSVGElement) continue;
        const uses = [...e.querySelectorAll('use')].map((u) => ((u.getAttribute('href') || u.getAttribute('xlink:href') || '').split('#')[1] || '')).filter(Boolean);
        const it = { k: 'i', p: pathOf(e), b: box(e), o: ord++ }; const a = ariaOf(e) || ws((e.closest('[aria-label]') || {}).getAttribute?.('aria-label')); if (a) it.a = a.slice(0, 160);
        if (uses.length) it.use = [...new Set(uses)].slice(0, 12); else { it.fp = fp(e); it.vb = e.getAttribute('viewBox') || ''; it.sh = e.querySelectorAll('path,circle,rect,line,ellipse,polyline,polygon').length; }
        if ((e.matches(MARK) || e.closest(MARK)) && !e.matches('.cm-ico') && !e.closest('.ink-lab')) { it.mk = 1; it.c = ws(e.getAttribute('class')).slice(0, 80); const d = attrs(e); if (Object.keys(d).length) it.d = d; if (!ariaOf(e)) { const ml = measureOf(e); if (ml) it.ml = ml; } }
        if (e.matches('.cm-ico')) { const row = e.closest('.ink-row, [aria-label]'); it.cm = ws((e.closest('.ink-lab') || {}).textContent || '').slice(0, 30); }
        items.push(it);
      }
      if (tag === 'img') { items.push({ k: 'g', via: 'img', p: pathOf(e), u: urlOf(`url(${e.currentSrc || e.src})`)[0], alt: ws(e.alt).slice(0, 80), b: box(e), o: ord++ }); }
      if (tag === 'input' || tag === 'textarea') { const ph = ws(e.getAttribute('placeholder')); if (ph) items.push({ k: 't', p: pathOf(e) + '::placeholder', t: ph, b: box(e), o: ord++, src: 'placeholder' }); const v = ws(e.value); if (v && e.type !== 'password') items.push({ k: 't', p: pathOf(e) + '::value', t: v.slice(0, 80), b: box(e), o: ord++, src: 'value' }); }
      if (tag === 'select') { const v = ws(e.selectedOptions?.[0]?.textContent); if (v) items.push({ k: 't', p: pathOf(e) + '::value', t: v, b: box(e), o: ord++, src: 'value' }); }
      const cs = getComputedStyle(e);
      for (const [via, st] of [['bg', cs], ['before', getComputedStyle(e, '::before')], ['after', getComputedStyle(e, '::after')]]) {
        if (via !== 'bg' && (!st || st.content === 'none' || st.display === 'none')) continue;
        for (const u of urlOf(st.backgroundImage)) items.push({ k: 'g', via, p: pathOf(e), u, b: box(e), o: ord++ });
        const mk = st.maskImage || st.webkitMaskImage; for (const u of urlOf(mk)) items.push({ k: 'g', via: via === 'bg' ? 'mask' : via + '-mask', p: pathOf(e), u, b: box(e), o: ord++ });
        if (via !== 'bg') { const c = st.content; if (c && c !== 'none' && c !== 'normal') { const m = c.match(/^"(.*)"$/s); const t = m ? ws(m[1]) : (/url\(/.test(c) ? null : null); if (t) items.push({ k: 't', p: pathOf(e) + '::' + via, t: t.slice(0, 200), b: box(e), o: ord++, src: 'css' }); for (const u of urlOf(c)) items.push({ k: 'g', via: via + '-content', p: pathOf(e), u, b: box(e), o: ord++ }); } }
      }
      if (cs.listStyleImage && cs.listStyleImage !== 'none') for (const u of urlOf(cs.listStyleImage)) items.push({ k: 'g', via: 'list', p: pathOf(e), u, b: box(e), o: ord++ });
      if (e.matches(MARK) && tag !== 'svg') { const it = { k: 'm', p: pathOf(e), c: ws(e.getAttribute('class')).slice(0, 120), b: box(e), o: ord++ }; const a = ws(e.getAttribute('aria-label')); if (a) it.a = a.slice(0, 200); else { const ml = measureOf(e); if (ml) it.ml = ml; } const d = attrs(e); if (Object.keys(d).length) it.d = d; const kids = [...e.children].map((c) => ws(c.getAttribute('class'))).filter(Boolean); if (kids.length) it.kc = kids.slice(0, 14).join('|').slice(0, 200); items.push(it); }
      else if (tag === 'svg' && e.matches(MARK)) { const it = items[items.length - 1]; if (it && it.k === 'i') { it.c = ws(e.getAttribute('class')).slice(0, 120); const d = attrs(e); if (Object.keys(d).length) it.d = d; } }
    }
    return items;
  };
  // the scroller of the active page
  const scroller = () => { const els = [...document.querySelectorAll('*')].filter((e) => { if (e.closest(OFF)) return false; const cs = getComputedStyle(e); return /(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 20 && e.clientHeight > 200; }); return els.sort((a, c) => c.clientHeight - a.clientHeight)[0] || document.scrollingElement; };

  const _collect = collect;
  const collectQA = (scopeSel) => { const items = _collect(scopeSel); try { const lf = [...document.querySelectorAll('.lf')].find(vis); const hit = []; for (const [id, sel] of (window.__qaSels || [])) { try { if ([...document.querySelectorAll(sel)].some(vis)) hit.push(id); } catch { hit.push('!' + id); } } const js = [...document.querySelectorAll('.jscreen.active')].map((e) => e.getAttribute('data-screen')).join(','); const mains = [...document.querySelectorAll('main')].filter(vis).map((e) => e.getAttribute('class')).join('|'); const dlg = [...document.querySelectorAll('[role="dialog"]')].filter(vis).map((e) => (e.getAttribute('aria-label') || '') + '/' + (e.getAttribute('class') || '')).join('|'); const cfb = document.querySelector('.cfb'); items.push({ k: 'probe', hash: location.hash, js: window.__journeyScreen || '', jsact: js, elopen: window.__journeyElOpen || '', leaf: lf ? lf.getAttribute('data-leaf') : null, at: lf ? lf.querySelectorAll('.lf-prog i.on').length : null, n: lf ? lf.querySelectorAll('.lf-prog i').length : null, mains, dlg, phase: cfb ? cfb.getAttribute('data-phase') : null, htmlcls: document.documentElement.className, hit, hit2: Object.entries(window.__qaPreds || {}).filter(([k, f]) => { try { return !!f(); } catch { return false; } }).map(([k]) => k), guide: (() => { const g = [...document.querySelectorAll('.alp-guide')].find(vis); if (!g) return ''; const x = g.querySelector('.on') || g.querySelector('b') || g; return (x.textContent || '').replace(/\s+/g, ' ').trim(); })(), tab: [...document.querySelectorAll('.dpp-tab.on')].filter(vis).map((e) => e.textContent.trim()).join('|') }); } catch (e) { items.push({ k: 'probe', err: String(e) }); } return items; };
  window.__fc = { collect: collectQA, scroller, vis, pathOf };
})();
