// Particles: the small sparks — thrust embers, find bursts, broken chain
// links falling away. Each particle has a life; dead ones are dropped.
export function createParticles() {
  return [];
}

export function spawnBurst(particles, x, y, color, count, speed) {
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = speed * (0.4 + Math.random() * 0.8);
    particles.push({
      x, y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s,
      life: 0.6 + Math.random() * 0.5,
      t: 0,
      r: 2 + Math.random() * 3,
      color,
    });
  }
}

export function updateParticles(particles, dt) {
  for (let i = particles.length - 1; i >= 0; i--) {
    const p = particles[i];
    p.t += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.98;
    p.vy *= 0.98;
    if (p.t >= p.life) particles.splice(i, 1);
  }
}

export function particleAlpha(p) {
  return Math.max(0, 1 - p.t / p.life);
}
