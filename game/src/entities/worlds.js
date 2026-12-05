// Worlds: the 24 systems as drawable bodies. Each world is a painted
// object with a look — ringed giant, lava cracks, ocean swells, ice
// crystal, cratered moon — never a flat dot.
import { buildSystems } from '../find/systems.js';
import { siteFlavor } from '../find/siteNames.js';

export function worldsFor(seed) {
  return buildSystems(seed).map((s) => ({
    ...s,
    flavor: siteFlavor(s.name),
    radius: s.look === 'gas' || s.look === 'ringed' ? 130 : s.look === 'lava' ? 62 : 48,
  }));
}

export function heroWorld(seed) {
  // Brinegate, the ringed gas giant: the hero of shot 1, upper right.
  return worldsFor(seed).find((w) => w.name === 'Brinegate');
}

export function lavaWorld(seed) {
  return worldsFor(seed).find((w) => w.look === 'lava') || worldsFor(seed)[2];
}
