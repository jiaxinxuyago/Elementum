// G6: the station tables the key tools now read are the tables the generated modules held (before deletion)
// usage: node tables-equal.mjs <Elementum_App>
import path from 'node:path'; import { pathToFileURL } from 'node:url';
const APP = path.resolve(process.argv[2]); const imp = (p) => import(pathToFileURL(path.join(APP, p)).href);
const { readStation } = await imp('tools/datamap/recount.mjs');
const st = readStation().templated;
const pairs = [['src/content/depthStars.js', 'STAR_UNITS', st.tpl_stars.units], ['src/content/depth.js', 'DEPTH_UNITS', st.tpl_depth.units], ['src/content/almanac.js', 'ALMANAC_UNITS', st.tpl_almanac.units], ['src/content/depthChaptersEnergy.js', 'ENERGY_CHAPTER_UNITS', st.tpl_chapters.units], ['src/content/year.js', 'YEAR_UNITS', st.tpl_year.units], ['src/content/domains.js', 'DOMAINS_CONTENT', st.tpl_domains.templates.domain_gaps, (m) => m.gaps]];
const sort = (o) => (o && typeof o === 'object' && !Array.isArray(o) ? Object.fromEntries(Object.keys(o).sort().map((k) => [k, sort(o[k])])) : o);
let bad = 0;
for (const [f, name, table, part = (m) => m] of pairs) { const m = part((await imp(f))[name]); const same = JSON.stringify(sort(m)) === JSON.stringify(sort(table)); if (!same) bad++; console.log(`${f} ${name}${part.length ? '' : ''}: ${Object.keys(m).length} keys, ${same ? 'equal to the station table' : 'DIFFERS'}`); }
process.exit(bad ? 1 : 0);
