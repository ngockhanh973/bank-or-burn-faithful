// Glint painter: the live finds in the flight scene. A cache is a green
// diamond with a soft glow and a value label; a glint is a smaller gold
// one. They pulse — the pulse is the invitation to fly into them.
import { goldGlow, tealGlow } from './glow.js';

export function paintGlint(ctx, g) {
  ctx.save();
  if (g.kind === 'cache') tealGlow(ctx, g.x, g.y, 46, 0.35 * g.pulse);
  else goldGlow(ctx, g.x, g.y, 36, 0.35 * g.pulse);
  ctx.globalAlpha = g.pulse;
  ctx.fillStyle = g.kind === 'cache' ? '#7ED491' : '#F7D774';
  ctx.beginPath();
  ctx.moveTo(g.x, g.y - g.r);
  ctx.lineTo(g.x + g.r * 0.85, g.y);
  ctx.lineTo(g.x, g.y + g.r);
  ctx.lineTo(g.x - g.r * 0.85, g.y);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#F2E8D5';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = g.kind === 'cache' ? '#7ED491' : '#F7D774';
  ctx.fillText(g.label, g.x, g.y + 34);
  ctx.restore();
}

export function paintGlints(ctx, glints) {
  for (const g of glints) paintGlint(ctx, g);
}

export function glintGlowColor(kind) {
  return kind === 'cache' ? '126,212,145' : '247,215,116';
}
