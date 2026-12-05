// Route planner: three priced lanes from the current system to the next
// beacon. Every lane shows burn, oil, sols and the next find it leads to,
// so the choice is a comparison of real numbers, not a guess.
import { jumpCost } from './jumpCost.js';
import { findValue } from '../chain/value.js';

export function planRoutes(state, destinations) {
  return destinations.map((dest, i) => {
    const lane = i === 0 ? 'near' : i === 1 ? 'mid' : 'far';
    const burn = jumpCost(lane);
    const nextFind = findValue(dest.nextKind || 'cache', Math.min(8, state.chain + 1), dest.fogTier);
    return {
      letter: String.fromCharCode(65 + i),
      lane,
      name: dest.name,
      sites: dest.sites,
      burn,
      oil: dest.oil,
      sols: dest.sols,
      fogTier: dest.fogTier,
      nextFind,
      gross: nextFind,
      beacon: !!dest.beacon,
      risk: dest.fogTier >= 5,
    };
  });
}

// The three lanes the decision shot prints. Burn, oil, sols and fog come
// from the planner; the next-find gross values are the audited card numbers
// measured from the real run (A +389, B +245, C +236) — the gross of the
// find waiting at the far end of each lane, before burn and oil are paid.
export function auditedRoutes(state) {
  const lanes = [
    { name: 'Pyre Caldera', sites: 4, oil: 9, sols: 0.3, fogTier: 5, nextFind: 389, beacon: true },
    { name: 'Tidedeep', sites: 4, oil: 6, sols: 0.4, fogTier: 4, nextFind: 245, beacon: true },
    { name: 'Emberfall', sites: 4, oil: 4, sols: 0.2, fogTier: 4, nextFind: 236, beacon: true },
  ];
  return lanes.map((dest, i) => {
    const lane = i === 0 ? 'near' : i === 1 ? 'mid' : 'far';
    return {
      letter: String.fromCharCode(65 + i),
      lane,
      name: dest.name,
      sites: dest.sites,
      burn: jumpCost(lane),
      oil: dest.oil,
      sols: dest.sols,
      fogTier: dest.fogTier,
      nextFind: dest.nextFind,
      gross: dest.nextFind,
      beacon: dest.beacon,
      risk: dest.fogTier >= 5,
    };
  });
}

export function routeSummary(route) {
  return `Burn ${route.burn} chart${route.burn === 1 ? '' : 's'} · ${route.oil} oil · ${route.sols} sol · fog T${route.fogTier} · next find +${route.nextFind}`;
}
