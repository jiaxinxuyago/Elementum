import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'JourneyStage.jsx', [
  ("import { DOMAINS_CONTENT } from '../../content/domains.js';", "const DOMAINS_CONTENT = null; // the two domain resolvers read the content file and not this argument (B26 G2), so content/domains.js is no longer imported (B26 G5, PLAN J1)"),
])
