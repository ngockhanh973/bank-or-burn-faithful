// Discovery log: bottom-left panel, five lines of real finds plus the
// story callout above them. Two lines carry crew voices — Yuki calls the
// bearing, Ileen reads the fog — inside this existing panel.
import { drawPanel } from './panel.js';
import { logWithCrew } from '../find/log.js';

export function paintLogPanel(ctx, state) {
  const x = 16;
  const y = 556;
  const w = 400;
  const h = 148;
  drawPanel(ctx, x, y, w, h, { borderColor: '#2E8B8B' });
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('DISCOVERY LOG', x + 14, y + 22);
  ctx.font = 'italic 12px Georgia, serif';
  ctx.fillStyle = '#D8CBAF';
  ctx.fillText('"The fog took the last runner at chain x7. — Don\'t be the next."', x + 14, y + 40);
  const lines = logWithCrew(state);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  lines.forEach((line, i) => {
    ctx.fillText(`· S4 ${line}`, x + 14, y + 62 + i * 17, w - 28);
  });
  ctx.restore();
}
