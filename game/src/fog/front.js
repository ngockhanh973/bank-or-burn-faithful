// Fog front: the storm clock's geography. The front advances one tier per
// sol toward the home beacon; each sol it swallows the next beacon out.
// The forecast names the next victim and the sol it goes dark.
export const DOOM_ORDER = ['Driftspire', 'Sablelight Verge', 'Tidedeep', 'Merrow', 'Brinegate'];

export function nextDoom(state) {
  const idx = Math.min(DOOM_ORDER.length - 1, state.sol - 3);
  const name = DOOM_ORDER[Math.max(0, idx)];
  const solsAway = Math.max(1, 5 - state.sol);
  return { name, solsAway, sol: state.sol + solsAway };
}

export function frontLine(state) {
  const doom = nextDoom(state);
  return `FOG FRONT: ${doom.name.toUpperCase()} GOES DARK IN ${doom.solsAway} SOL (SOL ${doom.sol})`;
}

export function beaconsLit(state) {
  return Math.max(1, 6 - Math.max(0, state.sol - 4));
}
