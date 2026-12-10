# Variables the base does not hold, met on guidance.* and codex.*.
from lib import need
C = lambda path, key: {'kind': 'code', 'path': path, 'key': key}

need('derived.reader_progress', 'derived', 'Reader progress: page k of n and the minutes of reading', 'NONE', 0,
     C('components/journey/V5Reader.jsx', 'LeafReader'),
     'V5Reader.jsx:141 draws one dot a page, line 143 prints `${cur + 1} of ${n} · ${min} min`. n is the count of pages the reading laid out for this chart and tier, min comes from the count of characters (minutesOf).',
     notes='Worked out on the page, never written.')
need('code.archetypeSchema.ELEMENTS', 'text.vocab', 'Name of an element (Wood, Fire, Earth, Metal, Water)', 'ELEMENT', 5,
     C('contract/archetypeSchema.js', 'ELEMENTS'),
     'contract/archetypeSchema.js:52 ELEMENTS and engine/almanac/index.js:28 ELEMENTS hold the five names. BlueprintFigures.jsx:23 NAME prints them under the share figure. The chart carries the same words as the keys of chart.elements.',
     notes='One id for the name of an element wherever a page prints it. Builder 1 binds the same id. The same five words are spelled in several files (journeyData.js EL_NAME, BlueprintFigures.jsx NAME, depthResolve.js STEM_EL).')
need('code.positions.DOMAIN_TAXONOMY', 'text.vocab', 'Name of a part of life (Wealth, Health, Career, Love, Family, Social, Mind, Growth)', 'DOMAIN', 8,
     C('content/positions.js', 'DOMAIN_TAXONOMY'),
     'content/positions.js:32 DOMAIN_TAXONOMY and engine/almanac/index.js:29 DOMAINS hold the eight names. A domain page prints page.domain, which is one of them (domainsResolve.js resolveDomains).')
need('code.depthResolve.statusLabel', 'text.vocab', 'Status word of a structure (Formed. Formed, under strain. Broken.)', 'STRUCTURE_STATUS', 3,
     C('components/reading/depthResolve.js', 'resolveBlueprint · statusLabel'),
     'depthResolve.js:239: { formed: "Formed.", strained: "Formed, under strain.", broken: "Broken." }[s.status]. Drawn in bold before the state note at DepthViews.jsx:504.')
need('code.depthResolve.rescue_label', 'text.template', 'Label over the line on what protects a structure', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveBlueprint · rescue.label'),
     'depthResolve.js:261: "what protects it" alone, or "what protects it · {persona} decade {start} to {end}" for each decade that brings it. Drawn by item() at DepthViews.jsx:492.',
     notes='Slots: the persona name of the decade (GOD.persona_name) and its years.')
need('code.depthResolve.missing_label', 'text.template', 'Label over a missing god line', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveBlueprint · missing[].label'),
     'depthResolve.js:276 to 277 join up to three clauses with a middle dot: "no {persona}" (or "not in your three known gates · your Hour Gate could hold it" with no birth hour), "your season asks for it too", and one of four decade clauses (it comes with your decade now, it arrives with your decade, your {persona} decade is lived, no decade of yours brings it).',
     forms=7, form_axis='PART', notes='Seven clauses, joined by rule. Slots: the persona name (GOD.persona_name) and the years of a decade.')
need('code.depthResolve.need_label', 'text.template', 'Label of a season need (rank, stem, persona, where it shows)', 'SHOWN', 3,
     C('components/reading/depthResolve.js', 'resolveBlueprint · needs[].label, STATE_WORD'),
     'depthResolve.js:287 STATE_WORD has three states (shown, rooted, hidden) and line 290 builds "{first need|second need|third need|need|support} · {stem}, the {persona} · {state word}". BlueprintFigures.jsx:136 to 149 prints the same rank and a short state word under each stem seal, and "not in your chart" or "not in your known gates" for an absent stem.',
     forms=1, units=10, notes='Units 10: five rank words, three state words and the two absent lines of the figure. Slots: the stem asked for and its persona name (GOD.persona_name).')
