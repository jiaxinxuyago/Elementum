// ===================================================================
// ELEMENTUM · the Guidance page as the home of the four readings (Beta 1)
// ===================================================================
// Owner GD1 A (2026-12-01): Domains, Life Chapters, Stars and the Energy
// Blueprint move out from under the dominance wheel into Guidance, so they
// are not hidden below a scroll. The page is a catalogue: four readings as
// painted cards, each opened by a painting of its own (the reader's heaviest
// domain, the chapter they are in, their first guest's family, their Day
// Master's sign), then the three tools as a row. Dev link only (DP2).
// ===================================================================
import { SectionArt, STAR_FAMILY, dmArt, sectionArt } from './inkArt.jsx';

const TOOLS = [
  { key: 'consultant', route: 'app-consultant', tier: 'advisor', label: 'Advisor', title: 'AI Consultant', sub: 'Ask anything, anytime' },
  { key: 'selfreport', route: 'app-selfreport', tier: 'seeker', label: 'Seeker', title: 'Self-Report', sub: 'Calibrate your reading' },
  { key: 'codex', route: 'app-codex', tier: 'free', label: 'Learn', title: 'BaZi Codex', sub: 'The concepts, in plain words' },
];
const RANK = { free: 0, seeker: 1, advisor: 2 };

export default function GuidanceHub({ depth, lines, stem, tier, onOpenSection, onOpenRoute, onUpgrade, Use }) {
  const top = depth.dm.pages.filter((p) => p.seats.length)[0];
  const chap = (String(depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name || '').match(/Early|Rising|Home|Late/) || ['Rising'])[0];
  const S = depth.stars; const guest = [...S.help, ...S.test, ...S.arriving][0];
  const readings = [
    { key: 'domains', ey: 'Your domains', line: lines.domains, art: sectionArt('dom', top?.domain || 'career') },
    { key: 'chapters', ey: 'Your life chapters', line: lines.chapters, art: sectionArt('chapter', chap) },
    { key: 'stars', ey: 'Your stars', line: lines.stars, art: sectionArt('star', STAR_FAMILY[guest?.id] || 'protectors') },
    { key: 'blueprint', ey: 'Your blueprint', line: lines.blueprint, art: dmArt(stem, 1), pill: 'Advisor' },
  ];
  const locked = (t) => (RANK[tier] ?? 0) < (RANK[t] ?? 0);
  return (
    <div className="gh">
      <header className="gh-head">
        <span className="gh-ey">Your guidance</span>
        <h1>Paths Forward</h1>
        <p>Four readings of your life from your chart, and three ways to go further with them.</p>
      </header>
      <span className="gh-lab">Your readings</span>
      <div className="gh-reads">
        {readings.map((r) => (
          <button type="button" key={r.key} className="cardstock gh-read" onClick={() => onOpenSection(r.key)}>
            <SectionArt src={r.art} shape="tile" />
            <span className="gh-rey">{r.ey}{r.pill ? <em>{r.pill}</em> : null}</span>
            <b>{r.line}</b>
            <span className="readcirc sm"><Use id="ico-arrow-r" /></span>
          </button>
        ))}
      </div>
      <span className="gh-lab">Go further</span>
      <div className="gh-tools">
        {TOOLS.map((t) => (
          <button type="button" key={t.key} className="cardstock gh-tool" onClick={() => (locked(t.tier) ? onUpgrade(t.title) : onOpenRoute(t.route))}>
            <SectionArt kind="guide" name={t.key} shape="tile" />
            <span className="gh-rey">{locked(t.tier) ? <Use id="ico-lock" /> : null}{t.label}</span>
            <b>{t.title}</b>
            <small>{t.sub}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
