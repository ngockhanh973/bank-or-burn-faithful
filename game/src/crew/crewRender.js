// Crew render data: the three crew chips the discovery log and forecast
// strip can quote. The crew has no panel of its own — these chips are
// quoted inside panels that already exist.
import { CREW } from './crew.js';

export function crewChips() {
  return CREW.map((c) => ({
    name: c.name,
    role: c.role,
    trait: c.trait,
    status: c.status,
    label: `${c.name} · ${c.role} "${c.trait}"`,
  }));
}

export function crewStatusLine() {
  return CREW.map((c) => `${c.name.split(' ')[0]} ${c.status}`).join(' · ');
}
