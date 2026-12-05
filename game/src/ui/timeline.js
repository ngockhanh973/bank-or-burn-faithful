// Timeline: the sol 1–6 arc across the debrief — six dots on a line, each
// with its gain and running total. Sol 4 is the strand: -369, total
// carried forward at 746. The arc is the run's story in numbers.
import { drawPanel } from './panel.js';
import { arcData, arcLabel } from '../storm/arcData.js';

export function paintTimeline(ctx, state) {
  const data = state.timeline && state.timeline.length === 6 ? state.timeline : arcData();
  drawPanel(ctx, 70, 268, 1140, 138, { borderColor: '#2E8B8B' });
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('VOYAGE TIMELINE — SOL 1 TO SOL 6 (THE LONG DARK ARC)', 92, 292);
  // The line.
  ctx.strokeStyle = '#F5B942';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 330);
  ctx.lineTo(1130, 330);
  ctx.stroke();
  data.forEach((t, i) => {
    const x = 150 + i * 196;
    const stranded = t.label === 'stranded';
    const isWin = t.sol === 6 && t.total >= 1000;
    ctx.fillStyle = stranded || isWin ? '#E4572E' : '#F5B942';
    ctx.beginPath();
    ctx.arc(x, 330, 11, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#F2E8D5';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(`SOL ${t.sol}`, x, 312);
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillStyle = stranded ? '#F08A5C' : '#F2E8D5';
    const gainLabel = t.sol === 6 && t.total >= 1000 ? `${arcLabel(t)} (WIN)` : arcLabel(t);
    ctx.fillText(gainLabel, x, 360);
    ctx.font = '12px Georgia, serif';
    ctx.fillStyle = '#7ED491';
    ctx.fillText(`Total ${t.total.toLocaleString('en-US')}`, x, 380);
  });
  ctx.restore();
}
