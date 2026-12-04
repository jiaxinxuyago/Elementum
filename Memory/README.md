# Memory — cross-machine session handoffs

This root exists so a session started on ANY machine (second laptop, cloud session at claude.ai/code)
can inherit the working state that lives outside the repo: Claude's local auto-memory folder does not
sync through GitHub, so anything a fresh session must know gets distilled here and pushed.

**Naming convention:** `YYYY-MM-DD_<session-title-slug>.md` — the date the handoff was written plus the
title of the session that wrote it (as shown in the Claude Code sidebar), lowercased, spaces → hyphens.

**Rules**
- One file per handoff; never rewrite an old handoff — write a new one (the newest file is the live one,
  older files are history).
- An old note may be deleted on the owner's word once every line in it that lives nowhere else has been
  carried into the newest note or a key document (first done 2026-12-04: the five September notes, carried
  into `2026-12-04_housekeeping-qa-and-code-review.md` §3 and §4).
- A handoff records: standing laws, current workstream state (with the head commit), pending/parked
  items, and pointers into the doc roots. It never duplicates what the docs already record — it points.
- A session picking up on another machine reads the NEWEST file here first, then follows its pointers.
- The full local auto-memory (richer, append-only) stays at
  `C:\Users\NOBOD\.claude\projects\D--Elementum-Elementum-Project\memory\` on the primary laptop.

## Handoffs between sessions: `handoffs/`

Since 2026-12-04 (owner) the handoff packages that sessions write for each other live in `Memory/handoffs/`, one folder per handoff named `YYYY-MM-DD-topic`. They used to sit in `ComparativeAnalysis/Handoffs/`. A handoff is a one-time document: it is deleted once its work has landed and nothing cites it. Read `handoffs/README.md` for what belongs there and what is kept.