need('derived.season_cell', 'derived', 'Name of the season cell (the lunar month and the Day Master stem, as the classic names it)', 'STEM_MONTH', 120,
     {'kind': 'engine', 'path': 'engine/depth/season.js', 'key': 'seasonOf · monthName'},
     'depthResolve.js:293: name = `${season.monthName}${dm}`, for example 八月乙. monthName is the cell.month of SEASON_TABLE (engine/depth/seasonTable.js), one of twelve, and dm one of ten stems. Drawn at DepthViews.jsx:496 before "· 穷通宝鉴".',
     notes='Joined from the table, never written apart from it.')
need('code.depthResolve.bond_label', 'text.template', 'Label of a bond between gates', 'BOND', 6,
     C('components/reading/depthResolve.js', 'resolveBlueprint · bonds[].label, BOND_LABEL'),
     'depthResolve.js:56 BOND_LABEL holds six verbs (Binds with, Clashes with, Punishes, Harms, Joins, Repeats). Lines 318 and 319 build "{Gate} {verb} {Gate} · {branches}{合|冲|害|刑}", "{Gate} and {Gate} share {branch} · 自刑" and, for a full three-way punishment, "{Gate}, {Gate} and {Gate} punish each other · {branches}刑".',
     notes='Slots: the gate names (code.positions.GATES) and the branch signs of the chart.')
need('code.BlueprintFigures.TIE_ZH', 'text.vocab', 'Sign of a tie on the gates figure (合, 冲, 刑, 害)', 'BOND', 6,
     C('components/journey/BlueprintFigures.jsx', 'TIE_ZH'),
     'BlueprintFigures.jsx:27 TIE_ZH maps the six bond kinds to four signs (bind and frame 合, clash 冲, punish and selfpunish 刑, harm 害). Line 67 draws the sign over the line of each tie.',
     units=4, notes='Six kinds, four signs.')

# ── Life Chapters ──
need('derived.age', 'derived', 'An age: the reader\'s age today, and the ages a decade covers', 'NONE', 0,
     {'kind': 'code', 'path': 'components/reading/domainsResolve.js', 'key': 'readerAge'},
     'domainsResolve.js readerAge gives the age from the birth year and today. chaptersResolve.js:85 reads startAge and endAge of each decade from chart.luckPillars. DepthViews.jsx:100 prints "you · age {age}" on the life line and places the mark by it.',
     notes='A free number. The four chapters have fixed ages (birth to 15, 16 to 34, 35 to 47, from 48).')
need('derived.date', 'derived', 'A calendar year or a date worked from the chart or the clock', 'NONE', 0,
     {'kind': 'code', 'path': 'components/reading/chaptersResolve.js', 'key': 'resolveEnergyChapters · startYear, fromYear, years'},
     'chaptersResolve.js:105 fromYear = birthYear + the chapter\'s start age, line 135 "from {startYear}" of a decade, line 172 the six years from this one on, line 193 the lived years of the decade.',
     notes='A free number. One id for a year or a date wherever a page prints one.')
need('code.ChaptersViews.AGE_SPAN', 'text.vocab', 'Age span of a chapter (Birth to age 15, Ages 16 to 34, Ages 35 to 47, From age 48)', 'GATE', 4,
     C('components/journey/ChaptersViews.jsx', 'AGE_SPAN'),
     'ChaptersViews.jsx:211 AGE_SPAN, one a gate. Line 225 prints it with the chapter\'s status: "· lived", "· now" or "· from {year}". Line 318 prints it after the chapter\'s name on a page that runs on.',
     notes='The status after it (lived, now, from a year) follows the reader\'s age.')
need('code.chaptersResolve.FN_WORD', 'text.vocab', 'A function in a few plain words (your own energy, thinking and support, ...)', 'FAMILY', 5,
     C('components/reading/chaptersResolve.js', 'FN_WORD'),
     'chaptersResolve.js:29 FN_WORD has five entries, one a function. ChaptersViews.jsx:234 prints "{function} · {FN_WORD} · you {grow|release} it".')
