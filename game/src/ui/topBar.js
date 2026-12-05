// Top bar: the five pills across the top of the flight scene — chain,
// hold at risk, banked, oil, sol + Long Dark — plus the feats/sites/
// refits/credits readout at the right. The same bar, with the same
// numbers, on every flight shot.
import { drawPanel } from './panel.js';
import { formatClock } from '../core/clock.js';

export function paintTopBar(ctx, state) {
  const y = 36;
  const h = 58;
  // Title banner above the bar.
  ctx.save();
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('BANK OR BURN — BURN CHARTS TO FLY · CHAIN FINDS TO MULTIPLY · BANK OR LOSE IT ALL', 640, 22);
  ctx.restore();
  const pills = [
    { x: 72, w: 96, top: 'CHAIN', bottom: `x${state.chain}`, accent: true },
    { x: 176, w: 150, top: `HOLD ${state.hold.length}/10 · AT RISK`, bottom: `+${state.holdValue}`, accent: true },
    { x: 334, w: 168, top: 'BANKED (WIN 1,000)', bottom: `${state.banked.toLocaleString('en-US')}/1,000`, accent: false },
    { x: 510, w: 130, top: 'OIL TANK', bottom: `${Math.floor(state.oil)}/100`, accent: true },
    { x: 648, w: 190, top: `SOL ${state.sol}/6 · LONG DARK`, bottom: formatClock(state.longDarkSec), accent: false },
  ];
  for (const p of pills) {
    drawPanel(ctx, p.x, y, p.w, h, { borderColor: p.accent ? '#F5B942' : '#2E8B8B' });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillStyle = '#9FB8B0';
    ctx.fillText(p.top, p.x + p.w / 2, y + 19);
    ctx.font = 'bold 22px Georgia, serif';
    ctx.fillStyle = p.accent ? '#F5B942' : '#F2E8D5';
    ctx.fillText(p.bottom, p.x + p.w / 2, y + 45);
    ctx.restore();
  }
  // Right readout.
  ctx.save();
  ctx.textAlign = 'right';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(`FEATS ${state.feats}/60 · SITES ${state.sites}/96`, 1210, y + 20);
  ctx.fillStyle = '#7ED491';
  ctx.fillText(`REFITS ${state.refitsOwned}/12 · CREDITS ${state.credits}`, 1210, y + 44);
  ctx.restore();
}

// The top bar's pill labels, one function per pill, so the bar and the
// audit read the same words from the same place.
export function topBarPills(state) {
  return [
    `SOL ${state.sol}/6`,
    `BANKED ${state.banked.toLocaleString('en-US')}`,
    `OIL ${Math.floor(state.oil)}`,
    `CHAIN x${state.chain}`,
    `FOG T${state.fogTier}`,
  ];
}
