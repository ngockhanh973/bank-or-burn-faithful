// Feat list: which feats the run has earned, by index. The counter on the
// HUD reads from here; the debrief reads the same list, so the two can
// never disagree.
import { FEAT_NAMES } from './feats.js';

export function earnedFeats(state) {
  const earned = [];
  for (let i = 0; i < Math.min(state.feats, FEAT_NAMES.length); i++) earned.push(FEAT_NAMES[i]);
  return earned;
}

export function featProgress(state) {
  return `${state.feats}/60`;
}

export function hasFeat(state, name) {
  return earnedFeats(state).includes(name);
}

// Feat descriptions: one sentence per feat, for the debrief's feat strip.
// A feat is recognition, never payment — the line says what the pilot
// did, not what they earned.
export function featDescription(name) {
  const lines = {
    'First Bank': 'Banked the first hold. The shoal is open.',
    'First Chain x4': 'Four finds in one chain. The multiplier is real.',
    'First Chain x8': 'Eight finds in one chain. The rim was survived.',
    'First Burn': 'Burned a chart to jump. The price was paid.',
    'First Strand': 'Stranded in the fog. The lesson was learned.',
    'Fifty Sites': 'Fifty sites surveyed. Half the shoal is known.',
    'Thousand Charts': 'A thousand charts banked. Chartmaster.',
    'Twenty Banks': 'Twenty banks. The shoal knows your name.',
    'Ninety Sites': 'Ninety sites. The shoal is nearly mapped.',
    'Full Hold': 'Ten finds in the hold at once. Maximum greed.',
    'Empty Tank': 'Flew the tank dry with a full hold. Lucky.',
    'Fog T5 Find': 'Found a Wonder in fog T5. The dark gave it up.',
    'First Refit': 'First refit installed. The ship is yours now.',
    'Twelve Refits': 'All twelve refits. A surveyor\'s ship.',
    'Fifty Burns': 'Fifty charts burned. The fog took its toll.',
    'Sol 6 Finisher': 'Banked on sol 6 and lived. The Long Dark waits.',
    'No-Strand Run': 'Six sols, no strands. The forecast was obeyed.',
  };
  return lines[name] || 'A feat of the shoal.';
}
