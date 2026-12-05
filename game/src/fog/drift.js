// Fog drift: the slow sideways shove inside fog banks. Stronger in deep
// fog, weaker with a hull refit. Drift is why a straight line to a glint
// in T5 is never quite straight.
import { driftStrength } from './tiers.js';

export function fogDriftVector(state, time) {
  const strength = driftStrength(state.fogTier);
  const hullTier = (state.refits && state.refits.hull) || 0;
  const cut = [0, 0.2, 0.4, 0.6][hullTier] || 0;
  const s = strength * (1 - cut);
  return {
    x: Math.sin(time * 0.5) * s * 8,
    y: Math.cos(time * 0.37) * s * 8,
  };
}

export function applyFogDrift(state, dt, time) {
  const v = fogDriftVector(state, time);
  state.ship.x += v.x * dt;
  state.ship.y += v.y * dt;
}
