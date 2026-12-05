// ===================================================================
// ELEMENTUM · consultantPayload — the chart context sent to the LLM
// ===================================================================
// Serializes the chart + Self-Report into the payload the consultant
// proxy injects into the system prompt. Shape follows the v2.1-locked
// spec (INF_01 reconciliation note): per-element polarity resolution
// ({presentFaces, absentGod}) + the positional tenGods axis — so the
// consultant sees the same faces the readings surface.
//
// Deterministic for a given chart (stable string ⇒ prompt-cache hits
// across a conversation). Persona names ride along so the model can
// honor the "persona vocabulary, never raw jargon" rule.
// ===================================================================

import { resolveElementFaces, yearEnergy, energyContext, elementScore, flowLevel, BRANCH_ELEM } from '../../engine/index.js';
import { periodOf, isoDay } from '../../engine/almanac/index.js';
import { ENG1, DP2 } from '../../designPass.js';
import { STEM_CARD_DATA, TG_PERSONA, getDailyGuidance, composeSelfReport } from '../../content/index.js';
import { PERSONA_READING, DM_READING } from '../../content/reading/index.js';

const ELEMENTS = ['Wood', 'Fire', 'Earth', 'Metal', 'Water'];

// Vocabulary law (REA_02_Concept_Dictionary §1–2): the engine's translated
// god names ("Seven Killings", "Direct Seal"…) are banished aliases — the
// model must only ever SEE the canonical persona register, so it can only
// ever SPEAK it. Chinese glyphs stay out of every ten-god field for the
// same reason (identity.stem / pillar glyphs remain as internal keys).
const personaName = (god) => (god && TG_PERSONA[god]) || null;

// This year's twelve 节 months, from 立春 to the next 立春, each with its real dates (ENG1): the month turns
// between the 3rd and the 8th, not on the 1st. The level reads the month branch's element against the chart,
// as the Year page's map did for Western months.
const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function solarYearFlow(chart, today) {
  const ctx = energyContext(chart); const out = []; let day = periodOf('year', today).start;
  for (let i = 0; i < 12; i++) {
    const p = periodOf('month', day); const el = BRANCH_ELEM[p.branch];
    out.push({ m: MONTH_SHORT[Number(p.start.slice(5, 7)) - 1], from: p.start, to: p.end, el, level: flowLevel(elementScore(el, ctx)) });
    const [y, m, d] = p.end.split('-').map(Number); day = isoDay(new Date(y, m - 1, d + 1, 12));
  }
  return out;
}

