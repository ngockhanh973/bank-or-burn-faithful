// Orbit rings: the thin gold chart circles that tie the flight scene
// together — the beacon's orbit, the system's ring, the faint survey
// arcs. They are the map's skeleton, drawn faint so the scene breathes.
export function paintOrbitRings(ctx, cx, cy, radii, color) {
  ctx.save();
  ctx.strokeStyle = color || 'rgba(245,185,66,0.16)';
  ctx.lineWidth = 1.5;
  for (const r of radii) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, r, r * 0.42, -0.25, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintChartCircles(ctx, cx, cy) {
  paintOrbitRings(ctx, cx, cy, [150, 240, 330], 'rgba(242,232,213,0.10)');
}
