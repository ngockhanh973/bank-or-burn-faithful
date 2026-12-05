// Chain cap: x8 is the ceiling. At the cap the next find still pays, but
// the multiplier stops climbing — the gamble's top is a flat roof, and the
// only way up from there is fog.
import { AUDIT } from '../config.js';

export function isCapped(chain) {
  return chain >= AUDIT.chainMax;
}

export function capLabel() {
  return `CHAIN CAP x${AUDIT.chainMax}`;
}

export function findsToCap(chain) {
  return Math.max(0, AUDIT.chainMax - chain);
}

export function capBonusText(chain) {
  if (isCapped(chain)) return 'AT CAP — FOG IS THE ONLY WAY UP';
  return `${findsToCap(chain)} MORE FIND${findsToCap(chain) === 1 ? '' : 'S'} TO x${AUDIT.chainMax}`;
}
