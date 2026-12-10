# Handoffs live in Memory/handoffs/ since 2026-12-04

The owner moved handoffs out of this folder on 2026-12-04. New handoffs go to `Memory/handoffs/YYYY-MM-DD-topic/`. Read `Memory/handoffs/README.md`.

Four folders remain here for now.

## Moved on 2026-12-10

The design pass session moved its three folders to `Memory/handoffs/` when its work ended (B9), and rewrote every citation of them but the dated records that name the old places (`Memory/handoffs/_HOUSEKEEPING_2026-12-04.md`, the B9 brief).

- `2026-12-04-data-var-map/`
- `2026-12-03-content-coverage/`
- `2026-11-29-pre-beta/`

## Read by a tool

A script opens files in these folders by path, so they stay until the script is changed.

- `2026-10-17-domains/`: `Elementum_App/tools/build-season-table.mjs` reads `research/qiongtong-tiaohou.json`. The Stars derivation in `Evaluations/beta1-content-audit-2026-11-30/stars/derivation/derive.mjs` reads `research/shensha-rules.json`. `Evaluations/section-audit-2026-10-21/domains/reaudit-2026-11-29/build_rulings.py` reads `r4-doubtful-2026-11-29/style.html`. The folder also holds the Domains rulings (`03_RULINGS.md`).
- `2026-12-02-year-reading/`: `Elementum_App/tools/build-year-content.mjs` reads `batch/`. The folder also holds the Year reading rulings.
- `2026-11-29-humanized-language/`: the Beta 1 content audit reads `almanac/sample.json` and runs `almanac/batch/gate.mjs`.
- `2026-10-01-geng-golden-v07/`: `ComparativeAnalysis/Prompts/deck.mjs` reads `benchmark/`.

`ComparativeAnalysis/Prompts/handoff.mjs` still writes new generated packages into this folder by default. Pass `--out` to send one elsewhere.

What was deleted and moved on 2026-12-04 is listed in `Memory/handoffs/_HOUSEKEEPING_2026-12-04.md`.
