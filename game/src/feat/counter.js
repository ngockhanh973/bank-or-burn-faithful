// Feat counter: the HUD's "FEATS 29/60". It only ever moves by earning a
// feat, and earning one only ever ticks the counter.
export function featCounterLabel(state) {
  return `FEATS ${state.feats}/60`;
}

export function earnFeat(state, name) {
  state.feats = Math.min(60, state.feats + 1);
  return { name, total: state.feats };
}
