// Refit effects: what each installed tier actually does to the numbers.
// The shop sells promises; this module keeps them.
export function engineOilCut(state) {
  return [0, 0.15, 0.3, 0.5][(state.refits && state.refits.engine) || 0];
}

export function tankBonus(state) {
  return [0, 20, 40, 60][(state.refits && state.refits.tank) || 0];
}

export function scannerBonus(state) {
  return [0, 25, 50, 100][(state.refits && state.refits.scanner) || 0];
}

export function hullDriftCut(state) {
  return [0, 0.2, 0.4, 0.6][(state.refits && state.refits.hull) || 0];
}

export function effectiveOilMax(state) {
  return state.oilMax + tankBonus(state);
}

export function effectsSummary(state) {
  const parts = [];
  if (engineOilCut(state) > 0) parts.push(`thrust oil -${Math.round(engineOilCut(state) * 100)}%`);
  if (tankBonus(state) > 0) parts.push(`max oil +${tankBonus(state)}`);
  if (scannerBonus(state) > 0) parts.push(`scan +${scannerBonus(state)}%`);
  if (hullDriftCut(state) > 0) parts.push(`drift -${Math.round(hullDriftCut(state) * 100)}%`);
  return parts.join(' · ') || 'NO REFITS INSTALLED';
}
