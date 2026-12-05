// World painter: the small worlds of the flight scene and the chart —
// ocean swells, ice crystal, cratered moon, lava cracks, gas bands.
// Each look is painted, never a flat circle.
import { paintGasGiant, paintLavaWorld } from './planet.js';

export function paintWorld(ctx, world, time) {
  const { x, y } = world;
  const r = world.radius || 48;
  switch (world.look) {
    case 'ringed':
    case 'gas':
      paintGasGiant(ctx, x, y, r, time);
      break;
    case 'lava':
      paintLavaWorld(ctx, x, y, r, time);
      break;
    case 'ocean':
      paintOcean(ctx, x, y, r);
      break;
    case 'ice':
      paintIce(ctx, x, y, r);
      break;
    case 'crater':
      paintCrater(ctx, x, y, r);
      break;
    default:
      paintCrater(ctx, x, y, r);
  }
}

export function paintOcean(ctx, x, y, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
  g.addColorStop(0, '#2E6B7A');
  g.addColorStop(0.5, '#1E4A5E');
  g.addColorStop(1, '#122E42');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.strokeStyle = 'rgba(242,232,213,0.5)';
  ctx.lineWidth = 2;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.ellipse(x, y + i * r * 0.32, r * 0.9, r * 0.14, 0.1, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintIce(ctx, x, y, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#CFE8E8');
  g.addColorStop(0.7, '#8FB8C4');
  g.addColorStop(1, '#5E8FA0');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.stroke();
  }
  ctx.restore();
}

export function paintCrater(ctx, x, y, r) {
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.clip();
  const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
  g.addColorStop(0, '#8A7A6A');
  g.addColorStop(0.7, '#5E5348');
  g.addColorStop(1, '#33291F');
  ctx.fillStyle = g;
  ctx.fillRect(x - r, y - r, r * 2, r * 2);
  ctx.fillStyle = 'rgba(20,14,10,0.5)';
  const craters = [[-0.3, -0.2, 0.22], [0.25, 0.15, 0.16], [0.05, -0.45, 0.12], [-0.1, 0.4, 0.18]];
  for (const [cx, cy, cr] of craters) {
    ctx.beginPath();
    ctx.arc(x + cx * r, y + cy * r, cr * r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
