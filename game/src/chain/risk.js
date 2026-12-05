// Risk read: how much of the run is riding on the current chain. The
// higher the hold and the lower the oil, the hotter the risk reads.
import { AUDIT } from '../config.js';

export function riskLevel(state) {
  const holdRatio = state.holdValue / AUDIT.bankTarget;
  const oilRatio = state.oil / state.oilMax;
  if (state.holdValue >= 350 && oilRatio < 0.25) return 'CRITICAL';
  if (state.holdValue >= 250 || oilRatio < 0.2) return 'HIGH';
  if (state.holdValue >= 120) return 'WARM';
  return 'LOW';
}

export function riskColor(level) {
  switch (level) {
    case 'CRITICAL':
      return '#E4572E';
    case 'HIGH':
      return '#F08A5C';
    case 'WARM':
      return '#F5B942';
    default:
      return '#7ED491';
  }
}

export function riskLine(state) {
  const level = riskLevel(state);
  if (level === 'CRITICAL') return `RISK ${level} — LAST RUNNER DIED AT x7`;
  if (level === 'HIGH') return `RISK ${level} — BANK BEFORE THE RIM`;
  return `RISK ${level}`;
}

export function holdRatio(state) {
  return state.holdValue / AUDIT.bankTarget;
}