need('code.chaptersResolve.decade_label', 'text.template', 'Label of a decade (its energy, ages and first year)', 'TEMPLATED', 1,
     C('components/reading/chaptersResolve.js', 'resolveEnergyChapters · decades[].label'),
     'chaptersResolve.js:135: "{Now · }{A|An} {element} decade · ages {start} to {end} · from {year}". ChaptersViews.jsx:262 adds " · {function}".',
     notes='Slots: the element name, the ages, the first year, and the function name.')
need('code.ChaptersViews.year_head', 'text.template', 'Head of a year card ("{year}, a {element} year") and its new decade line', 'TEMPLATED', 1,
     C('components/journey/ChaptersViews.jsx', 'YearCard'),
     'ChaptersViews.jsx:116: "{year}, {a|an} {element} year", then "now · " and the function name in small type. Line 115: "A new decade begins · {element}" on the year a decade turns.',
     forms=2, form_axis='PART', notes='Two sentences. Slots: the year, the element name, the function name.')
need('code.ChaptersViews.years_lock', 'text.template', 'Lock line of the years of a decade', 'TEMPLATED', 1,
     C('components/journey/ChaptersViews.jsx', 'ChaptersPaper · Lock what'),
     'ChaptersViews.jsx:278: "{year}, {a|an} {element} year: what it brings you, and each year to {last year}." Shown to Free and Seeker in place of the year cards.',
     notes='Slots: this year, its element name, the last year shown.')
need('code.chaptersResolve.LAND_VERB', 'text.vocab', 'Verb of a year\'s landing on a gate (Strikes, Grinds against, Wears at, Ties into, Joins, Repeats)', 'EVENT_KIND', 6,
     C('components/reading/chaptersResolve.js', 'LAND_VERB'),
     'chaptersResolve.js:34 LAND_VERB has six entries, one a kind of landing. Line 189 builds the label "{verb} your {gate name}".',
     notes='Slot: the gate name (code.positions.GATES).')
need('code.chaptersResolve.brings', 'text.template', 'Which decade brings the energy the chart seeks', 'TEMPLATED', 1,
     C('components/reading/chaptersResolve.js', 'resolveEnergyChapters · manual.brings'),
     'chaptersResolve.js:157: one of "{element} is in the decade you are in now", "{element} arrives with your decade from {year}", "No decade of yours brings {element}".',
     forms=3, form_axis='PART', notes='Three sentences. Slots: the element name and a year.')
need('metric.chapter_board.weight', 'metric', 'Where a chapter lands: the weight of each part of life', 'DOMAIN', 8,
     {'kind': 'code', 'path': 'components/reading/chaptersResolve.js', 'key': 'readEnergy · weights'},
     'chaptersResolve.js:56 to 59: each part of life gets 2 for the god of the gate\'s energy, 1 for the god of its ground, 1 for the gate\'s own part of life. ChaptersViews.jsx:72 to 86 draws 0 to 4 beads a part of life.',
     outcomes={'range': '0 to 4 beads', 'count': 5}, notes='The rule stays in code. A reader under sixteen has no Career, Wealth or Love cell.')

# ── Domains ──
need('code.depthResolve.domain_intro', 'text.template', 'Intro of a domain page: how many seats rule it and where they sit', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveDomainView · intro'),
     'depthResolve.js:378 to 380: "{N} seat rules|seats rule {domain} in your chart. {It sits|Both sit|All N sit} in your {chapter}." or one clause a chapter, or "No seat rules {domain} in your chart, and your decades set its course."',
     forms=3, form_axis='PART', notes='Three sentence shapes. Slots: a number word, the domain name and the chapter names (code.positions.GATES).')
need('code.DepthViews.seatHead', 'text.template', 'Heading over the seats of a domain', 'TEMPLATED', 1,
     C('components/journey/DepthViews.jsx', 'DomainPaper · seatHead'),
     'DepthViews.jsx:236: "The seat that rules your {domain}", "The {two|three|...} seats that rule your {domain}", or "Your {domain}" when no seat rules it.',
     forms=3, form_axis='PART', notes='Slots: a number word and the domain name.')
