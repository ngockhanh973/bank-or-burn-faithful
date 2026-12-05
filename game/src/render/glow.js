// Glow: the one radial-gradient helper every light in the game uses —
// lantern, beacon, glint, fog wall edge. One function, so every light
// in the game has the same warm falloff.
export function paintGlow(ctx, x, y, radius, rgb, peak) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
  g.addColorStop(0, `rgba(${rgb},${peak})`);
  g.addColorStop(0.55, `rgba(${rgb},${peak * 0.35})`);
  g.addColorStop(1, `rgba(${rgb},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}

export function goldGlow(ctx, x, y, radius, peak) {
  paintGlow(ctx, x, y, radius, '245,185,66', peak == null ? 0.5 : peak);
}

export function tealGlow(ctx, x, y, radius, peak) {
  paintGlow(ctx, x, y, radius, '46,139,139', peak == null ? 0.4 : peak);
}
