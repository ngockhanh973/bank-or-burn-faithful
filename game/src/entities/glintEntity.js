// Glint entity: a live find in the flight scene — position, kind, value,
// pulse. Flying within 30px collects it.
import { spawnGlints, nearestGlint } from '../find/spawn.js';

export function liveGlints(seed, ship) {
  return spawnGlints(seed, ship);
}

export function glintHit(ship, glint) {
  return Math.hypot(glint.x - ship.x, glint.y - ship.y) < 30;
}

export function glintRadius(kind) {
  return kind === 'cache' ? 15 : 11;
}

export function closestGlint(glints, ship) {
  return nearestGlint(glints, ship);
}
