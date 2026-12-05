// Fog painter: the three drifting banks and the coral wall. The wall is
// drawn as a filled shape with a glowing coral edge — the threat the
// player sees, not a number they read.
import { wallEdgePoints, banksForFrame } from '../fog/renderFog.js';
import { wallGradientColors } from '../fog/fogColors.js';
import { VIEW_W, VIEW_H } from '../config.js';

export function paintFogBanks(ctx, seed, time) {
  const banks = banksForFrame(seed, time, VIEW_W);
  for (const b of banks) {
    const g = ctx.createRadialGradient(b.drawX, b.y, 0, b.drawX, b.y, b.rx);
    g.addColorStop(0, `rgba(${b.tint},${b.alpha})`);
    g.addColorStop(1, `rgba(${b.tint},0)`);
    ctx.fillStyle = g;
    ctx.save();
    ctx.translate(b.drawX, b.y);
    ctx.scale(1, b.ry / b.rx);
    ctx.translate(-b.drawX, -b.y);
    ctx.fillRect(b.drawX - b.rx, b.y - b.rx, b.rx * 2, b.rx * 2);
    ctx.restore();
  }
}

export function paintFogWall(ctx, state, time) {
  const pts = wallEdgePoints(state, time, 24);
  if (pts.length < 2) return;
  const colors = wallGradientColors();
  // The fog mass itself: a broad dark bank filling the frame left of the edge.
  const mass = ctx.createLinearGradient(0, 0, pts[0].x + 200, 0);
  mass.addColorStop(0, 'rgba(24,14,12,0.72)');
  mass.addColorStop(0.7, 'rgba(60,30,22,0.38)');
  mass.addColorStop(1, 'rgba(60,30,22,0)');
  ctx.fillStyle = mass;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.lineTo(0, VIEW_H);
  ctx.closePath();
  ctx.fill();
  const grad = ctx.createLinearGradient(pts[0].x + 420, 0, pts[0].x, 0);
  grad.addColorStop(0, colors.inner);
  grad.addColorStop(0.55, colors.mid);
  grad.addColorStop(1, colors.outer);
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.lineTo(0, VIEW_H);
  ctx.closePath();
  ctx.fill();
  // The glowing coral edge.
  ctx.strokeStyle = '#E4572E';
  ctx.lineWidth = 3;
  ctx.shadowColor = '#E4572E';
  ctx.shadowBlur = 18;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (const p of pts) ctx.lineTo(p.x, p.y);
  ctx.stroke();
  ctx.shadowBlur = 0;
}
