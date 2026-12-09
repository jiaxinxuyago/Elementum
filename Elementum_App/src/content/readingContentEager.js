// ===================================================================
// ELEMENTUM · the early reading words (B26 L0, 7 December 2026)
// ===================================================================
// The screens that load first (Welcome, the paywall UpgradeModal, DayMasterChangeNote: App.jsx imports them
// statically) must not wait on the whole reading-content file, which loads in its own chunk with the app core
// (PERF-1). They read their few words here: reading-content.eager.json, a slice of the same file written by the same
// tool (tools/build-reading-content.mjs, its list EAGER) from the same station, and checked by the same --check,
// which also proves every word of the slice equal to the whole file's. Never edited by hand.
// The same address as readingContentLoader.js: unit(variable, member, form, alternate, { sign, values, missing }).
// The slice holds the variables of the list EAGER (the ten archetype names, the compatibility words, the pair measures,
// the energy current). Read by WelcomeScreen, UpgradeModal, OnboardingSteps, compatContent.js and compatMetrics.js.
// ===================================================================
import EAGER from './reading-content.eager.json' with { type: 'json' };
import { createReadingContent } from './readingContentCore.js';

// A miss is loud in dev builds (vite dev, and the VITE_DEVTOOLS=1 build of the dev link): the address is written to the
// console once. The live build passes nothing, and a tool run by node has no import.meta.env. See readingContentCore.js.
const DEV_BUILD = Boolean(import.meta.env && (import.meta.env.DEV || import.meta.env.VITE_DEVTOOLS === '1'));
const said = new Set();
const onMiss = DEV_BUILD ? (a) => { const k = [a.variable, a.sign, a.member, a.form, a.alternate].join(' > '); if (said.has(k)) return; said.add(k); console.error(`[reading content] the early slice: no unit at ${k}. Pass { missing } or { optional: true } to unit() if the line is not there for every member.`); } : undefined;

export const readingContentEager = createReadingContent(EAGER, { onMiss });
export const unit = readingContentEager.unit;
