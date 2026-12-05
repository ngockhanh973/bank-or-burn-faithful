// Refit shop: buy the next tier of a line while docked. Tiers must be
// bought in order; a line's T2 is locked until its T1 is installed.
import { REFIT_LINES, refitTier } from './refits.js';
import { priceOfTier } from './prices.js';

export function shopState(state) {
  return REFIT_LINES.map((line) => {
    const owned = refitTier(state, line.id);
    return {
      id: line.id,
      name: line.name,
      owned,
      tiers: line.tiers.map((t, i) => {
        const tier = i + 1;
        let status = 'LOCKED';
        if (tier <= owned) status = 'INSTALLED';
        else if (tier === owned + 1) status = state.credits >= t.price ? 'BUY' : 'POOR';
        return { ...t, tier, status };
      }),
    };
  });
}

export function buyRefit(state, lineId) {
  if (!state.refits) state.refits = { engine: 0, tank: 0, scanner: 0, hull: 0 };
  const owned = state.refits[lineId] || 0;
  if (owned >= 3) return false;
  const price = priceOfTier(owned + 1);
  if (state.credits < price) return false;
  state.credits -= price;
  state.refits[lineId] = owned + 1;
  state.refitsOwned += 1;
  state.spent.refits += price;
  return true;
}
