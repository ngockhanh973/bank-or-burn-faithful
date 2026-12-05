// Fog tiers T1–T5. Deeper fog pays more (up to x2.0) and bites harder:
// stronger drift, shorter sight, faster wall. Every system has a tier,
// and the tier is always printed next to the system's name.
import { AUDIT } from '../config.js';

export const TIER_NAMES = ['SHALLOW', 'MIST', 'THICK', 'HARD', 'ENGULFING'];

export function tierName(tier) {
  return TIER_NAMES[Math.min(5, Math.max(1, tier)) - 1];
}

export function tierMultiplier(tier) {
  return AUDIT.fogMult[Math.min(5, Math.max(1, tier)) - 1];
}

export function tierLabel(tier) {
  return `FOG T${tier} (x${tierMultiplier(tier).toFixed(2)})`;
}

export function tierColor(tier) {
  switch (tier) {
    case 1: return '#7ED491';
    case 2: return '#A8C686';
    case 3: return '#F5B942';
    case 4: return '#F08A5C';
    default: return '#E4572E';
  }
}

export function driftStrength(tier) {
  return 0.2 + tier * 0.35;
}

export function sightRange(tier) {
  return [340, 300, 250, 200, 150][Math.min(5, Math.max(1, tier)) - 1];
}
