# tpl_domains — THE DOMAINS: gap lines and no-seat domains  ·  TEMPLATED archetype

> **You can edit the words of this file.** Only the Words column of the table "Reading words (editable)" is editable. Change a word there, then run `node tools/sync-md-to-station.mjs` in `Elementum_App`: it writes the word into `by_axis/json/TEMPLATED/tpl_domains.json`, keeps the old word under `__ore` and builds the content file again. Everything else here is written from that JSON and is read-only. How to: [templates/README.md](../../../README.md).
>
> Owner-ruled 2026-10-17 (Q4 A, T0-T10 A).

| | |
|---|---|
| **axis** | TEMPLATED |
| **key** | tpl_domains |
| **canonical name** | THE DOMAINS: gap lines and no-seat domains |
| **construct** | Station-only (DOM-1, owner 2026-10-17): domain_gaps.<Domain>.<month\|day\|hour> follows the engine lead "No seat in your <Gate> rules <Domain>." · domain_unruled.<Domain> = step 1 for a domain no seat rules · domain_unruled_headline.<Domain> = its tile line. Built into src/content/domains.js by tools/build-domains-content.mjs. |
| **sources** | ComparativeAnalysis/Handoffs/2026-10-17-domains/03_RULINGS.md |

## Reading words (editable)

