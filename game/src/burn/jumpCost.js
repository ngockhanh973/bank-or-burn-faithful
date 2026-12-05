// Jump cost: burning charts to fly. Near costs 1 chart, mid 2, far 3 —
// always from the unbanked hold, never from the bank. Flying far means
// burning your own score, which is the whole dilemma in one number.
export const JUMP_COST = { near: 1, mid: 2, far: 3 };

export function jumpCost(lane) {
  return JUMP_COST[lane] ?? JUMP_COST.near;
}

export function laneOf(distance) {
  if (distance <= 1) return 'near';
  if (distance <= 2) return 'mid';
  return 'far';
}

export function canJump(state, lane) {
  return state.hold.length >= jumpCost(lane);
}

export function jumpCostLabel(lane) {
  return `BURN ${jumpCost(lane)} CHART${jumpCost(lane) === 1 ? '' : 'S'}`;
}
