// ===================================================================
// ELEMENTUM · the three seats on the compatibility door  (CMD1 · owner 2026-12-03 · dev only)
// ===================================================================
// Owner, of the door's three step circles (我 彼 缘): "This section with 3
// circles has no meaning, we need to show the potential matches from the
// circle tile that use as a hook to lure the user to discover who they
// are in their real life as a teaser".
//
// So the door shows the reader's own three matches, the same three the
// Your Circle tile shows on the reading tab: who fuels you (the stems of
// the energy your chart needs), who you bond with (the classical stem
// bond), who mirrors you (your own stem). Each is a seat. The hook is the
// question under them, and adding someone is how it is answered.
//
// The three are read from the reading model, so the door and the reading
// tab never disagree. Nothing is computed here.
// ===================================================================
import { useMemo } from 'react';
import { useReading } from '../../reading/useReading.js';
import { STEM_CARD_DATA } from '../../../content/index.js';
import { buildJourneyModel, buildMergedModel } from '../../journey/journeyData.js';
import StemSeal from '../../shared/StemSeal.jsx';

const plural = (a) => `${String(a).replace(/^The /, '')}s`;

/** the reader's circle (fuel, bond, mirror, head), or null when the chart is not ready */
export function useCircle() {
  const { chart, ec, identity } = useReading();
  return useMemo(() => {
    try {
      const stem = chart?.dayMaster?.stem; if (!stem || !ec) return null;
      const m = buildJourneyModel({ chart, ec, identity, card: STEM_CARD_DATA[stem] });
      const g = m ? buildMergedModel(m, chart) : null;
      return g?.type?.circle || null;
    } catch { return null; }
  }, [chart, ec, identity]);
}

/** which seat a stem takes in the reader's circle: 'Fuel', 'Bond', 'Mirror', or null */
export function seatOf(circle, stem) {
  if (!circle || !stem) return null;
  if (circle.fuel?.some((x) => x.stem === stem)) return 'Fuel';
  if (circle.bond?.stem === stem) return 'Bond';
  if (circle.mirror?.stem === stem) return 'Mirror';
  return null;
}

export function CircleSeats({ circle }) {
  const seats = [
    circle.fuel?.length ? { k: 'fuel', lab: 'Fuel', list: circle.fuel, name: circle.fuel.map((x) => plural(x.archetype)).join(' & '), gloss: 'bring what you lack' } : null,
    { k: 'bond', lab: 'Bond', list: [circle.bond], name: circle.bond.archetype, gloss: 'the one you bind with' },
    { k: 'mirror', lab: 'Mirror', list: [circle.mirror], name: plural(circle.mirror.archetype), gloss: 'your own kind' },
  ].filter(Boolean);
  return (
    <span className={`cmp-seats n${seats.length}`}>
      {seats.map((s) => (
        <span key={s.k} className="cmp-seat">
          <span className="lab">{s.lab}</span>
          <span className="seals">{s.list.map((x) => <StemSeal key={x.stem} stem={x.stem} size={46} />)}</span>
          <b>{s.name}</b>
          <small>{s.gloss}</small>
        </span>
      ))}
    </span>
  );
}
