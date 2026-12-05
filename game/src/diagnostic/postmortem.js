// Postmortem: the debrief's run diagnostic. Won run, 1,234 banked, 465
// spent, net 769; the biggest leak was the single sol-4 strand. Every
// number is from the audited ledger — banked splits from credits, and the
// spent total is the ledger's, not a guess.
import { AUDIT } from '../config.js';

export function postmortemLines() {
  return [
    `LOST ${AUDIT.strandLoss} CHARTS AT SOL 4 — PUSHED TO x7 IN FOG TIER 5`,
    'FORECAST WARNED 3 SOLS AHEAD · LAST SAFE CHANCE: BANK AT BRINEGATE BEFORE TIER 5',
    'NEXT RUN: BANK AT CHAIN x6 WHEN OIL <20 (BUY 40 OIL FOR 25 CREDITS)',
  ];
}

export function postmortemHeadline() {
  return 'POSTMORTEM & RUN DIAGNOSTIC';
}

export function netLine() {
  return `NET ${AUDIT.net} — BANKED ${AUDIT.finalBanked} MINUS SPENT ${AUDIT.spent}`;
}

// One postmortem line per sol, for the debrief's second look. Each line
// names the sol, the gain and the reason — the whole run as six sentences.
export function postmortemPerSol() {
  return [
    'SOL 1 — First bank +225. The chain was learned, the fog was thin.',
    'SOL 2 — Banked +237. The first x4, the first real decision.',
    'SOL 3 — Banked +284. Fog T3 at Merrow, exactly as forecast.',
    'SOL 4 — Stranded −369. Pushed to x7 in fog T5 at Pyre Caldera.',
    'SOL 5 — Banked +216. Dead calm, outer beacon dark, steady hands.',
    'SOL 6 — Banked +272 (WIN). The Long Dark came; the hold was already safe.',
  ];
}

export function postmortemSolLine(sol) {
  return postmortemPerSol()[Math.min(6, Math.max(1, sol)) - 1];
}
