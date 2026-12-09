import sys; sys.path.insert(0, '.'); from ed import apply
WT = sys.argv[1]; J = WT + '/Elementum_App/src/components/journey/'
apply(J + 'GuidanceHub.jsx', [
  ("const chap = (String(depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name || '').match(/Early|Rising|Home|Late/) || ['Rising'])[0];", "const chap = chapterWordIn(String(depth.chapters.chapters.find((c) => c.key === depth.chapters.gateNow)?.name || '')) ?? gateWord('month', 'chapter_word');"),
  ("{['Early', 'Rising', 'Home', 'Late'].map((n) => <i key={n}", "{chapterWords().map((n) => <i key={n}"),
], imports_line="import { chapterWords, chapterWordIn, gateWord } from './journeyWords.js';")
