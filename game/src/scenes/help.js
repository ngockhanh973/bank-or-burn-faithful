// Help overlay: the full key list, opened with H from the flight scene.
// The game teaches by playing, but the complete map is one key away for
// anyone who wants it. It dims the scene and lists every binding from
// the single key table in core/input.js.
import { helpLines, KEY_BINDINGS } from '../core/input.js';
import { drawPanel } from '../ui/panel.js';
import { VIEW_W, VIEW_H } from '../config.js';

export function paintHelp(ctx) {
  ctx.save();
  ctx.fillStyle = 'rgba(6,18,26,0.78)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  drawPanel(ctx, 340, 90, 600, 540, { borderColor: '#F5B942', borderWidth: 2 });
  ctx.textAlign = 'left';
  ctx.font = 'bold 24px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('HOW TO FLY', 370, 140);
  ctx.font = '15px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText('Burn charts to fly. Chain finds to multiply. Bank or lose it all.', 370, 168);
  let y = 200;
  const rows = [
    ['W / A / D / S', 'Thrust · turn · brake — thrust burns 1 oil / second'],
    ['SPACE', 'Scan ping — light the nearest glints, get the bearing'],
    ['F', 'Dock at a beacon — bank the whole hold, open the chart'],
    ['M', 'Star chart — three priced routes, refit bay, forecast'],
    ['1 – 3', 'Jump a route (in chart) — burns 1 / 2 / 3 charts'],
    ['4 – 7', 'Buy a refit line tier (in chart) — engine / tank / scanner / hull'],
    ['B', 'Buy 40 oil for 25 credits (in chart)'],
    ['T', 'Skip to dawn — fast-forward to the next sol'],
    ['P / R', 'Pause · new run'],
    ['H', 'This help — close with H or ESC'],
  ];
  for (const [key, desc] of rows) {
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(key, 370, y);
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#D8CBAF';
    ctx.fillText(desc, 480, y);
    y += 30;
  }
  ctx.font = 'italic 14px Georgia, serif';
  ctx.fillStyle = '#9FB8B0';
  ctx.fillText('Rule of the shoal: bank at chain x6, never fly below 22 oil.', 370, y + 18);
  ctx.fillText('The fog warned you 3 sols ahead. Read the forecast.', 370, y + 42);
  ctx.restore();
}

export function helpRowCount() {
  return KEY_BINDINGS.length;
}

export function helpSummary() {
  return helpLines().join(' | ');
}
