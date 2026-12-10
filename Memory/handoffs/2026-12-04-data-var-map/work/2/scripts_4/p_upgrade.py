# The upgrade sheet, the welcome screen and the ceremony (UpgradeModal.jsx).
from lib import P,F,N
from p_vars import code,NIS
UM='components/dashboard/UpgradeModal.jsx'
N('derived.element_colour','derived','The colour of an element, used as a wash or a tick colour','ELEMENT',5,
  code(UM,'FLOOD_COLOR, and pigments in styles/tokens'),
  'UpgradeModal.jsx:460 FLOOD_COLOR holds five colours by element. CeremonyScreen (:483) and WelcomeToSeekerScreen (:593) flood the screen with the colour of the Day Master element. Line 206 sets the tick colour of the feature lists from pigments[element].deep.',
  units=0,written=0,notes='A style token picked by the Day Master element. Never written.')
SEAL='StemSeal, the seal of the Day Master stem (components/shared/StemSeal.jsx).'
P('upgrade.sheet','the upgrade sheet: `div[role=dialog][aria-label="Upgrade"]` over any page (UpgradeModalHost).',[
 F('Feature ticks: colour of the Day Master element','derived',['derived.element_colour'],7,singleton=True,note='The ticks of the Founding and Seeker lists take the deep pigment of the Day Master element (UpgradeModal.jsx:206). The Advisor list keeps one fixed colour.'),
 F('Resume card: the account email','derived',['derived.account_email'],[],sel='div[role=dialog][aria-label=Upgrade] p',note='Not met in the walk: `Signed in as {email} ✓`, shown once after a reader comes back from signing in to buy the Founding Pass (UpgradeModal.jsx:365, payState resume).'),
],fix=[3],labels=['✓','{what the reader tapped}','your full reading','the full relationship reading','the BaZi Codex','The Domains','Self-Report','Energy Manual','Founding Pass','Everything in Seeker','AI-tailored daily readings','Complete your purchase in the page that just opened.','This screen unlocks automatically.','I’ve paid — check now','Checkout didn’t open? Reopen it →','Signed in as {email} ✓','Continue to checkout — $9 once'],
 note='The heading is what the reader tapped to get here, a fixed string that each lock passes to openUpgrade. The three plan cards and their lists are fixed. The button of each card changes with the tier only. So the sheet holds two data items: the tick colour and, once, the email of the account.')
P('upgrade.welcome','UpgradeModalHost with welcomeBack on (playWelcomeBack): the screen reads `Welcome back, {archetype}.`',[
 F('Day Master seal','image',['image.stem_seal'],1,singleton=True,note=SEAL),
 F('Welcome line: Day Master name','text.template',['STEM.archetype_name'],2,singleton=True,note='`Welcome back, {archetype}.` The name is read from a copy of the ten names inside UpgradeModal.jsx:31 (ARCHETYPE_NAMES), kept there so the provider does not load the content file. With no chart it reads `{Element} Day Master`.'),
 F('Screen wash: colour of the Day Master element','derived',['derived.element_colour'],[],singleton=True,sel='div.el-shell > div.el-frame > div[role=button][aria-label=Continue]',note='Not in the census: FLOOD_COLOR[element], UpgradeModal.jsx:594.'),
],labels=['Welcome back, {archetype}.'],note='An art page. Its singletons are the seal and the name.')
P('upgrade.ceremony','UpgradeModalHost with ceremony on (playCeremony, after a purchase lands): the screen reads `Your reading has been unsealed.`',[
 F('Day Master seal','image',['image.stem_seal'],1,singleton=True,note=SEAL+' Not walked: read from CeremonyScreen, UpgradeModal.jsx:469.'),
 F('Screen wash: colour of the Day Master element','derived',['derived.element_colour'],2,singleton=True,note='FLOOD_COLOR[element], UpgradeModal.jsx:484.'),
],labels=['See what’s waiting →','tap to continue'],note='Not walked: it plays once after a purchase. Read from the component. The census missed its button and its hint, added here as labels.')
