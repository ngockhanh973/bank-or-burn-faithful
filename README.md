# BANK OR BURN — faithful fresh rewrite

**BANK OR BURN — burn charts to fly, chain finds x8, bank 1,000 or lose it all: 24 systems · 96 sites · 60 feats**

A space-exploration game for `best-space-exploration-game-20261204-1200`.
Canvas 2D only, no libraries, no network. Written by hand in this session
from the design doc and the four reference shots of the Antigravity fixed
build — no code was copied from any earlier build.

## The game

You are the last chart-runner of the Fog-Shoal Nebula. Finds chain x2→x8.
Every jump burns charts from your unbanked hold. Dock at a beacon to bank —
or strand and lose it all. Bank 1,000 charts before Sol 6, when the Long
Dark arrives, to become Chartmaster.

- **W** thrust · **A/D** turn · **S** brake · **Space** scan ping
- **F** dock / bank · **M** star chart · **1–3** jump routes (in chart)
- **4–7** buy refit line · **B** buy oil · **T** skip to dawn · **P** pause · **R** new run

## Audited economy

Find values Glint 9 / Cache 18 / Relic 32 / Wonder 52. Fog x1.0–x2.0.
Audited run: 1,234 banked, 465 spent, net 769; timeline
225 → 462 → 746 → 746 → 962 → 1,234 (sol 4 stranded −369, carried forward).
Sim targets: cautious 83.6% win / net 273, balanced 44.4% / 203, greedy 0.4%.

## Shots

`?shot=thesis` · `?shot=decision` · `?shot=stranded` · `?shot=debrief`
(`&seed=1` for the deterministic staged scenes).

## Verify

- `node serve.ts` → http://localhost:8080
- Economy audit: `node --input-type=module -e "import('./game/src/verify/audit.js').then(m=>console.log(m.auditSummary(500)))"`
- Determinism: run `MAKEFUN_OUTPUT_DIR=out node main.ts` twice from
  different cwds; `dossier.json` must be byte-identical.
