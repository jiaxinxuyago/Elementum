#!/usr/bin/env python3
# checker: slot patterns and short lines the station holds, looked for by their fixed words in my captures
import json,sys,re,os
caps=sys.argv[1:]
stops=[]
for c in caps:
    for s in json.load(open(c))['stops']: stops.append((os.path.basename(c).replace('cap-full-','').replace('.json','')+' · '+s['stop'], re.sub(r'\s+',' ',s['t'].replace('’',"'"))))
P={
 'tpl_cast_line.pattern (CAST FROM y · MONTH d · hours)': r'(CAST FROM )?\b(19|20)\d\d · [A-Z]+ \d{1,2} · (\d{1,2}[–-]\d{1,2}|HOUR UNSET)',
 'tpl_cast_line.hour_unknown_fallback': r'HOUR UNSET',
 'tpl_hour_chip': r'Cast without your hour',
 'tpl_core_energy_line': r'Your Core Energy is',
 'tpl_core_own_element': r"Your core is \w+ . the .{3,30} own element",
 'tpl_core_seal_explainer': r"seal at the wheel's cent",
 'tpl_pill_title / tpl_relation_row ({El} is your {Relation})': r'\b(Wood|Fire|Earth|Metal|Water) is [Yy]our (Core|Root|Drive|Voice|Duty|Body|Mind|Expression|Action|Order)\b',
 'tpl_share_coreline': r'is your Core . (Overfueled|Balanced|Underfueled)',
 'tpl_dx_line': r'Your (Wood|Fire|Earth|Metal|Water) is (Overfueled|Underfueled|Balanced) .{1,3}(Channel|Refill)',
 'tpl_rx_ribbon.pattern': r'Release [A-Z][a-z]+.{0,40}\. Grow [A-Z][a-z]+',
 'tpl_rx_ribbon.balanced': r'Keep all five as they are',
 'tpl_rx_ribbon.start': r'Start with (Wood|Fire|Earth|Metal|Water), your',
 'tpl_type.name ({Archetype} · {Fn} mode)': r'· (Body|Mind|Expression|Action|Order) mode',
 'tpl_type.pattern': r'mode\. Your chart is heaviest in',
 'tpl_type.five': r'all five|five energies',
 'tpl_verdict_line (connector pole · verb)': r'(curdling into|rising toward|reaching for) [A-Za-z-]+ · ',
 'tpl_carry_lead.Balanced': r'runs Balanced\. Your five energies hold each other',
 'tpl_carry_lead.Overfueled': r'runs Overfueled\. \w+ energ',
 'tpl_carry_lead.Underfueled': r'runs Underfueled\. \w+ energ',
 'tpl_cycle_line.pattern ({ElA} feeds|tames {ElB} — image)': r'\b(Wood|Fire|Earth|Metal|Water) (feeds|tames) (Wood|Fire|Earth|Metal|Water) . ',
 'tpl_cycle_line.law_verbs alone': r'\b(feeds|tames)\b',
 'tpl_section_teasers.balanced_lines': r'In your chart it (holds its measure|runs balanced)',
 'tpl_section_teasers.dom_unseated': r'holds no seat in your pillars',
 'tpl_element_verdict': r"(honor it, don't feed it further|Thin in you . worth feeding|Give it more to shape|Cast with none . borrow it)",
 'tpl_dm_prescription': r'(SEEK THIS ·|is the energy your chart asks for)',
 'tpl_codex_tests.score': r'You score \d of 7',
 'tpl_ladder.function_plain?': r'XXXX',
 'CONDITION.fold_verdict Balanced (glossary)': r'Nothing to force; keep the mix',
 'CONDITION.fold_verdict others': r'(channel the surplus\.|refill the tank\.)',
 'CONDITION.zh': r'(中和|克泄耗|身强|生助|身弱)',
 'POSITION.term_zh': r'(比肩|劫财|食神|伤官|偏财|正财|七杀|正官|偏印|正印)在[年月日时][干支]',
 'POSITION.slot_zh': r'[年月日时][干支]',
 'TG_PATTERN.name_zh': r'(比劫夺财|财官相生|官印相生|杀印相生|食神制杀|伤官配印|枭神夺食|伤官见官|食伤生财)',
 'FAMILY.shadow_noun': r'\b(Bubble|Cage|Grind|Echo)\b',
 'GOD.charge': r'\b(steady|fierce|dynamic|gentle|sharp|bold|soft)\b',
 'STEM.pinyin_display': r'[A-ZĀ-ǚ]+ · (YANG|YIN) (WOOD|FIRE|EARTH|METAL|WATER)',
}
for name,rx in P.items():
    r=re.compile(rx); hits=[(st,m.group(0)) for st,t in stops for m in [r.search(t)] if m]
    by={}
    for st,_ in hits: k=st.split(' p')[0].split(' tap')[0]; by[k]=by.get(k,0)+1
    print(f'{name}: {len(hits)} stops', '|', hits[0][1][:70] if hits else '', '|', list(by.items())[:5])