| Key | Words |
|---|---|
| `domain_gaps.Wealth.month` | Since sixteen you have put work, study and friends at the centre of your days, with money coming in from whatever jobs you take on. |
| `domain_gaps.Wealth.day` | From your mid-thirties you shape your money around a life of your own, deciding for yourself how far it stretches. |
| `domain_gaps.Wealth.hour` | In your Late Chapter, you measure money by what it lets you do this year, the bills met and a good week shared with the people after you. |
| `domain_gaps.Family.month` | From sixteen you carry the ways you grew up with into how you deal with your own relatives, keeping some and quietly dropping others. |
| `domain_gaps.Family.day` | From your mid-thirties you run family life on the habits your earlier years built, bringing them into whatever home you make. |
| `domain_gaps.Family.hour` | In your Late Chapter, you meet your family through the younger ones in it and gather close the people who matter most to you. |
| `domain_gaps.Health.month` | From sixteen you run your body on the reserve your childhood gave you, because work and study come first. |
| `domain_gaps.Health.day` | From your mid-thirties you lean on habits formed long before, keeping your strength through busy days and full weeks. |
| `domain_gaps.Health.hour` | In your Late Chapter, you take your energy from the life you are in, and the people after you give your days their shape. |
| `domain_gaps.Career.month` | From sixteen you take work as it comes through study, friends and family, turning the jobs of the moment into a direction of your own. |
| `domain_gaps.Career.day` | From your mid-thirties you fit work around the life you have chosen, setting your ambitions to match it. |
| `domain_gaps.Career.hour` | In your Late Chapter, you put your work into the people after you and the hours that are yours, choosing each year what is worth your effort. |
| `domain_gaps.Social.month` | Since sixteen you have fitted friends in around a full week of study, work and family, seeing most of them on the evenings the week leaves free. |
| `domain_gaps.Social.day` | From your mid-thirties you see your friends by plan more than by chance, guarding the evenings you set aside for them. |
| `domain_gaps.Social.hour` | In your Late Chapter, you keep company with the younger ones around you and the friends who have lasted, adding new faces as your life changes. |
| `domain_gaps.Mind.month` | Since sixteen you have learned from whatever fills your week, your studies and your work and the friends who bring you new questions. |
| `domain_gaps.Mind.day` | From your mid-thirties you put your mind to the work and the life in front of you, and you study whatever those two ask of you. |
| `domain_gaps.Mind.hour` | In your Late Chapter, you turn your curiosity to practical things and to the people after you, following whatever holds your attention that year. |
| `domain_gaps.Growth.month` | Since sixteen you have grown through work and study and through friends and family, picking up what each one had to teach. |
| `domain_gaps.Growth.day` | From your mid-thirties you grow through the life you already have, its work and its people, changing at the pace that life sets. |
| `domain_gaps.Growth.hour` | In your Late Chapter, you grow by settling into who you are and by teaching what you know to the people after you. |
| `domain_unruled.Health` | You look after your body by feel more than by plan, eating when you are hungry and stopping when you are done. You see a hard week first in your sleep and mend it with a quiet one. |
| `domain_unruled.Wealth` | You handle money by the goal in front of you, a trip or a cushion or a gift, more than by any fixed rule. You enjoy a purchase you planned for weeks more than any bargain. |
| `domain_unruled.Mind` | You learn from what is in front of you, the book a friend lends or the course work sets or the question that keeps you up. You follow a subject as far as your days allow and pick up the next without fuss. |
| `domain_unruled.Growth` | You grow by borrowing, a habit from one friend and a standard from someone you work with, until the mix is your own. Your way of talking shows who you have spent the most time with lately. |
| `domain_unruled.Social` | You keep friends from separate parts of your life, the old school friend, the one from work and the one you met by chance. You see each of them in their own setting and rarely mix them. |
| `domain_unruled_headline.Wealth` | Your money follows your goals. |
| `domain_unruled_headline.Health` | Your body runs on feel more than plans. |
| `domain_unruled_headline.Mind` | Your mind goes where your days point it. |
| `domain_unruled_headline.Growth` | You grow through the company you keep. |
| `domain_unruled_headline.Social` | Your friends come from many corners. |
| `domain_waiting.Wealth` | Your money follows your week, the rent and the round of drinks and the thing you saved three months for. What you spend on says more about this stretch of your life than any plan you have written down. |
| `domain_waiting.Health` | You run your body on the rhythm of your week, sleeping deeply when it is calm and lightly when it is not. You feel a late night by the next afternoon and an early one by the next morning. |
| `domain_waiting.Career` | You take the job in front of you and learn from it what you want next, a skill you liked or a kind of boss you never want again. You let each role point the next one in a better direction. |
| `domain_waiting.Family` | You keep up with your family on the terms your week allows, the birthday you never miss and the visit you keep moving. You stay close by choice more than by habit. |
| `domain_waiting.Social` | You make friends through whatever fills your days, the course, the job or the team. You keep the two or three who would answer your call at midnight. |
| `domain_waiting.Mind` | You learn what the week in front of you needs, a new tool at work or the answer to a friend's question. You drop each subject without regret once it has done its job. |
| `domain_waiting.Growth` | You change through what your days ask of you, a harder job or a move or a friend who expects more. You measure yourself against who you were a year ago and against nobody else. |
| `domain_waiting_headline.Wealth` | Your spending keeps a diary of your life. |
| `domain_waiting_headline.Health` | Your body keeps time with your week. |
| `domain_waiting_headline.Career` | You find your direction one job at a time. |
| `domain_waiting_headline.Family` | You stay close to family on your own terms. |
| `domain_waiting_headline.Social` | You keep a few friends through every change. |
| `domain_waiting_headline.Mind` | Your mind is practical before it is curious. |
| `domain_waiting_headline.Growth` | Your growth comes from what you take on. |
| `domain_note.ahead.Wealth` | From here your money follows the life you are living, and you shape it with the choices you make. |
| `domain_note.ahead.Family` | From here you shape your family ties by how you show up for them. |
| `domain_note.ahead.Career` | From here your work moves with the rest of your life. |
| `domain_note.ahead.Social` | From here your circle follows the life you lead. |
| `domain_note.ahead.Mind` | From here your mind follows the questions your life puts to you. |
| `domain_note.ahead.Growth` | From here you grow through the choices you make, one year at a time. |
| `domain_note.ahead.Health` | From here your body follows the habits you keep. |
| `domain_note.ahead.Love` | From here your love life follows what you learn about yourself. |
| `domain_note.love.before35` | What you look for in love is already part of you, and it grows clearer with the years. |
| `domain_note.love.from35` | What you look for in love holds steady through the years. |
| `claim.single` · read-only: still shown from Elementum_App/src/components/journey/DomainsViews.jsx, Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | {domain} carries the most weight in your life. |
| `claim.pair` · read-only: still shown from Elementum_App/src/components/journey/DomainsViews.jsx, Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | {first} and {second} carry the most weight in your life. |
| `claim.even` · read-only: still shown from Elementum_App/src/components/journey/DomainsViews.jsx, Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/V5Views.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Your life is spread evenly across its domains. |
| `domain_intro.rules_one` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {Number} seat rules {domain} in your chart. |
| `domain_intro.rules_many` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {Number} seats rule {domain} in your chart. |
| `domain_intro.rules_none` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | No seat rules {domain} in your chart, and your decades set its course. |
| `domain_intro.sits_one` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | It sits in your {chapter}. |
| `domain_intro.sits_both` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | Both sit in your {chapter}. |
| `domain_intro.sits_all` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | All {number} sit in your {chapter}. |
| `domain_intro.split_first_one` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {Number} sits in your {chapter} |
| `domain_intro.split_first_many` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {Number} sit in your {chapter} |
| `domain_intro.split_next` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {number} in your {chapter} |
| `seat_head.one` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | The seat that rules your {domain} |
| `seat_head.many` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | The {number} seats that rule your {domain} |
| `seat_head.none` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, editable once its screen reads the content file | Your {domain} |
| `seat_meta.from` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | from {age} |
| `seat_meta.from_year` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | from {age} · {year} |
| `seat_meta.plain_view` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | in plain view |
| `seat_meta.tense_coming` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | coming |
| `seat_meta.tense_now` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | now |
| `seat_meta.tense_lived` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | lived |
| `gap_label` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {chapter} · {age} to now · no {domain} seat. |
| `period_label.decade` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {A} {persona} decade · {start} to {end} |
| `period_label.decade_now` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {A} {persona} decade · {start} to {end} · now |
| `period_label.year` · read-only: still shown from Elementum_App/src/components/reading/depthResolve.js, editable once its screen reads the content file | {year} · {a} {persona} year |
| `notes.later_none` · read-only: still shown from Elementum_App/src/components/reading/domainsResolve.js, editable once its screen reads the content file | Nothing in your later chapters rules {own}, so your decades set its course from here. |
| `notes.love_before35` · read-only: still shown from Elementum_App/src/components/reading/domainsResolve.js, editable once its screen reads the content file | Love has no decade of its own, and you read it from your Home Chapter alone. |
| `notes.love_from35` · read-only: still shown from Elementum_App/src/components/reading/domainsResolve.js, editable once its screen reads the content file | Love has no decade of its own, and the pattern of your Home Chapter is the one your love life keeps. |
| `notes.all_open` · read-only: still shown from Elementum_App/src/components/reading/domainsResolve.js, editable once its screen reads the content file | All four of your chapters have opened, so {own} moves with your decades from here. |
| `notes.hour_with_seats` · read-only: still shown from Elementum_App/src/components/reading/domainsResolve.js, editable once its screen reads the content file | Your Late Chapter opens once you add your birth hour. |
| `notes.hour_no_seat` · read-only: still shown from Elementum_App/src/components/reading/domainsResolve.js, editable once its screen reads the content file | Your Late Chapter, and what it holds for {own}, opens once you add your birth hour. |
| `frames.eyebrow` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | The domains · {domain} |
| `frames.eyebrow_caps` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | THE DOMAINS · {DOMAIN} |
| `frames.back` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | YOUR DOMAINS · {DOMAIN} |
| `frames.door` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | See your {domain} across your Life Chapters |
| `frames.read` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Read {domain} |
| `frames.seats_lock` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Your {domain} seats, what they have already done and what they bring next, open with Seeker. |
| `frames.seat_lock` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | This seat’s {domain} reading opens with Seeker. |
| `frames.decade_lock` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Your {domain} decade by decade opens with Advisor. |
| `frames.decade_none` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | No decade in your reading window rules your {domain}. |
| `frames.year_lock` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | Your {domain} year by year opens with Advisor. |
| `frames.year_none` · read-only: still shown from Elementum_App/src/components/journey/DepthViews.jsx, Elementum_App/src/components/journey/JourneyStage.jsx, editable once its screen reads the content file | No year left in this decade touches your {domain} directly. |

