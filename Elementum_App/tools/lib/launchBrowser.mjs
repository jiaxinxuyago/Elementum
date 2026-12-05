// ===================================================================
// ELEMENTUM · launch Chromium for the QA tools (CR-1 o, 2026-12-05)
// ===================================================================
// The repository's Playwright asks for its own Chromium build. A machine
// that ran `npx playwright install` has it. A cloud session has a different
// build at /opt/pw-browsers/chromium and must not install another, so there
// the tools launch that binary instead. PW_CHROMIUM names any other binary.
// ===================================================================
import fs from 'node:fs';
import { chromium } from 'playwright';

const CLOUD_CHROMIUM = '/opt/pw-browsers/chromium';

export function launchBrowser(opts = {}) {
  const executablePath = process.env.PW_CHROMIUM || (fs.existsSync(CLOUD_CHROMIUM) ? CLOUD_CHROMIUM : undefined);
  return chromium.launch(executablePath ? { ...opts, executablePath } : opts);
}
