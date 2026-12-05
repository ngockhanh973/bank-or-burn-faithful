// Warp: the jump itself. A lane jump spends its burn, moves the ship to
// the destination system, advances the clock by the lane's sols, and leaves
// the ship drifting at the new beacon's edge.
import { jumpCost } from './jumpCost.js';
import { recordBurn } from './burnLedger.js';

export function warpTo(state, route) {
  if (state.hold.length < jumpCost(route.lane)) return false;
  recordBurn(state, route.lane, jumpCost(route.lane));
  state.system = route.name;
  state.fogTier = route.fogTier;
  state.oil = Math.max(0, state.oil - route.oil);
  state.solElapsed += route.sols * 120;
  state.ship.x = 640;
  state.ship.y = 360;
  state.ship.vx = 0;
  state.ship.vy = 0;
  return true;
}

export function warpLabel(route) {
  return `BURN ${route.burn} & JUMP TO ${route.name.toUpperCase()}`;
}
