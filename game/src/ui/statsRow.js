// Stats row: the seven tiles under the debrief headline — sols, sites,
// best chain, refits, feats, oil bought, charts burned. Each tile is one
// number from the run, big enough to read at a glance.
import { drawPanel } from './panel.js';
import { AUDIT } from '../config.js';

export function paintStatsRow(ctx, state) {
  const tiles = [
    { top: 'SOLS', value: `${state.sol}/${state.solMax}`, color: '#F2E8D5' },
    { top: 'SITES', value: `${state.sites}/${state.sitesMax}`, color: '#7ED491' },
    { top: 'BEST CHAIN', value: `x${state.bestChain}`, color: '#F2E8D5' },
    { top: 'REFITS', value: `${state.refitsOwned}/12`, color: '#7ED491' },
    { top: 'FEATS', value: `${state.feats}/60`, color: '#F5B942' },
    { top: 'OIL BOUGHT', value: `${state.oilBought}`, color: '#7ED491' },
    { top: 'CHARTS BURNED', value: `${state.chartsBurned}`, color: '#F08A5C' },
  ];
  const x0 = 70;
  const w = 156;
  const gap = 8;
  tiles.forEach((t, i) => {
    const x = x0 + i * (w + gap);
    drawPanel(ctx, x, 134, w, 118, { borderColor: '#2E8B8B' });
    ctx.save();
    ctx.textAlign = 'center';
    ctx.font = 'bold 12px Georgia, serif';
    ctx.fillStyle = '#9FB8B0';
    ctx.fillText(t.top, x + w / 2, 164);
    ctx.font = 'bold 34px Georgia, serif';
    ctx.fillStyle = t.color;
    ctx.fillText(t.value, x + w / 2, 216);
    ctx.restore();
  });
}

export function statsTiles(state) {
  return [
    { top: 'SOLS', value: `${state.sol}/6` },
    { top: 'SITES', value: `${state.sites}/96` },
    { top: 'BEST CHAIN', value: `x${state.bestChain}` },
    { top: 'REFITS', value: `${state.refitsOwned}/12` },
    { top: 'FEATS', value: `${state.feats}/60` },
    { top: 'OIL BOUGHT', value: `${state.oilBought}` },
    { top: 'CHARTS BURNED', value: `${state.chartsBurned}` },
  ];
}
