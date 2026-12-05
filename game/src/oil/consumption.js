// Oil consumption: thrust burns 1 oil per second, modified by the engine
// refit line. Engine T2 (Twin) cuts thrust oil by 30%, which is why the
// audited run could reach chain x6 on 66 oil.
import { AUDIT } from '../config.js';

export function thrustOilRate(state) {
  const engineTier = refitEngineTier(state);
  const cut = [0, 0.15, 0.3, 0.5][engineTier] || 0;
  return AUDIT.oilPerSecond * (1 - cut);
}

export function oilPerSecond(state) {
  return thrustOilRate(state);
}

export function secondsOfThrustLeft(state) {
  const rate = thrustOilRate(state);
  if (rate <= 0) return Infinity;
  return state.oil / rate;
}

// Read from the refit state without importing the whole shop.
function refitEngineTier(state) {
  return (state.refits && state.refits.engine) || 0;
}
