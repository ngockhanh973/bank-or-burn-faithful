// Storm: the sol-5 storm note the forecast carries. A dead calm before
// the Long Dark — the wall slows 5%, the fog holds its breath, and the
// player gets one last quiet sol to bank or to gamble.
export function stormNote(state) {
  if (state.sol === 5) {
    return 'SOL 5 STORM: DEAD CALM — Wall -5%. The quiet before the dark.';
  }
  if (state.sol >= 6) return 'SOL 6: THE LONG DARK — LAST BANK OR LOSE IT ALL.';
  return `SOL ${state.sol + 1}: FOG +1 EVERYWHERE — RIM PAYS DOUBLE, BITES DOUBLE`;
}

export function stormWallModifier(state) {
  return state.sol === 5 ? 0.95 : 1;
}
