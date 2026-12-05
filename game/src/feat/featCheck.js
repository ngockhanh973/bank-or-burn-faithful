// Feat checks: the conditions that earn feats during a run. Each check is
// one line of game truth — first bank, first x4, first strand survived —
// and each can only fire once per run.
export function checkFeats(state, earned) {
  const out = [];
  const grant = (name) => {
    if (!earned.has(name)) {
      earned.add(name);
      out.push(name);
    }
  };
  if (state.banked > 0) grant('First Bank');
  if (state.bestChain >= 4) grant('First Chain x4');
  if (state.bestChain >= 8) grant('First Chain x8');
  if (state.chartsBurned >= 1) grant('First Burn');
  if (state.strands >= 1) grant('First Strand');
  if (state.sites >= 50) grant('Fifty Sites');
  if (state.banked >= 1000) grant('Thousand Charts');
  if (state.banked >= 500) grant('Twenty Banks');
  if (state.sites >= 90) grant('Ninety Sites');
  if (state.hold && state.hold.length >= 10) grant('Full Hold');
  if (state.oil <= 0 && state.holdValue > 0) grant('Empty Tank');
  if (state.fogTier >= 5 && state.holdValue > 0) grant('Fog T5 Find');
  if (state.refitsOwned >= 1) grant('First Refit');
  if (state.refitsOwned >= 12) grant('Twelve Refits');
  if (state.chartsBurned >= 50) grant('Fifty Burns');
  if (state.sol >= 6 && state.banked >= 1000) grant('Sol 6 Finisher');
  if (state.strands === 0 && state.sol >= 6) grant('No-Strand Run');
  return out;
}
