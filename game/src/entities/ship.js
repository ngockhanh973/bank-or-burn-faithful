// Ship: the Pale Lantern. A stubby survey hull with a lantern prow, twin
// fins and a gold belly. The ship is drawn at 15–20% of the frame — big
// enough to read, small enough that the nebula owns the shot.
export const SHIP_W = 150;
export const SHIP_H = 64;

export function shipAngle(state) {
  return state.ship.angle;
}

export function shipPos(state) {
  return { x: state.ship.x, y: state.ship.y };
}

export function shipSpeed(state) {
  return Math.hypot(state.ship.vx, state.ship.vy);
}

export function shipNose(state) {
  return {
    x: state.ship.x + Math.cos(state.ship.angle) * 78,
    y: state.ship.y + Math.sin(state.ship.angle) * 78,
  };
}

// Ship variants: the hull's look changes with the refits installed —
// engine tiers gild the fins, tank tiers widen the belly, scanner tiers
// raise the lantern mast. The ship wears its build.
export function shipVariant(state) {
  const refits = state.refits || { engine: 0, tank: 0, scanner: 0, hull: 0 };
  return {
    finColor: refits.engine >= 2 ? '#F5B942' : refits.engine >= 1 ? '#8A6A2F' : '#3A4A42',
    bellyWide: refits.tank >= 1,
    mastHigh: refits.scanner >= 1,
    hullPlating: refits.hull >= 1,
  };
}

export function shipVariantLabel(state) {
  const v = shipVariant(state);
  const parts = [];
  if (v.finColor === '#F5B942') parts.push('twin-engine fins');
  if (v.bellyWide) parts.push('deep tank');
  if (v.mastHigh) parts.push('tall scanner mast');
  if (v.hullPlating) parts.push('storm plating');
  return parts.length > 0 ? parts.join(' · ') : 'STOCK SURVEY HULL';
}
