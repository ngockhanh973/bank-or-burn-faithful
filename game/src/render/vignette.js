// Vignette: the darkened frame edges that focus the eye on the middle of
// the scene. Subtle — the corners go darker, the middle stays lit, and
// the gold HUD never competes with it.
export function paintVignette(ctx, w, h, strength) {
  const s = strength == null ? 0.32 : strength;
  const g = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.42, w / 2, h / 2, Math.max(w, h) * 0.75);
  g.addColorStop(0, 'rgba(4,10,14,0)');
  g.addColorStop(1, `rgba(4,10,14,${s})`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
}
