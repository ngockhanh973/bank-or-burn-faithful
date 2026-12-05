// Nebula: the deep Prussian/sapphire sky. A hand-built gradient — indigo
// at the top, teal through the middle, a warm amber wash near the lantern
// star — plus soft painted cloud blobs. No flat void black anywhere.
import { rngFor, range } from '../core/rng.js';

export function paintNebula(ctx, w, h, seed, time) {
  const g = ctx.createLinearGradient(0, 0, w * 0.7, h);
  g.addColorStop(0, '#16224E');
  g.addColorStop(0.35, '#122F4A');
  g.addColorStop(0.62, '#0F3542');
  g.addColorStop(0.85, '#123630');
  g.addColorStop(1, '#2E2A1E');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  // Warm wash near the lantern star, upper right.
  const warm = ctx.createRadialGradient(w * 0.82, h * 0.2, 10, w * 0.82, h * 0.2, 420);
  warm.addColorStop(0, 'rgba(245,185,66,0.20)');
  warm.addColorStop(0.6, 'rgba(200,140,60,0.07)');
  warm.addColorStop(1, 'rgba(200,140,60,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, w, h);
  // Painted cloud blobs, drifting almost imperceptibly.
  const rng = rngFor('nebula', seed);
  for (let i = 0; i < 9; i++) {
    const bx = range(rng, 0, w);
    const by = range(rng, 0, h);
    const br = range(rng, 120, 260);
    const drift = Math.sin(time * 0.03 + i) * 8;
    const blob = ctx.createRadialGradient(bx + drift, by, 0, bx + drift, by, br);
    const tint = i % 3 === 0 ? '245,185,66' : i % 3 === 1 ? '46,139,139' : '70,90,160';
    blob.addColorStop(0, `rgba(${tint},0.10)`);
    blob.addColorStop(1, `rgba(${tint},0)`);
    ctx.fillStyle = blob;
    ctx.fillRect(bx - br, by - br, br * 2, br * 2);
  }
}
