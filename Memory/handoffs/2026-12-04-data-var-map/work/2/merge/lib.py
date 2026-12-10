"""Helpers of the merge (Phase 2M): key order, signal form, note cleaning."""
import json, re

CARRY = ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED')
FLAG_ORDER = ('NEW_AXIS', 'SPECIAL_FAMILY', 'COUNT_UNPROVEN', 'AXIS_CHANGED', 'NO_DOOR', 'NOT_IN_STATION')
AXIS_KEYS = ['id', 'display', 'name', 'kind', 'count', 'members', 'members_rule', 'members_sample', 'member_names', 'aliases', 'alias_sets', 'alias_of', 'of', 'unreachable',
             'basis', 'count_source', 'station_folder', 'status', 'flags', 'flag_note', 'new_axis_tier', 'new_axis_check', 'used_by', 'note']
VAR_KEYS = ['id', 'type', 'name', 'axis', 'count', 'to_write', 'to_write_note', 'shown_as', 'per', 'per_count', 'per_written', 'per_signs_written', 'per_due_next', 'forms', 'form_axis', 'alternates',
            'units', 'units_reason', 'written', 'written_unreachable', 'status', 'waits_behind', 'surface', 'source', 'outcomes', 'aliases', 'pages', 'flags', 'flag_note', 'notes']
PAGE_KEYS = ['id', 'name', 'area', 'kind', 'overlay', 'component', 'file', 'reach', 'tiers', 'from_code', 'signal', 'fields', 'fixed', 'note']
FIELD_KEYS = ['field', 'vars', 'type', 'from', 'locked_for', 'singleton', 'all_shown', 'sel', 'flags', 'flag_note', 'note']
ENTRY_KEYS = ['var', 'type', 'axis', 'count', 'per', 'flags', 'when']
OBS_KEYS = ['id', 'what', 'type', 'axis', 'count', 'units', 'words', 'lives_in', 'status', 'retired', 'why', 'replaced_by', 'flags']


def ordered(d, keys):
    out = {k: d[k] for k in keys if k in d}
    out.update({k: v for k, v in d.items() if k not in out})
    return out


def sort_flags(fl):
    return [f for f in FLAG_ORDER if f in fl]


def load(p):
    with open(p, encoding='utf-8') as f:
        return json.load(f)


def dump(obj, p, pretty=True):
    with open(p, 'w', encoding='utf-8') as f:
        if pretty:
            json.dump(obj, f, ensure_ascii=False, indent=2)
        else:
            json.dump(obj, f, ensure_ascii=False, separators=(',', ':'))
        f.write('\n')


_TAIL = re.compile(r'\s*(?:Flags:\s*)?(?:NEW_AXIS|SPECIAL_FAMILY|COUNT_UNPROVEN|AXIS_CHANGED|NOT_IN_STATION|NO_DOOR): .*$', re.S)


def clean_note(s):
    """The builders wrote the flag reasons at the end of a field note. Take that tail off (decisions.json · normalise)."""
    return _TAIL.sub('', s or '').strip()


_SEL = re.compile(r'(?<![\w.])((?:div|section|main|span|button|p|h1|h2|nav|svg|ul|form)(?:[.#\[][^\s,)`]*)+|\[data-[^\]]+\])')


def signal_obj(page):
    """One form for every page (decisions.json · normalise.signal): route, screen, reader, selector, text, how."""
    s = page.get('signal'); parts = page.get('signal_parts')
    out = {'route': None, 'screen': None, 'reader': None, 'selector': None, 'text': None, 'how': None}
    if isinstance(s, dict):
        out['route'] = s.get('route'); out['screen'] = s.get('view') or s.get('phase'); out['reader'] = s.get('reader'); out['selector'] = s.get('selector')
        bits = [f"route {s['route']}" if s.get('route') else None, f"view {s['view']}" if s.get('view') else None, f"phase {s['phase']}" if s.get('phase') else None,
                f"door {s['door']}" if s.get('door') else None, f"card reader {s['reader']}" if s.get('reader') else None,
                f"one page is one {s['page_unit']}" if s.get('page_unit') else None, f"section {s['section']}" if s.get('section') else None,
                f"told by {s['selector']}" if s.get('selector') else None]
        out['how'] = '. '.join(b for b in bits if b) + '.'
        return out
    text = s or ''
    if isinstance(parts, dict):
        out['route'] = parts.get('route'); out['screen'] = parts.get('journey_screen'); out['reader'] = parts.get('reader')
        out['selector'] = parts.get('selector') or parts.get('page_unit')
    else:
        m = re.search(r'\broute ([\w-]+)', text); out['route'] = m.group(1) if m else None
        m = re.search(r'journey (?:screen|stage),? ?([\w-]+)?', text); out['screen'] = (m.group(1) if m and m.group(1) and m.group(1) not in ('the', 'with') else ('reveal' if 'reveal' in text and m else None)) if m else None
        m = re.search(r'card reader id ([\w{}-]+)', text); out['reader'] = m.group(1) if m else None
        ticks = re.findall(r'`([^`]+)`', text); css = [t for t in ticks if re.match(r'^(?:[a-z][a-z0-9]*)?[.#\[]|^(?:div|main|section|span|nav|button)\b', t)]
        m = _SEL.search(text); out['selector'] = css[0] if css else (m.group(1).rstrip(':.,') if m else None)
        plain = [t for t in ticks if t not in css]; out['text'] = plain[0] if plain else None
    out['how'] = text
    return out
