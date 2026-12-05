// Thrust: W burns oil to accelerate, A/D turn, S brakes. Thrust is the
// only way to move without burning charts — slow, and every second costs
// 1 oil. That price is what makes jumps worth their burn.
import { AUDIT } from '../config.js';

export const THRUST_ACCEL = 240; // px / s^2
export const TURN_RATE = 2.6; // rad / s
export const BRAKE_RATE = 3.0;
export const MAX_SPEED = 260;

export function applyThrust(state, input, dt) {
  const ship = state.ship;
  if (input.left) ship.angle -= TURN_RATE * dt;
  if (input.right) ship.angle += TURN_RATE * dt;
  ship.thrusting = false;
  if (input.thrust && state.oil > 0) {
    ship.thrusting = true;
    ship.vx += Math.cos(ship.angle) * THRUST_ACCEL * dt;
    ship.vy += Math.sin(ship.angle) * THRUST_ACCEL * dt;
    state.oil = Math.max(0, state.oil - AUDIT.oilPerSecond * dt);
  }
  if (input.brake) {
    const f = Math.max(0, 1 - BRAKE_RATE * dt);
    ship.vx *= f;
    ship.vy *= f;
  }
  const speed = Math.hypot(ship.vx, ship.vy);
  if (speed > MAX_SPEED) {
    ship.vx = (ship.vx / speed) * MAX_SPEED;
    ship.vy = (ship.vy / speed) * MAX_SPEED;
  }
  ship.x += ship.vx * dt;
  ship.y += ship.vy * dt;
  // Soft walls: the shoal holds the ship inside the frame.
  if (ship.x < 40) { ship.x = 40; ship.vx = Math.abs(ship.vx) * 0.4; }
  if (ship.x > 1240) { ship.x = 1240; ship.vx = -Math.abs(ship.vx) * 0.4; }
  if (ship.y < 130) { ship.y = 130; ship.vy = Math.abs(ship.vy) * 0.4; }
  if (ship.y > 690) { ship.y = 690; ship.vy = -Math.abs(ship.vy) * 0.4; }
}
