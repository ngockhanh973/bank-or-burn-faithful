// Find kinds: 18 named finds in 4 value tiers. Glint 9, Cache 18, Relic
// 32, Wonder 52 — the audited bases. Names are written to be read in a
// discovery log at a glance: short, concrete, a little strange.
export const FIND_KINDS = [
  { kind: 'glint', tier: 1, names: ['Tide Glint', 'Hollow Glint', 'Deep Mote', 'Pale Glint', 'Salt Glint'] },
  { kind: 'cache', tier: 2, names: ['Deep Cache', 'Drowned Coffer', 'Hollow Star Sextant Crate', 'Brine Cache', 'Veil Cache'] },
  { kind: 'relic', tier: 3, names: ['Verge Relic', 'Storm Relic', 'Lantern Relic', 'Tide Relic', 'Fog Relic'] },
  { kind: 'wonder', tier: 4, names: ['The Patient Eye', 'The Uncounted Minute', 'Bell Cracked', 'The Last Lamp'] },
];

export function kindOf(name) {
  for (const k of FIND_KINDS) if (k.names.includes(name)) return k.kind;
  return 'glint';
}

export function namesForKind(kind) {
  const k = FIND_KINDS.find((f) => f.kind === kind);
  return k ? k.names : [];
}

export function allFindNames() {
  return FIND_KINDS.flatMap((k) => k.names);
}
