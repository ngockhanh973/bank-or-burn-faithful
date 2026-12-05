// Find value: base x chain x fog. The one formula every number in the
// game comes from. Cache 18 at chain 7 in fog T5 pays 18 x 7 x 2.0 = 252.
import { AUDIT } from '../config.js';

export function fogMultiplier(tier) {
  const idx = Math.min(5, Math.max(1, tier)) - 1;
  return AUDIT.fogMult[idx];
}

export function findValue(kind, chain, fogTier) {
  const base = AUDIT.findBase[kind] || AUDIT.findBase.glint;
  return Math.round(base * chain * fogMultiplier(fogTier));
}

export function findValueExact(kind, chain, fogTier) {
  const base = AUDIT.findBase[kind] || AUDIT.findBase.glint;
  return base * chain * fogMultiplier(fogTier);
}

export function grossOfHold(hold) {
  return hold.reduce((sum, f) => sum + (f.value || 0), 0);
}

export function nextFindPreview(state, kind) {
  const nextChain = Math.min(AUDIT.chainMax, state.chain + 1);
  return findValue(kind || 'cache', nextChain, state.fogTier);
}
