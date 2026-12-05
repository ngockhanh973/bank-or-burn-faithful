// Burn FX: the warp flash when a jump spends charts. A short gold ring
// bursts from the ship and the spent charts fly off as embers — the cost
// is visible, not just a number ticking down.
export function createBurnFx() {
  return { active: false, t: 0, count: 0, x: 0, y: 0 };
}

export function triggerBurnFx(fx, ship, count) {
  fx.active = true;
  fx.t = 0;
  fx.count = count;
  fx.x = ship.x;
  fx.y = ship.y;
}

export function updateBurnFx(fx, dt) {
  if (!fx.active) return;
  fx.t += dt;
  if (fx.t > 0.9) fx.active = false;
}

export function burnFxAlpha(fx) {
  if (!fx.active) return 0;
  return Math.max(0, 1 - fx.t / 0.9);
}

// Burn trail: when a chart is burned to jump, the spent chart leaves a
// trail of amber embers along the jump arc. The embers are the price,
// drawn so the player sees what a jump costs.
export function burnTrail(x0, y0, x1, y1, steps) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const arc = Math.sin(t * Math.PI) * 60;
    pts.push({
      x: x0 + (x1 - x0) * t,
      y: y0 + (y1 - y0) * t - arc,
      color: i % 3 === 0 ? '#F5B942' : '#E4572E',
      r: 3 + (1 - t) * 3,
    });
  }
  return pts;
}

export function burnCostLine(route) {
  return `BURN ${route.burn} CHART${route.burn === 1 ? '' : 'S'} — ${route.name.toUpperCase()} · ${route.gross >= 0 ? '+' : ''}${route.gross} GROSS`;
}
