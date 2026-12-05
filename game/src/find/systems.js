// Systems: 24 named systems, each with a fog tier, a look and a one-line
// character. The star chart plots all 24; the flight scene visits one at
// a time. No system is a dot — each has a world with a shape.
import { rngFor, rangeInt, pick } from '../core/rng.js';

export const SYSTEM_NAMES = [
  'Brinegate', 'Merrow', 'Pyre Caldera', 'Tidedeep', 'Emberfall', 'Driftspire',
  'Sablelight Verge', 'Hollow Star', 'Velvetfall', 'Saltsplre Haven', 'The Patient Eye',
  'Tideglass', 'Golden Drift', 'Hollow Moon', 'Emberfall Reach', 'Corinith Major',
  'Malith Minor', 'Spire Light', 'The Uncounted Minute', 'Bell Cracked',
  'Drowned Coffer Deep', 'Lantern Wake', 'Fog Shoal', 'Long Dark Rim',
];

export const WORLD_LOOKS = ['ringed', 'lava', 'ocean', 'ice', 'crater', 'gas'];

export function buildSystems(seed) {
  const rng = rngFor('systems', seed);
  return SYSTEM_NAMES.map((name, i) => ({
    id: i,
    name,
    fogTier: 1 + Math.min(4, Math.floor(i / 5) + rangeInt(rng, 0, 1)),
    look: pick(rng, WORLD_LOOKS),
    sites: 4,
    x: 90 + (i % 6) * 200 + rangeInt(rng, -30, 30),
    y: 170 + Math.floor(i / 6) * 120 + rangeInt(rng, -20, 20),
  }));
}

export function systemByName(systems, name) {
  return systems.find((s) => s.name === name) || systems[0];
}

// Every system's four sites, named. A site with a name is a destination;
// a site with a number is a chore. The names come from the survey log.
export const SYSTEM_SITES = {
  Brinegate: ['Brinegate Anchorage', 'Ring Shepherds', 'The Gold Band', 'Lantern Approach'],
  Merrow: ['Merrow Shallows', 'The Drowned Bell', 'Tideglass Flats', 'Fog Birthplace'],
  'Pyre Caldera': ['Caldera Mouth', 'Ash Garden', 'Magma Vein', 'The Burned Choir'],
  Tidedeep: ['Deep Trench', 'The Long Current', 'Ice Lid', 'Pressure Garden'],
  Emberfall: ['Falling Embers', 'The Cold Hearth', 'Cinder Field', 'Last Warm Rock'],
  Driftspire: ['Spire Foot', 'The Lean', 'Wind Stair', 'Top Lamp'],
  'Sablelight Verge': ['Verge Lamp', 'The Last Light', 'Dark Threshold', 'Sable Field'],
  'Hollow Star': ['Star Shell', 'The Empty Core', 'Hollow Choir', 'Light Well'],
  Velvetfall: ['Velvet Cascade', 'The Soft Drop', 'Dark Velvet', 'Falling Night'],
  'Saltsplre Haven': ['Salt Flats', 'White Harbour', 'The Brine Road', 'Haven Lamp'],
  'The Patient Eye': ['Eye Rim', 'The Watch', 'Nine Hundred Years', 'Storm Centre'],
  Tideglass: ['Glass Sea', 'The Reflection', 'Tide Line', 'Clear Water'],
  'Golden Drift': ['Gold Current', 'Dust Lane', 'The Slow River', 'Gilt Shore'],
  'Hollow Moon': ['Crater One', 'The Forty-First', 'Moon Hollow', 'Grey Field'],
  'Emberfall Reach': ['Far Embers', 'Reach End', 'The Cold Edge', 'Burn Mark'],
  'Corinith Major': ['Major Rim', 'The Big Sister', 'Half Fog', 'Corinith Gate'],
  'Malith Minor': ['Minor Rim', 'The Little Sister', 'Whole Fog', 'Malith Gate'],
  'Spire Light': ['Lighthouse Foot', 'The Keeperless', 'Spire Beam', 'Light Rock'],
  'The Uncounted Minute': ['Lost Minute', 'The Slip', 'Uncounted', 'Still Point'],
  'Bell Cracked': ['Bell Field', 'The Single Ring', 'Cracked Bronze', 'Echo Hollow'],
  'Drowned Coffer Deep': ['Coffer Drop', 'The Deep Lid', 'Sunken Gold', 'Fog Vault'],
  'Lantern Wake': ['First Lamp', 'Wake Water', 'The Lighting', 'Old Flame'],
  'Fog Shoal': ['Shoal Edge', 'The Shallows', 'Mind The Deep', 'Shoal Heart'],
  'Long Dark Rim': ['Rim Lamp', 'Total Dark', 'The Last Line', 'Dark Side'],
};

export function sitesForSystem(name) {
  return SYSTEM_SITES[name] || ['Uncharted Site', 'Uncharted Site', 'Uncharted Site', 'Uncharted Site'];
}
