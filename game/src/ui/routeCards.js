// Route cards: the three lanes of the decision screen. Each card names
// the destination, the burn, the oil, the sols, the fog tier and the next
// find's gross — and carries one big button that spends the burn.
import { drawPanel } from './panel.js';
import { routeSummary, auditedRoutes } from '../burn/routePlanner.js';

export function paintRouteCards(ctx, state) {
  const routes = auditedRoutes(state);
  const x = 470;
  const w = 330;
  const y0 = 118;
  ctx.save();
  ctx.textAlign = 'left';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.fillStyle = '#F5B942';
  ctx.fillText('PICK 1 OF 3 ROUTES (BURN CHARTS)', x + 6, y0 - 8);
  ctx.restore();
  routes.forEach((route, i) => {
    const y = y0 + i * 178;
    const h = 166;
    const riskColor = route.risk ? '#E4572E' : '#F5B942';
    drawPanel(ctx, x, y, w, h, { borderColor: riskColor, borderWidth: 2 });
    ctx.save();
    ctx.textAlign = 'left';
    ctx.font = 'bold 15px Georgia, serif';
    ctx.fillStyle = route.risk ? '#F08A5C' : '#7ED491';
    ctx.fillText(`ROUTE ${route.letter} — ${route.lane === 'near' ? 'NEAR LANE' : route.lane === 'mid' ? 'MID DRIFT' : 'FAR BURN'}`, x + 12, y + 24);
    ctx.font = 'bold 11px Georgia, serif';
    ctx.fillStyle = '#F08A5C';
    ctx.fillText('RISK · BEACON', x + w - 92, y + 24);
    ctx.font = 'bold 16px Georgia, serif';
    ctx.fillStyle = '#F2E8D5';
    ctx.fillText(`-> ${route.name} (${route.sites} sites)`, x + 12, y + 50);
    ctx.font = '14px Georgia, serif';
    ctx.fillStyle = '#F5B942';
    ctx.fillText(routeSummary(route), x + 12, y + 74);
    ctx.fillStyle = '#D8CBAF';
    ctx.fillText('Spends lowest chart(s) from hold to warp.', x + 12, y + 94);
    // Button.
    const btnY = y + 108;
    drawPanel(ctx, x + 12, btnY, w - 24, 40, {
      fill: route.risk ? '#E4572E' : route.lane === 'mid' ? '#F5B942' : '#155E5E',
      borderColor: '#F2E8D5', borderWidth: 1, radius: 6,
    });
    ctx.textAlign = 'center';
    ctx.font = 'bold 14px Georgia, serif';
    ctx.fillStyle = route.lane === 'mid' ? '#12262A' : '#F2E8D5';
    ctx.fillText(`BURN ${route.burn} & JUMP TO ${route.name.toUpperCase()}`, x + w / 2, btnY + 26);
    ctx.restore();
  });
}
