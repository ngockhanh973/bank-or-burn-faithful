// Sites: 96 survey sites across 24 systems, 4 per system. Each site
// holds one find; a visited site is spent. The count is the exploration
// the title promises, and the star chart shows it draining.
import { rngFor, rangeInt, pick } from '../core/rng.js';
import { FIND_KINDS } from './kinds.js';

export function buildSites(seed) {
  const rng = rngFor('sites', seed);
  const sites = [];
  for (let s = 0; s < 24; s++) {
    for (let i = 0; i < 4; i++) {
      const kindRoll = rng();
      const kind = kindRoll < 0.45 ? 'glint' : kindRoll < 0.8 ? 'cache' : kindRoll < 0.95 ? 'relic' : 'wonder';
      const names = FIND_KINDS.find((k) => k.kind === kind).names;
      sites.push({
        id: s * 4 + i,
        system: s,
        kind,
        name: pick(rng, names),
        visited: false,
        x: rangeInt(rng, 60, 1220),
        y: rangeInt(rng, 150, 680),
      });
    }
  }
  return sites;
}

export function sitesRemaining(sites) {
  return sites.filter((s) => !s.visited).length;
}

export function sitesVisitedCount(sites) {
  return sites.filter((s) => s.visited).length;
}
