// Scan ping: Space fires the lantern. A ring spreads from the ship,
// lighting the nearest glints and printing the bearing to the next one.
// The ping is the game's way of saying "look here" without a tutorial.
export function createPing() {
  return { active: false, t: 0, radius: 0, x: 0, y: 0, bearing: 0, target: null };
}

export function firePing(ping, ship, sites, range) {
  ping.active = true;
  ping.t = 0;
  ping.radius = 0;
  ping.x = ship.x;
  ping.y = ship.y;
  let best = null;
  let bestD = Infinity;
  for (const s of sites) {
    if (s.visited) continue;
    const d = Math.hypot(s.x - ship.x, s.y - ship.y);
    if (d < bestD && d <= range) {
      bestD = d;
      best = s;
    }
  }
  ping.target = best;
  ping.bearing = best ? Math.atan2(best.y - ship.y, best.x - ship.x) : 0;
  return best;
}

export function updatePing(ping, dt) {
  if (!ping.active) return;
  ping.t += dt;
  ping.radius = ping.t * 420;
  if (ping.t > 1.1) ping.active = false;
}

export function pingLabel(ping) {
  if (!ping.target) return 'NO GLINT IN RANGE — THRUST DEEPER';
  const deg = Math.round(((ping.bearing * 180) / Math.PI + 360) % 360);
  return `GLINT BEARING ${String(deg).padStart(3, '0')} — ${ping.target.name.toUpperCase()}`;
}
