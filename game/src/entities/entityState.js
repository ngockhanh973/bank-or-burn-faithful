// Entity state: the per-frame world the scenes share — glints, particles,
// ping, burn flash and the clock. One object, built fresh per scene.
import { createPing } from '../find/ping.js';
import { createBurnFx } from '../burn/burnFx.js';
import { createParticles } from './particle.js';
import { createFeatToast } from '../feat/toast.js';

export function createEntityState(seed, ship) {
  return {
    glints: [],
    particles: createParticles(),
    ping: createPing(),
    burnFx: createBurnFx(),
    featToast: createFeatToast(),
    time: 0,
    seed,
  };
}

export function tickEntities(es, dt) {
  es.time += dt;
}
