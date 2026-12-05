// Fog colours: every tier has its own tint so the player reads depth by
// colour alone. Shallow is teal-green, hard fog is amber, engulfing is
// coral — the same coral as the wall's edge.
export const TIER_COLORS = {
  1: { fill: 'rgba(46,139,139,0.16)', edge: '#2E8B8B' },
  2: { fill: 'rgba(38,120,110,0.20)', edge: '#3A9E8A' },
  3: { fill: 'rgba(120,110,60,0.24)', edge: '#C9A227' },
  4: { fill: 'rgba(200,120,50,0.26)', edge: '#F08A5C' },
  5: { fill: 'rgba(228,87,46,0.30)', edge: '#E4572E' },
};

export function tierFill(tier) {
  return (TIER_COLORS[Math.min(5, Math.max(1, tier))] || TIER_COLORS[1]).fill;
}

export function tierEdge(tier) {
  return (TIER_COLORS[Math.min(5, Math.max(1, tier))] || TIER_COLORS[1]).edge;
}

export function wallGradientColors() {
  return { inner: 'rgba(228,87,46,0.55)', mid: 'rgba(228,87,46,0.22)', outer: 'rgba(228,87,46,0.0)' };
}
