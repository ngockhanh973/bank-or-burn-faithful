// Beacons: the six lit lamps of the shoal. Docking at one banks the hold,
// refuels the tank and opens the refit bay. A beacon the fog swallows is
// gone for the rest of the run.
import { AUDIT } from '../config.js';

export const BEACONS = [
  { name: 'Saltsplre', x: 0.16, y: 0.30, tier: 1 },
  { name: 'Velvetfall', x: 0.30, y: 0.18, tier: 2 },
  { name: 'Brinegate', x: 0.44, y: 0.42, tier: 4 },
  { name: 'Driftspire', x: 0.60, y: 0.30, tier: 4 },
  { name: 'Tidedeep', x: 0.72, y: 0.55, tier: 4 },
  { name: 'Sablelight', x: 0.86, y: 0.72, tier: 5 },
];

export function beaconCount() {
  return AUDIT.beacons;
}

export function beaconByName(name) {
  return BEACONS.find((b) => b.name.toLowerCase() === String(name).toLowerCase()) || null;
}

export function nearestBeacon(x, y, width, height) {
  let best = null;
  let bestD = Infinity;
  for (const b of BEACONS) {
    const dx = b.x * width - x;
    const dy = b.y * height - y;
    const d = Math.hypot(dx, dy);
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  return { beacon: best, distance: bestD };
}
