// Burn check: the gate before any jump. No charts in the hold, no jump —
// the player must thrust (slow, oil-hungry) or bank first. The gate is
// what makes the hold a real resource instead of a score.
import { jumpCost } from './jumpCost.js';

export function burnGate(state, lane) {
  const cost = jumpCost(lane);
  if (state.hold.length >= cost) return { ok: true, cost };
  return {
    ok: false,
    cost,
    reason: `NEED ${cost} CHART${cost === 1 ? '' : 'S'} IN HOLD — BANK FIRST OR THRUST`,
  };
}

export function cheapestJumpableLane(state) {
  if (state.hold.length >= 1) return 'near';
  return null;
}
