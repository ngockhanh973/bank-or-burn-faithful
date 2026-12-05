// Toast painter: the small gold banner that slides in when a feat lands
// or a find is made. One line, centered near the top of the scene, gone
// in two seconds. It never blocks input and never stays.
import { drawPanel } from './panel.js';

export function paintToast(ctx, toast) {
  if (!toast || !toast.active) return;
  const alpha = toast.t < 0.3 ? toast.t / 0.3 : toast.t > 1.9 ? Math.max(0, (2.4 - toast.t) / 0.5) : 1;
  const text = toast.text || '';
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = 'bold 15px Georgia, serif';
  const w = ctx.measureText(text).width + 44;
  const x = 640 - w / 2;
  const y = 200;
  drawPanel(ctx, x, y, w, 40, { fill: 'rgba(8,24,28,0.92)', borderColor: '#F5B942', radius: 8 });
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(text, 640, y + 26);
  ctx.restore();
}

export function paintDiscoveryToast(ctx, text, t) {
  const toast = { active: true, t: t || 0, text };
  paintToast(ctx, toast);
}
