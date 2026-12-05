// Beacon range: the docking ring. Inside 120px the F key docks; outside,
// the beacon label shows the distance so the player can judge the burn.
import { nearestBeacon } from './beacons.js';
import { DOCK_RANGE } from './dock.js';

export function rangeToBeacon(state, width, height) {
  const { beacon, distance } = nearestBeacon(state.ship.x, state.ship.y, width, height);
  return { beacon, distance: Math.round(distance) };
}

export function inRange(state, width, height) {
  return rangeToBeacon(state, width, height).distance <= DOCK_RANGE;
}

export function rangeLabel(state, width, height) {
  const { beacon, distance } = rangeToBeacon(state, width, height);
  if (!beacon) return '';
  return `${beacon.name.toUpperCase()} — ${distance}U AWAY, A 1-CHART JUMP`;
}
