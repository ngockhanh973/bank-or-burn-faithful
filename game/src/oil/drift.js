// Drift: with no thrust the ship keeps its velocity and the fog pushes it.
// Drift speed grows with fog tier — deep fog does not just hide things,
// it shoves the ship toward the wall.
import { fogMultiplier } from '../chain/value.js';

export function driftPush(state, dt) {
  const push = 6 * fogMultiplier(state.fogTier);
  state.ship.vx += Math.cos(state.ship.angle + Math.PI / 2) * push * dt * 0.1;
  state.ship.vy += Math.sin(state.ship.angle + Math.PI / 2) * push * dt * 0.1;
  state.ship.x += state.ship.vx * dt;
  state.ship.y += state.ship.vy * dt;
}

export function driftSpeed(state) {
  return Math.hypot(state.ship.vx, state.ship.vy);
}

export function isDrifting(state) {
  return state.oil <= 0 && driftSpeed(state) > 5;
}
