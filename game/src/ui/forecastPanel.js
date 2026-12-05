// Forecast panel: the cream strip at the bottom of the decision screen.
// Fog front, next doom, storm note, beacons lit, the rival line, the crew
// line and the skip-to-dawn line — the whole future, in one strip.
import { drawCreamPanel } from './panel.js';
import { forecastLines } from '../diagnostic/forecast.js';

export function paintForecastPanel(ctx, state) {
  const x = 16;
  const y = 636;
  const w = 440;
  const h = 68;
  drawCreamPanel(ctx, x, y, w, h);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 12px Georgia, serif';
  ctx.fillStyle = '#C0392B';
  ctx.fillText('FOG FORECAST · 6/6 BEACONS LIT', x + 12, y + 18);
  ctx.font = '12px Georgia, serif';
  ctx.fillStyle = '#12262A';
  const lines = forecastLines(state);
  ctx.fillText(lines[1], x + 12, y + 34);
  ctx.fillText('EVACUATE OUTER VERGE NOW (+2 CHARTS BURN TO DRIFTSPIRE)', x + 12, y + 50);
  ctx.restore();
}

export function paintForecastStripFull(ctx, state) {
  // Full-width variant used by the decision scene's bottom strip: all
  // forecast lines, including rival, crew and skip.
  const lines = forecastLines(state);
  const x = 16;
  const y = 636;
  const w = 440;
  const h = 68;
  drawCreamPanel(ctx, x, y, w, h);
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.fillStyle = '#C0392B';
  ctx.fillText(lines[0], x + 12, y + 16);
  ctx.font = '11px Georgia, serif';
  ctx.fillStyle = '#12262A';
  ctx.fillText(lines[1], x + 12, y + 30);
  ctx.fillText(lines[6], x + 12, y + 44);
  ctx.fillText(lines[8], x + 12, y + 58);
  ctx.restore();
}
