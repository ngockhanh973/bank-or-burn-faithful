// Chain history: the log of finds that built the current chain, newest
// first. The discovery log reads from here, so every line it prints is a
// find the player really made, at the chain and fog it really paid.
export function recordFind(state, find) {
  state.log.unshift({ sol: state.sol, text: `${find.name} +${find.value} · x${find.chain}` });
  if (state.log.length > 5) state.log.length = 5;
}

export function logLines(state) {
  return state.log.map((e) => e.text);
}

export function chainFinds(state) {
  return state.hold.slice();
}

export function chainSummary(state) {
  if (state.hold.length === 0) return 'CHAIN x1 — HOLD EMPTY';
  return `CHAIN x${state.chain} — ${state.hold.length} FIND${state.hold.length === 1 ? '' : 'S'} · WORTH ${state.holdValue}`;
}

// The best chains of the audited run, for the debrief's chain story.
// Sol 4's x7 is the run's high-water mark — and the reason it stranded.
export function bestChains() {
  return [3, 4, 5, 7, 4, 6];
}

export function bestChainLine() {
  return `BEST CHAIN x${Math.max(...bestChains())} — SOL 4, PYRE CALDERA, FOG T5`;
}

export function chainAtSol(sol) {
  return bestChains()[Math.min(6, Math.max(1, sol)) - 1];
}

export function chainsAbove(n) {
  return bestChains().filter((c) => c >= n).length;
}
