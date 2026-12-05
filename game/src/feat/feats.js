// Feats: 60 named achievements. Feats are recognition only — a toast, a
// counter, a debrief line. They never pay banked charts: the audit removed
// the old +25 passive feat income because invisible money broke the
// timeline. A feat that pays nothing cannot break anything.
export const FEAT_NAMES = [
  'First Bank', 'First Chain x4', 'First Chain x8', 'Atlas Burner', 'Fog Reader',
  'Deep Diver', 'Rim Runner', 'Beacon Keeper', 'Chain Breaker', 'Oil Saver',
  'Night Owl', 'Light Sleeper', 'Dark Fear', 'Cartographer', 'Chartmaster',
  'Wonder Finder', 'Relic Hunter', 'Cache King', 'Glint Gatherer', 'Long Dark Survivor',
  'Five Banks', 'Ten Banks', 'Twenty Banks', 'Fifty Sites', 'Ninety Sites',
  'Full Hold', 'Empty Tank', 'Dry Survivor', 'Fog T5 Find', 'Fog T5 Bank',
  'Three Beacons', 'Six Beacons', 'First Refit', 'Full Engine', 'Full Tank',
  'Full Scanner', 'Full Hull', 'Twelve Refits', 'First Burn', 'Fifty Burns',
  'First Strand', 'Strand Survivor', 'No-Strand Run', 'Dawn Skipper', 'Rival Beater',
  'Lead Holder', 'Comeback Kid', 'Sol 6 Finisher', 'Perfect Sol', 'Quiet Sol',
  'Storm Rider', 'Dead Calm', 'Lantern Lit', 'Pale Lantern', 'Shoal Master',
  'Thousand Charts', 'Banked 1,234', 'The Last Lamp', 'Home Again', 'Never Again',
];

export function featCount() {
  return 60;
}

export function featName(index) {
  return FEAT_NAMES[index % FEAT_NAMES.length];
}
