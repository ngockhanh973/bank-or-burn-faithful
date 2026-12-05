// Refit prices: 60 / 150 / 300 credits by tier. A T3 is 1.25 loops of
// progress — buying one is a real decision, never a freebie.
export const REFIT_PRICES = [60, 150, 300];

export function priceOfTier(tier) {
  return REFIT_PRICES[Math.min(3, Math.max(1, tier)) - 1];
}

export function priceLabel(tier) {
  return `${priceOfTier(tier)} CREDITS`;
}

export function totalSpentOnRefits(state) {
  if (!state.refits) return 0;
  let total = 0;
  for (const lineId of ['engine', 'tank', 'scanner', 'hull']) {
    const tier = state.refits[lineId] || 0;
    for (let t = 1; t <= tier; t++) total += priceOfTier(t);
  }
  return total;
}
