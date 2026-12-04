// ===================================================================
// ELEMENTUM · the data variable map · the slim copy the dev bar reads
// ===================================================================
// Writes Elementum_App/src/components/dev/dataVarMap.generated.json from the
// source (Reading/Database/datamap/). The dev bar loads it with a dynamic import
// when its Schema tab opens, so no chunk a reader loads grows.
//
// The shape is fixed by section 7 of the plan (03_PHASES_3_TO_5.md of the
// 2026-12-04 handoff) and holds no key that section does not name, but one:
// totals.flags (added with the upkeep tools, backlog item B5), the flag totals
// in one unit each, so the Flags view prints the numbers of REA_03 and the workbook. Compact JSON,
// one line. Every key is always there, so the dev bar never tests for one.
// Never hand-edit the file: run node tools/build-data-var-map.mjs.
// ===================================================================

export const DEV_MODULE_PATH = 'Elementum_App/src/components/dev/dataVarMap.generated.json'

// One short string: kind, path and key, then the other code homes of the same words.
export function sourceLine(src) {
  if (!src) return ''
  const key = Array.isArray(src.key) ? src.key.join(', ') : src.key
  const parts = [src.kind, src.path, key].filter((x) => x != null && x !== '')
  const also = (src.also || []).length ? ` (also ${src.also.join(', ')})` : ''
  return parts.join(' · ') + also
}

export const MEMBERS_LIMIT = 30
// Four samples of a class too large to list: those the source names, or the first three and the last of its list.
export function samplesOf(a) {
  if (a.members_sample && a.members_sample.length) return a.members_sample
  if (a.members && a.members.length > 4) return [...a.members.slice(0, 3), a.members[a.members.length - 1]]
  return a.members || []
}

export function slim(map) {
  const axes = {}
  for (const a of map.axes) {
    const row = { display: a.display, name: a.name, kind: a.kind, count: a.count, of: a.of || [] }
    // The rule of thirty (section 7 of the plan): up to thirty members, the list. More, the rule in words and four samples.
    if (a.members && a.members.length <= MEMBERS_LIMIT) row.members = a.members
    else { row.rule = a.members_rule || (a.members ? `${a.members.length} members` : ''); row.members = samplesOf(a) }
    row.status = a.status
    row.flags = a.flags || []
    row.tier = a.new_axis_tier || null
    row.folder = a.station_folder || null
    row.basis = a.basis || ''
    axes[a.id] = row
  }
  const variables = {}
  for (const v of map.variables) {
    variables[v.id] = {
      type: v.type,
      name: v.name,
      axis: v.axis,
      count: v.count,
      forms: v.forms,
      alternates: v.alternates,
      units: v.units,
      written: v.written,
      to_write: v.to_write ?? null,
      per: v.per || null,
      status: v.status,
      source: sourceLine(v.source),
      flags: v.flags || [],
      note: v.notes || '',
    }
  }
  const pages = map.pages.map((p) => ({
    id: p.id,
    name: p.name,
    area: p.area,
    kind: p.kind,
    tiers: p.tiers,
    test: p.signal.test,
    overlay: p.overlay === true,
    from_code: p.from_code === true,
    note: p.note || '',
    fields: p.fields.map((f) => ({
      field: f.field,
      from: f.from,
      locked: f.locked_for || [],
      singleton: f.singleton === true,
      all_shown: f.all_shown === true,
      sel: f.sel || null,
      note: f.note || '',
      vars: f.vars.map((e) => ({ var: e.var, axis: e.axis, count: e.count, per: e.per || null, type: e.type, flags: e.flags || [], when: e.when || null })),
    })),
    fixed: {
      labels: (p.fixed && p.fixed.labels) || [],
      icons: ((p.fixed && p.fixed.icons) || []).length,
      images: ((p.fixed && p.fixed.images) || []).length,
      marks: ((p.fixed && p.fixed.marks) || []).length,
    },
  }))
  const t = map.totals
  return {
    hash: map.hash,
    // totals.flags: the flag totals, one unit each, as REA_03 and the workbook print them (flagTotalsOf in load.mjs).
    // A field is counted once, however many of its bindings carry the flag. `words` is the line to print.
    totals: { axes: t.axes, variables: t.variables, pages: t.pages, fields: t.fields, obsolete: t.obsolete, obsolete_by_status: t.obsolete_by_status, flags: t.flags },
    axes,
    variables,
    pages,
  }
}

export function outputs(map) {
  return [{ path: DEV_MODULE_PATH, content: JSON.stringify(slim(map)) + '\n' }]
}
