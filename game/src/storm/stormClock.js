// Storm clock: the visible gauge of the Long Dark. It is a rising gauge,
// not a dry countdown — the bar fills as the dark approaches, and the fog
// front on the map moves with it.
import { AUDIT } from '../config.js';

export function stormProgress(state) {
  const total = AUDIT.sols * AUDIT.solSeconds;
  return Math.min(1, Math.max(0, 1 - state.longDarkSec / total));
}

export function stormClockLabel(state) {
  return `LONG DARK ${Math.round(stormProgress(state) * 100)}%`;
}

export function solsLeft(state) {
  return Math.max(0, AUDIT.sols - state.sol + 1);
}
