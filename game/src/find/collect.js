// Collecting: flying into a glint banks its value into the hold and
// raises the chain by one. The hold caps at 10 finds — a full hold is a
// louder gamble, not a bigger wallet.
import { AUDIT } from '../config.js';
import { makeFind } from './values.js';
import { nextChain } from '../chain/multiplier.js';
import { recordFind } from '../chain/history.js';

export function collectFind(state, name, kind) {
  if (state.hold.length >= AUDIT.holdMax) return null;
  const find = makeFind(name, kind, state.chain, state.fogTier);
  state.hold.push(find);
  state.holdValue += find.value;
  state.sites += 1;
  state.chain = nextChain(state.chain);
  state.bestChain = Math.max(state.bestChain, state.chain);
  recordFind(state, find);
  return find;
}

export function collectGlint(state, glint) {
  return collectFind(state, glint.kind === 'cache' ? 'Cache' : 'Glint', glint.kind);
}

export function holdFull(state) {
  return state.hold.length >= AUDIT.holdMax;
}
