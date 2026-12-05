// Beacon entities: the six lamps as scene objects — position, halo,
// lit/dark state — for the flight scene and the chart alike.
import { BEACONS } from '../beacon/beacons.js';
import { isDoomed } from '../beacon/doom.js';

export function beaconEntities(state, width, height) {
  return BEACONS.map((b) => ({
    name: b.name,
    x: b.x * width,
    y: b.y * height,
    tier: b.tier,
    doomed: isDoomed(state, b.name),
    current: state.system === b.name,
  }));
}

export function currentBeaconEntity(state, width, height) {
  return beaconEntities(state, width, height).find((b) => b.current) || null;
}
