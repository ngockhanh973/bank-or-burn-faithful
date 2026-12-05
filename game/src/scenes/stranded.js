// Stranded scene (shot 3): the fail shot. The coral fog wall has eaten
// half the frame, the ship drifts with oil 0, the chain hangs broken at
// x7, and the cream diagnostic panel names what broke, at what load, and
// how to fix it. The failure is legible in one glance.
import { paintBackground } from '../render/background.js';
import { paintLavaWorld } from '../render/planet.js';
import { paintFogWall } from '../render/fogRender.js';
import { paintShip } from '../render/shipDraw.js';
import { paintBrokenBadge } from '../render/chainDraw.js';
import { drawPanel, drawCreamPanel } from '../ui/panel.js';
import { diagnosticPanel } from '../diagnostic/diagnosticRender.js';
import { formatClock } from '../core/clock.js';
import { VIEW_W, VIEW_H } from '../config.js';

export function paintStranded(ctx, state, time) {
  const t = time == null ? 1.7 : time;
  paintBackground(ctx, state.seed, t);
  // The wall has swallowed half the frame: one broad engulfing mass.
  paintFogWall(ctx, { ...state, sol: 6 }, t);
  // Pyre Caldera, the lava world where the strand happened.
  paintLavaWorld(ctx, 1060, 288, 88, t);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('PYRE CALDERA · FOG T5 (x2.00)', 1000, 396);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#D8CBAF';
  ctx.fillText('Volcanic Magma World', 1000, 414);
  ctx.restore();
  // A lone cache, unreachable now.
  ctx.save();
  ctx.globalAlpha = 0.7 + Math.sin(t * 3) * 0.2;
  ctx.fillStyle = '#7ED491';
  ctx.beginPath();
  ctx.moveTo(770, 330);
  ctx.lineTo(782, 345);
  ctx.lineTo(770, 360);
  ctx.lineTo(758, 345);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#7ED491';
  ctx.fillText('CACHE +36', 770, 382);
  ctx.restore();
  // Top strip.
  drawPanel(ctx, 130, 18, 1020, 44, { borderColor: '#E4572E' });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(`OIL 0/100 · HOLD 0/10 · BANKED ${state.banked.toLocaleString('en-US')}/1,000 · SOL 4/6 · LONG DARK IN ${formatClock(state.longDarkSec)}`, 640, 46);
  ctx.restore();
  // Headline.
  drawPanel(ctx, 140, 78, 1000, 76, { fill: '#A03A28', borderColor: '#F2E8D5', borderWidth: 2.5 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText('STRANDED AT CHAIN x7 — 369 CHARTS LOST', 640, 128);
  ctx.restore();
  // The drifting ship, chain broken — links scattered behind her.
  paintShip(ctx, state, t);
  paintBrokenBadge(ctx, state);
  ctx.save();
  ctx.strokeStyle = '#8A7A5A';
  ctx.lineWidth = 4;
  const scattered = [
    [430, 400, 0.4], [400, 372, -0.5], [452, 428, 0.2], [378, 410, 0.9],
  ];
  for (const [sx, sy, rot] of scattered) {
    ctx.beginPath();
    ctx.ellipse(sx, sy, 11, 7, rot, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  const wallTag = 'FOG WALL — ENGULFING';
  const tagW = ctx.measureText(wallTag).width;
  ctx.fillStyle = 'rgba(8,24,28,0.88)';
  ctx.strokeStyle = '#E4572E';
  ctx.lineWidth = 1.5;
  ctx.fillRect(480, 222, tagW + 24, 28);
  ctx.strokeRect(480, 222, tagW + 24, 28);
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(wallTag, 492, 241);
  ctx.restore();
  // Diagnostic panel.
  const panel = diagnosticPanel();
  drawCreamPanel(ctx, panel.x, panel.y, panel.w, 190);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#C0392B';
  ctx.fillText(panel.headline, panel.x + 22, panel.y + 26);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#12262A';
  ctx.fillText('JUMPED 5 SYSTEMS ON 12 OIL — RAN DRY IN FOG TIER 5', panel.x + 22, panel.y + 52);
  ctx.font = '13px Georgia, serif';
  panel.lines.slice(1).forEach((line, i) => {
    ctx.fillText(line, panel.x + 22, panel.y + 76 + i * 20);
  });
  // Fix bar.
  drawPanel(ctx, panel.x + 22, panel.y + 148, panel.w - 44, 32, { fill: '#0E3A3A', borderColor: '#0E3A3A', radius: 6 });
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(panel.fix, panel.x + 36, panel.y + 169);
  ctx.restore();
  // Buttons.
  drawPanel(ctx, 300, 648, 330, 48, { fill: '#F5B942', borderColor: '#F2E8D5', radius: 8 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#12262A';
  ctx.fillText('[F] TOW TO NEAREST BEACON (CONTINUE)', 465, 678);
  ctx.restore();
  drawPanel(ctx, 650, 648, 330, 48, { fill: '#E4572E', borderColor: '#F2E8D5', radius: 8 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText('[R] NEW RUN', 815, 678);
  ctx.restore();
}
