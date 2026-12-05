// Beacon rendering data: where each beacon's lamp, halo and label sit on
// the star chart and in the flight scene. Geometry only — the painter is
// render/beaconDraw.js.
import { BEACONS } from './beacons.js';

export function beaconDrawList(width, height) {
  return BEACONS.map((b) => ({
    name: b.name,
    x: b.x * width,
    y: b.y * height,
    tier: b.tier,
    r: 16,
    halo: 46,
  }));
}

export function beaconLabelPos(b) {
  return { x: b.x, y: b.y + 30 };
}
