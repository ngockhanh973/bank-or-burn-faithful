// Ileen Voss, Navigator — "Fears the Dark". She reads the fog front like
// a tide table and says so, plainly. When she tells the player to bank,
// it is because she has watched the dark take the last runner.
export const ILEEN = {
  id: 'ileen',
  name: 'ILEEN VOSS',
  role: 'Navigator',
  trait: 'Fears the Dark',
};

export function ileenFogCall(tier) {
  if (tier >= 5) return 'ILEEN: "Tier 5. I can feel it on the hull. Bank now."';
  if (tier >= 4) return 'ILEEN: "Tier 4 ahead. The dark is close enough to count."';
  return 'ILEEN: "Fog is thin here. Keep the chain climbing."';
}

export function ileenBankCall(holdValue) {
  return `ILEEN: "Bank the ${holdValue}. I do not want to watch another hold die."`;
}
