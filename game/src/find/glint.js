// Glint: the smallest find, worth 9 base. Glints are the first thing a
// new runner learns to chase — cheap, common, and the seed of every chain.
import { AUDIT } from '../config.js';

export function glintBase() {
  return AUDIT.findBase.glint;
}

export function glintValue(chain, fogTier) {
  const mult = AUDIT.fogMult[Math.min(5, Math.max(1, fogTier)) - 1];
  return Math.round(AUDIT.findBase.glint * chain * mult);
}

export function glintLabel(chain, fogTier) {
  return `GLINT +${glintValue(chain, fogTier)}`;
}
