# Variables the base does not hold, met on guidance.* and codex.*.
from lib import need
C = lambda path, key: {'kind': 'code', 'path': path, 'key': key}

need('derived.reader_progress', 'derived', 'Reader progress: page k of n and the minutes of reading', 'NONE', 0,
     C('components/journey/V5Reader.jsx', 'LeafReader'),
     'V5Reader.jsx:141 draws one dot a page, line 142 prints `${cur + 1} of ${n} · ${min} min`. n is the count of pages the reading laid out for this chart and tier, min comes from the count of characters (minutesOf).',
     notes='Worked out on the page, never written.')
need('code.archetypeSchema.ELEMENTS', 'text.vocab', 'Name of an element (Wood, Fire, Earth, Metal, Water)', 'ELEMENT', 5,
     C('contract/archetypeSchema.js', 'ELEMENTS'),
     'contract/archetypeSchema.js:52 ELEMENTS and engine/almanac/index.js:28 ELEMENTS hold the five names. BlueprintFigures.jsx:23 NAME prints them under the share figure. The chart carries the same words as chart.elements keys.',
     notes='Five words. The same list is spelled in several files (BlueprintFigures.jsx NAME, depthResolve.js STEM_EL).')
need('code.positions.DOMAIN_TAXONOMY', 'text.vocab', 'Name of a part of life (Wealth, Health, Career, Love, Family, Social, Mind, Growth)', 'DOMAIN', 8,
     C('content/positions.js', 'DOMAIN_TAXONOMY'),
     'content/positions.js:32 DOMAIN_TAXONOMY and engine/almanac/index.js:29 DOMAINS hold the eight names. A domain page prints page.domain, which is one of them (domainsResolve.js resolveDomains).')
need('code.depthResolve.statusLabel', 'text.vocab', 'Status word of a structure (Formed. Formed, under strain. Broken.)', 'STRUCTURE_STATUS', 3,
     C('components/reading/depthResolve.js', 'resolveBlueprint · statusLabel'),
     'depthResolve.js:247: { formed: "Formed.", strained: "Formed, under strain.", broken: "Broken." }[s.status]. Drawn in bold before the state note at DepthViews.jsx:504.')
need('code.depthResolve.rescue_label', 'text.template', 'Label over the line on what protects a structure', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveBlueprint · rescue.label'),
     'depthResolve.js:269: "what protects it" alone, or "what protects it · {persona} decade {start} to {end}" for each decade that brings it. Drawn by item() at DepthViews.jsx:492.',
     notes='Slots: the persona name of the decade (GOD.persona_name) and its years.')
need('code.depthResolve.missing_label', 'text.template', 'Label over a missing god line', 'TEMPLATED', 1,
     C('components/reading/depthResolve.js', 'resolveBlueprint · missing[].label'),
     'depthResolve.js:279 to 281 join up to three clauses with a middle dot: "no {persona}" (or "not in your three known gates · your Hour Gate could hold it" with no birth hour), "your season asks for it too", and one of four decade clauses (it comes with your decade now, it arrives with your decade, your {persona} decade is lived, no decade of yours brings it).',
     forms=7, form_axis='PART', notes='Seven clauses, joined by rule. Slots: the persona name (GOD.persona_name) and the years of a decade.')
need('code.depthResolve.need_label', 'text.template', 'Label of a season need (rank, stem, persona, where it shows)', 'SHOWN', 3,
     C('components/reading/depthResolve.js', 'resolveBlueprint · needs[].label, STATE_WORD'),
     'depthResolve.js:287 STATE_WORD has three states (shown, rooted, hidden) and line 290 builds "{first need|second need|third need|need|support} · {stem}, the {persona} · {state word}". BlueprintFigures.jsx:134 to 149 prints the same rank and a short state word under each stem seal, and "not in your chart" or "not in your known gates" for an absent stem.',
     forms=1, units=10, notes='Units 10: five rank words, three state words and the two absent lines of the figure. Slots: the stem asked for and its persona name (GOD.persona_name).')
need('derived.season_cell', 'derived', 'Name of the season cell (the lunar month and the Day Master stem, as the classic names it)', 'STEM_MONTH', 120,
     {'kind': 'engine', 'path': 'engine/depth/season.js', 'key': 'seasonOf · monthName'},
     'depthResolve.js:293: name = `${season.monthName}${dm}`, for example 八月乙. monthName is the cell.month of SEASON_TABLE (engine/depth/seasonTable.js), one of twelve, and dm one of ten stems. Drawn at DepthViews.jsx:496 before "· 穷通宝鉴".',
     notes='Joined from the table, never written apart from it.')
need('code.depthResolve.bond_label', 'text.template', 'Label of a bond between gates', 'BOND', 6,
     C('components/reading/depthResolve.js', 'resolveBlueprint · bonds[].label, BOND_LABEL'),
     'depthResolve.js:56 BOND_LABEL holds six verbs (Binds with, Clashes with, Punishes, Harms, Joins, Repeats). Lines 324 and 325 build "{Gate} {verb} {Gate} · {branches}{合|冲|害|刑}", "{Gate} and {Gate} share {branch} · 自刑" and, for a full three-way punishment, "{Gate}, {Gate} and {Gate} punish each other · {branches}刑".',
     notes='Slots: the gate names (code.positions.GATES) and the branch signs of the chart.')
need('code.BlueprintFigures.TIE_ZH', 'text.vocab', 'Sign of a tie on the gates figure (合, 冲, 刑, 害)', 'BOND', 6,
     C('components/journey/BlueprintFigures.jsx', 'TIE_ZH'),
     'BlueprintFigures.jsx:27 TIE_ZH maps the six bond kinds to four signs (bind and frame 合, clash 冲, punish and selfpunish 刑, harm 害). Line 67 draws the sign over the line of each tie.',
     units=4, notes='Six kinds, four signs.')
