// Scratch proof: sets the status of variables in variables.json (as whoever builds their screen would), or reads
// the content file through the app's loader and compares each word of a variable with the station.
//   node flip.mjs <repo root> set <status> <variable id>...
//   node flip.mjs <repo root> read <variable id>...
import fs from 'node:fs'; import path from 'node:path';
const [root, what, ...rest] = process.argv.slice(2);
if (what === 'set') {
  const [status, ...ids] = rest;
  const f = path.join(root, 'Reading/Database/datamap/variables.json');
  const text = fs.readFileSync(f, 'utf8'); const doc = JSON.parse(text);
  for (const id of ids) { const v = doc.variables.find((x) => x.id === id); if (!v) throw new Error(id); console.log(`  ${id}: status ${v.status} -> ${status} (written ${v.written} of ${v.units})`); v.status = status; }
  fs.writeFileSync(f, JSON.stringify(doc, null, 2) + (text.endsWith('\n') ? '\n' : ''));
} else {
  const T = path.join(root, 'Elementum_App/tools/datamap');
  const { loadMap } = await import(path.join(T, 'load.mjs'));
  const { buildTemplates } = await import(path.join(T, 'templates.mjs'));
  const { createReadingContent } = await import(path.join(root, 'Elementum_App/src/content/readingContentLoader.js'));
  const data = JSON.parse(fs.readFileSync(path.join(root, 'Elementum_App/src/content/reading-content.json'), 'utf8'));
  const rc = createReadingContent(data);
  const tpl = buildTemplates(loadMap(), { root }).files;
  for (const id of rest) {
    const t = JSON.parse(tpl.find((x) => x.variable === id).content);
    const alts = (t.alternates && t.alternates.names) || [];
    let ok = 0; let n = 0; let first = '';
    for (const s of t.slots.filter((x) => x.state === 'pointer' && x.at.kind === 'station')) {
      n++;
      // the address of the slot, as the map gives it: member, form, alternate
      let form = s.form ?? '-'; let alt = '-';
      for (const a of alts) { if (form === a) { form = '-'; alt = a; } else if (form.endsWith(`.${a}`)) { form = form.slice(0, -a.length - 1); alt = a; } }
      const steps = [...s.at.key.slice('candidates'.length).matchAll(/\.([A-Za-z_$][\w$]*)|\[(\d+)\]|\["((?:[^"\\]|\\.)*)"\]/g)].map((m) => m[1] ?? (m[2] !== undefined ? Number(m[2]) : JSON.parse(`"${m[3]}"`)));
      const word = steps.reduce((o, k) => (o == null ? o : o[k]), JSON.parse(fs.readFileSync(path.join(root, s.at.file), 'utf8')).candidates);
      const got = rc.has(id) ? rc.unit(id, s.member, form, alt) : null;
      if (got === word && typeof word === 'string') ok++;
      if (!first) first = `unit(${JSON.stringify(id)}, ${JSON.stringify(s.member)}, ${JSON.stringify(form)}, ${JSON.stringify(alt)}) gives ${JSON.stringify(got)}`;
    }
    console.log(`  ${id}: in the content file: ${rc.has(id) ? 'yes' : 'no'}. ${ok} of ${n} written lines of the station come back through the loader at the map's address. ${first}`);
  }
}
