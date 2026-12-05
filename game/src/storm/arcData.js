// Arc data: the audited timeline as the debrief prints it. Six sols, six
// gains, six running totals — 225, 462, 746, 746, 962, 1,234 — with the
// sol-4 strand carrying 746 forward instead of dropping it.
import { AUDIT } from '../config.js';

export function arcData() {
  return AUDIT.timeline.map((t) => ({ ...t }));
}

export function arcGain(sol) {
  const t = AUDIT.timeline[sol - 1];
  return t ? t.gain : 0;
}

export function arcTotal(sol) {
  const t = AUDIT.timeline[sol - 1];
  return t ? t.total : 0;
}

export function arcLabel(t) {
  const sign = t.gain >= 0 ? '+' : '';
  if (t.sol === 1) return `first bank ${sign}${t.gain}`;
  const word = t.label === 'stranded' ? 'stranded' : 'banked';
  return `${word} ${sign}${t.gain}`;
}
