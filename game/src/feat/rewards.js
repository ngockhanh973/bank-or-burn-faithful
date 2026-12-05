// Feat rewards: there are none, on purpose. A feat pays in recognition —
// a toast and a counter tick. The audit proved that paying banked charts
// for feats created income the timeline could not account for, so the
// reward for every feat is exactly zero charts. This file exists to say
// so in code, where nobody can quietly re-add it.
export function featReward() {
  return 0;
}

export function featRewardLabel() {
  return 'RECOGNITION ONLY — NO BANKED CHARTS';
}
