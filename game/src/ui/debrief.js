// Debrief painter: the victory screen — headline, seven stat tiles, the
// sol timeline, the postmortem, the rival board and the BURN → CHAIN →
// BANK guide. The whole run, in one screen, with every number real.
import { drawPanel, drawCreamPanel } from './panel.js';
import { paintStatsRow } from './statsRow.js';
import { paintTimeline } from './timeline.js';
import { postmortemLines, postmortemHeadline } from '../diagnostic/postmortem.js';
import { rivalBoard } from '../rival/board.js';
import { gradeLabel } from '../diagnostic/grade.js';
import { AUDIT } from '../config.js';

export function paintDebrief(ctx, state) {
  // Headline.
  drawPanel(ctx, 70, 22, 1140, 96, { borderColor: '#F5B942', borderWidth: 2.5 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 42px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(`CHARTMASTER — ${state.banked.toLocaleString('en-US')} CHARTS BANKED`, 640, 74);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(`LV "PALE LANTERN" · ${gradeLabel(state.banked)} · NEW BEST`, 640, 102);
  ctx.restore();
  paintStatsRow(ctx, state);
  paintTimeline(ctx, state);
  // Postmortem.
  drawCreamPanel(ctx, 70, 420, 1140, 128);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#C0392B';
  ctx.fillText(postmortemHeadline(), 92, 446);
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#12262A';
  const lines = postmortemLines();
  ctx.fillText(lines[0], 92, 470);
  ctx.font = '13px Georgia, serif';
  ctx.fillText(lines[1], 92, 492);
  ctx.fillText(lines[2], 92, 512);
  ctx.restore();
  // Rival board, middle of the bottom row.
  const board = rivalBoard(state);
  drawPanel(ctx, 690, 566, 300, 130, { borderColor: '#2E8B8B' });
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('RIVAL BOARD — FINAL', 712, 590);
  ctx.font = '14px Georgia, serif';
  board.forEach((row, i) => {
    ctx.fillStyle = row.name === 'YOU' ? '#F5B942' : '#F2E8D5';
    ctx.fillText(`${row.rank}. ${row.name} — ${row.banked.toLocaleString('en-US')}`, 712, 614 + i * 20);
  });
  ctx.restore();
  // Guide: BURN -> CHAIN -> BANK.
  drawPanel(ctx, 70, 566, 600, 130, { borderColor: '#F5B942' });
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 17px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('1. BURN', 96, 610);
  ctx.fillText('2. CHAIN', 300, 610);
  ctx.fillText('3. BANK', 480, 610);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText('Spend 1-3 charts to jump far', 96, 636);
  ctx.fillText('Multiply finds x2 -> x8', 300, 636);
  ctx.fillText('Dock at beacon to lock 1,000', 480, 636);
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#7ED491';
  ctx.fillText('NEXT RUN: BANK AT x5 WHEN OIL <20', 96, 668);
  ctx.restore();
  // New voyage button, right block of the bottom row.
  drawPanel(ctx, 1010, 566, 200, 130, { fill: '#F5B942', borderColor: '#F2E8D5', radius: 8 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#12262A';
  ctx.fillText('NEW VOYAGE [R]', 1110, 622);
  ctx.font = '11px Georgia, serif';
  ctx.fillText('PLAY AGAIN', 1110, 644);
  ctx.fillText(`BEAT ${state.banked.toLocaleString('en-US')} CHARTS`, 1110, 662);
  ctx.restore();
}
