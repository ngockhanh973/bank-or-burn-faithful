// Leak: where the run's charts went. The audit's answer is one line —
// the strand. Everything else (burns, oil, refits) is accounted for in
// the spent ledger; the leak is the unforced loss.
import { AUDIT } from '../config.js';

export function biggestLeak() {
  return { kind: 'STRANDS', amount: AUDIT.strandLoss, count: 1 };
}

export function leakLine() {
  const l = biggestLeak();
  return `BIGGEST LEAK: ${l.kind} — ${l.amount} CHARTS ACROSS ${l.count} STRAND.`;
}

export function leakShare() {
  return AUDIT.strandLoss / AUDIT.spent;
}
