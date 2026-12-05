// Mode parsing: ?shot=thesis|decision|stranded|debrief renders one staged
// screenshot scene; no ?shot= (or ?shot=play) starts the playable game.
// ?seed= picks the deterministic world; the default seed is 1.
export const SHOT_NAMES = ['thesis', 'decision', 'stranded', 'debrief'];

export function parseMode(search) {
  const params = new URLSearchParams(search || '');
  const shot = (params.get('shot') || 'play').toLowerCase();
  const seedRaw = Number.parseInt(params.get('seed') || '1', 10);
  const seed = Number.isFinite(seedRaw) && seedRaw > 0 ? seedRaw : 1;
  if (SHOT_NAMES.includes(shot)) return { mode: shot, seed };
  return { mode: 'play', seed };
}

export function shotTitle(shot) {
  switch (shot) {
    case 'thesis':
      return '1-thesis';
    case 'decision':
      return '2-decision';
    case 'stranded':
      return '3-stranded';
    case 'debrief':
      return '4-debrief';
    default:
      return 'play';
  }
}

export function isShotMode(mode) {
  return SHOT_NAMES.includes(mode);
}
