// Docking: press F near a lit beacon to dock. Docking banks the whole
// hold at once, resets the chain to x1, and opens the shop. Casting off
// resumes the run from the beacon's edge.
import { nearestBeacon } from './beacons.js';
import { resetChain } from '../chain/multiplier.js';

export const DOCK_RANGE = 120;

export function inDockRange(state, width, height) {
  const { beacon, distance } = nearestBeacon(state.ship.x, state.ship.y, width, height);
  return distance <= DOCK_RANGE ? beacon : null;
}

export function dock(state, beacon) {
  state.docked = true;
  state.ship.vx = 0;
  state.ship.vy = 0;
  state.dockBeacon = beacon.name;
  return beacon;
}

export function castOff(state) {
  state.docked = false;
  state.dockBeacon = null;
  state.chain = resetChain();
}

export function dockLabel(beacon, holdValue) {
  return `${beacon.name.toUpperCase()} BEACON — DOCK [F] TO BANK +${holdValue} SAFE`;
}
