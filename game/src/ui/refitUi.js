// Refit bay UI: the right column of the decision screen. Oil shop on
// top, four refit lines below, then the two big dilemma buttons: BANK
// NOW +387 safe, or PUSH ON to chain x7.
import { drawPanel } from './panel.js';
import { shopState } from '../refit/shop.js';
import { oilShopLabel } from '../oil/shop.js';
import { AUDIT } from '../config.js';

export function paintRefitBay(ctx, state) {
  const x = 820;
  const w = 440;
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText(`REFIT BAY (${state.refitsOwned}/12) · CREDITS ${state.credits}`, x + 6, 110);
  ctx.restore();
  // Oil shop button.
  drawPanel(ctx, x, 122, w, 44, { fill: '#155E5E', borderColor: '#2E8B8B' });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#F2E8D5';
  ctx.fillText(oilShopLabel(state), x + w / 2, 150);
  ctx.restore();
  // Four lines.
  const lines = shopState(state);
  lines.forEach((line, li) => {
    const y = 182 + li * 108;
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = 'bold 13px Georgia, serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(line.name, x + 6, y);
    ctx.restore();
    line.tiers.forEach((t, ti) => {
      const tx = x + ti * 148;
      const ty = y + 8;
      const tw = 140;
      const th = 62;
      const fill = t.status === 'INSTALLED' ? '#155E5E' : t.status === 'BUY' ? '#8A6A2F' : '#1A2A2E';
      drawPanel(ctx, tx, ty, tw, th, { fill, borderColor: t.status === 'INSTALLED' ? '#7ED491' : '#2E8B8B', borderWidth: 1, radius: 6 });
      ctx.save();
      ctx.textAlign = 'center';
      ctx.font = 'bold 12px Georgia, serif';
      ctx.fillStyle = '#F2E8D5';
      ctx.fillText(t.name, tx + tw / 2, ty + 18);
      ctx.font = '11px Georgia, serif';
      ctx.fillStyle = '#D8CBAF';
      ctx.fillText(t.desc, tx + tw / 2, ty + 34);
      ctx.font = 'bold 11px Georgia, serif';
      ctx.fillStyle = t.status === 'INSTALLED' ? '#7ED491' : '#F5B942';
      ctx.fillText(t.status === 'INSTALLED' ? 'INSTALLED' : t.status === 'LOCKED' ? `LOCKED (${t.price})` : `${t.price} CREDITS`, tx + tw / 2, ty + 50);
      ctx.restore();
    });
  });
  // Dilemma buttons.
  const by = 622;
  drawPanel(ctx, x, by, w, 40, { fill: '#F5B942', borderColor: '#F2E8D5', radius: 6 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.fillStyle = '#12262A';
  ctx.fillText(`BANK NOW (+${state.holdValue} SAFE)`, x + w / 2, by + 26);
  ctx.restore();
  drawPanel(ctx, x, by + 48, w, 40, { fill: '#0E3A3A', borderColor: '#7ED491', radius: 6 });
  ctx.save();
  ctx.textAlign = 'center';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#7ED491';
  ctx.fillText(`PUSH ON (CHAIN x${Math.min(8, state.chain + 1)}) — NEXT FIND +${AUDIT.shot1.nextFind}`, x + w / 2, by + 48 + 26);
  ctx.restore();
}
