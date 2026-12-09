// each free text cite "line N" / "lines N to M" of the map source, with its sentence, its file, and for each code name
// in the sentence the lines of the file that hold it today. For a person to judge (G6 cleanup, cited lines).
import fs from 'node:fs'; import path from 'node:path'; import { execFileSync } from 'node:child_process';
const WT = path.resolve(process.argv[2]); const APP = path.join(WT, 'Elementum_App');
const files = execFileSync('git', ['-C', WT, 'ls-files', 'Elementum_App/src', 'Elementum_App/tools', 'Elementum_App/workers'], { encoding: 'utf8' }).split('\n').filter((f) => /\.(jsx?|mjs)$/.test(f)).map((f) => f.slice(14));
const resolve = (c) => { const clean = c.replace(/^Elementum_App\//, ''); for (const t of [clean, `src/${clean}`, `src/components/${clean}`, `src/engine/${clean}`, `src/content/${clean}`]) if (files.includes(t)) return [t]; const ends = files.filter((f) => f.endsWith('/' + clean)); return ends.length ? ends : files.filter((f) => path.basename(f) === path.basename(clean)); };
const isName = (n) => /[a-z][A-Z]/.test(n) || /^[A-Za-z$]\w*_\w*$/.test(n) || /^[A-Z][A-Z0-9]{2,}$/.test(n);
const RE = /([\w.\/-]+\.(?:jsx|js|mjs))\b([^;]{0,80}?)\blines? (\d+)(?: (to|and|-) (\d+))?/g;
let id = 0;
for (const src of ['axes', 'variables', 'pages', 'obsolete']) {
  const lines = fs.readFileSync(path.join(WT, `Reading/Database/datamap/${src}.json`), 'utf8').split('\n'); let lastPath = null;
  lines.forEach((line, i) => {
    const pm = /"path": "([^"]+\.(?:jsx|js|mjs))"/.exec(line); if (pm) lastPath = pm[1]; if (/^    \{$/.test(line)) lastPath = null;
    const cites = [...line.matchAll(RE)].map((m) => ({ file: m[1], a: +m[3], b: m[5] ? +m[5] : +m[3], text: m[0], at: m.index }));
    if (!cites.length && lastPath && /"key": /.test(line)) for (const m of line.matchAll(/\blines? (\d+)(?: (to|and|-) (\d+))?/g)) cites.push({ file: lastPath, a: +m[1], b: m[3] ? +m[3] : +m[1], text: m[0], at: m.index });
    for (const c of cites) {
      const r = resolve(c.file); const f = r.length === 1 ? r[0] : null; const ctx = line.slice(Math.max(0, c.at - 60), c.at + c.text.length + 40).trim();
      const names = [...new Set((ctx.match(/[A-Za-z_$][\w$]*/g) || []).filter(isName))];
      const cur = f ? fs.readFileSync(path.join(APP, f), 'utf8').split('\n') : [];
      const at = names.map((n) => `${n}@${cur.map((l, k) => [l, k + 1]).filter(([l]) => new RegExp(`(^|[^\\w$])${n.replace(/\$/g, '\\$')}([^\\w$]|$)`).test(l)).map(([, k]) => k).slice(0, 6).join(',') || '-'}`);
      console.log(`#${++id} ${src}.json:${i + 1} [${f || '?'}] cites ${c.a}${c.b !== c.a ? `-${c.b}` : ''} :: ${ctx}\n     names: ${at.join('  ')}\n     now ${c.a}: ${(cur[c.a - 1] || '').trim().slice(0, 110)}`);
    }
  });
}
