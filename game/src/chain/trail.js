// Chain trail: one golden link per chain level streaming behind the ship.
// The chain is drawn, not just counted — the player sees the gamble grow.
export function chainLinkCount(chain) {
  return Math.min(8, Math.max(1, chain));
}

export function linkPositions(ship, chain, time) {
  const count = chainLinkCount(chain);
  const pts = [];
  const spacing = 28;
  const wobble = Math.sin(time * 2.2) * 3;
  for (let i = 0; i < count; i++) {
    const back = (i + 1) * spacing;
    const x = ship.x - Math.cos(ship.angle) * back - Math.sin(ship.angle) * wobble * (i / count);
    const y = ship.y - Math.sin(ship.angle) * back + Math.cos(ship.angle) * wobble * (i / count);
    pts.push({ x, y, r: 11 - i * 0.6 });
  }
  return pts;
}

export function linkColor(i, chain) {
  if (chain >= 7) return i < 2 ? '#F08A5C' : '#F5B942';
  return '#F5B942';
}
