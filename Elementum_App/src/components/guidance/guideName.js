// ===================================================================
// ELEMENTUM · the consultant's reader-facing name
// ===================================================================
// Owner, 2026-12-02 (GD10): "we want this consultant to be very humanized
// and do not mention AI, think of a better name for it that let the user
// immediately understand that you can ask questions to it".
//
// The new name shows behind the dev-only design switch. elementum.life
// keeps the old strings until the owner releases the pass. The name is
// the owner's to rule (GD11): change it here and every screen follows.
// The privacy notice on the chat screen still names the provider.
// GD15 (owner 2026-12-03): "'The Guide' is similar to our Guidance Hub, change either one so they don't
// conflict". The consultant is the one renamed, since the hub's name is on the live site: your Mentor.
// (Not the Sage: that is the persona of 正印 in the reading.)
// ===================================================================
import { DP2 } from '../../designPass.js';
import { SELF_REPORT_FOR_SALE } from '../../infra/pricing.js';

export const GUIDE = DP2
  ? { name: 'Your Mentor', ask: 'Ask your Mentor', subject: 'Your Mentor', inline: 'your Mentor', feeds: 'your Mentor', eyebrow: 'Ask',
      locked: 'Your Mentor opens with Advisor access.', plan: 'Ask your Mentor, any question, any time', founding: 'your Mentor',
      selfReportHint: '', selfReportOff: '' }
  : { name: 'The Consultant', ask: 'AI Consultant', subject: 'The consultant', inline: 'your consultant', feeds: 'your AI Consultant', eyebrow: 'Counsel',
      locked: 'The full consultant opens with Advisor access.', plan: 'AI Consultant — full chat', founding: 'AI Consultant',
      // Self-Report is not sold (pricing.js): no invitation to add one.
      selfReportHint: SELF_REPORT_FOR_SALE ? " (Add a Self-Report in Guidance and I'll tune to your life context too.)" : '',
      selfReportOff: SELF_REPORT_FOR_SALE ? '○ Self-Report (not added)' : '' };
