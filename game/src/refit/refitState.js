// Refit state: the owned-tier map and its small truths. Kept apart from
// the shop so the sim and the save can read it without opening the store.
export function emptyRefits() {
  return { engine: 0, tank: 0, scanner: 0, hull: 0 };
}

export function refitsOwnedCount(refits) {
  if (!refits) return 0;
  return Object.values(refits).reduce((a, b) => a + b, 0);
}

export function hasRefit(refits, lineId, tier) {
  return (refits[lineId] || 0) >= tier;
}

export function refitStateLabel(state) {
  return `REFITS ${state.refitsOwned}/12`;
}
