// Visibility: how far the lantern sees through fog. Deep fog shortens the
// scan ping's reach and dims distant glints — the player feels the fog
// close in, not just reads its tier.
import { sightRange } from './tiers.js';

export function visibleRange(state) {
  const scannerTier = (state.refits && state.refits.scanner) || 0;
  const bonus = [0, 25, 50, 100][scannerTier] || 0;
  return sightRange(state.fogTier) + bonus;
}

export function canSee(state, distance) {
  return distance <= visibleRange(state);
}

export function visibilityAlpha(state, distance) {
  const r = visibleRange(state);
  if (distance <= r * 0.5) return 1;
  if (distance >= r) return 0.15;
  return 1 - ((distance - r * 0.5) / (r * 0.5)) * 0.85;
}
