// WHY YOU STRANDED: the five-line failure diagnostic. What broke, at what
// load, what the forecast warned, the last safe chance, and the fix. The
// lines are fixed text from the audited run — they never change, because
// the strand they describe already happened.
export const WHY_STRANDED = [
  'STRANDED AT CHAIN x7 — LOST 369 CHARTS IN PYRE CALDERA (FOG TIER 5).',
  'OIL AT THE BREAK: 0 — TANK DRY FOR 2.2S BEFORE THE BREAK.',
  'NEAREST LIT BEACON WAS BRINEGATE — 291U AWAY, A 1-CHART JUMP.',
  'FORECAST WARNED: FOG TIER 5 AT PYRE CALDERA — THE FORECAST SHOWED IT 3 SOL(S) AHEAD.',
  'LAST SAFE CHANCE: BANKED 284 AT BRINEGATE IN SOL 3 — THE HOLD WAS SAFE THEN.',
];

export function whyStrandedLines() {
  return WHY_STRANDED.slice();
}

export function whyStrandedHeadline() {
  return 'WHY YOU STRANDED — FAILURE DIAGNOSTIC';
}
