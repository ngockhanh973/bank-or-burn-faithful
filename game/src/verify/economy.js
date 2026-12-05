// Economy module: the single source of truth for every economy number.
// The sim, the HUD and the debrief all import from here — if a number
// changes, it changes everywhere at once, and the audit catches the drift.
import { AUDIT } from '../config.js';

export function netOfRun(banked, spent) {
  return banked - spent;
}

export function auditedNet() {
  return AUDIT.net;
}

export function auditedFinalBanked() {
  return AUDIT.finalBanked;
}

export function checkTimelineSums() {
  let total = 0;
  const issues = [];
  for (const t of AUDIT.timeline) {
    if (t.label === 'stranded') {
      if (t.total !== total) issues.push(`sol ${t.sol}: strand must carry ${total} forward, got ${t.total}`);
    } else {
      total += t.gain;
      if (t.total !== total) issues.push(`sol ${t.sol}: total should be ${total}, got ${t.total}`);
    }
  }
  if (AUDIT.finalBanked !== total) issues.push(`final banked ${AUDIT.finalBanked} != timeline total ${total}`);
  if (AUDIT.net !== AUDIT.finalBanked - AUDIT.spent) issues.push('net != banked - spent');
  const ledger = AUDIT.spentLedger.burns + AUDIT.spentLedger.oil + AUDIT.spentLedger.refits;
  if (ledger !== AUDIT.spent) issues.push(`spent ledger ${ledger} != spent ${AUDIT.spent}`);
  return issues;
}

export function netPerLoop(banked, loops) {
  return banked / Math.max(1, loops);
}

// The expected gain of each sol of the audited run, with the reason each
// sol paid (or cost) what it did. The debrief's timeline is built from
// this table — a number the player can check against the run they played.
export function expectedGains() {
  return [
    { sol: 1, fog: 1, chain: 3, find: 9, expected: 225, note: 'Thin fog, learn the keys' },
    { sol: 2, fog: 2, chain: 4, find: 18, expected: 237, note: 'First x4 lives here' },
    { sol: 3, fog: 3, chain: 5, find: 32, expected: 284, note: 'Fog T3 at Merrow' },
    { sol: 4, fog: 5, chain: 7, find: 52, expected: -369, note: 'Stranded at Pyre Caldera' },
    { sol: 5, fog: 3, chain: 4, find: 18, expected: 216, note: 'Dead calm, steady hands' },
    { sol: 6, fog: 4, chain: 6, find: 32, expected: 272, note: 'Last bank before the dark' },
  ];
}

export function expectedBankLine() {
  return expectedGains().map((g) => `SOL ${g.sol}: ${g.expected >= 0 ? '+' : ''}${g.expected}`).join(' · ');
}

export function economicsValid(banked, spent, credits) {
  return banked >= 0 && spent >= 0 && credits >= 0 && banked - spent <= banked;
}

export function expectedSpends() {
  return [
    { item: 'burns', cost: 15, note: 'Five jumps, one chart each' },
    { item: 'oil', cost: 150, note: 'Six purchases of 40 oil at 25 credits' },
    { item: 'refits', cost: 300, note: 'Engine T2 and Scanner T1' },
  ];
}
