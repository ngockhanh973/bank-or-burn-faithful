// Buttons: the two big dilemma buttons and the generic gold/teal button
// shapes. A button is a decision with a price on it — the label always
// carries the number.
import { drawPanel } from './panel.js';

export function paintGoldButton(ctx, x, y, w, h, label, sub) {
  drawPanel(ctx, x, y, w, h, { fill: '#F5B942', borderColor: '#F2E8D5', radius: 8 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#12262A';
  ctx.fillText(label, x + w / 2, y + h / 2 + (sub ? -2 : 5));
  if (sub) {
    ctx.font = '12px Georgia, serif';
    ctx.fillText(sub, x + w / 2, y + h / 2 + 16);
  }
  ctx.restore();
}

export function paintTealButton(ctx, x, y, w, h, label, sub) {
  drawPanel(ctx, x, y, w, h, { fill: '#0E3A3A', borderColor: '#7ED491', radius: 8 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#7ED491';
  ctx.fillText(label, x + w / 2, y + h / 2 + (sub ? -2 : 5));
  if (sub) {
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = '#F2E8D5';
    ctx.fillText(sub, x + w / 2, y + h / 2 + 16);
  }
  ctx.restore();
}

export function paintDilemmaButtons(ctx, state) {
  paintGoldButton(ctx, 820, 622, 440, 40, `BANK NOW (+${state.holdValue} SAFE)`, 'SAFE DEPOSIT · CHAIN RESETS x1');
  paintTealButton(ctx, 820, 670, 440, 40, `PUSH ON (CHAIN x${Math.min(8, state.chain + 1)})`, 'NEXT FIND PAYS — BUT A STRAND LOSES ALL');
}
