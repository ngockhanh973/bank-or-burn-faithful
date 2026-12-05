// Beacon doom: the fog swallows one beacon per sol, from the rim inward.
// A doomed beacon cannot be docked at — the safe harbour the player was
// counting on is simply gone.
import { DOOM_ORDER } from '../fog/front.js';

export function doomedBeacons(state) {
  const count = Math.max(0, state.sol - 4);
  return DOOM_ORDER.slice(0, count);
}

export function isDoomed(state, name) {
  return doomedBeacons(state).includes(name);
}

export function beaconsLitCount(state) {
  return Math.max(1, 6 - doomedBeacons(state).length);
}

export function doomLine(state) {
  const doomed = doomedBeacons(state);
  if (doomed.length === 0) return '6 OF 6 BEACONS STILL LIT';
  return `${beaconsLitCount(state)} OF 6 BEACONS STILL LIT — ${doomed[doomed.length - 1].toUpperCase()} DARK`;
}
