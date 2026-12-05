// Lantern: the warm light the ship carries. A radial gold glow that moves
// with the ship — the second light in the scene, and the reason the dark
// around the ship is never flat black.
export function lanternGlowRadius(state) {
  return 150 + (state.ship.thrusting ? 30 : 0);
}

export function lanternGlowColor(alpha) {
  return `rgba(245,185,66,${alpha})`;
}

export function lanternFlicker(time) {
  return 0.85 + Math.sin(time * 7.3) * 0.05 + Math.sin(time * 13.1) * 0.03;
}
