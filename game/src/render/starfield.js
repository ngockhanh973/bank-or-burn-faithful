// Starfield: two parallax layers, 200+ stars, a few bright four-point
// sparkles. Stars are seeded, so the sky is identical on every load of
// the same seed.
import { rngFor, range } from '../core/rng.js';

export function starLayers(seed, w, h) {
  const far = rngFor('stars-far', seed);
  const near = rngFor('stars-near', seed);
  const stars = [];
  for (let i = 0; i < 170; i++) {
    stars.push({ x: range(far, 0, w), y: range(far, 0, h), r: range(far, 0.5, 1.3), a: range(far, 0.35, 0.8), layer: 0 });
  }
  for (let i = 0; i < 60; i++) {
    stars.push({ x: range(near, 0, w), y: range(near, 0, h), r: range(near, 1.2, 2.4), a: range(near, 0.6, 1), layer: 1 });
  }
  return stars;
}

export function paintStars(ctx, stars, time) {
  for (const s of stars) {
    const tw = s.layer === 1 ? 0.75 + Math.sin(time * 2 + s.x) * 0.25 : 1;
    ctx.globalAlpha = s.a * tw;
    ctx.fillStyle = '#F2E8D5';
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
    if (s.r > 1.9) {
      ctx.globalAlpha = s.a * tw * 0.5;
      ctx.strokeStyle = '#F2E8D5';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(s.x - s.r * 3, s.y);
      ctx.lineTo(s.x + s.r * 3, s.y);
      ctx.moveTo(s.x, s.y - s.r * 3);
      ctx.lineTo(s.x, s.y + s.r * 3);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
}

// A shooting star, once a cycle, crossing the top of the frame — the only
// thing in the sky that moves on its own. It is easy to miss, and that is
// the point: the sky rewards looking.
export function paintShootingStar(ctx, time, w, h) {
  const cycle = 24;
  const t = time % cycle;
  if (t > 1.2) return;
  const x0 = 200 + ((time * 37) % (w - 400));
  const y0 = 80 + ((time * 11) % 200);
  const fade = 1 - t / 1.2;
  ctx.save();
  ctx.globalAlpha = fade * 0.9;
  ctx.strokeStyle = '#F2E8D5';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x0 + 60, y0 - 20);
  ctx.stroke();
  ctx.restore();
}

// Nebula wisps: slow ribbons of warm light drifting across the dark.
// They keep the big empty sky alive without adding a single object.
export function paintWisps(ctx, time, w, h) {
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const y = 120 + i * 220 + Math.sin(time * 0.15 + i * 2) * 20;
    const grad = ctx.createLinearGradient(0, y, w, y);
    grad.addColorStop(0, 'rgba(245,185,66,0)');
    grad.addColorStop(0.5, `rgba(245,185,66,${0.05 - i * 0.012})`);
    grad.addColorStop(1, 'rgba(245,185,66,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, y, w, 40);
  }
  ctx.restore();
}