need('code.depthResolve.seat_meta', 'text.template', 'Line under a seat\'s name: its chapter, ages and tense', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveDomainView · blocks[].meta'),
     'depthResolve.js:350: "{chapter} · {ages, or from {age} · {year}} · in plain view · {lived|now|coming}", the parts joined by a middle dot. "in plain view" shows for a stem seat only.',
     notes='Slots: the chapter name (code.positions.GATES), the ages of the gate (GATE_SPAN, domainsResolve.js:43), a year.')
need('code.depthResolve.gap_label', 'text.template', 'Label of a gap row: the reader\'s chapter holds no seat for this domain', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveDomainView · gap label'),
     'depthResolve.js:372: "{chapter} · {start age} to now · no {domain} seat." Drawn in bold before the gap line (DepthViews.jsx:249).',
     notes='Slots: the chapter name, its start age, the domain name.')
need('code.depthResolve.period_label', 'text.template', 'Heading of a decade or a year on a domain\'s Advisor tabs', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'decLabel, resolveDomainView · byYear label'),
     'depthResolve.js:93 decLabel: "{A|An} {persona} decade · {start} to {end}", with " · now" added at line 384. Line 387: "{year} · {a|an} {persona} year".',
     forms=2, form_axis='PART', notes='Two shapes. Slots: the persona name (GOD.persona_name) and the years.')
need('code.domainsResolve.notes', 'text.template', 'Closing notes of a domain page', 'TEMPLATED', 1,
     C('components/reading/domainsResolve.js', 'resolveDomains · notes'),
     'domainsResolve.js:177 to 182 pick from six sentences: nothing in your later chapters rules {own}, the two Love notes (under 35, from 35), all four chapters have opened, and the two notes on a missing birth hour.',
     forms=6, form_axis='PART', notes='Slot {own}: the domain in the reader\'s words (code.domainsResolve.OWN).')
need('code.domainsResolve.OWN', 'text.vocab', 'A part of life in the reader\'s words (your money, your work, your body, ...)', 'DOMAIN', 8,
     C('components/reading/domainsResolve.js', 'OWN'),
     'domainsResolve.js:48 OWN has eight entries, one a domain. Printed inside the closing notes.')
need('code.DepthViews.domain_frames', 'text.template', 'Lines of a domain page that carry the domain\'s name (eyebrow, door, lock lines, empty tab lines)', 'TEMPLATED', 1,
     C('components/journey/DepthViews.jsx', 'DomainPaper'),
     'DepthViews.jsx:268 "The domains · {domain}", 240 "See your {domain} across your Life Chapters", 258 "Your {domain} seats, what they have already done and what they bring next, open with Seeker.", 281 "Your {domain} decade by decade opens with Advisor." and "No decade in your reading window rules your {domain}.", 282 "Your {domain} year by year opens with Advisor." and "No year left in this decade touches your {domain} directly.". DomainScrolls line 182: "Read {domain}". JourneyStage.jsx:1612 "YOUR DOMAINS · {DOMAIN}" on the back row.',
     forms=9, form_axis='PART', notes='Nine interface sentences with one slot, the domain name. They vary with the page\'s domain only.')
need('code.JourneyStage.v5Next', 'text.template', 'Headline of a section on the card that hands on to it, and on the Guidance hub', 'TEMPLATED', 1,
     C('components/journey/JourneyStage.jsx', 'v5Next'),
     'JourneyStage.jsx:595 to 600: domains "{domain} carries the most weight in your life" or "{domain} and {domain} carry the most weight in your life", chapters "You are in your {chapter}". The stars line is the Stars claim (code.depthResolve.stars_claim) and the blueprint line is the structure name (code.chartDepth.STRUCTURE_NAME).',
     forms=3, form_axis='PART', notes='Three sentences built here. Slots: one or two domain names, the chapter name.')

