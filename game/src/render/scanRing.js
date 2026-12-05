// Scan ring: the lantern ping expanding from the ship when Space is
// pressed. A gold ring with a fading trail — the eye follows it out to
// the glint it just lit.
export function paintScanRing(ctx, ping) {
  if (!ping.active) return;
  const alpha = Math.max(0, 1 - ping.t / 1.1);
  ctx.save();
  ctx.strokeStyle = `rgba(245,185,66,${alpha})`;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(ping.x || 0, ping.y || 0, ping.radius, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = `rgba(245,185,66,${alpha * 0.4})`;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.arc(ping.x || 0, ping.y || 0, ping.radius * 0.85, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}
