// Refit install: the moment a tier clicks in. Installing applies the
// effect immediately — a new tank refills the gauge to its new max, a new
// engine lightens every thrust from the next second on.
import { buyRefit } from './shop.js';
import { tankBonus } from './effects.js';

export function installRefit(state, lineId) {
  const before = (state.refits && state.refits[lineId]) || 0;
  const ok = buyRefit(state, lineId);
  if (!ok) return null;
  if (lineId === 'tank') {
    state.oilMax = 100 + tankBonus(state);
    state.oil = Math.min(state.oilMax, state.oil + 20);
  }
  return { line: lineId, tier: before + 1 };
}

export function installedCount(state) {
  if (!state.refits) return 0;
  return Object.values(state.refits).reduce((a, b) => a + b, 0);
}
