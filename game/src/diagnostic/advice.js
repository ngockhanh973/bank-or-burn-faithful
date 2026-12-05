// Live advice: the one line that tells the player the best move right
// now, with the numbers that prove it. Bank the safe 387, or chase a
// next find worth only 252 — the advice is arithmetic, not a hint.
import { pushAdvice } from '../chain/forecast.js';

export function liveAdvice(state) {
  return pushAdvice(state).line;
}

export function adviceShort(state) {
  const a = pushAdvice(state);
  return `BANK +${a.bankSafe} SAFE · PUSH +${a.nextFind}`;
}

// Situational advice: the line changes with the state, but the numbers in
// it are always the same real numbers the HUD prints.
export function situationalAdvice(state) {
  if (state.stranded) return 'STRANDED — TOW TO THE NEAREST BEACON [F] AND START AGAIN FROM BRINEGATE.';
  if (state.oil < 22) return `OIL ${Math.floor(state.oil)} — BELOW 22. BANK AT CHAIN x${state.chain} OR BUY 40 OIL NOW.`;
  if (state.chain >= 7) return `CHAIN x${state.chain} — THE LAST RUNNER DIED AT x7. BANK +${state.holdValue} BEFORE THE RIM.`;
  if (state.hold.length >= 10) return 'HOLD FULL — 10 FINDS. THERE IS NOTHING LEFT TO GAIN BY PUSHING.';
  if (state.banked + state.holdValue >= 1000) return `BANK +${state.holdValue} AND YOU ARE CHARTMASTER — ${state.banked + state.holdValue} TOTAL.`;
  return liveAdvice(state);
}

export function adviceForSol(state) {
  if (state.sol >= 6) return 'LAST SOL — BANK EVERYTHING. THE LONG DARK TAKES WHAT IS NOT BANKED.';
  if (state.sol === 5) return 'SOL 5 — DEAD CALM. THE WALL SLOWS 5%. BANK NOW OR GAMBLE QUIETLY.';
  return liveAdvice(state);
}
