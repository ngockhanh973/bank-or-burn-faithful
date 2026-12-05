// Fog wall: the visible threat. A coral-edged wall of cloud sweeps in from
// the left edge, one tier per sol toward the home beacon. The player sees
// the danger coming — it is geometry, not a number on a gauge.
export function wallX(state, time) {
  // Base position from the sol: the wall advances ~90px per sol from the
  // left edge, plus a slow breathing wobble.
  const base = -60 + (state.sol - 1) * 90;
  return base + Math.sin(time * 0.4) * 6;
}

export function wallDistanceAU(state) {
  // 2.1 AU at sol 4, closing ~0.7 AU per sol.
  return Math.max(0.2, 4.9 - state.sol * 0.7);
}

export function wallLabel(state) {
  return `FOG FRONT ${wallDistanceAU(state).toFixed(1)} AU — CLOSING`;
}

export function isEngulfing(state) {
  return state.fogTier >= 5 || state.stranded;
}
