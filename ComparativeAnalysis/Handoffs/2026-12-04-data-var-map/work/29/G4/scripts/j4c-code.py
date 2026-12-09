# G4 J4c: the two words of the energy current read the content file in the profile, the onboarding step and the two
# friend forms. The onboarding loads with the first screens: it reads the early slice. Lines keep their numbers.
import sys
W = sys.argv[1] + '/Elementum_App/src/'
def edit(rel, pairs):
    p = W + rel; s = open(p, encoding='utf8').read().split('\n'); n0 = len(s)
    for n, old, new in pairs:
        assert s[n-1] == old, (rel, n, s[n-1]); assert '\n' not in new; s[n-1] = new
    assert len(s) == n0; open(p, 'w', encoding='utf8').write('\n'.join(s))
V = "'code.ProfileScreen.energy_current'"
edit('components/dashboard/tabs/ProfileScreen.jsx', [
  (30, "import { IS_DEV_TOOLS } from '../../../devtools.js'; import { DP2 } from '../../../designPass.js';", "import { IS_DEV_TOOLS } from '../../../devtools.js'; import { DP2 } from '../../../designPass.js'; import { unit } from '../../../content/readingContentLoader.js';"),
  (64, "  const energyCurrent = chart?.dayMaster?.polarity === 'yin' ? 'Inward / Yin' : 'Forward / Yang';", "  const energyCurrent = unit(%s, chart?.dayMaster?.polarity === 'yin' ? 'yin' : 'yang');   // B26 G4: the two words are read from the content file" % V)])
edit('components/onboarding/OnboardingSteps.jsx', [
  (9, "import { DP2 } from '../../designPass.js';", "import { DP2 } from '../../designPass.js'; import { unit } from '../../content/readingContentEager.js';   // the two words of the energy current, from the early slice (this step loads with the first screens). B26 G4"),
  (923, "          {curBtn('yang', 'Forward / Yang', '↑ Outward')}", "          {curBtn('yang', unit(%s, 'yang'), '↑ Outward')}" % V),
  (924, "          {curBtn('yin', 'Inward / Yin', '↓ Receptive')}", "          {curBtn('yin', unit(%s, 'yin'), '↓ Receptive')}" % V)])
edit('components/dashboard/CompatFriendSteps.jsx', [
  (20, "import { DP2 } from '../../designPass.js';", "import { DP2 } from '../../designPass.js'; import { unit } from '../../content/readingContentLoader.js';"),
  (260, "          {curBtn('yang', 'Forward / Yang', '↑ Outward')}", "          {curBtn('yang', unit(%s, 'yang'), '↑ Outward')}" % V),
  (261, "          {curBtn('yin', 'Inward / Yin', '↓ Receptive')}", "          {curBtn('yin', unit(%s, 'yin'), '↓ Receptive')}" % V)])
edit('components/dashboard/CompatFriendB1.jsx', [
  (34, "import { useMemo, useState } from 'react';", "import { useMemo, useState } from 'react'; import { unit } from '../../content/readingContentLoader.js';"),
  (267, "          <Option on={current === 'yang'} onPick={() => setCurrent('yang')} sub=\"Outward\">Forward / Yang</Option>", "          <Option on={current === 'yang'} onPick={() => setCurrent('yang')} sub=\"Outward\">{unit(%s, 'yang')}</Option>" % V),
  (268, "          <Option on={current === 'yin'} onPick={() => setCurrent('yin')} sub=\"Receptive\">Inward / Yin</Option>", "          <Option on={current === 'yin'} onPick={() => setCurrent('yin')} sub=\"Receptive\">{unit(%s, 'yin')}</Option>" % V)])
print('ok')
