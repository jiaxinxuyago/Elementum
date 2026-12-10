import json
from lib import OUT,PG
rows=[]
ob={x['id']:x for x in PG['obsolete_pages']}
def row(id,status,why,drew,lives_in,replaced_by,flags):
    o=ob[id]
    rows.append({'id':id,'what':'page','type':None,'axis':None,'count':None,'units':None,'words':None,'lives_in':lives_in,'status':status,'retired':None,'why':why,'replaced_by':replaced_by,'flags':flags,
                 'name':o['name'],'component':o['component'],'reach':{'legacy.manual':"__goto('app-manual') only",'legacy.selfreport':"__goto('app-selfreport') only, or the return from a purchase",'legacy.energy.domains':"__journeyGo('elsec', el, 'dom') only"}[id],
                 'census':{'snapshots':o['snapshots'],'fields_dropped':o['fields_dropped']},'what_it_drew':drew})
row('legacy.manual','old_design_only',
    'The Energy Manual opens by its route alone. No door of the new design leads to it (work/1a/pages.json obsolete_pages, ruling 11). To be deleted on release.',
    ['A setup step: pick parts of life and a focus, then Generate (kept in local storage)',
     'One tab a part of life, three sections each',
     'Natal reading: the Day Master name and lines of the legacy stem card (STEM_CARD_DATA identity and yourNature, EnergyManualScreen.jsx:63)',
     'Dominant lens: the legacy ten-god card of the month stem\'s god (TG_CARD_DATA[god].domainSignatures, line 72 and 131)',
     'Current chapter: a sentence built in code from the current decade and year ("Right now you are in the {element} Decade (age a to b), and {year} runs on {element}", line 135)',
     'An "Ask your consultant" link for Advisor',
     'Fixed art: /art/fhdr-manual.png and /concept-arts/sections/guide_manual.png'],
    'src/components/dashboard/EnergyManualScreen.jsx. Its text: src/content STEM_CARD_DATA and TG_CARD_DATA, held in the station only as __ore (STEM and GOD files)',
    'The readings of the new design: reading.daymaster.*, reading.dm.*, guidance.domain.*, guidance.chapters.*',['NO_DOOR'])
row('legacy.selfreport','parked_by_ruling',
    'Parked by owner ruling GD14: the Self-Report has no door in the new design and its code stays (rulings 11 and 22). A reader who owns one still has it sent to the Mentor (consultantPayload.js:162).',
    ['An intake form: life chapter (one of five), key parts of life (several of five), an open note, last updated',
     'The price and the purchase step (SELF_REPORT_PRICE, the sign-in sheet)',
     'The composed report: composeSelfReport(chart, intake) fills tpl_self_report (chapter_element 25, domain_element 25, catalyst_close 5 and its fixed lines)',
     'The line "Your readings have been recalibrated." after a save'],
    'src/components/dashboard/SelfReportScreen.jsx and src/content/selfReportContent.js. Station: TEMPLATED/tpl_self_report.json',
    None,['NO_DOOR'])
row('legacy.energy.domains','old_design_only',
    'The domains section of an energy (the journey screen elsec with the part dom) is still drawn by the journey stage, and no door of the new design opens it: the new energy page is two tiles (EP1) and its doors lead to the parts mech and fn only (JourneyStage.jsx:1048 to 1050. The door openSec(\'dom\') at line 1067 and line 1129 sits in the branch the switch turns off). The dev hook __journeyGo(\'elsec\', el, \'dom\') alone reaches it.',
    ['The heading THE DOMAINS and "What it rules in your life"',
     'A map of the eight parts of life with the ones this energy rules lit (DomainMap, EnergyJourney.jsx:136)',
     'Tiles of the parts of life the energy holds a seat in (DomainTiles)',
     'One block a god the energy shows as: persona name, definition line, the god\'s function line, its parts of life (buildElementScreen faces, journeyData.js:763 to 771: GOD.persona_name, GOD.definition_line, ELEMENT_GOD.k2_functional, GOD.domains)',
     'The seats list of each god: seat name, its Chinese name and slot, the seat reading, its people, shadow line, health line and turn (POSITION.term, term_zh, slot_zh, reading, relations, shadow_line, health_line, turn_catalyst, turn_friction), and the reading of a pairing the seat forms (TG_PATTERN.reading)'],
    'src/components/journey/JourneyStage.jsx (the block elSec === \'dom\', near line 1461) and EnergyJourney.jsx DomainMap and DomainTiles. Station: POSITION/*.json and GOD/*.json',
    'guidance.domain.* (the Domains reading in Guidance) and reading.energy.fn.where (the three doors of an energy to grow)',['NO_DOOR'])
json.dump({'obsolete':rows},open(OUT+'obsolete_pages.json','w'),ensure_ascii=False,indent=2)
print('obsolete pages',len(rows))
