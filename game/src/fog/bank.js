// Fog bank rendering data: three drifting banks of cloud, each with its
// own depth, speed and tint. The banks are drawn by render/fogRender.js;
// this module only decides where they are.
import { rngFor, range } from '../core/rng.js';

export function fogBanks(seed) {
  const rng = rngFor('fog-banks', seed);
  const banks = [];
  for (let i = 0; i < 3; i++) {
    banks.push({
      x: range(rng, 80, 1150),
      y: range(rng, 150, 620),
      rx: range(rng, 180, 320),
      ry: range(rng, 60, 120),
      speed: range(rng, 4, 12),
      alpha: [0.10, 0.14, 0.18][i],
      tint: i === 2 ? '46,139,139' : '21,90,90',
    });
  }
  return banks;
}

export function bankX(bank, time, width) {
  const x = bank.x + Math.sin(time * 0.05 + bank.rx) * bank.speed * 2 + time * bank.speed * 0.2;
  return ((x % (width + 400)) + width + 400) % (width + 400) - 200;
}

// Fog banks drift: a bank's centre moves a few pixels a sol, so the wall
// is never exactly where it was. The drift is slow, the direction is
// always toward the ship — the fog hunts, it does not wander.
export function bankDrift(bank, sol, dt) {
  const speed = 0.4 + sol * 0.08;
  return {
    x: bank.x + Math.cos(bank.angle) * speed * dt,
    y: bank.y + Math.sin(bank.angle) * speed * dt,
  };
}

export function bankDensity(tier) {
  return Math.min(1, 0.35 + tier * 0.12);
}
