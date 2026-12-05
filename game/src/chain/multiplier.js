// Chain multiplier: x1 to x8. Every find adds one link; docking, banking
// or stranding resets it to x1. The chain is the gamble: the higher it
// climbs, the more each find pays and the more a strand takes away.
import { AUDIT } from '../config.js';

export function chainMultiplier(chain) {
  return Math.min(AUDIT.chainMax, Math.max(AUDIT.chainMin, chain));
}

export function nextChain(chain) {
  return Math.min(AUDIT.chainMax, chain + 1);
}

export function resetChain() {
  return AUDIT.chainMin;
}

export function chainAtCap(chain) {
  return chain >= AUDIT.chainMax;
}

export function chainLabel(chain) {
  return `x${chainMultiplier(chain)}`;
}

export function chainProgress(chain) {
  return chainMultiplier(chain) / AUDIT.chainMax;
}
