// Burn ledger: every chart burned to jump, kept per run. The debrief
// prints the total; the audit checks it against the 15-chart ledger.
export function recordBurn(state, lane, count) {
  state.chartsBurned += count;
  state.spent.burns += count;
  state.hold.splice(0, count);
  state.holdValue = state.hold.reduce((s, f) => s + f.value, 0);
  return count;
}

export function burnTotal(state) {
  return state.chartsBurned;
}

export function burnLine(state) {
  return `CHARTS BURNED ${state.chartsBurned}`;
}
