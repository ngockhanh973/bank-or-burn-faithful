// Beacon names: six lamps, each with a one-line character so the star
// chart reads as places, not dots. The names come from the shoal's own
// survey — salt, velvet, brine, drift, tide and sable light.
export const BEACON_FLAVOR = {
  Saltsplre: 'White salt flats under a thin lamp',
  Velvetfall: 'A waterfall of dark velvet fog',
  Brinegate: 'The ringed giant watches the gate',
  Driftspire: 'A spire that leans into the wind',
  Tidedeep: 'Deep water, deep fog, deep finds',
  Sablelight: 'The last lamp before the dark',
};

export function beaconFlavor(name) {
  return BEACON_FLAVOR[name] || 'A lamp in the fog';
}

export function beaconNames() {
  return Object.keys(BEACON_FLAVOR);
}
