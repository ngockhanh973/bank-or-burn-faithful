// Find values: the audited bases, Glint 9 / Cache 18 / Relic 32 / Wonder
// 52. A find's pay is base x chain x fog — the same formula in the HUD,
// the log, the forecast and the sim.
import { AUDIT } from '../config.js';
import { findValue } from '../chain/value.js';

export function baseValue(kind) {
  return AUDIT.findBase[kind] || AUDIT.findBase.glint;
}

export function makeFind(name, kind, chain, fogTier) {
  return { name, kind, base: baseValue(kind), chain, fog: fogTier, value: findValue(kind, chain, fogTier) };
}

export function findLabel(find) {
  return `${find.name} +${find.value} · x${find.chain}`;
}

export function valueBreakdown(find) {
  return `${find.base} x${find.chain} x${AUDIT.fogMult[find.fog - 1].toFixed(2)} = ${find.value}`;
}
