// Find spawning: which glints are live around the ship right now. The
// flight scene keeps three live glints near the ship — one ahead, one
// high, one low — so there is always a next decision within thrust range.
import { rngFor, range } from '../core/rng.js';

export function spawnGlints(seed, ship) {
  const rng = rngFor('glints', seed);
  return [
    { kind: 'cache', x: ship.x + range(rng, 120, 220), y: ship.y + range(rng, -60, 60), value: 189 },
    { kind: 'cache', x: ship.x + range(rng, -40, 80), y: ship.y + range(rng, 120, 180), value: 189 },
    { kind: 'glint', x: ship.x + range(rng, 200, 320), y: ship.y + range(rng, -140, -60), value: 63 },
  ];
}

export function nearestGlint(glints, ship) {
  let best = null;
  let bestD = Infinity;
  for (const g of glints) {
    const d = Math.hypot(g.x - ship.x, g.y - ship.y);
    if (d < bestD) {
      bestD = d;
      best = g;
    }
  }
  return { glint: best, distance: bestD };
}
