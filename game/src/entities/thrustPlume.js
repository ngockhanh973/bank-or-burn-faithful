// Thrust plume: the gold flame behind the ship while W is held. Its
// length grows with speed and flickers with time — the one thing in the
// scene that is always moving, so the eye always knows the ship is alive.
export function plumeLength(ship, time) {
  const base = ship.thrusting ? 46 : 12;
  return base + Math.sin(time * 31) * 6 + Math.sin(time * 47) * 3;
}

export function plumeWidth() {
  return 16;
}

export function plumeColors() {
  return { core: '#F7D774', mid: '#F5B942', edge: 'rgba(228,87,46,0.0)' };
}

// Plume variants: the engine's exhaust changes with the refit — a stock
// plume is a thin amber tail, a T2 engine throws a long gold one, and a
// T3 engine burns blue at the core. The plume is the ship's signature.
export function plumeColor(engineTier) {
  if (engineTier >= 3) return { core: '#A8D8E8', edge: '#F5B942' };
  if (engineTier >= 2) return { core: '#F5B942', edge: '#E4572E' };
  return { core: '#E89A4A', edge: '#B45A2A' };
}

export function plumeParticles(x, y, angle, tier, count) {
  const colors = plumeColor(tier);
  const parts = [];
  for (let i = 0; i < count; i++) {
    const spread = (Math.random() - 0.5) * 0.4;
    parts.push({
      x: x - Math.cos(angle + spread) * 20,
      y: y - Math.sin(angle + spread) * 20,
      vx: -Math.cos(angle) * (60 + Math.random() * 60),
      vy: -Math.sin(angle) * (60 + Math.random() * 60),
      color: i % 2 === 0 ? colors.core : colors.edge,
      life: 0.5,
      r: 2 + Math.random() * 2,
    });
  }
  return parts;
}
