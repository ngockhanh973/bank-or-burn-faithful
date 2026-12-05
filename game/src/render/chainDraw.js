// Chain painter: the golden links streaming behind the ship, one per
// chain level, plus the big x6 badge above the hull. When the chain
// breaks, the links scatter and fade.
import { linkPositions, linkColor } from '../chain/trail.js';

export function paintChain(ctx, state, time) {
  const ship = state.ship;
  const pts = linkPositions(ship, state.chain, time);
  ctx.save();
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    ctx.strokeStyle = state.stranded ? '#8A7A5A' : linkColor(i, state.chain);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(p.x, p.y, p.r, p.r * 0.62, -0.3, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintChainBadge(ctx, state, time) {
  const pulse = 1 + Math.sin(time * 3) * 0.04;
  const w = 86 * pulse;
  const h = 52 * pulse;
  const x = state.ship.x - w / 2;
  const y = state.ship.y - 118;
  ctx.save();
  ctx.fillStyle = 'rgba(8,24,28,0.9)';
  ctx.strokeStyle = '#F5B942';
  ctx.lineWidth = 2.5;
  roundRect(ctx, x, y, w, h, 10);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F5B942';
  ctx.font = 'bold 30px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`x${state.chain}`, x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

export function paintBrokenBadge(ctx, state) {
  ctx.save();
  ctx.font = 'bold 34px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillStyle = '#E4572E';
  ctx.fillText('x7 BROKEN', state.ship.x - 90, state.ship.y - 108);
  ctx.restore();
}

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}
