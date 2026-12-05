// Beacon light: each beacon is a warm pool of light in the fog — the
// second light source in the scene after the ship's lantern. Its pulse
// slows as the fog closes in.
export function beaconGlowRadius(beacon, time) {
  const pulse = 1 + Math.sin(time * 1.4 + beacon.x * 20) * 0.08;
  return 90 * pulse;
}

export function beaconLightColor() {
  return 'rgba(245,185,66,0.55)';
}

export function beaconCoreColor(doomed) {
  return doomed ? '#5A4A3A' : '#F5B942';
}