export function buildConsultantPayload(chart, selfReport) {
  if (!chart?.dayMaster) return '';
  const dm = chart.dayMaster;
  const identity = STEM_CARD_DATA[dm.stem]?.identity || {};

  const faces = {};
  const leadByElement = {}; // raw god keys, internal — authoredVoice lookups only
  for (const el of ELEMENTS) {
    try {
      // an unknown hour is not read (owner DM-4 A, 2026-12-01), as in buildEnergyChart
      const f = resolveElementFaces(el, dm.stem, chart.meta?.hourUnknown ? { ...chart.pillars, hour: null } : chart.pillars);
      leadByElement[el] = f.leadGod;
      faces[el] = {
        presentFaces: (f.presentFaces || []).map((x) => ({ persona: personaName(x.god), weight: Math.round(x.weight * 100) / 100, polarity: x.polarity })),
        absent: personaName(f.absentGod),
        lead: personaName(f.leadGod),
      };
    } catch { /* element unresolvable — omit rather than fail the payload */ }
  }

  const tg = chart.tenGods || {};
  const positional = Object.fromEntries(
    Object.entries(tg).map(([pos, g]) => [pos, personaName(g?.zh) ? { persona: personaName(g.zh), family: g.family } : null])
  );

  const payload = {
    identity: {
      stem: dm.stem,
      element: dm.element,
      polarity: dm.polarity,
      strength: dm.strength,
      archetype: identity.archetypeName || null,
      archetypeLabel: identity.archetypeLabel || null,
      archetypeKey: chart.archetypeKey || null,
      pattern: chart.tgPattern || null,
      catalyst: chart.catalyst || null,
      missingElements: chart.missingElements || [],
    },
    pillars: chart.pillars ? Object.fromEntries(
      Object.entries(chart.pillars).map(([k, p]) => [k, {
        stem: p.stem, stemName: STEM_CARD_DATA[p.stem]?.identity?.archetypeName || null,
        branch: p.branch, stemElement: p.stemElement, branchElement: p.branchElement,
      }])
    ) : null,
    positionalTenGods: positional,          // the 宫位 axis (v2.1 requirement)
    elementFaces: faces,                     // per-element polarity resolution (v2.1 requirement)
    composition: chart.elements || null,

    // ── The temporal layer (owner-reported gap 2026-07: the consultant must
    // see the same year/day readings the Today tab composes) ────────────────
    today: (() => {
      const d = new Date();
      // ENG1: the reader's own calendar day, as the weekday beside it and the currents below (the older version sends the UTC date)
      return { date: ENG1 ? isoDay(d) : d.toISOString().slice(0, 10), weekday: d.toLocaleDateString('en-US', { weekday: 'long' }) };
    })(),
    // Today's composed guidance — the same narrative/do/avoid the app shows.
    dailyGuidance: (() => {
      try {
        const g = getDailyGuidance(chart);
        return g ? {
          todayStem: g.todayStem, todayElement: g.todayElement,
          relationToThem: g.label, tone: g.tone, narrative: g.narrative,
          doThis: g.doThis, avoid: g.avoid, bestHours: g.bestHours,
        } : null;
      } catch { return null; }
    })(),
    // The month runs from its 节 and the year from 立春 (ENG1), so each carries its own dates: in January the
    // year is still last year's until early February. The older version's chart has no dates, and none are sent.
    currents: {
      day: chart.currentFlowDay ? { element: chart.currentFlowDay.stemElement, persona: personaName(chart.currentFlowDay.stemTenGod?.zh) } : null,
      month: chart.currentFlowMonth ? { from: chart.currentFlowMonth.start, to: chart.currentFlowMonth.end, element: chart.currentFlowMonth.stemElement, persona: personaName(chart.currentFlowMonth.stemTenGod?.zh) } : null,
      year: chart.currentFlowYear ? { year: chart.currentFlowYear.year, from: chart.currentFlowYear.start, to: chart.currentFlowYear.end, element: chart.currentFlowYear.stemElement, persona: personaName(chart.currentFlowYear.stemTenGod?.zh) } : null,
    },
    // This year's month-by-month flow, compact. ENG1: the twelve 节 months of the 立春 year, with their dates.
    // The older version: the Year page's map on twelve Western months.
    yearFlow: (() => {
      try { return ENG1 ? solarYearFlow(chart, new Date()) : yearEnergy(chart).map((m) => ({ m: m.label, el: m.element, level: m.level })); }
      catch { return null; }
    })(),
    // Life Chapters (canonical term — never "decades"/"luck pillars" in speech):
    // where they ARE, plus the chapter behind and the one ahead.
    lifeChapters: (() => {
      const lps = chart.luckPillars || [];
      const i = lps.findIndex((p) => p.isCurrent);
      if (i < 0) return null;
      const slim = (p) => p && {
        ages: `${p.startAge}–${p.endAge}`, years: `${p.startYear}–${p.endYear}`,
        element: p.element, persona: personaName(p.stemTenGod?.zh), current: !!p.isCurrent,
      };
      return { previous: slim(lps[i - 1]), current: slim(lps[i]), next: slim(lps[i + 1]) };
    })(),
    ...(DP2 ? {} : { selfReport: selfReport ? {   // F9 (owner Q11, 2026-12-04): the design pass leaves the Self-Report out, with the composed report below. elementum.life sends both as before, in the same order
      lifeChapter: selfReport.chapter || null,
      liveDomains: selfReport.domains || [],
      inTheirWords: selfReport.context || null,
      updated: selfReport.at || null,
    } : null }),

    // ── The authored voice (owner directive 2026-07: the consultant digests the
    // LATEST reading content and speaks in its fashion). Composed at message time
    // from the same content modules the reading screens render — polishing copy
    // and shipping the app updates the consultant with no worker change. ────────
    authoredVoice: {
      manifesto: identity.manifesto || null,
      elementIntro: identity.elementIntro || null,
      dayMasterReading: DM_READING[dm.stem] || null,
      // Their cast: the authored reading of each element's lead persona.
      personaReadings: (() => {
        const out = {};
        for (const el of ELEMENTS) {
          const god = leadByElement[el];
          if (god && PERSONA_READING[god]) out[el] = { persona: personaName(god), ...PERSONA_READING[god] };
        }
        return out;
      })(),
      // The composed Self-Report — the app's own current-voice reading of them. Not built on the design pass (F9).
      ...(DP2 ? {} : { composedReport: (() => {
        try {
          const rep = composeSelfReport(chart, selfReport);
          const sections = rep?.sections || (Array.isArray(rep) ? rep : null);
          return sections ? sections.map((s) => ({ title: s.title, quote: s.quote || undefined, body: s.body })) : null;
        } catch { return null; }
      })() }),
    },
  };

  return JSON.stringify(payload);
}
