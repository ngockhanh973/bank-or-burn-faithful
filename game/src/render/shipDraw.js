// Ship painter: the Pale Lantern herself. A brass-and-cream survey hull
// with a lantern prow, twin fins and a gold belly stripe, drawn pointing
// along her angle. When stranded she lists, dark, with no plume.
import { shipFrame } from '../entities/shipRender.js';

export function paintShip(ctx, state, time, scale) {
  const f = shipFrame(state, time);
  ctx.save();
  ctx.translate(f.x, f.y);
  ctx.rotate(f.angle + (f.stranded ? 0.35 : 0));
  ctx.scale(scale || 1, scale || 1);
  // Thrust plume, behind the hull.
  if (f.thrusting && !f.stranded) {
    const plume = ctx.createLinearGradient(-30, 0, -30 - f.plume, 0);
    plume.addColorStop(0, 'rgba(247,215,116,0.95)');
    plume.addColorStop(0.5, 'rgba(245,185,66,0.7)');
    plume.addColorStop(1, 'rgba(228,87,46,0)');
    ctx.fillStyle = plume;
    ctx.beginPath();
    ctx.moveTo(-34, -9);
    ctx.lineTo(-34 - f.plume, 0);
    ctx.lineTo(-34, 9);
    ctx.closePath();
    ctx.fill();
  }
  // Lantern glow under the hull.
  const glow = ctx.createRadialGradient(0, 0, 4, 0, 0, f.glow);
  glow.addColorStop(0, 'rgba(245,185,66,0.28)');
  glow.addColorStop(1, 'rgba(245,185,66,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(-f.glow, -f.glow, f.glow * 2, f.glow * 2);
  // Twin fins.
  ctx.fillStyle = '#3A4A42';
  ctx.beginPath();
  ctx.moveTo(-30, -14);
  ctx.lineTo(-58, -34);
  ctx.lineTo(-46, -6);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(-30, 14);
  ctx.lineTo(-58, 34);
  ctx.lineTo(-46, 6);
  ctx.closePath();
  ctx.fill();
  // Hull.
  ctx.fillStyle = '#C8B98A';
  ctx.beginPath();
  ctx.moveTo(78, 0);
  ctx.quadraticCurveTo(40, -26, -20, -18);
  ctx.lineTo(-52, -10);
  ctx.lineTo(-52, 10);
  ctx.lineTo(-20, 18);
  ctx.quadraticCurveTo(40, 26, 78, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#6B5A34';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Belly stripe + lantern prow.
  ctx.fillStyle = '#F5B942';
  ctx.fillRect(-20, -4, 62, 8);
  ctx.fillStyle = '#F7D774';
  ctx.beginPath();
  ctx.arc(58, 0, 9, 0, Math.PI * 2);
  ctx.fill();
  // Cockpit window.
  ctx.fillStyle = '#2E8B8B';
  ctx.beginPath();
  ctx.ellipse(28, -6, 12, 7, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Ship name tag.
  ctx.save();
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#F2E8D5';
  ctx.globalAlpha = 0.9;
  ctx.fillText('LV "PALE LANTERN"', f.x, f.y + 58);
  ctx.restore();
}
