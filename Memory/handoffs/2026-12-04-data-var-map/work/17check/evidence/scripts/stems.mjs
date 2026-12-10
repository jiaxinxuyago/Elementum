const root = process.argv[2];
const { STEM_CARD_DATA } = await import(root + '/src/content/index.js');
const { DM_READING } = await import(root + '/src/content/reading/index.js');
const { STEM_LADDER } = await import(root + '/src/content/ladder.js');
const re = /\b(Yin|Yang|YIN|YANG)\b/g; const any = /yin|yang/gi;
for (const s of '甲乙丙丁戊己庚辛壬癸') {
  const ov = STEM_CARD_DATA[s]?.identity?.overview || ''; const ov2 = DM_READING[s]?.overview || ''; const ed = DM_READING[s]?.edge || ''; const el = STEM_LADDER[s]?.element_line || '';
  const c = (t) => `${(t.match(re) || []).join('/')}${(t.match(any) || []).length !== (t.match(re) || []).length ? ' (other case: ' + (t.match(any) || []).join('/') + ')' : ''}`;
  console.log(s, 'overview(new)', c(ov), '| overview(old)', c(ov2), ov === ov2 ? 'same text' : 'TEXT DIFFERS', '| edge', c(ed), '| element_line', JSON.stringify(el.slice(0, 20)));
}
