// Plume painter: the thrust flame as its own pass, so the flight scene
// can draw it before the hull and the chain can draw over it. Same
// geometry as the ship's plume, kept separate for layering.
import { plumeLength, plumeColors } from '../entities/thrustPlume.js';

export function paintPlume(ctx, state, time) {
  if (!state.ship.thrusting || state.stranded) return;
  const len = plumeLength(state.ship, time);
  const c = plumeColors();
  ctx.save();
  ctx.translate(state.ship.x, state.ship.y);
  ctx.rotate(state.ship.angle);
  const g = ctx.createLinearGradient(-30, 0, -30 - len, 0);
  g.addColorStop(0, c.core);
  g.addColorStop(0.5, c.mid);
  g.addColorStop(1, c.edge);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-34, -8);
  ctx.lineTo(-34 - len, 0);
  ctx.lineTo(-34, 8);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
