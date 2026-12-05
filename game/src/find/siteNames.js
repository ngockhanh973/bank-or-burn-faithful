// Site names: the flavor line each system prints on the star chart. A
// system with a sentence is a place; a system with a code is a chore.
export const SITE_FLAVOR = {
  'Pyre Caldera': 'Volcanic Magma World',
  Brinegate: 'Ringed Gas Giant',
  Merrow: 'Ocean World — the fog came from here',
  Tidedeep: 'Deep water under thin ice',
  Emberfall: 'A world that burns without fire',
  Driftspire: 'The spire leans; the fog leans harder',
  'Sablelight Verge': 'The last lamp before the dark',
  'Hollow Star': 'A star with nothing inside it',
  Velvetfall: 'Dark velvet fog, falling upward',
  'Saltsplre Haven': 'White salt, safe harbour',
  'The Patient Eye': 'A storm that has watched the same spot for nine hundred years',
  Tideglass: 'Seas of glass, tides of light',
  'Golden Drift': 'Gold dust on a slow current',
  'Hollow Moon': 'Forty-one craters, all of them watching',
  'Emberfall Reach': 'The far edge of the burning world',
  'Corinith Major': 'The big sister, half in fog',
  'Malith Minor': 'The little sister, wholly in fog',
  'Spire Light': 'A lighthouse with no keeper',
  'The Uncounted Minute': 'Time slips here. Nobody counts it.',
  'Bell Cracked': 'A bell that rang once, centuries ago',
  'Drowned Coffer Deep': 'The coffer is down there. So is the fog.',
  'Lantern Wake': 'Where the first lamp was lit',
  'Fog Shoal': 'The shoal itself — mind the shallows',
  'Long Dark Rim': 'Beyond this, the dark is total',
};

export function siteFlavor(name) {
  return SITE_FLAVOR[name] || 'A system in the fog';
}
