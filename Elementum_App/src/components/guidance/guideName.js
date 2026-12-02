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
// ===================================================================
import { DP2 } from '../../designPass.js';

export const GUIDE = DP2
  ? { name: 'Your Guide', ask: 'Ask your Guide', subject: 'Your Guide', inline: 'your Guide', feeds: 'your Guide', eyebrow: 'Ask',
      locked: 'Your Guide opens with Advisor access.', plan: 'Ask your Guide, any question, any time', founding: 'your Guide',
      selfReportHint: '', selfReportOff: '' }
  : { name: 'The Consultant', ask: 'AI Consultant', subject: 'The consultant', inline: 'your consultant', feeds: 'your AI Consultant', eyebrow: 'Counsel',
      locked: 'The full consultant opens with Advisor access.', plan: 'AI Consultant — full chat', founding: 'AI Consultant',
      selfReportHint: " (Add a Self-Report in Guidance and I'll tune to your life context too.)", selfReportOff: '○ Self-Report (not added)' };
