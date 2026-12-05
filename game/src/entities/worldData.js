// World data: the datasheet each system prints — name, look, fog tier,
// sites and the one-line character. The star chart and the world label
// both read this, so a world never changes its story between screens.
import { tierLabel } from '../fog/tiers.js';
import { siteFlavor } from '../find/siteNames.js';

export function worldDatasheet(system) {
  return {
    name: system.name.toUpperCase(),
    look: system.look,
    fog: tierLabel(system.fogTier),
    flavor: siteFlavor(system.name),
    sites: `${system.sites} SITES`,
  };
}

export function worldLabel(system) {
  return `${system.name.toUpperCase()} · ${tierLabel(system.fogTier)}`;
}
