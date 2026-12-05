// Oil tank: 100 max, drained by thrust, refilled at beacons. Oil 0 means
// drift only — no thrust, no escape — which is how strands happen.
import { AUDIT } from '../config.js';

export function oilRatio(state) {
  return state.oil / state.oilMax;
}

export function oilLabel(state) {
  return `${Math.floor(state.oil)}/${state.oilMax}`;
}

export function isDry(state) {
  return state.oil <= 0;
}

export function isLow(state) {
  return state.oil < 22;
}

export function lowOilWarning(state) {
  if (isDry(state)) return 'TANK DRY — DRIFT ONLY';
  if (isLow(state)) return 'OIL LOW — BANK OR REFUEL';
  return '';
}

export function maxOil(state) {
  return state.oilMax;
}
