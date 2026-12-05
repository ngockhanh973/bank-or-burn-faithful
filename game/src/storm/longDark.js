// The Long Dark: the end of sol 6. When it arrives the run ends, the hold
// is lost if it was never banked, and the score is the banked total. The
// countdown is on every shot because it is the run's one true deadline.
import { AUDIT } from '../config.js';

export function longDarkArrived(state) {
  return state.longDarkSec <= 0 || state.sol > AUDIT.sols;
}

export function longDarkLabel(state) {
  if (longDarkArrived(state)) return 'THE LONG DARK IS HERE';
  return `LONG DARK IN ${formatClockShort(state.longDarkSec)}`;
}

export function formatClockShort(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export function longDarkProgress(state) {
  const total = AUDIT.sols * AUDIT.solSeconds;
  return 1 - state.longDarkSec / total;
}