# ── Stars ──
need('code.depthResolve.star_where', 'text.template', 'Where a star sits or when it comes (under its name)', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'gateWhere, resolveStars · where'),
     'depthResolve.js:106 gateWhere: "{gate} · {chapter}", with " · now" or " · from {year}". Line 125 joins the gate names with a middle dot when a star sits at several gates. Line 152: "With your {persona} decade, {start} to {end}", and line 162 the form for two decades.',
     forms=2, form_axis='PART', notes='Two shapes: a star in the chart, a star on its way. Slots: the gate and chapter names (code.positions.GATES), the persona name of a decade (GOD.persona_name), years.')
need('code.DepthViews.stars_years_lock', 'text.template', 'Lock line of the guests the years bring', 'TEMPLATED', 1,
     C('components/journey/DepthViews.jsx', 'StarsPaper · locks'),
     'DepthViews.jsx:403: "The guests your years bring, from {first year} to {last year}, open with Advisor." Shown to Free and Seeker when a year of the next five brings a guest.',
     notes='Slots: the first and the last year a guest visits.')

# ── Mentor ──
need('derived.mentor_reply', 'derived', 'The Mentor\'s answer, written by the model when the reader asks', 'NONE', 0,
     C('components/dashboard/AIConsultantScreen.jsx', 'send · stream'),
     'AIConsultantScreen.jsx:174 posts the context and the last twelve messages to the model proxy, lines 194 to 219 read the stream, line 264 draws each message as a bubble. The thread is kept on the device (localStorage, line 148).',
     notes='Free text from the model. Never written and never in the station.')
need('code.dailyGuidance.ELEMENT_HOURS', 'text.vocab', 'Best hours of a day by its element, sent to the Mentor', 'ELEMENT', 5,
     C('content/dailyGuidance.js', 'ELEMENT_HOURS'),
     'content/dailyGuidance.js:141 ELEMENT_HOURS holds three windows for each of five elements, a time and a line each. getDailyGuidance returns them as bestHours (line 174) and consultantPayload.js:106 sends bestHours to the Mentor. No page draws them.',
     forms=6, form_axis='PART', notes='Mentor context under ruling 16: sent to the model and never drawn. 30 units: three windows an element, a time and a line each.')
# ── Codex ──
need('code.CodexScreen.ref', 'text.template', 'Codex entry: the line "In your chart"', 'CODEX_ENTRY', 8,
     C('components/dashboard/CodexScreen.jsx', 'ENTRIES[].ref'),
     'CodexScreen.jsx:37, 49, 62, 76, 89, 101, 113 and 122: one function an entry builds the line from the chart. Seven sentences. The Void entry returns none (line 113).',
     units=7, notes='Units 7 of 8: the Void entry has no line. Slots: the four pillars, the Day Master\'s stem, polarity, element and strength band, the count of each element and the dominant one, the persona names on the three stems (GOD.persona_name), the element and ages of the current decade, the count of patterns between branches.')

# ── slot words of the Blueprint, held in code ──
need('code.depthResolve.FAMILY_NOUN', 'text.vocab', 'What an element is to the reader, as a noun phrase (what you earn, what you think, your own strength, what you make, what you answer to)', 'FAMILY', 5,
     C('components/reading/depthResolve.js', 'FAMILY_NOUN'),
     'depthResolve.js:60 FAMILY_NOUN has five entries, one a function. Lines 266 to 269 fill them into the slots {a_noun} and {b_noun} of the strongest line.')
need('code.depthResolve.shareWords', 'text.vocab', 'A share of the chart in words (nearly half, more than half, two thirds, three quarters)', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'shareWords'),
     'depthResolve.js:208: four phrases by the share of the one or two leading elements (under 0.5, from 0.5, from 0.6, from 0.72). Fills the slot {share} of the strongest line.',
     forms=4, form_axis='PART', notes='Four phrases chosen by a threshold. The base holds no axis for this set, so it is one variable in four forms.')
need('code.depthResolve.WHEN', 'text.vocab', 'When the decades bring what protects a structure (this decade, your next decade, a later decade, ...)', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'WHEN'),
     'depthResolve.js:220 WHEN has seven phrases, by which of the decades now, next and later bring the protection. Line 262 fills one into the slot {when} of the rescue line.',
     forms=7, form_axis='PART', notes='Seven phrases. The base holds no axis for this set, so it is one variable in seven forms.')
