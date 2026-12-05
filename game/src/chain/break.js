// Chain break: what a strand costs. Oil 0 with an unbanked hold breaks
// the chain and wipes the hold — the whole gamble, gone in one line.
import { AUDIT } from '../config.js';
import { resetChain } from './multiplier.js';

export function strandCost(state) {
  return state.holdValue;
}

export function applyStrand(state) {
  const lost = state.holdValue;
  state.hold = [];
  state.holdValue = 0;
  state.chain = resetChain();
  state.stranded = true;
  state.strands += 1;
  state.strandLossTotal += lost;
  state.timeline.push({ sol: state.sol, label: 'stranded', gain: -lost, total: state.banked });
  return lost;
}

export function canStrand(state) {
  return state.oil <= 0 && state.holdValue > 0 && !state.stranded;
}

export function strandHeadline(state) {
  return `STRANDED AT CHAIN x${Math.max(1, state.bestChain)} — ${AUDIT.strandLoss} CHARTS LOST`;
}
