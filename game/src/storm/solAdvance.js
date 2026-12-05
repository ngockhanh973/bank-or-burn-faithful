// Sol advance: what happens when a sol dawns. The fog front moves one
// tier inward, the next beacon's doom is announced, and the forecast is
// rewritten for the new sol. Dawn is a beat, not just a tick.
import { AUDIT } from '../config.js';
import { nextDoom } from '../fog/front.js';

export function advanceSol(state) {
  if (state.sol >= AUDIT.sols) {
    state.over = true;
    return null;
  }
  state.sol += 1;
  state.solElapsed = 0;
  const doom = nextDoom(state);
  return {
    sol: state.sol,
    doom,
    line: `SOL ${state.sol} DAWNS — ${doom.name.toUpperCase()} GOES DARK IN ${doom.solsAway} SOL`,
  };
}

export function isLastSol(state) {
  return state.sol >= AUDIT.sols;
}
