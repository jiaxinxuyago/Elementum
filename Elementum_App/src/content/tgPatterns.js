// ===================================================================
// ELEMENTUM · tgPatterns — the TG_PATTERN axis (the ten-god relation
// patterns, the 精华 of classical reading)
// ===================================================================
// Owner directives 2026-08-19: the classical god-pair patterns are a
// first-class CONDITIONAL reading angle — and INVISIBLE machinery in-app
// (re-ruling: no classic quotes, no god/persona mechanics in the reading;
// the names/汉字 surface only in the future Codex chapter).
//   · trigger: both sides among the chart's resolved positions; FUSED
//     tier when they share one pillar (owner's law: 偏印+食神 同柱 must
//     reveal). One pattern per seat, priority = array order.
//   · reading (45–70w, PURE YOU-LANGUAGE) WEAVES into the seat's first
//     declared domain ¶ matching `targets` (unlabeled continuation
//     fallback after the domains otherwise); fused_line appends.
//   · line (≤40w) + zh/en names = Codex ore, not rendered in the app.
// Station truth: by_axis/json/TG_PATTERN/*.json. The two names and the
// fused line of each pairing are read from the content file through the
// loader (B26 R1, 9 December 2026). `line` and `reading` are no variables
// of the map (no page of the new design draws them) and stay typed here.
// ===================================================================

import { unit } from './readingContentLoader.js';

const need = (variable, member) => {
  const words = unit(variable, member);
  if (words == null) throw new Error(`reading content: no unit at ${variable} > ${member}`);
  return words;
};

