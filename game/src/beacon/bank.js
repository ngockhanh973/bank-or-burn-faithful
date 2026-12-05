// Banking: the hold becomes the bank. Banked charts are safe forever —
// a strand can never take them. Banking resets the chain to x1, which is
// why every bank is a decision to stop climbing.
import { resetChain } from '../chain/multiplier.js';

export function bankHold(state) {
  const amount = state.holdValue;
  state.banked += amount;
  state.bestSingleBank = Math.max(state.bestSingleBank, amount);
  state.timeline.push({ sol: state.sol, label: 'banked', gain: amount, total: state.banked });
  state.hold = [];
  state.holdValue = 0;
  state.chain = resetChain();
  state.docked = false;
  if (state.banked >= state.bankTarget) state.won = true;
  return amount;
}

export function bankedLabel(state) {
  return `BANKED ${state.banked.toLocaleString('en-US')}/${state.bankTarget.toLocaleString('en-US')}`;
}

export function bankProgress(state) {
  return Math.min(1, state.banked / state.bankTarget);
}

export function chartsToWin(state) {
  return Math.max(0, state.bankTarget - state.banked);
}
