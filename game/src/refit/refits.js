// Refits: 12 upgrades in 4 lines x 3 tiers. Engine cuts thrust oil,
// Tank raises the oil cap, Scanner widens the find radius, Hull softens
// fog drift. Prices are 60 / 150 / 300 credits — a T3 costs a full loop.
export const REFIT_LINES = [
  {
    id: 'engine',
    name: 'ENGINE LINE',
    tiers: [
      { name: 'T1 Brass', desc: 'Thrust oil -15%', price: 60 },
      { name: 'T2 Twin', desc: 'Thrust oil -30%', price: 150 },
      { name: 'T3 Lantern', desc: 'Thrust oil -50%', price: 300 },
    ],
  },
  {
    id: 'tank',
    name: 'TANK LINE',
    tiers: [
      { name: 'T1 Saddle', desc: 'Max oil +20', price: 60 },
      { name: 'T2 Pressurized', desc: 'Max oil +40', price: 150 },
      { name: 'T3 Deep', desc: 'Max oil +60', price: 300 },
    ],
  },
  {
    id: 'scanner',
    name: 'SCANNER LINE',
    tiers: [
      { name: 'T1 Fresnel', desc: 'Scan radius +25%', price: 60 },
      { name: 'T2 Brass', desc: 'Scan radius +50%', price: 150 },
      { name: 'T3 Shoal', desc: 'Scan radius +100%', price: 300 },
    ],
  },
  {
    id: 'hull',
    name: 'HULL LINE',
    tiers: [
      { name: 'T1 Keel', desc: 'Fog drift -20%', price: 60 },
      { name: 'T2 Baffle', desc: 'Fog drift -40%', price: 150 },
      { name: 'T3 Stormcut', desc: 'Fog drift -60%', price: 300 },
    ],
  },
];

export function refitCount() {
  return 12;
}

export function refitTier(state, lineId) {
  return (state.refits && state.refits[lineId]) || 0;
}

export function refitDef(lineId, tier) {
  const line = REFIT_LINES.find((l) => l.id === lineId);
  if (!line) return null;
  return line.tiers[tier - 1] || null;
}