export const TG_PATTERNS = [
  {
    key: 'shishen_zhi_sha', zh: need('TG_PATTERN.name_zh', 'shishen_zhi_sha'), en: need('TG_PATTERN.name_en', 'shishen_zhi_sha'),
    gods: [['食神'], ['七杀']],
    targets: ['Career', 'Health'],
    line: 'Your chart holds a rare pairing, in which your ease keeps your pressure in check. Stress that grinds other people down becomes production in you, and your calmest work happens close to the deadline.',
    reading: 'Stress reaches you already half handled, which is rare. Deadlines that wear other people down turn into output in your hands, and you are at your calmest when the pressure is closest. You produce that composure, and it costs you energy. Protect the rest, the craft, and the small pleasures it comes from, and pressure keeps working for you.',
    fused_line: need('TG_PATTERN.fused_line', 'shishen_zhi_sha'),
  },
  {
    key: 'shang_guan_pei_yin', zh: need('TG_PATTERN.name_zh', 'shang_guan_pei_yin'), en: need('TG_PATTERN.name_en', 'shang_guan_pei_yin'),
    gods: [['伤官'], ['正印']],
    targets: ['Career', 'Mind'],
    line: 'You have both flair and the patience to study, and each makes the other stronger. Learn the craft before you show off, and what you make will last.',
    reading: 'Your boldest ideas and your patience for study help each other instead of fighting. Each credential you earn sharpens how you present, and each time you perform you find out whether the learning holds. Build your stage and your library in the same decade. Together they turn raw talent into a name that lasts.',
    fused_line: need('TG_PATTERN.fused_line', 'shang_guan_pei_yin'),
  },
  {
    key: 'xiao_shen_duo_shi', zh: need('TG_PATTERN.name_zh', 'xiao_shen_duo_shi'), en: need('TG_PATTERN.name_en', 'xiao_shen_duo_shi'),
    gods: [['偏印'], ['食神']],
    targets: ['Mind', 'Career', 'Health'],
    line: 'Your chart pairs heavy thinking with easy making, and they compete. Too much theory starves your ease. When your output stalls, finish one thing with your hands and make fewer perfect plans.',
    reading: 'Your analysis gets in the way of your output. You polish projects in private until the moment has passed, and your drawer of nearly finished things grows. Fix this with structure. Take deadlines you did not set, work with collaborators who ship, and keep one craft you do with your hands. In seasons of heavy thinking, watch your sleep and appetite first.',
    fused_line: need('TG_PATTERN.fused_line', 'xiao_shen_duo_shi'),
  },
  {
    key: 'shang_guan_jian_guan', zh: need('TG_PATTERN.name_zh', 'shang_guan_jian_guan'), en: need('TG_PATTERN.name_en', 'shang_guan_jian_guan'),
    gods: [['伤官'], ['正官']],
    targets: ['Career'],
    line: 'Your chart carries an old clash between brilliance and rank. Your talent chafes exactly where your career climbs. Work runs smoothest when that talent has a stage inside the structure, under a title with some give in it.',
    reading: 'You keep correcting the very structures you are climbing. Under close supervision you dim and chafe, and you do your brightest work where you are given the most freedom. Choose settings that permit your candor, such as your own practice, your own desk, or a title that bends a little. Then your urge to correct turns into reform.',
    fused_line: need('TG_PATTERN.fused_line', 'shang_guan_jian_guan'),
  },
  {
    key: 'sha_yin_xiang_sheng', zh: need('TG_PATTERN.name_zh', 'sha_yin_xiang_sheng'), en: need('TG_PATTERN.name_en', 'sha_yin_xiang_sheng'),
    gods: [['七杀'], ['偏印', '正印']],
    targets: ['Career', 'Growth', 'Mind'],
    line: 'Pressure and protection feed each other in your chart. Your hard chapters keep making you wiser and more senior. What tests you also promotes you, and this grows stronger as you age.',
    reading: 'Hardship keeps turning into wisdom and rank for you, and that pull is strong. You have come out of each heavy chapter promoted, qualified, or deeper as a person, and usually all three. It strengthens with age. Treat a heavy load as a ladder you are climbing. Rest between climbs, because turning strain into growth uses you up.',
    fused_line: need('TG_PATTERN.fused_line', 'sha_yin_xiang_sheng'),
  },
  {
    key: 'bi_jie_duo_cai', zh: need('TG_PATTERN.name_zh', 'bi_jie_duo_cai'), en: need('TG_PATTERN.name_en', 'bi_jie_duo_cai'),
    gods: [['比肩', '劫财'], ['正财', '偏财']],
    targets: ['Wealth'],
    line: 'Your money and the people beside you are tied together in your chart, so other people often claim a share. Keep money plainly in your own name. Partnerships loosen it, lending blurs it, and generosity deserves its own budget line.',
    reading: 'Your money attracts company. Friends bring ventures, family bring needs, partners bring opinions, and you lose some wherever it is unclear who owns what. These same people would carry you through hard stretches when no bank would. So put every shared asset in writing, decide once a year how much you will give away, and keep one account that only you know about.',
    fused_line: need('TG_PATTERN.fused_line', 'bi_jie_duo_cai'),
  },
  {
    key: 'shi_shang_sheng_cai', zh: need('TG_PATTERN.name_zh', 'shi_shang_sheng_cai'), en: need('TG_PATTERN.name_en', 'shi_shang_sheng_cai'),
    gods: [['食神', '伤官'], ['正财', '偏财']],
    targets: ['Wealth', 'Career'],
    line: 'The things you create become income with rare ease, because making feeds earning directly in your chart. Build one channel where creating flows straight to earning, and keep it yours.',
    reading: 'What you make turns into money with unusual ease. The work that feels like play earns you more than the work that feels like duty, and this improves with age. Keep one channel where creating flows straight to earning, and protect your appetite to make things. Your income depends on it.',
    fused_line: need('TG_PATTERN.fused_line', 'shi_shang_sheng_cai'),
  },
  {
    key: 'cai_guan_xiang_sheng', zh: need('TG_PATTERN.name_zh', 'cai_guan_xiang_sheng'), en: need('TG_PATTERN.name_en', 'cai_guan_xiang_sheng'),
    gods: [['正财', '偏财'], ['正官']],
    targets: ['Career', 'Wealth'],
    line: 'Your earnings feed your standing. Your hard work turns into titles and your resources into reputation, and you rise by being worth promoting. Negotiate rank as deliberately as you earn.',
    reading: 'What you earn keeps turning into standing, steadily, like an engine running in the background. When you bank results, people offer you titles, and through your middle decades your property and your position strengthen each other. Your one weak point is asking for too little. Negotiate rank as deliberately as you earn it, and make sure someone senior sees what you have delivered.',
    fused_line: need('TG_PATTERN.fused_line', 'cai_guan_xiang_sheng'),
  },
  {
    key: 'guan_yin_xiang_sheng', zh: need('TG_PATTERN.name_zh', 'guan_yin_xiang_sheng'), en: need('TG_PATTERN.name_en', 'guan_yin_xiang_sheng'),
    gods: [['正官'], ['正印', '偏印']],
    targets: ['Career', 'Mind'],
    line: 'In your chart, structure supports learning. Organisations treat you well, and you find mentors inside them. You rise steadily, one step after another.',
    reading: 'You travel a protected road. The structures you work inside keep teaching you, and the positions you hold keep sheltering you. You find mentors within hierarchies, you are promoted without scandal, and your name gains weight slowly and durably. Your one risk is staying in a structure after it has stopped being worth it. Review the ladder you are on every few years, then keep climbing.',
    fused_line: need('TG_PATTERN.fused_line', 'guan_yin_xiang_sheng'),
  },
];
