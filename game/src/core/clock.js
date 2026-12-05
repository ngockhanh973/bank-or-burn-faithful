// Clock helpers: the Long Dark countdown and the sol clock. One sol is
// 2:00 of real time; the Long Dark arrives at the end of sol 6.
import { AUDIT } from '../config.js';

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

export function longDarkLabel(state) {
  return `LONG DARK IN ${formatClock(state.longDarkSec)}`;
}

export function solLabel(state) {
  return `SOL ${state.sol}/${state.solMax}`;
}

export function secondsLeftInSol(state) {
  return AUDIT.solSeconds - state.solElapsed;
}

export function totalRunSeconds(state) {
  return (state.sol - 1) * AUDIT.solSeconds + state.solElapsed;
}

export function advanceClock(state, dt) {
  state.solElapsed += dt;
  state.longDarkSec = Math.max(0, state.longDarkSec - dt);
  if (state.solElapsed >= AUDIT.solSeconds && state.sol < state.solMax) {
    state.sol += 1;
    state.solElapsed -= AUDIT.solSeconds;
    return true; // a new sol dawned
  }
  if (state.solElapsed >= AUDIT.solSeconds && state.sol >= state.solMax) {
    state.over = true;
  }
  return false;
}
