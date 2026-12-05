// ===================================================================
// ELEMENTUM · the live switches (owner 2026-10-21)
// ===================================================================
// "after all content are piped in, we port them into the official link":
// the sections the parallel sessions built on the dev site go live on
// elementum.life. One place for the product switches; the dev-only TOOLING
// (DevBar, window hooks, demo flips) stays on IS_DEV_TOOLS.
//   DEPTH_LIVE    Domains, Life Chapters, Stars and the Energy Blueprint on
//                 Your reading, their pages and doors (the Today decade tile,
//                 the pillar chart, the Guidance Energy Manual → Domains)
//   ALMANAC_LIVE  Your Almanac: the Today hub, Day, Month and Year pages
//   ALMANAC_PUSH  Your Almanac's personal reminders (the schedule the app posts)
// The merge has its own switch (components/journey/mergeFlag.js).
// Units still unwritten keep their draft lines; the "draft" tag shows on the
// dev site only (main.jsx marks the live build).
// ===================================================================
export const DEPTH_LIVE = true;
// Owner 2026-10-21: "Make it live" (after the batch landed: 378 units, every
// Almanac key written). Unwritten lines it reads from other sections are hidden
// on elementum.life.
export const ALMANAC_LIVE = true;
// Your Almanac's personal reminders (P4 A): the app posts its schedule only
// when this is on. Turn on after the owner applies migration 0004 and deploys
// the push worker with ALMANAC_PUSH = '1' (steps: Memory/handoffs/
// 2026-10-19-event-signature/P4_STEPS.md).
export const ALMANAC_PUSH = false;
// V5 "The Combination" (owner rulings 2026-10-21, DES_15 R1–R11 A; owner: "Build
// it directly into elementum.life in one shot"): the album hub on Your reading,
// long sections read as cards, the energy pager, the balance on "How am I
// running?", the existing element plate in the energy sheet, Today as home for
// return visits with Continue reading. Turn off to restore the previous layout.
export const V5_LIVE = true;
// The energy reading journey (owner rulings 2026-10-22, DES_15 EJ1 C, EJ2–EJ8 A):
// the sheet trimmed to the cover, the energy page as a ladder (name, relation,
// function, character, what it means now, domains), the relation and the state
// and the character as boxes that open in place, the function and the domains
// as cards that push their pages. Turn off to restore the previous page.
export const EJ_LIVE = true;

// Card 8 and the share card (owner rulings 2026-10-22, DES_15 SC1 A · SC2 A ·
// SC3 A · SC4 C · SC5 A · SC6 A): card 8 is the door alone (where to begin, one
// button); the share card is the first card on the mist veil with the core line and the Release/Grow groups (SC3 revised 2026-10-23, FN1 2026-10-25) and lives on the album,
// opened from the wheel tile. Turn off to restore card 8's two buttons and the
// A1 "tiles" card.
export const SC_LIVE = true;

// The Elementum Type (owner rulings 2026-10-27, M1–M6 A): "The Blade · Mind
// mode" with its plain line, the four chips (archetype seal, run dial, mode and
// needs ink dots), the your-mode and you-need tags and the circle (Fuel, Bond,
// Mirror) on the share card and the album hero; the manifesto moves to "How am
// I running?". Live on elementum.life (owner R1 A, 2026-11-14), with the
// rewritten Day Master page. A Balanced chart's circle tile stays on the dev
// site until its line is ruled (R2 A).
export const TYPE_LIVE = true;

// The Blueprint's state rules and the pairing conditions (owner R1 A, R2 A,
// 2026-11-14): "a sample of pages comes back to you before it ships". The owner
// saw the side-by-side and ruled S1 A (ship both, 2026-11-14). Read through
// DEPTH_RULES_V2 (domainsResolve.js).
export const BLUEPRINT_RULES_LIVE = true;

// RS_LIVE — the painted revelation on the explanation ladder (the Naming's new
// lines and the nine cards, LadderViews.jsx), released on its own (owner
// 2026-11-14: "if A is implemented on Dev push it to Elementum.life"). It does
// NOT release the rest of the Elementum Type (TYPE_LIVE: the album's type chips,
// the Day Master page, the type share card), which stays the Day Master
// session's switch.
export const RS_LIVE = true;

// DP2_LIVE — the second half of the Pre-Beta design pass (the Blueprint's
// painting and plain row meanings, the run page's edge painting, the wide
// function painting, the Daily Draw painting, the taller locked year band).
// Owner 2026-11-30: "do not push to Elementum.life but park the updates in the
// dev link first", and ask before either link changes. Off here means the dev
// site only (DP2 = DP2_LIVE || IS_DEV_TOOLS in inkArt.jsx). Flip to true only on
// the owner's word.
export const DP2_LIVE = false;

// The Daily Draw (Elemental Draw). Owner IL4 (2026-12-02) removed it from both sites; the owner then ruled
// REL1 the same day: "Elementum.life should stay as the older version for everything". So it is live here
// again, and it is retired on the dev link only, with the rest of the design pass (DRAW_ON in designPass.js:
// off while the pass is on). Set this to false to retire it everywhere when the pass is released.
export const DRAW_LIVE = true;