## Ore (retired words, read-only)

| Field | Value |
|---|---|
| `domains_round1_retired_2026-10-21.note` | DOM-1 round-1 text replaced by the round-2 revisions (owner B4 A; R2 A 2026-10-21). Kept per the station law: retired text goes to __ore. |
| `domains_round1_retired_2026-10-21.domain_gaps.Wealth.day` | Since your mid-thirties you have put a partner and your own life first, and money has stayed something you manage more than something you build. |
| `domains_round1_retired_2026-10-21.domain_gaps.Wealth.hour` | Since your late forties, you have cared more about the people after you and your own time than about earning more, and your money has held level. |
| `domains_round1_retired_2026-10-21.domain_gaps.Family.hour` | Since your late forties, your attention has gone to work and friends more than to the family around you, and you have kept relatives at a gentle distance. |
| `domains_round1_retired_2026-10-21.domain_gaps.Health.day` | Since your mid-thirties your body has come second to a partner, work and home, and you have run on habits formed many years before. |
| `domains_round1_retired_2026-10-21.domain_gaps.Health.hour` | Since your late forties, you have given your attention to others and to work more than to your body, and your energy has followed the decade you are in. |
| `domains_round1_retired_2026-10-21.domain_gaps.Career.day` | Since your mid-thirties work has taken second place to a partner and your private life, and you have stayed in jobs that ask little of you. |
| `domains_round1_retired_2026-10-21.domain_gaps.Career.hour` | Since your late forties, you have cared less about rising at work and more about the people and the hours that are yours. |
| `domains_round1_retired_2026-10-21.domain_gaps.Social.day` | Since your mid-thirties you have spent your evenings on a partner, work and home more than on friends, and your circle has thinned quietly. |
| `domains_round1_retired_2026-10-21.domain_gaps.Social.hour` | Since your late forties, you have seen friends less and spent more time with family and on your own, and the quiet has suited you. |
| `domains_round1_retired_2026-10-21.domain_gaps.Mind.day` | Since your mid-thirties you have used your mind for practical problems more than for ideas, and reading and study have slipped to the edges of your week. |
| `domains_round1_retired_2026-10-21.domain_gaps.Mind.hour` | Since your late forties, you have thought less about ideas and more about people and daily life, and your curiosity has turned practical. |
| `domains_round1_retired_2026-10-21.domain_gaps.Growth.day` | Since your mid-thirties you have kept to what you already do well, and new skills and fresh starts have taken a back seat to daily life. |
| `domains_round1_retired_2026-10-21.domain_gaps.Growth.hour` | Since your late forties, you have settled into who you are more than you have pushed to change, and your growth has come quietly through the people around you. |
| `domains_round1_retired_2026-10-21.domain_unruled.Wealth` | Your finances follow no single pattern from birth. Some stretches of years bring money in and others drain it, and you feel the difference each time the decade turns. |
| `domains_round1_retired_2026-10-21.domain_unruled.Mind` | No seat sets the shape of your thinking. Your mind changes character with each decade, studious in one and restless or practical in another, and you feel the shift without choosing it. |
| `domains_round1_retired_2026-10-21.domain_unruled.Growth` | Your growth keeps no steady pace of its own. You change fast in some decades and stand still in others, and the stretch you are living in sets the speed. |
| `domains_round1_retired_2026-10-21.domain_unruled.Social` | Your friendships follow no fixed pattern. Your circle widens in some decades and thins in others, and the people around you change with the years more than with your choices. |
| `retired_2026-10-21_section_audit.domain_gaps.Mind.hour` | Since your late forties people and daily life have held more of your thinking than ideas, and you have turned your curiosity to practical things. |
| `retired_2026-11-14_rulings_round.domain_gaps.Wealth.month` | Since sixteen you have put work, study and friends before money, and your income has stayed below what you could earn. |
| `retired_2026-11-14_rulings_round.domain_gaps.Wealth.day` | Since your mid-thirties you have put home and your own life before earning more, and money has stayed something you manage more than something you build. |
| `retired_2026-11-14_rulings_round.domain_gaps.Wealth.hour` | Since your late forties the people after you and your own time have come before earning more, and you have measured money by what it lets you give. |
| `retired_2026-11-14_rulings_round.domain_gaps.Family.month` | Since sixteen your energy has gone into work and friends more than into family, and you have seen less of your relatives than you meant to. |
| `retired_2026-11-14_rulings_round.domain_gaps.Family.day` | Since your mid-thirties you have put work and your own direction before family life, and relatives have seen less of you than they wanted. |
| `retired_2026-11-14_rulings_round.domain_gaps.Family.hour` | Since your late forties your attention has gone to work, friends and your own pursuits more than to family, and relatives have seen you less often than they hoped. |
| `retired_2026-11-14_rulings_round.domain_gaps.Health.month` | Since sixteen your body has come second to work and study, and you have been spending the reserve your childhood gave you. |
| `retired_2026-11-14_rulings_round.domain_gaps.Health.day` | Since your mid-thirties your body has come second to work and home, and you have run on habits formed many years before. |
| `retired_2026-11-14_rulings_round.domain_gaps.Health.hour` | Since your late forties your attention has gone to others and to work more than to your body, and you have felt your energy follow the decade you are in. |
| `retired_2026-11-14_rulings_round.domain_gaps.Career.month` | Since sixteen you have put study, friends and family before a career, and your work has been a means more than a direction. |
| `retired_2026-11-14_rulings_round.domain_gaps.Career.day` | Since your mid-thirties your private life has taken more of your energy than your career, and you have pushed for less at work than you could. |
| `retired_2026-11-14_rulings_round.domain_gaps.Career.hour` | Since your late forties rising at work has mattered less than the people and the hours that are yours, and you have chosen them more than once. |
| `retired_2026-11-14_rulings_round.domain_gaps.Social.month` | Since sixteen you have put study, work and family before friendship, and your circle has stayed smaller than the people around you expected. |
| `retired_2026-11-14_rulings_round.domain_gaps.Social.day` | Since your mid-thirties your evenings have gone to home and work more than to friends, and you have watched your circle thin without anyone deciding it. |
| `retired_2026-11-14_rulings_round.domain_gaps.Social.hour` | Since your late forties you have seen friends less and spent more time with family and on your own, and the quiet has suited you. |
| `retired_2026-11-14_rulings_round.domain_gaps.Mind.month` | Since sixteen you have learned by doing more than by study, and your thinking has served your work and friendships more than any subject of its own. |
| `retired_2026-11-14_rulings_round.domain_gaps.Mind.day` | Since your mid-thirties you have used your mind for practical problems more than for ideas, and reading and study have had less of your week than they once did. |
| `retired_2026-11-14_rulings_round.domain_gaps.Mind.hour` | Since your late forties, people and daily life have held more of your thinking than ideas, and you have turned your curiosity to practical things. |
| `retired_2026-11-14_rulings_round.domain_gaps.Growth.month` | Since sixteen you have grown through work, friends and family more than through any plan to improve yourself, and change has come to you by circumstance. |
| `retired_2026-11-14_rulings_round.domain_gaps.Growth.day` | Since your mid-thirties you have kept to what you already do well, and you have started fewer new things than in any years before. |
| `retired_2026-11-14_rulings_round.domain_gaps.Growth.hour` | Since your late forties settling into who you are has mattered more than pushing to change, and you have grown quietly through the people around you. |
| `retired_2026-11-14_rulings_round.domain_unruled.Health` | Your health has no fixed pattern of its own. You feel well for some stretches of years and worn for others, and the change has no obvious cause because the decade is what moves it. |
| `retired_2026-11-14_rulings_round.domain_unruled.Wealth` | Your finances follow no single pattern from birth, and you trust one good year less than most people do. Some decades bring money in and others drain it, and you notice the turn before anyone around you does. |
| `retired_2026-11-14_rulings_round.domain_unruled.Mind` | Your thinking has no fixed shape of its own. It changes character with each decade, studious in one and restless or practical in another, and you notice the change in what you read before you notice it in yourself. |
| `retired_2026-11-14_rulings_round.domain_unruled.Growth` | Your growth keeps no steady pace of its own. You change fast in some decades and stand still in others, and you rarely notice which kind you are in until it ends. |
| `retired_2026-11-29_dom_p2.domain_gaps.Wealth.hour` | From your late forties, you measure money by what it lets you give the people after you, with each decade setting how much comes in. |
| `retired_2026-11-29_dom_p2.domain_gaps.Family.hour` | From your late forties, you meet your family through the people after you, with each decade deciding who gathers close. |
| `retired_2026-11-29_dom_p2.domain_gaps.Health.hour` | From your late forties, you take your energy from the decade you are in, and the people after you give your days their shape. |
| `retired_2026-11-29_dom_p2.domain_gaps.Career.hour` | From your late forties, you put your work into the people after you and the hours that are yours, and each decade sets what it asks of you. |
| `retired_2026-11-29_dom_p2.domain_gaps.Social.hour` | From your late forties, you keep company with the people after you and the friends who have lasted, with each new decade adding faces to the circle. |
| `retired_2026-11-29_dom_p2.domain_gaps.Mind.hour` | From your late forties, you turn your curiosity to practical things and to the people after you, while each decade sets what holds your attention. |
| `retired_2026-11-29_dom_p2.domain_gaps.Growth.hour` | From your late forties, you grow by settling into who you are and by teaching what you know to the people after you, as each decade turns. |
| `retired_2026-11-29_humanized.domain_gaps.Family.day` | From your mid-thirties you shape family life around a partner and the home you keep, carrying the ways your earlier gates set as each decade turns. |
| `retired_2026-11-29_reaudit.domain_waiting.Wealth` | The character that rules your money arrives later in your life. Until then you earn and spend by the decade you are in, each one setting its own course. |
| `retired_2026-11-29_au.domain_gaps.Wealth.day` | From your mid-thirties you shape your money around a partner, the home and a life of your own, and each decade sets how far it stretches. |
| `retired_2026-11-29_au.domain_gaps.Family.day` | From your mid-thirties you shape family life around a partner and the home you keep, carrying the habits of your earlier years into each new decade. |
| `retired_2026-11-29_au.domain_gaps.Career.day` | From your mid-thirties you fit work around the home and the life you have chosen, while each decade decides how far your career climbs. |
| `retired_2026-11-29_au.domain_gaps.Social.day` | From your mid-thirties you meet your circle by plan more than by chance, as home and a partner fill your evenings and each decade brings its own faces. |
| `retired_2026-11-29_au.domain_gaps.Wealth.month` | Since sixteen you have put work, study and friends before money, and your income has followed your decades more than any plan of your own. |
| `retired_2026-11-29_au.domain_gaps.Health.month` | From sixteen you run your body on the reserve your childhood gave you, as work and study come first and each decade sets your strength. |
| `retired_2026-11-29_au.domain_gaps.Social.month` | Since sixteen you have kept friends around the edges of a full week of study, work and family, with each decade deciding who stays close. |
| `retired_2026-11-29_au.domain_gaps.Mind.month` | Since sixteen you have learned by doing more than by study, with each decade choosing the questions your work and friendships bring you. |
| `retired_2026-11-29_au.domain_gaps.Growth.month` | Since sixteen you have grown through work, friends and family more than through any plan to improve yourself, as each decade brings its own change. |
| `retired_2026-12-03_beta1_batch.domain_gaps.Wealth.hour` | In your Late Chapter, you measure money by what it lets you give the people after you, with each decade setting how much comes in. |
| `retired_2026-12-03_beta1_batch.domain_gaps.Growth.month` | Since sixteen you have grown through work and study and through friends and family, changing as each one asks something new of you. |
| `retired_2026-12-03_beta1_batch.domain_gaps.Mind.day` | From your mid-thirties you put your mind to the work and the home in front of you, and each decade sets the subjects that hold you. |
| `retired_2026-12-03_beta1_batch.domain_unruled.Health` | Each decade moves your health more than any single habit of yours. You feel well for some stretches of years and worn for others, with each turn arriving as one decade gives way to the next. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Social.day` | From your mid-thirties you see your friends by plan more than by chance, because home life fills most of your evenings. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Career.day` | From your mid-thirties you fit work around your home and the life you have chosen, setting your ambitions to match. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Career` | Your career waits on a character who arrives later in life, and until then each decade sets its course. You take the work in front of you as it comes, building a direction one stretch of years at a time. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Family` | The character that shapes your family arrives in a later chapter, and for now each decade sets how you belong. You show up for your family in the ways each stretch of years allows, closer in some and freer in others. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Growth` | Your growth meets its own character later, and for now each decade sets the pace. You grow in step with the years you are in, changing when they ask it of you. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Health` | Your health has a character of its own that arrives in a later chapter, and for now each decade steers it. You take your strength from the years you are in, reading your energy one season at a time. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Mind` | Your mind has its own character still to come, and for now each decade sets what you think about. You follow the questions your present years raise, one subject at a time. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Social` | Your friendships get their own character later in life, and for now each decade sets the course. You make friends by the decade, adding to your circle as each one turns. |
| `retired_2026-12-04_beta1_rescore.domain_waiting.Wealth` | The character that rules your money arrives later in your life. Until then you earn and spend by the decade you are in, and each one sets its own course. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Career` | Your career takes its course from the decades for now. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Family` | Your family life waits on a later chapter. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Growth` | Your growth keeps time with the decades for now. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Health` | Your health answers to each decade for now. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Mind` | Your mind follows each decade until its own character arrives. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Social` | Your friendships find their own character in time. |
| `retired_2026-12-04_beta1_rescore.domain_waiting_headline.Wealth` | Your money finds its own character later in life. |
| `retired_2026-12-04_beta1_rescore.domain_unruled.Growth` | Your growth moves at the speed of the decade you are in. You change fast in some decades and stand still in others, and only once one ends do you see which kind it was. |
| `retired_2026-12-04_beta1_rescore.domain_unruled.Health` | Your health has no single character of its own, and you feel each decade in your body sooner than most do. You feel well for some stretches and worn for others, noticing the change as one decade gives way to the next. |
| `retired_2026-12-04_beta1_rescore.domain_unruled.Mind` | Your thinking takes its colour from each decade, studious in one and restless or practical in another. You notice the change in what you read before you notice it in yourself. |
| `retired_2026-12-04_beta1_rescore.domain_unruled.Social` | Your friendships follow no fixed pattern of their own. You have crowded years and quiet ones, and the change arrives with the decade more than with any choice you make. |
| `retired_2026-12-04_beta1_rescore.domain_unruled.Wealth` | Your money answers to each decade, and you trust one good year less than most people do. You read the turn before anyone around you does, because some decades bring it in and others draw it out. |
| `retired_2026-12-04_beta1_rescore.domain_unruled_headline.Growth` | Your growth keeps the pace of each decade. |
| `retired_2026-12-04_beta1_rescore.domain_unruled_headline.Health` | Your health moves with the decade you are in. |
| `retired_2026-12-04_beta1_rescore.domain_unruled_headline.Mind` | Your thinking changes character with each decade. |
| `retired_2026-12-04_beta1_rescore.domain_unruled_headline.Social` | Your circle widens and thins with the decades. |
| `retired_2026-12-04_beta1_rescore.domain_unruled_headline.Wealth` | Your money rises and falls with each decade. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Career.hour` | In your Late Chapter, you put your work into the people after you and the hours that are yours, and each decade sets what it asks of you. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Career.month` | From sixteen you take work as it comes through study, friends and family, and each decade turns the jobs of the moment into a direction. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Family.hour` | In your Late Chapter, you meet your family through the people after you, with each decade deciding who gathers close. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Family.month` | From sixteen you carry the family ways your first home taught you, while each decade sets the tone between you and your parents and siblings. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Growth.day` | From your mid-thirties you grow through the life you already have, the work and the home, while each decade sets the pace of change. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Growth.hour` | In your Late Chapter, you grow by settling into who you are and by teaching what you know to the people after you, as each decade turns. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Health.day` | From your mid-thirties you stay well on habits formed long before, drawing on the strength each decade brings to your home and your days. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Health.hour` | In your Late Chapter, you take your energy from the decade you are in, and the people after you give your days their shape. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Mind.hour` | In your Late Chapter, you turn your curiosity to practical things and to the people after you, while each decade sets what holds your attention. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Social.hour` | In your Late Chapter, you keep company with the people after you and the friends who have lasted, with each new decade adding faces to the circle. |
| `retired_2026-12-04_beta1_rescore.domain_gaps.Social.month` | Since sixteen you have fitted friends in around a full week of study, work and family, seeing most of them on the evenings that week leaves free. |
| `retired_2026-12-04_beta1_final.domain_gaps.Wealth.day` | From your mid-thirties you shape your money around the home you keep and a life of your own, and you decide how far it stretches. |
| `retired_2026-12-04_beta1_final.domain_gaps.Family.month` | From sixteen you take the family ways you grew up with into how you deal with your parents and siblings, keeping some and quietly dropping others. |
| `retired_2026-12-04_beta1_final.domain_gaps.Mind.day` | From your mid-thirties you put your mind to the work and the home in front of you, and you learn what those two ask you to learn. |
| `retired_2026-12-04_beta1_final.domain_gaps.Growth.day` | From your mid-thirties you grow through the life you already have, the work and the home, changing at the pace that life sets. |
| `retired_2026-12-04_beta1_final.domain_waiting.Wealth` | You earn and spend in step with the life you are living, and your habits with money change when your days do. You notice a new pattern in your spending before you have a word for it. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Wealth` | Your money moves in step with your days. |
| `retired_2026-12-04_beta1_final.domain_waiting.Health` | You take your strength from the life you are living, and you read your energy one season at a time. You notice a change in your sleep or your appetite before anyone mentions it. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Health` | Your body tells you early when things change. |
| `retired_2026-12-04_beta1_final.domain_waiting.Career` | You take the work in front of you as it comes, and you learn from each job what you want from the next. You keep your options open and build a direction one stretch of years at a time. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Career` | You build your working direction as you go. |
| `retired_2026-12-04_beta1_final.domain_waiting.Family` | You show up for your family in the ways your life allows, closer in some years and freer in others. You keep the ties that matter warm without letting them set your course. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Family` | You stay close to family in your own way. |
| `retired_2026-12-04_beta1_final.domain_waiting.Social` | You make friends through whatever fills your days, adding to your circle as your life changes. You know which few of those friends stay through every change. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Social` | Your circle grows with your life. |
| `retired_2026-12-04_beta1_final.domain_waiting.Mind` | You follow the questions your present life raises, one subject at a time. What you read changes before you notice that you have changed. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Mind` | Your mind follows the questions in front of you. |
| `retired_2026-12-04_beta1_final.domain_waiting.Growth` | You grow in step with the life you are living, changing when it asks you to. You notice how far you have come only when you look back a few years. |
| `retired_2026-12-04_beta1_final.domain_waiting_headline.Growth` | Your growth keeps pace with your life. |
| `retired_2026-12-04_beta1_final.domain_unruled.Health` | You feel the years in your body sooner than most people do. You notice the change in your sleep and your energy first and adjust before anyone else sees it. |
| `retired_2026-12-04_beta1_final.domain_unruled_headline.Health` | Your body keeps its own calendar. |
| `retired_2026-12-04_beta1_final.domain_unruled.Wealth` | Your income has good years and lean ones, and you trust one good year less than most people do. You read the turn before anyone around you does. |
| `retired_2026-12-04_beta1_final.domain_unruled_headline.Wealth` | Your money rises and falls with the years. |
| `retired_2026-12-04_beta1_final.domain_unruled.Mind` | Your thinking takes its colour from the years you are in, studious in some and restless or practical in others. You notice the change in what you read before you notice it in yourself. |
| `retired_2026-12-04_beta1_final.domain_unruled_headline.Mind` | Your thinking changes colour with the years. |
| `retired_2026-12-04_beta1_final.domain_unruled.Growth` | You grow at your own pace, fast in some years and still in others. You see which kind of year it was only once it ends. |
| `retired_2026-12-04_beta1_final.domain_unruled_headline.Growth` | Your growth keeps its own time. |
| `retired_2026-12-04_beta1_final.domain_unruled.Social` | Your friendships follow no fixed pattern, and your circle widens and thins with the life you lead. You take the crowded years and the quiet ones as they come. |
| `retired_2026-12-04_beta1_final.domain_unruled_headline.Social` | Your friendships come in seasons. |
| `retired_2026-12-04_beta1_final.domain_note.ahead.Career` | From here your work goes where your own choices take it. |
