// Which gender an audit Blueprint page was built with (the page title omits it): the one whose MISSING labels and STATE match.
import fs from 'node:fs';
import { reader, imp } from './_lib.mjs';
const { resolveBlueprint } = await imp('components/reading/depthResolve.js');
const [file, ...ids] = process.argv.slice(2);
const pages = JSON.parse(fs.readFileSync(file, 'utf8'));
for (const id of ids) {
  const p = pages.find((x) => x.id === id); const m = p.title.match(/born (\d+)-(\d+)-(\d+) (\d+):00/); const hu = /no birth hour/.test(p.title);
  const want = p.sections.filter((s) => /MISSING|STATE|PROTECTS/.test(s.head)).map((s) => `${s.sub}|${s.key}`).join('\n');
  const out = ['male', 'female'].map((g) => { const r = reader({ year: +m[1], month: +m[2], day: +m[3], hour: +m[4], gender: g }, hu, { today: null });
    const B = resolveBlueprint(r.chart, r.positions, r.opts); const got = [`${B.structure.statusLabel}|${B.structure.status.key}`, ...(B.structure.rescue ? [`${B.structure.rescue.label}|${B.structure.rescue.key}`] : []), ...B.runs.missing.map((x) => `${x.label}|${x.key}`)].join('\n');
    const score = want.split('\n').filter((l) => got.split('\n').includes(l)).length; return [g, score, r.pillars]; });
  console.log(id, p.title.replace(/^Blueprint · /, ''), '→', out.map((x) => x.join(':')).join('  '));
}
