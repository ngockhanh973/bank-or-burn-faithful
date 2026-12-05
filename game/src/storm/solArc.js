// Sol arc: the six-sol story of a run. Sol 1 first bank, sol 2 first x4,
// sol 3 fog reaches Merrow, sol 4 first x8, sol 5 the outer beacon goes
// dark, sol 6 the Long Dark. The debrief timeline is this arc with real
// numbers attached to each sol.
import { AUDIT } from '../config.js';

export const SOL_ARC = [
  { sol: 1, beat: 'First bank — learn to bank' },
  { sol: 2, beat: 'First chain x4 — learn the chain' },
  { sol: 3, beat: 'Fog tier 3 reaches Merrow — learn the forecast' },
  { sol: 4, beat: 'First chain x8 — the high climb' },
  { sol: 5, beat: 'Outer beacon swallowed — the way home changes' },
  { sol: 6, beat: 'Long Dark — final bank or lose it all' },
];

export function solBeat(sol) {
  return SOL_ARC[Math.min(6, Math.max(1, sol)) - 1].beat;
}

// What the forecast says about each sol before it dawns. The player who
// reads this knows the run's shape before the fog teaches it the hard way.
export const SOL_FORECAST = [
  'SOL 1 — Thin fog, fat glints. Bank the first hold and learn the keys.',
  'SOL 2 — Fog T2. The chain starts to pay. First x4 lives here.',
  'SOL 3 — Fog T3 reaches Merrow. The forecast names it a sol early.',
  'SOL 4 — Fog T4 at Brinegate, T5 at the rim. First x8 lives here — and dies here.',
  'SOL 5 — Dead calm. The wall slows 5%. The outer beacon goes dark.',
  'SOL 6 — The Long Dark. Bank everything or lose the hold to the dark.',
];

export function solForecast(sol) {
  return SOL_FORECAST[Math.min(6, Math.max(1, sol)) - 1];
}

export function arcForecast() {
  return SOL_FORECAST.slice();
}

export function carryForward(timeline) {
  // A strand sol carries the previous total forward: the banked total
  // does not move on the sol the hold was lost. Sol 4 in the audited run
  // ends at 746, exactly where sol 3 ended.
  let total = 0;
  return timeline.map((t) => {
    total = t.total;
    return { ...t, total };
  });
}

export function arcTotals() {
  return AUDIT.timeline.map((t) => t.total);
}
