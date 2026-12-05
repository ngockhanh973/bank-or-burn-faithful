// Fog math: the small shared numbers — how fast the front closes, how
// much a tier is worth, how the wall's edge curves across the frame.
export function frontAdvancePerSol() {
  return 1; // one tier per sol, toward home
}

export function fogValueBonus(tier) {
  return (tier - 1) * 0.25; // +25% value per tier above T1
}

export function wallCurve(y, height) {
  // A gentle S-curve so the wall reads as a cloud front, not a straight bar.
  const t = y / height;
  return Math.sin(t * Math.PI * 1.4) * 26 + Math.sin(t * Math.PI * 3.1) * 8;
}

export function fogDensity(tier) {
  return 0.12 + tier * 0.05;
}

// Fog math, second part: the distance from the ship to the wall, the
// visibility at a given tier, and the chance a find is fog-hidden.
// All three are pure functions of the state — the same inputs always
// give the same fog, which is what makes the forecast trustworthy.
export function wallDistance(state) {
  return Math.max(0, 4.9 - state.sol * 0.7);
}

export function visibilityAtTier(tier) {
  return Math.max(0.15, 1 - tier * 0.14);
}

export function hiddenChance(tier) {
  return Math.min(0.8, tier * 0.12);
}

export function fogAt(sol, world) {
  const base = 1 + Math.floor(sol * 0.9);
  const rim = world === 'Pyre Caldera' ? 1 : 0;
  return Math.min(5, base + rim);
}