// ENG1_LIVE — the chart's current flow on the solar-term calendar (owner ENG1 A, ENG1-D A, ENG1-C A,
// 2026-12-02): the year the chart carries for "now" turns at 立春, the month on its 节, the day at the
// reader's midnight, and the AI Consultant's context carries their dates. Release, in the owner's words:
// "Merge to main now but pushed it to the dev link new version tab", with REL1 ("Elementum.life should stay
// as the older version for everything"). Off here means the dev link's new version only
// (ENG1 = (ENG1_LIVE || IS_DEV_TOOLS) && not the dev bar's "before" view, in designPass.js); elementum.life
// keeps the older reckoning, which takes the Western year from 1 January to 立春. Flip to true only on the
// owner's word, then delete the older reckoning (setLegacyCurrentFlow in engine/calculator.js).
// The owner's word so far (ENG1-LIVE-2, 2026-12-04, which replaces ENG1-LIVE A of 2026-12-03): "Keep these
// new changes on dev link with the new version switch, we will migrate to the final link to publish later
// together". So this is released with the new version, not before it.
export const ENG1_LIVE = false;

// ENG5_LIVE — the chart's current chapter turns at the birthday (owner ENG5 A, 2026-12-03), as the Life Chapters
// pages do (R17 A). The older reckoning turns it on 1 January, so between 1 January and the birthday the
// Consultant and the Codex line "Your current chapter" name the next chapter. Off here means the dev link's new
// version only (ENG5 in designPass.js). Flip to true only on the owner's word, then delete the older reckoning
// (setLegacyChapterTurn in engine/calculator.js).
export const ENG5_LIVE = false;

// ENG6_LIVE — the birth instant (owner ENG3 A and ENG4 A, 2026-12-03; ENG6 A, 2026-12-04: "build ENG6 with ENG3 and
// ENG4"). One instant of true solar time gives all four pillars: the date moves with the hour when the correction
// crosses midnight (ENG6), the birth clock is read in the birthplace's own zone, summer time included (ENG4), and
// the day is counted in calendar days, the same on every device (ENG3). This CHANGES the Day Master or the hour
// pillar of some readers, so the owner sees the list of charts that change before it is released
// (tools/qa-birth-instant-impact.mjs). Off here means the dev link's new version only (ENG6 in designPass.js).
// Flip to true only on the owner's word, raise ENGINE_VERSION in the same commit so stored charts are computed
// again, then delete the older reading (setLegacyBirthInstant in engine/calculator.js).
// Owner 2026-12-05: "make sure these code changes are being pushed to both links and on both versions". On for
// elementum.life, the dev link's new version and the dev bar's before view.
export const ENG6_LIVE = true;

// ENG7_LIVE — an approximate birth window ("morning") is read as three pillars, the same as "I have no idea"
// (owner ENG7 A, 2026-12-04). Before, the window's midpoint was scored as a full hour pillar, and every midpoint
// sits on a 时辰 boundary, so the birthplace's solar correction picked the pillar: 辰 in Beijing, 巳 in Shanghai,
// while Your reading already showed the hour as unset. This changes the chart of a reader who gave a window, so
// it is released as ENG6 is: off here means the dev link's new version only (ENG7 in designPass.js). Flip to true
// only on the owner's word.
// Owner 2026-12-05: "make sure these code changes are being pushed to both links and on both versions". On for
// elementum.life, the dev link's new version and the dev bar's before view.
export const ENG7_LIVE = true;

// DOM7_LIVE — the five Blueprint and Domains composer fixes (owner DOM-7 A, 2026-12-01: "Fix all five, each with a test
// chart, on the dev site first"): two seats in one gate read the lead seat's beat; a pairing the state already names as a
// cure, or overrules, is not printed beside it; the season bridge is held where the season asks for the same element
// through another stem; an idle self structure's remedy is its nearest officer, wealth or output decade, and a heavy-wealth
// one takes its peer decades too. Off here means the dev site only (DOM7 = DOM7_LIVE || IS_DEV_TOOLS, in
// domainsResolve.js). Node tools (golden tests, coverage, the audit pages) have no build flag: ELM_DOM7=1 turns it on
// there, and a resolver call can pass { dom7: true | false } to read either state. Flip to true only on the owner's word.
export const DOM7_LIVE = false;

// ENG8_LIVE — the 节 table rebuilt from a fuller solar theory (owner ENG8 A, 2026-12-05). The older table runs up to
// 14 minutes before the published instants. The new one is within a minute of the 60 instants the Hong Kong
// Observatory publishes for 2020 and 2024 to 2027 (tools/build-solar-terms.mjs --check). A birth in the minutes
// between the two tables takes the month pillar of the other side, and the year pillar at 立春
// (tools/qa-term-table-impact.mjs lists them). Off here means the dev link's new version only (ENG8 in
// designPass.js). Flip to true only on the owner's word, raise ENGINE_VERSION in the same commit, then delete the
// older table (src/engine/almanac/solarTermsOlder.js and setLegacyTermTable).
// Owner 2026-12-05: "make sure these code changes are being pushed to both links and on both versions". On for
// elementum.life, the dev link's new version and the dev bar's before view.
export const ENG8_LIVE = true;
