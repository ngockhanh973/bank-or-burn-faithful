// Decision scene (shot 2): the star chart and route planner. Left: the
// fog-shoal chart with 24 systems, fog tiers and the front line. Middle:
// three priced routes. Right: the refit bay with oil shop and the two big
// dilemma buttons. Bottom left: the forecast strip — rival line, crew
// line, skip-to-dawn line included.
import { drawPanel, drawCreamPanel } from '../ui/panel.js';
import { paintRouteCards } from '../ui/routeCards.js';
import { paintRefitBay } from '../ui/refitUi.js';
import { paintForecastStripFull } from '../ui/forecastPanel.js';
import { formatClock } from '../core/clock.js';
import { buildSystems } from '../find/systems.js';
import { tierColor } from '../fog/tiers.js';
import { VIEW_W, VIEW_H } from '../config.js';

export function paintDecision(ctx, state) {
  // Dark chart-room background.
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#0B2024');
  g.addColorStop(1, '#06121A');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  // Header.
  drawPanel(ctx, 16, 10, 1248, 52, { borderColor: '#F5B942' });
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 16px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('STAR CHART & ROUTE PLANNER — BRINEGATE', 34, 42);
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(`CHAIN x${state.chain} · WORTH +${state.holdValue} · BANKED ${state.banked.toLocaleString('en-US')}/1,000 · CR ${state.credits} · OIL ${Math.floor(state.oil)}/100 · ${formatClock(state.longDarkSec)}`, 480, 42);
  ctx.restore();
  drawPanel(ctx, 1120, 18, 120, 36, { fill: '#155E5E', borderColor: '#7ED491', radius: 6 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#7ED491';
  ctx.fillText('FLY [M]', 1180, 42);
  ctx.restore();
  paintStarChart(ctx, state);
  paintRouteCards(ctx, state);
  paintRefitBay(ctx, state);
  paintForecastStripFull(ctx, state);
}

function paintStarChart(ctx, state) {
  const x = 16;
  const y = 74;
  const w = 430;
  const h = 548;
  drawPanel(ctx, x, y, w, h, { borderColor: '#F5B942' });
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('FOG-SHOAL STAR CHART — 24 SYSTEMS · 96 SITES', x + 12, y + 24);
  ctx.restore();
  const systems = buildSystems(state.seed);
  // Constellation lines between neighbours.
  ctx.save();
  ctx.strokeStyle = 'rgba(242,232,213,0.18)';
  ctx.lineWidth = 1;
  for (let i = 0; i < systems.length; i++) {
    const a = systems[i];
    const b = systems[(i + 3) % systems.length];
    ctx.beginPath();
    ctx.moveTo(chartX(a, x, w), chartY(a, y, h));
    ctx.lineTo(chartX(b, x, w), chartY(b, y, h));
    ctx.stroke();
  }
  // Fog front dashed line.
  ctx.strokeStyle = '#E4572E';
  ctx.setLineDash([6, 6]);
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + 150, y + 20);
  ctx.lineTo(x + 150, y + h - 50);
  ctx.stroke();
  ctx.setLineDash([]);
  // Systems.
  for (const s of systems) {
    const cx = chartX(s, x, w);
    const cy = chartY(s, y, h);
    const isCurrent = s.name === state.system;
    const isBeacon = ['Brinegate', 'Driftspire', 'Tidedeep', 'Sablelight Verge', 'Velvetfall', 'Saltsplre Haven'].includes(s.name);
    if (isCurrent) {
      ctx.strokeStyle = '#F5B942';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 12, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = isBeacon ? '#F5B942' : tierColor(s.fogTier);
    ctx.beginPath();
    if (isBeacon) {
      ctx.moveTo(cx, cy - 7);
      ctx.lineTo(cx + 6, cy);
      ctx.lineTo(cx, cy + 7);
      ctx.lineTo(cx - 6, cy);
      ctx.closePath();
      ctx.fill();
    } else {
      ctx.arc(cx, cy, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    if (isCurrent || isBeacon) {
      ctx.font = 'bold 11px Georgia, serif';
      ctx.fillStyle = '#F2E8D5';
      ctx.textAlign = 'left';
      ctx.fillText(`${s.name} (${s.fogTier})`, cx + 10, cy + 4);
    }
  }
  ctx.restore();
  // Legend.
  ctx.save();
  ctx.font = '11px Georgia, serif';
  ctx.fillStyle = '#D8CBAF';
  ctx.textAlign = 'left';
  let lx = x + 12;
  for (let t = 1; t <= 5; t++) {
    ctx.fillStyle = tierColor(t);
    ctx.beginPath();
    ctx.arc(lx + 5, y + h - 26, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#D8CBAF';
    ctx.fillText(`T${t} x${[1.0, 1.25, 1.5, 1.75, 2.0][t - 1].toFixed(2)}`, lx + 14, y + h - 22);
    lx += 62;
  }
  ctx.fillStyle = '#F5B942';
  ctx.fillText('◆ Beacon', lx + 6, y + h - 22);
  ctx.restore();
}

function chartX(s, x, w) {
  return x + 30 + ((s.x - 60) / 1160) * (w - 60);
}

function chartY(s, y, h) {
  return y + 50 + ((s.y - 150) / 530) * (h - 100);
}
