// Chain forecast: what the next finds pay if the player pushes on, and
// what a strand takes. Both numbers are real, from the same formula the
// game pays with — never a guess.
import { AUDIT } from '../config.js';
import { findValue } from './value.js';

export function forecastTwoMore(state) {
  const c1 = Math.min(AUDIT.chainMax, state.chain + 1);
  const c2 = Math.min(AUDIT.chainMax, state.chain + 2);
  const first = findValue('cache', c1, state.fogTier);
  const second = findValue('cache', c2, state.fogTier);
  return { first, second, total: first + second, chainAfter: c2 };
}

export function forecastLine(state) {
  const f = forecastTwoMore(state);
  return `IF YOU FIND 2 MORE: CHAIN x${f.chainAfter}, +${f.total} — IF YOU STRAND: -${state.holdValue}`;
}

export function pushAdvice(state) {
  // The next find is the one waiting at Pyre Caldera in fog T5 — the rim
  // the player is pushing toward — not the find at the current tier.
  const next = state.nextFind != null
    ? state.nextFind
    : findValue('cache', Math.min(AUDIT.chainMax, state.chain + 1), state.fogTier);
  return {
    bankSafe: state.holdValue,
    nextFind: next,
    strandLoss: state.holdValue,
    line: `BEST NOW: BANK AT CHAIN x${state.chain} — +${state.holdValue} SAFE, NEXT FIND ONLY +${next}`,
  };
}
