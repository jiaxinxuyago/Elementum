// ===================================================================
// ELEMENTUM · the early reading words (B26 L0, 7 December 2026)
// ===================================================================
// The screens that load first (Welcome, the paywall UpgradeModal, DayMasterChangeNote: App.jsx imports them
// statically) must not wait on the whole reading-content file, which loads in its own chunk with the app core
// (PERF-1). They read their few words here: reading-content.eager.json, a slice of the same file written by the same
// tool (tools/build-reading-content.mjs, its list EAGER) from the same station, and checked by the same --check,
// which also proves every word of the slice equal to the whole file's. Never edited by hand.
// The same address as readingContentLoader.js: unit(variable, member, form, alternate, { sign, values, missing }).
// Today the slice holds STEM.archetype_name, the ten archetype names. Nothing imports this module yet (R5 switches
// WelcomeScreen and UpgradeModal to it).
// ===================================================================
import EAGER from './reading-content.eager.json' with { type: 'json' };
import { createReadingContent } from './readingContentCore.js';

export const readingContentEager = createReadingContent(EAGER);
export const unit = readingContentEager.unit;
