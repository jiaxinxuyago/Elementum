# The director's review of the merged map (2026-12-04, 10:55 UTC)

To be applied by the merge builder together with the corrections of the Phase 2 check.

1. **Flags and type belong to a binding, not only to a field.** A field with several variables shows every flag on every row ("Type line" shows NEW_AXIS beside `code.k2.K2_FUNCTIONS` on FAMILY, which is not a new axis). Each entry of `vars` gets its own `flags` (the flags of that variable and of its axis) and its own `type` (the variable's type. For a text variable the type as used on this page: teaser, reading, vocab or template). The field keeps `flags` as the union, for filters, and `type` as the type of its first binding. Every display prints the binding's own type and flags.
2. **AXIS_CHANGED stays off the fields.** It says a document names the axis another way. It belongs to the axis and to its variables. On a field it is noise: 271 fields carry it because FAMILY, CONDITION and DOMAIN do. Fields carry NEW_AXIS, SPECIAL_FAMILY, NOT_IN_STATION and COUNT_UNPROVEN only.
3. **A derived number or date has no axis.** `NONE` × 0 stays in the source. Every display prints `no axis` in its place, with no count.
4. **A named set where the count to write is smaller.** `tpl_almanac · STAR · day` is written for five stars of the eight STAR_DAY names: apply ruling 45 (name the set of five, or show why the other three cannot be written for).
5. **`CONDITION.run_line`** stays dormant, and goes on the found-on-the-way list as it is.
