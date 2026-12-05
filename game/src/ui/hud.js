// HUD: the flight scene's full overlay — top bar, decision banner, fog
// front label, discovery log, keys panel, world label. The HUD is the
// frame; the scene is the picture.
import { paintTopBar } from './topBar.js';
import { paintDecisionBanner } from './banner.js';
import { paintLogPanel } from './logPanel.js';
import { paintKeysPanel } from './keysPanel.js';
import { wallLabel } from '../fog/wall.js';
import { worldLabel } from '../entities/worldData.js';
import { siteFlavor } from '../find/siteNames.js';
import { gaugeColor, gaugeFill } from '../oil/gauge.js';

export function paintHud(ctx, state) {
  paintTopBar(ctx, state);
  paintDecisionBanner(ctx, state);
  // Fog front label, left edge.
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#F2E8D5';
  ctx.strokeStyle = '#E4572E';
  ctx.lineWidth = 1.5;
  const label = wallLabel(state);
  const tw = ctx.measureText(label).width;
  ctx.fillStyle = 'rgba(8,24,28,0.88)';
  ctx.fillRect(150, 222, tw + 24, 30);
  ctx.strokeRect(150, 222, tw + 24, 30);
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(label, 162, 242);
  ctx.restore();
  // World label, right side.
  ctx.save();
  ctx.textAlign = 'right';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('BRINEGATE · FOG T4 (x1.75)', 1210, 356);
  ctx.font = '13px Georgia, serif';
  ctx.fillStyle = '#D8CBAF';
  ctx.fillText(siteFlavor('Brinegate'), 1210, 376);
  ctx.restore();
  paintLogPanel(ctx, state);
  paintKeysPanel(ctx);
  paintOilGauge(ctx, state);
}

// The oil gauge: a thin bar under the top bar's oil pill, green to gold
// to coral. The number says how much oil is left; the bar says how fast
// the player should worry.
export function paintOilGauge(ctx, state) {
  const x = 510;
  const y = 100;
  const w = 130;
  const h = 6;
  ctx.save();
  ctx.fillStyle = 'rgba(8,24,28,0.88)';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = gaugeColor(state.oil, state.oilMax);
  ctx.fillRect(x, y, gaugeFill(state.oil, state.oilMax, w), h);
  ctx.restore();
}
